// Достаёт текст из файла прямо на устройстве: PDF, Word (.docx), txt. Файл никуда не отправляется.
// При ошибке бросает {k}: type, old, scan, pass, big, bad, ios
const readFileText=(()=>{
 const WD='(?:пн|вт|ср|чт|пт|сб|вс|нд|mo|di|mi|do|fr|sa|so|понед\\S*|втор\\S*|сред\\S*|четв\\S*|пятн\\S*|субб\\S*|воскр\\S*|неділ\\S*|серед\\S*|вівт\\S*|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag)\\.?';
 const MO='(?:янв|фев|мар|апр|ма[йя]|июн|июл|авг|сен|окт|ноя|дек|січ|лют|берез|квіт|трав|черв|лип|серп|верес|жовт|листоп|груд|jan|feb|mär|apr|mai|jun|jul|aug|sep|okt|nov|dez)';
 const DT=new RegExp('^\\W*(?:'+WD+'[\\s,]*)?\\d{1,2}\\.?\\s*(?:(?:-|–|—)\\s*\\d{1,2}\\.?\\s*)?(?:[./]\\s*\\d{1,2}(?!\\d)|'+MO+')|^\\W*(?:'+WD+'[\\s,]*)?\\d{1,2}\\.\\s*\\d{1,2}(?:\\.|\\b)','iu');
 const only=s=>!/[^\s\d.,:;()–—-]/u.test(s.replace(new RegExp('(^|[^\\p{L}])'+WD+'(?=[^\\p{L}]|$)','giu'),'$1').replace(new RegExp('(^|[^\\p{L}])'+MO+'\\p{L}*','giu'),'$1').replace(/(^|[^\p{L}])(г|год|року|uhr|bis|до|по|um|о|в|ч|час)(?=[^\p{L}]|$)/giu,'$1'));
 const words=s=>!only(s)&&/\p{L}{3}/u.test(s);
 const script=src=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=()=>{s.remove();no({k:'net'})};document.head.append(s)});
 // строки страницы: куски текста на одной высоте, большой пробел делит на ячейки
 const rows=I=>{const L=[];for(const i of [...I].sort((a,b)=>b.y-a.y||a.x-b.x)){const l=L.find(r=>Math.abs(r.y-i.y)<Math.min(r.h,i.h)*.45);if(l)l.I.push(i);else L.push({y:i.y,h:i.h,I:[i]})}
  for(const l of L){l.I.sort((a,b)=>a.x-b.x);l.C=[];for(const i of l.I){const c=l.C[l.C.length-1],g=c?i.x-c.r:0;if(c&&g<i.h*1.1){c.s+=(g>i.h*.16&&!/\s$/.test(c.s)?' ':'')+i.s;c.r=Math.max(c.r,i.x+i.w)}else l.C.push({x:i.x,r:i.x+i.w,s:i.s})}l.C=l.C.map(c=>({...c,s:c.s.replace(/\s+/g,' ').trim()})).filter(c=>c.s)}
  return L.filter(l=>l.C.length).sort((a,b)=>b.y-a.y)};
 // два или три столбца с датами рядом читаем по очереди, а не поперёк
 const cols=L=>{const G=[];for(const l of L)for(const [k,c] of l.C.entries())if(DT.test(c.s)){const a=words(c.s)||l.C[k+1]&&words(l.C[k+1].s);let g=G.find(q=>Math.abs(q.x-c.x)<14);if(!g)G.push(g={x:c.x,n:0,w:0});g.n++;if(a)g.w++}
  return G.filter(g=>g.n>=2&&g.w>=g.n*.6).sort((a,b)=>a.x-b.x).slice(1).filter((g,i,A)=>g.x-(i?A[i-1].x:0)>90).map(g=>g.x-6)};
 const join=C=>C.reduce((s,c,i)=>s+(i?(words(C[i-1].s)&&words(c.s)?', ':' '):'')+c.s,'');
 // ячейка таблицы занимает несколько строк: собираем такие строки обратно в одну
 const put=(d,C,up)=>{for(const c of C){const m=d.C.slice(1).find(x=>Math.abs(x.x-c.x)<5);if(m)m.s=up?c.s+' '+m.s:m.s+' '+c.s;else{d.C.push({...c});d.C.sort((x,y)=>x.x-y.x)}}};
 const glue=L=>{L=L.map(l=>({...l,b:l.y}));
  // период перенесён: «28.12.2027 -» и ниже «02.01.2028»
  for(let i=0;i<L.length;i++){const a=L[i],c=a.C[0];if(!DT.test(c.s)||!/(?:[-–—]|bis|до|по)$/iu.test(c.s))continue;for(let k=i+1;k<=i+2&&k<L.length;k++){const q=L[k],e=q.C[0];if(a.y-q.y>a.h*3)break;if(Math.abs(e.x-c.x)<14&&DT.test(e.s)&&only(e.s)){a.C[0]={...c,s:c.s+' '+e.s,r:Math.max(c.r,e.r)};for(const m of L.slice(i+1,k))put(a,m.C);put(a,q.C.slice(1));a.y=(a.y+q.y)/2;a.b=q.y;a.g=1;L.splice(i+1,k-i);break}}}
  // дата стоит по центру, а текст начинается выше неё: строка ближе к дате, чем к предыдущей записи
  for(let i=1;i<L.length;i++){const d=L[i];if(!DT.test(d.C[0].s))continue;let k=i;for(let y=d.y;k>0;k--){const p=L[k-1];if(p.b-y>d.h*1.6||p.C.length>2||p.C.some(c=>c.x<d.C[0].r))break;y=p.y}const g=L[k===i?i:k].y-d.y,step=g/(i-k||1),o=k>0?L[k-1].b-L[k].y:1e9;if(k===i||o<step*1.2&&!(i-k===1&&g<d.h*.95))continue;
   for(const p of L.splice(k,i-k).reverse())put(d,p.C,1);d.g=1;i=k}
  return L};
 const text=L0=>{const L=glue(L0),o=[];let p=null;for(const l of L){const s=join(l.C),gap=p?p.b-l.y:0,d=DT.test(l.C[0].s);
   // продолжение названия на следующей строке той же ячейки
   if(p&&!d&&p.C.length>1&&gap<l.h*1.75&&l.C.every(c=>p.C.slice(1).some(x=>Math.abs(x.x-c.x)<5))&&(p.g||l.C.length>1||/^[\p{Ll}(]/u.test(s)||/[,–-]$|(^|\s)(в|у|и|та|і|с|з|und|in|der|die|das|für|mit|на|для)$/iu.test(p.C.find(x=>Math.abs(x.x-l.C[0].x)<5).s))){for(const c of l.C)p.C.find(x=>Math.abs(x.x-c.x)<5).s+=' '+c.s;p.b=l.y;o[o.length-1]=join(p.C);continue}
   if(p&&gap>Math.max(l.h,p.h)*2.1&&!d)o.push('');o.push(s);p=l}return o.join('\n')};
 async function pdf(buf){if(!window.pdfjsLib)await script('pdf.min.js');const P=window.pdfjsLib;P.GlobalWorkerOptions.workerSrc='pdf.worker.min.js';
  let doc;try{doc=await P.getDocument({data:buf,isEvalSupported:false,disableFontFace:true,useSystemFonts:false}).promise}catch(e){throw{k:e&&e.name==='PasswordException'?'pass':'bad'}}
  const out=[];for(let n=1;n<=Math.min(doc.numPages,40);n++){const pg=await doc.getPage(n),tc=await pg.getTextContent(),vp=pg.getViewport({scale:1});
   const I=tc.items.filter(i=>i.str&&i.str.trim()).map(i=>{const m=P.Util.transform(vp.transform,i.transform),h=Math.hypot(m[2],m[3])||i.height||10;return{x:m[4],y:-m[5],w:i.width,h,s:i.str}});
   const X=cols(rows(I)),B=[-1e9,...X,1e9];
   // шапка во всю ширину стоит над столбцами, берём её первой
   const top=X.length?Math.max(...rows(I).filter(l=>l.C.some(c=>DT.test(c.s))).map(l=>l.y)):0,H=X.length?I.filter(i=>i.y>top+i.h*.5):[],R=X.length?I.filter(i=>!(i.y>top+i.h*.5)):I;if(H.length)out.push(...rows(H).map(l=>l.C.map(c=>c.s).join(' ')),'');
   for(let k=1;k<B.length;k++){const J=R.filter(i=>i.x>=B[k-1]&&i.x<B[k]);if(J.length)out.push(text(rows(J)),'')}}
  doc.destroy();const t=out.join('\n').trim();if(!/\p{L}{2}/u.test(t))throw{k:'scan'};return t}
 // .docx это zip, внутри word/document.xml
 async function docx(buf){const d=new DataView(buf),b=new Uint8Array(buf);let e=b.length-22;while(e>=0&&d.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw{k:'bad'};let n=d.getUint16(e+10,true),p=d.getUint32(e+16,true),x=null;
  for(;n--&&d.getUint32(p,true)===0x02014b50;){const nl=d.getUint16(p+28,true),nm=new TextDecoder().decode(b.subarray(p+46,p+46+nl));if(nm==='word/document.xml'){const o=d.getUint32(p+42,true),sz=d.getUint32(p+20,true),st=o+30+d.getUint16(o+26,true)+d.getUint16(o+28,true);x={m:d.getUint16(p+10,true),z:b.subarray(st,st+sz)}}p+=46+nl+d.getUint16(p+30,true)+d.getUint16(p+32,true)}
  if(!x)throw{k:'bad'};let raw=x.z;if(x.m===8){let ds;try{ds=new DecompressionStream('deflate-raw')}catch{throw{k:'ios'}}raw=await new Response(new Blob([x.z]).stream().pipeThrough(ds)).arrayBuffer()}
  const W=new DOMParser().parseFromString(new TextDecoder().decode(raw),'application/xml'),out=[],kid=(n,t)=>[...n.children].filter(c=>c.localName===t);
  const para=p=>{let s='';const go=n=>{for(const c of n.children){const l=c.localName;if(l==='t')s+=c.textContent;else if(l==='tab')s+=' ';else if(l==='br'||l==='cr')s+='\n';else if(l!=='del'&&l!=='p'&&l!=='Fallback')go(c)}};go(p);return s};
  const body=n=>{for(const c of n.children){if(c.localName==='p')out.push(...para(c).split('\n'));else if(c.localName==='tbl')for(const r of c.getElementsByTagName('*'))r.localName==='tr'&&row(r);else if(c.localName==='sdt')kid(c,'sdtContent').forEach(body)}};
  const row=r=>{const C=kid(r,'tc').map(c=>[...c.getElementsByTagName('*')].filter(q=>q.localName==='p').flatMap(q=>para(q).split('\n')).map(q=>q.trim()).filter(Boolean)).filter(c=>c.length);if(!C.length)return;out.push(C.reduce((s,c,i)=>s+(i?(words(C[i-1][0])&&words(c[0])?', ':' '):'')+c[0],''));for(const c of C)out.push(...c.slice(1))};
  const bd=[...W.getElementsByTagName('*')].find(q=>q.localName==='body');if(!bd)throw{k:'bad'};body(bd);const t=out.join('\n').trim();if(!t)throw{k:'scan'};return t}
 const txt=buf=>{const b=new Uint8Array(buf);if(b[0]===0xff&&b[1]===0xfe)return new TextDecoder('utf-16le').decode(buf);try{return new TextDecoder('utf-8',{fatal:true}).decode(buf)}catch{}const r=new TextDecoder('windows-1251').decode(buf);return(r.match(/[а-яіїєґё]{3}/gi)||[]).length>3?r:new TextDecoder('windows-1252').decode(buf)};
 return async f=>{if(f.size>25e6)throw{k:'big'};const buf=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=()=>no({k:'bad'});r.readAsArrayBuffer(f)}),b=new Uint8Array(buf),h=String.fromCharCode(...b.subarray(0,4)),n=f.name.toLowerCase();
  if(new TextDecoder('latin1').decode(b.subarray(0,1024)).includes('%PDF'))return pdf(buf);if(h==='PK\x03\x04'){if(!/\.docx$/.test(n)&&/\.(xlsx|pptx|odt|pages|numbers|zip)$/.test(n))throw{k:'type'};return docx(buf)}
  if(/^\xd0\xcf\x11\xe0/.test(h))throw{k:'old'};if(/^(image|video|audio)\//.test(f.type)||/^(\x89PNG|\xff\xd8|GIF8)/.test(h))throw{k:'scan'};return txt(buf)}})();
