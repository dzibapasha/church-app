// Разбирает обычный текст с датами на русском, украинском и немецком. Ничего не сохраняет, только возвращает список.
// parseSchedule(текст, {today:Date, year:2027}) -> {items:[{d1,d2,t1,t2,title,note,resp,type,maybe,away,line}], bad:[строки]}
// цвет мероприятия в календаре: по словам в названии
const kindOf=(w,n='',f)=>/evangel|гост|євангел|евангел|gäste/i.test(w+' '+n)&&!f?'guests':/недільн\S* школ|воскресн\S* школ|(^|[^а-яіїєґ])(нш|вш)([^а-яіїєґ]|$)|sonntagsschul/i.test(w)?'school':f||/праздн|свят|рожд|різдв|weihn|ostern|ювіл|юбил|jubil|вечер[яи]|abendmahl|psalmfest|псалм/i.test(w)?'feast':/семин|семін|seminar|школ|schul|навчан/i.test(w)?'study':/супруг|подруж|сем[ье]|сім|ehe|famil/i.test(w)?'family':/молод|дит|дет|jugend|kinder|лагер|табір|camp/i.test(w)?'youth':'other';
function parseSchedule(text,opt){
 const MON=[/^(янв|січ|jan|jän)/,/^(фев|лют|feb)/,/^(мар(т|$)|берез|mär|mar(z|$)|mrz)/,/^(апр|квіт|apr)/,/^(ма[йя]$|трав|mai$)/,/^(июн|черв|jun)/,/^(июл|лип|jul)/,/^(авг|серп|aug)/,/^(сен|верес|sep)/,/^(окт|жовт|okt|oct)/,/^(ноя|листопад|nov)/,/^(дек|груд|dez|dec)/];
 const MW=/^(январ[ья]|янв|січ(ень|ня)?|jan(uar)?|jän(ner)?|феврал[ья]|фев(р)?|лют(ий|ого)?|feb(ruar)?|марта?|мар|берез(ень|ня)|märz|mär|mrz|апрел[ья]|апр|квіт(ень|ня)?|apr(il)?|ма[йя]|трав(ень|ня)?|mai|июн[ья]|июн|черв(ень|ня)?|juni?|июл[ья]|июл|лип(ень|ня)?|juli?|августа?|авг|серп(ень|ня)?|aug(ust)?|сентябр[ья]|сент?|верес(ень|ня)?|sep(t|tember)?|октябр[ья]|окт|жовт(ень|ня)?|okt(ober)?|ноябр[ья]|нояб?|листопада?|nov(ember)?|декабр[ья]|дек|груд(ень|ня)?|dez(ember)?)$/;
 const mon=w=>{w=w.toLowerCase().replace(/\.$/,'');if(!MW.test(w))return 0;return MON.findIndex(r=>r.test(w))+1};
 const WD='(?:понедельник|вторник|сред[ауы]|четверг|пятниц[ауы]|суббот[ауы]|воскресень[ея]|понеділок|вівторок|серед[ауи]|четвер|п.?ятниц[яюі]|субот[ауи]|неділ[яюі]|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|пн|вт|ср|чт|пт|сб|вс|нд|mo|di|mi|do|fr|sa|so)\\.?';
 const today=opt&&opt.today||new Date(),p2=n=>String(n).padStart(2,'0'),iso=(y,m,d)=>y+'-'+p2(m)+'-'+p2(d),real=(y,m,d)=>m>=1&&m<=12&&d>=1&&d<=new Date(y,m,0).getDate();
 const ctx={m:0,y:0,bd:!!(opt&&opt.bday)},items=[],bad=[],head=[],com={t1:'',t2:''};
 // общие слова для всего списка: «все занятия с 17:00 до 18:00», номера строк, знаки отмены
 const ALL=/(^|[^\p{L}])(все|всі|усі|кажд\p{L}*|кожн\p{L}*|alle|jeweils|immer|завжди|всегда)(?!\p{L})/iu,NEG=/[\u274c\u{1f6ab}\u26d4\u2716\u2717\u2718\u{1f6d1}\u{1f645}]/u,SCH=/занят|занять|урок|школ|учб|учеб|навч|unterricht|schul|stunde/iu;
 const NO=/(^|[^\p{L}])(нет|немає|нема|не\s+буд\p{L}*|не\s+проводит\p{L}*|не\s+проводят\p{L}*|без|вихідн\p{L}*|выходн\p{L}*|канікул\p{L}*|каникул\p{L}*|пропуск\p{L}*|перерв\p{L}*|перерыв\p{L}*|kein\p{L}*|ferien|frei|entfällt)(?!\p{L})/iu;
 const yearFor=(m,d)=>{if(ctx.y)return ctx.y;if(opt&&opt.year)return opt.year;let y=today.getFullYear();const dt=()=>+new Date(y,m-1,d);if(dt()<+today-7*864e5)y++;const pr=items.length&&items[items.length-1].d1;if(pr&&dt()<+new Date(pr)-60*864e5)y++;return y};
 const doc=/[іїєґ]/i.test(text)?'uk':/[а-я]/i.test(text)?'ru':'de';
 const BD=/день\s+рожд|дни\s+рожд|день\s+народж|дні\s+народж|geburtstag|(^|[^\p{L}])др([^\p{L}]|$)/iu,OFF=/отмен|скасов|не\s+будет|не\s+буде|нет\s+(собрани|служени|богослуж)|немає\s+(зібран|служін|богослуж)|fällt\s+aus|abgesagt|entfällt/iu;
 const SVC=/богослуж|собрани|зібранн|gottesdienst|служение|служіння/iu,AWAY=/выезд|виїзд|в\s+другом\s+месте|в\s+іншому\s+місці|ausflug|auswärts/iu;
 const RESP=/[,;(]?\s*(?:ответственн\p{L}*|відповідальн\p{L}*|verantwortlich\p{L}*)\s*[:\-–—]?\s*([^,;)]+)\)?/iu;
 const dates=s=>{const o=[];let m;const add=(i,e,d,mm,y)=>{if(!o.some(q=>i<q.e&&e>q.i))o.push({i,e,d,m:mm,y})};
  let r=/(\d{4})-(\d{2})-(\d{2})/g;while(m=r.exec(s))if(real(+m[1],+m[2],+m[3]))add(m.index,r.lastIndex,+m[3],+m[2],+m[1]);
  r=/(\d{1,2})\s?[.\/]\s?(\d{1,2})(?:\s?[.\/]\s?(\d{4})(?!\d)|[.\/](\d{2})(?![\d:]|[.]\d))?(?!\d|:)\.?/g;
  while(m=r.exec(s)){const b=s[m.index-1]||'';m[3]=m[3]||m[4];let y=m[3]?+m[3]:0,e=r.lastIndex;if(y&&y<100)y+=2000;if(/[\d:]/.test(b)||b==='.'&&!/\p{L}/u.test(s[m.index-2]||'')){r.lastIndex=m.index+m[1].length;continue}if(real(y||2028,+m[2],+m[1])&&(m[3]||!/^\s*(uhr|ч([^\p{L}]|$)|час|год)/iu.test(s.slice(e))))add(m.index,e,+m[1],+m[2],y);else r.lastIndex=m.index+m[1].length}
  r=/(\d{1,2})\.?\s*(?:-?го\s+)?(\p{L}{3,})\.?(?:\s*(\d{4})(?!\d))?/gu;while(m=r.exec(s)){const k=mon(m[2]);if(k&&real(+m[3]||2028,k,+m[1])&&!/[\d:.]/.test(s[m.index-1]||''))add(m.index,r.lastIndex,+m[1],k,+m[3]||0);else r.lastIndex=m.index+m[1].length}
  return o.sort((a,b)=>a.i-b.i)};
 const TM='([01]?\\d|2[0-4])',okT=(h,m)=>h<24&&m<60,tt=(h,m)=>p2(+h)+':'+p2(+(m||0));
 const times=s=>{const o=[];let r=new RegExp('(^|[^\\d:.])'+TM+'\\s?[:.]\\s?([0-5]\\d)(?![\\d])','g'),m,rest=s;while(m=r.exec(s))if(okT(+m[2],+m[3]))o.push({i:m.index+m[1].length,e:r.lastIndex,t:tt(m[2],m[3])});
  r=/(^|[^\p{L}\d])(?:(в|о|об|um|ab|с|з|от|від|до|bis)\s+)?(\d{1,2})\s*(uhr|часов|часа|час|ч\.?|год\.?|година|годині|годин)(?!\p{L})/giu;while(m=r.exec(s))if(+m[3]<24&&!o.some(q=>m.index<q.e&&r.lastIndex>q.i))o.push({i:m.index+m[1].length,e:r.lastIndex,t:tt(m[3])});
  r=/(^|[^\p{L}\d])(в|о|um|ab)\s+(\d{1,2})(?=\s*($|[,;)–—-]|\s\p{L}))/giu;if(!o.length)while(m=r.exec(s))if(+m[3]<24&&+m[3]>5){o.push({i:m.index+m[1].length,e:r.lastIndex,t:tt(m[3])});break}
  for(const q of o){const v=s.slice(q.e).match(/^\s*(утра|вечера|дня|ранку|вечора|morgens|abends)(?!\p{L})/iu);if(v){q.e+=v[0].length;if(/^(веч|дня|abends)/i.test(v[1])&&+q.t.slice(0,2)<12)q.t=p2(+q.t.slice(0,2)+12)+q.t.slice(2)}}
  return o.sort((a,b)=>a.i-b.i).slice(0,2)};
 const X='\u0001',cut=(s,L)=>{let o='',p=0;for(const q of L){o+=s.slice(p,q.i)+X;p=q.e}return o+s.slice(p)};
 const clean=s=>{let a;const adj=new RegExp('(^|[\\s,(])'+WD+'[\\s,]*'+X,'iu'),adj2=new RegExp(X+'[\\s,(]*'+WD+'(?=[\\s,)'+X+'–—:-]|$)\\)?','iu');
  do{a=s;s=s.replace(adj,'$1'+X).replace(adj2,X).replace(new RegExp('(^|[\\s,('+X+'])(с|со|з|із|в|во|о|об|от|від|до|по|на|и|та|і|am|um|ab|von|vom|bis|den|und|zum)\\s*'+X,'iu'),'$1'+X).replace(new RegExp(X+'\\s*(года|году|г\\.|р\\.|року|рік|uhr)(?!\\p{L})','iu'),X).replace(new RegExp(X+'[\\s,.–—-]*'+X,'u'),X)}while(a!==s);
  return s.replace(new RegExp(X,'g'),' ').replace(/\(\s*\)/g,' ').replace(/\s+/g,' ').replace(/\s+([,.;:!])/g,'$1').replace(/^[\s\-–—:;,.|•*·)\]]+|[\s\-–—:;,|•*·(\[]+$/g,'').replace(/[\s,]+(начало|початок|beginn)$/iu,'').trim()};
 const push=(o,line)=>{let s=o.title;const q=/\?/.test(s);if(q)s=s.replace(/\s*\(?\?+\)?/g,'').trim();const r=s.match(RESP);if(r){o.resp=r[1].trim();s=clean(s.replace(RESP,' '))}
  const off=OFF.test(line);o.title=s;o.maybe=q;o.away=AWAY.test(line);o.note='';o.resp=o.resp||'';o.line=line;o.type=opt&&opt.bday?'bday':off?'skip':(ctx.bd&&!o.t1||BD.test(line))?'bday':SVC.test(s)&&o.t1&&o.d1===o.d2?'event':'book';
  if(o.type==='bday')o.title=clean(s.replace(/день\s+рождения|дни\s+рождения|день\s+народження|дні\s+народження|hat\s+geburtstag|geburtstag|(^|\s)др(?=\s|$|[:.-])/giu,' ')).replace(/^у\s+/iu,'').replace(/^\d{1,3}\s*[.)]\s*(?=\p{L})/u,'').replace(/[\s,]+(г\.?\s?р\.?|р\.?\s?н\.?|geb\.?)$/iu,'').replace(/[\s,(]+(19|20)\d\d\)?$/,'');items.push(o);return o};
 const PART=/хор|анс(амб|\.|\s|$|\()|оркестр|(^|\s)нш(\s|$)|груп|особист|сімейн|личн|семейн|проводит|соло|дует|дуэт|chor(\s|$)|ensemble|gruppe/iu,PIN=/^\s*(?:📌|📍|🔹|🔸|🔶|🔷|👉|✅|▪|◾|⏰|🗓|📅)/u;
 let last=null,gap=false,pend='',legend='';const start=(title,line)=>{const q=push({d1:'',d2:'',t1:'',t2:'',title},line);last=q;return q};

 // название может стоять двумя строками на двух языках, хоры и группы идут в заметку
 const CY=/[\p{Script=Cyrillic}]/u,tidy=x=>clean(x.replace(/\s*\?+/g,'')).replace(/\.$/,'').replace(/^\p{Ll}/u,c=>c.toUpperCase()),lg=x=>/[іїєґ]/i.test(x)?'uk':/[ыэъё]/i.test(x)?'ru':'';
 const FEAST=[[/palm\s*sonntag|вербн/i,'Вербное воскресенье','Вербна неділя','Palmsonntag'],[/ostersonntag|великдень|пасха/i,'Пасха','Великдень','Ostersonntag'],[/thomassonntag|фомин/i,'Фомино воскресенье','Фомина неділя','Thomassonntag'],[/himmelfahrt|вознес/i,'Вознесение Господне','Вознесіння Господнє','Christi Himmelfahrt'],[/pfingst|п.?ятидесятниц/i,'Пятидесятница','П’ятидесятниця','Pfingstsonntag'],[/erntedank|свято\s+жнив|праздник\s+урожая/i,'Праздник урожая','Свято Жнив','Erntedankfest'],[/kinderweihnacht/i,'Детское Рождество','Дитяче Різдво','Kinderweihnachten'],[/weihnachtstreffen/i,'Рождественская встреча','Різдвяна зустріч','Weihnachtstreffen'],[/^weihnachten$|^різдво$|^рождество$/i,'Рождество','Різдво','Weihnachten'],[/^хрещення$|^крещение$|^taufe$/i,'Крещение','Хрещення','Taufe'],[/^ювілей$|^юбилей$|^jubiläum$/i,'Юбилей','Ювілей','Jubiläum']];
 const finish=o=>{if(o.type==='bday'||o.type==='skip'){o.titles=o.title;return}const A=[];if(o.title)A.push(tidy(o.title));const N=[];let stop=false;for(const l of o.lines||[]){const x=tidy(l);if(!x)continue;if(PART.test(l))stop=true;if(!stop&&!(o.leg&&l===legend)&&(!A.length||A.length===1&&CY.test(A[0])!==CY.test(x)))A.push(x);else{stop=true;N.push(l.replace(/\s*\?+\s*$/,'').trim())}}
  const c=A.find(x=>CY.test(x))||'',d=A.find(x=>!CY.test(x))||'',t={};if(c)t[/[ыэъё]/i.test(c)?'ru':lg(c)||(doc==='uk'?'uk':'ru')]=c;if(d)t.de=d;
  const ad=(d||c).match(/^(?:advent\s*(\d)|(\d)\.?\s*-?\s*(?:й|ий)?\s*(?:advent|адвент)|адвент\s*(\d))$/i),k=ad&&(ad[1]||ad[2]||ad[3]);const F=k?[0,k+'-й Адвент',k+'-й Адвент',k+'. Advent']:FEAST.find(f=>f[0].test(d)||f[0].test(c));
  if(F){t.ru=t.ru||F[1];t.uk=t.uk||F[2];t.de=k?F[3]:t.de||F[3]}
  const v=Object.keys(t);o.titles=v.length>1?t:v.length?t[v[0]]:'';o.title=t[opt&&opt.lang]||t.ru||t.uk||t.de||'';o.note=N.join('\n');
  const w=A.join(' ')+' '+(F?F.slice(1).join(' '):'');o.kind=kindOf(w,o.note,F);
  if(o.type==='book'&&SVC.test(o.title)&&o.t1&&o.d1===o.d2&&o.d1)o.type='event'};
 for(const raw0 of String(text||'').replace(/\r/g,'').split('\n')){const raw=raw0.replace(/[❓❔⁉]\ufe0f?/gu,'?'),pin=PIN.test(raw),neg=NEG.test(raw);const star=/^[\s\u2060\ufe0f\u200b-\u200d]*\*\s*\d{1,3}\s*[.)]/u.test(raw);let line=raw.replace(/[\t\u00a0]+/g,' ').replace(/[\u2060\ufe0f\u200b-\u200d]|\p{Extended_Pictographic}/gu,'').trim();
  // «1)», «*3)», «4.» в начале строки это номер, а не название
  {const q=line.replace(/^[\s*•·_-]*\d{1,3}\s*\)[\s*_]*/,'').replace(/^[\s*•·_-]*\d{1,3}\.\s+(?=\d{1,2}\s?[.\/]\s?\d{1,2})/,'');if(q!==line&&(opt&&opt.bday?0:dates(q).length))line=q.trim()}
  {const lg=line.match(/^\*{1,3}\s*(?:[-–—=:]\s*)?(\p{L}.{3,})$/u);if(lg&&!dates(line).length&&items.some(o=>o.star)){legend=lg[1].trim();gap=true;last=null;continue}}
  if(!line){gap=true;continue}if(/^\?+$/.test(line)){if(last)last.maybe=true;continue}if(!/[\p{L}\d]/u.test(line)){last=null;gap=true;continue}
  if(pin||gap&&last&&last.lines)last=null;const fresh=gap;gap=false;
  // строка из одного месяца: «Февраль 2027» или из одного года
  const hd=line.replace(/[*#:_|–—-]+/g,' ').trim().match(/^(\p{L}{3,})\.?\s*(\d{4})?\s*(г\.?|года|р\.?|року)?$/u);if(hd&&mon(hd[1])){ctx.m=mon(hd[1]);if(hd[2])ctx.y=+hd[2];continue}
  const yo=line.match(/^\D{0,12}(20[2-4]\d)\s*(год|рік|jahr|г\.?|р\.?)?\W*$/iu);if(yo&&!dates(line).length){ctx.y=+yo[1];ctx.m=0;if(!items.length)head.push(line);continue}
  let D=dates(line),R=[],s=line;
  if(D.length){for(let k=0;k<D.length;k++){const a=D[k],b=D[k+1];const mid=b?line.slice(a.e,b.i):'';
    if(b&&new RegExp('^\\s*(?:г\\.?|р\\.?)?\\s*(?:(?:в|о|um)?\\s*\\d{1,2}[:.]\\d{2}\\s*)?(?:-|–|—|до|по|bis|zum)\\s*(?:'+WD+',?\\s*)?$','iu').test(mid)){R.push([a,b]);k++;continue}
    const pre=line.slice(0,a.i).match(new RegExp('(\\d{1,2})\\.?\\s*(?:-|–|—|bis|по|до|und|и|та|і)\\s*(?:'+WD+',?\\s*)?$','iu'));
    if(pre&&+pre[1]>=1&&+pre[1]<=31&&!/[\d:.]/.test(line[pre.index-1]||'')&&!k){let m=a.m,y=a.y;if(+pre[1]>a.d){m--;if(!m){m=12;if(y)y--}}const and=/(und|и|та|і)\s*$/iu.test(pre[0]);const f={i:pre.index,e:a.i,d:+pre[1],m,y};D=[f].concat(D);k++;if(and){R.push([f,f],[a,a])}else R.push([f,a])}
    else R.push([a,a])}}
  else if(ctx.m){const m=line.match(new RegExp('^[^\\p{L}\\d]*(?:'+WD+'[\\s,]*)?(\\d{1,2})(?:\\s*(?:-|–|—)\\s*(\\d{1,2})(?![\\d:.]))?(?=[\\s.,)–—-]|$)(?![.:]\\d)','iu'));if(m&&+m[1]>=1&&+m[1]<=31&&!/^\s*(uhr|час|ч\.)/iu.test(line.slice(m[0].length))){const a={i:0,e:m[0].length,d:+m[1],m:ctx.m,y:0};R.push([a,m[2]?{...a,d:+m[2]}:a]);D=[a]}}
  if(!R.length){const T=times(line);
    if(BD.test(line)&&!/\d/.test(line)){ctx.bd=true;continue}
    if(opt&&opt.bday){if(/:\s*$/.test(line))continue;if(last&&!last.title&&!pend){last.title=clean(line);continue}if(pend)bad.push(pend);pend=line;continue}
    if(!pin&&(T.length&&ALL.test(line)||!items.length&&!last&&!pend)){const y=line.match(/(?:^|\D)(20[2-4]\d)(?!\d)/);if(y&&!items.length){ctx.y=+y[1]}const h=line.match(/(?:^|[^\d.:])(\d{1,2})\s*(?:-|–|—|bis|до|по)\s*(\d{1,2})\s*(?:uhr|час|ч(?!\p{L})|год)/iu);if(h&&+h[1]<+h[2]&&+h[2]<24&&!com.t1){com.t1=tt(h[1]);com.t2=tt(h[2])}else if(T.length&&!com.t1){com.t1=T[0].t;com.t2=T[1]&&T[1].t>T[0].t?T[1].t:''}head.push(line);continue}
    if(/:\s*$/.test(line)||/^#/.test(line)){ctx.bd=false;continue}
    if(pin){start(clean(cut(line,T)),line);if(T.length){last.t1=T[0].t;last.t2=T[1]?T[1].t:''}continue}
    if(last&&last.type!=='bday'){const tx=clean(cut(line,T));if(T.length&&last.t1&&last.d1===last.d2&&tx&&!last.lines){last=push({d1:last.d1,d2:last.d2,t1:T[0].t,t2:T[1]?T[1].t:'',title:tx},line);continue}
     if(T.length&&!last.t1&&last.d1===last.d2){last.t1=T[0].t;last.t2=T[1]?T[1].t:''}const r=line.match(RESP);if(r)last.resp=r[1].trim();else if(tx){(last.lines=last.lines||[]).push(line);if(/\?/.test(line))last.maybe=true}if(OFF.test(line))last.type='skip';continue}
    bad.push(line);continue}
  let alt='';if(R.length===2&&R[0][0]===R[0][1]&&/^\s*\(\s*$/.test(line.slice(R[0][0].e,R[1][0].i))){const q=R.pop()[0];alt=p2(q.d)+'.'+p2(q.m)}
  if(R.length===1&&R[0][0]===R[0][1]){const a=R[0][0],m=line.slice(0,a.i).match(/(^|[^\d.:])(\d{1,2})\s*\/\s*$/);if(m&&+m[2]>=1&&+m[2]<=31){alt=p2(a.d)+'.'+p2(a.m);const f={...a,d:+m[2]};if(+m[2]>a.d){f.m--;if(!f.m){f.m=12;if(f.y)f.y--}}D.push({i:m.index+m[1].length,e:a.i});R=[[f,f]]}}
  D.sort((a,b)=>a.i-b.i);s=cut(line,D);const T=times(s),ttl=clean(cut(s,T));
  const wm=R[0]&&(line.slice(0,R[0][0].i).match(new RegExp('('+WD+')[\\s,(]*$','iu'))||line.slice(R[0][1].e).match(new RegExp('^[\\s,(]*('+WD+')(?=[\\s,)]|$)','iu'))),wd=wm?[/^(вос|вс|неді|нд|sonn|so)/i,/^(пон|пн|mon|mo)/i,/^(вто|вів|вт|di)/i,/^(сре|ср|сер|mit|mi)/i,/^(чет|чт|don|do)/i,/^(п.?ят|пт|fr)/i,/^(суб|сб|sam|sa)/i].findIndex(r=>r.test(wm[1])):-1;
  for(const [a,b] of R){let y2=b.y||a.y||yearFor(b.m,b.d),y1=a.y||(b.y?(a.m>b.m?y2-1:y2):yearFor(a.m,a.d));if(!b.y&&(b.m<a.m||b.m===a.m&&b.d<a.d))y2=y1+1;else if(!b.y)y2=y1;
   if(!real(y1,a.m,a.d)||!real(y2,b.m,b.d)){bad.push(line);continue}const d1=iso(y1,a.m,a.d),d2=iso(y2,b.m,b.d);if(d2<d1){bad.push(line);continue}
   push({d1,d2,t1:T[0]?T[0].t:'',t2:T[1]?T[1].t:'',title:ttl},line);last=items[items.length-1];if(star)last.star=true;if(neg){last.type='skip';last.neg=true}if(pend){if(last.title)bad.push(pend);else last.title=clean(pend);pend=''}const q=d1.split('-').map(Number);if(wd>=0&&new Date(q[0],q[1]-1,q[2]).getDay()!==wd)last.wd=true;if(alt){last.alt=alt;last.maybe=true}}
 }
 if(pend)bad.push(pend);
 // «занятий нет», «канікули» рядом с датой в учебном плане значит, что занятия в этот день нет
 if(legend)for(const o of items)if(o.star&&o.type==='book'){o.lines=[...(o.lines||[]),legend];o.leg=true}
 const wdOnly=new RegExp('^[\\s(]*'+WD+'[\\s).,-]*$','iu');for(const o of items)if(wdOnly.test(o.title||''))o.title='';
 const school=SCH.test(head.join(' '));if(school)for(const o of items)if(o.type==='book'&&NO.test([o.line,...(o.lines||[])].join(' ')))o.type='skip';
 for(const o of items){if(o.t2&&o.d1===o.d2&&o.t2<=o.t1)o.t2='';finish(o)}
 return{items,bad,head,school,common:com}}
if(typeof module!=='undefined')module.exports=parseSchedule;
