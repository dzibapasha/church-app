// Отправляет уведомления на телефоны (Web Push). Запускает база раз в минуту, посторонних отсекает ключ x-push-key
const U = Deno.env.get("SUPABASE_URL")!, S = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const enc = new TextEncoder();
const b64 = (b: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const un = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const cat = (...a: Uint8Array[]) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const EC = { name: "ECDH", namedCurve: "P-256" }, SG = { name: "ECDSA", namedCurve: "P-256" };

const rpc = async (n: string, p: unknown) => {
  const r = await fetch(`${U}/rest/v1/rpc/${n}`, { method: "POST", headers: { apikey: S, Authorization: `Bearer ${S}`, "Content-Type": "application/json" }, body: JSON.stringify(p) });
  const t = await r.text(); if (!r.ok) throw new Error(`${n} ${r.status} ${t.slice(0, 200)}`); return t ? JSON.parse(t) : null;
};
const hkdf = async (salt: Uint8Array, ikm: Uint8Array, info: Uint8Array, len: number) =>
  new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt, info }, await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]), len * 8));

// RFC 8291: содержимое может прочитать только телефон получателя
export async function seal(p256dh: string, auth: string, text: string) {
  const ua = un(p256dh), me = await crypto.subtle.generateKey(EC, true, ["deriveBits"]) as CryptoKeyPair;
  const pub = new Uint8Array(await crypto.subtle.exportKey("raw", me.publicKey)), salt = crypto.getRandomValues(new Uint8Array(16));
  const ss = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: await crypto.subtle.importKey("raw", ua, EC, false, []) }, me.privateKey, 256));
  const ikm = await hkdf(un(auth), ss, cat(enc.encode("WebPush: info\0"), ua, pub), 32);
  const cek = await hkdf(salt, ikm, enc.encode("Content-Encoding: aes128gcm\0"), 16), iv = await hkdf(salt, ikm, enc.encode("Content-Encoding: nonce\0"), 12);
  const c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv }, await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]), cat(enc.encode(text), new Uint8Array([2]))));
  return cat(salt, new Uint8Array([0, 0, 16, 0, pub.length]), pub, c);
}
export async function vapid(endpoint: string, pub: string, priv: string) {
  const k = await crypto.subtle.importKey("jwk", JSON.parse(priv), SG, false, ["sign"]);
  const h = b64(enc.encode('{"typ":"JWT","alg":"ES256"}')) + "." + b64(enc.encode(JSON.stringify({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 43200, sub: "https://dzibapasha.github.io/church-app/" })));
  return `vapid t=${h}.${b64(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, enc.encode(h)))}, k=${pub}`;
}
async function send(m: any, pub: string, priv: string, V: Map<string, Promise<string>>) {
  const o = new URL(m.endpoint).origin; if (!V.has(o)) V.set(o, vapid(m.endpoint, pub, priv));
  const body = await seal(m.p256dh, m.auth, JSON.stringify(m.msg)), auth = await V.get(o)!;
  for (let i = 0; i < 2; i++) {
    const r = await fetch(m.endpoint, { method: "POST", signal: AbortSignal.timeout(8000), headers: { Authorization: auth, "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: "43200", Urgency: "high" }, body });
    const t = await r.text(); if (r.status < 300 || r.status === 404 || r.status === 410) return r.status;
    console.warn("push", o, r.status, t.slice(0, 150)); if (r.status !== 429 && r.status < 500) return r.status;
    await new Promise((x) => setTimeout(x, 1500));
  }
  return 500;
}
Deno.serve(async (req) => {
  const key = req.headers.get("x-push-key"); if (!key) return new Response("no", { status: 401 });
  try {
    let j = await rpc("push_take", { p_key: key });
    if (j.init) {
      const k = await crypto.subtle.generateKey(SG, true, ["sign"]) as CryptoKeyPair;
      await rpc("push_init", { p_key: key, p_pub: b64(await crypto.subtle.exportKey("raw", k.publicKey)), p_priv: JSON.stringify(await crypto.subtle.exportKey("jwk", k.privateKey)) });
      j = await rpc("push_take", { p_key: key });
    }
    const V = new Map(), gone: string[] = [], st: Record<string, number> = {};
    for (let i = 0; i < j.msgs.length; i += 20) await Promise.all(j.msgs.slice(i, i + 20).map(async (m: any) => { let s = 0; try { s = await send(m, j.pub, j.priv, V); } catch (e) { console.warn("push", String(e).slice(0, 150)); } st[s] = (st[s] || 0) + 1; if (s === 404 || s === 410) gone.push(m.id); }));
    if (gone.length) await rpc("push_gone", { p_key: key, p_ids: gone });
    console.log("sent", JSON.stringify(st)); return Response.json({ st });
  } catch (e) { const s = String(e); console.error(s.slice(0, 300)); return new Response("error", { status: /forbidden/.test(s) ? 403 : 500 }); }
});
