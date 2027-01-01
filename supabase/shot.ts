// Снимок экрана из сообщения о проблеме по временному ключу. Ключ создаёт только база (app.shot_link), он живёт 10 минут.
const U = Deno.env.get("SUPABASE_URL")!, S = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const H = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "no-referrer" };
Deno.serve(async (req) => {
  const k = new URL(req.url).searchParams.get("k") || "";
  if (req.method !== "GET" || !/^[0-9a-f]{48}$/.test(k)) return new Response("no", { status: 404, headers: H });
  try {
    const r = await fetch(U + "/rest/v1/rpc/shot_take", { method: "POST", headers: { apikey: S, Authorization: "Bearer " + S, "Content-Type": "application/json" }, body: JSON.stringify({ p_key: k }) });
    if (!r.ok) { await r.text(); return new Response("error", { status: 500, headers: H }); }
    const m = /^data:image\/jpeg;base64,([A-Za-z0-9+\/=]+)$/.exec((await r.json()) || "");
    if (!m) return new Response("no", { status: 404, headers: H });
    return new Response(Uint8Array.from(atob(m[1]), (c) => c.charCodeAt(0)), { headers: { ...H, "Content-Type": "image/jpeg" } });
  } catch { return new Response("error", { status: 500, headers: H }); }
});
