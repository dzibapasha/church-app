// Собирает файлы календаря для подписки: node tools/calendar.js
const fs=require('fs'),path=require('path'),S=require('../schedule.js').filter(e=>e.kind==='s');
const BY=['SU','MO','TU','WE','TH','FR','SA'],N={ru:'Церковь Beckum',uk:'Церква Beckum',de:'Kirche Beckum'};
const esc=s=>s.replace(/([,;\\])/g,'\\$1'),stamp=(d,t)=>d.replace(/-/g,'')+'T'+t.replace(':','')+'00',later=t=>{const[h,m]=t.split(':');return String(+h+2).padStart(2,'0')+':'+m};
const fold=l=>{let o='',n=0;for(const c of l){const b=Buffer.byteLength(c);if(n+b>73){o+='\r\n ';n=1}o+=c;n+=b}return o};
for(const l of['ru','uk','de']){const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Kirche Beckum//church-app//DE','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:'+N[l],'X-WR-TIMEZONE:Europe/Berlin','REFRESH-INTERVAL;VALUE=DURATION:PT6H','X-PUBLISHED-TTL:PT6H',
'BEGIN:VTIMEZONE','TZID:Europe/Berlin','BEGIN:DAYLIGHT','TZOFFSETFROM:+0100','TZOFFSETTO:+0200','TZNAME:CEST','DTSTART:19700329T020000','RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU','END:DAYLIGHT','BEGIN:STANDARD','TZOFFSETFROM:+0200','TZOFFSETTO:+0100','TZNAME:CET','DTSTART:19701025T030000','RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU','END:STANDARD','END:VTIMEZONE'];
for(const e of S){const d=e.date||e.from;L.push('BEGIN:VEVENT','UID:'+e.id+'@kirche-beckum.church-app','DTSTAMP:20261224T000000Z','DTSTART;TZID=Europe/Berlin:'+stamp(d,e.time),'DTEND;TZID=Europe/Berlin:'+stamp(d,e.end||later(e.time)));
if(e.rep!==''){L.push('RRULE:FREQ=WEEKLY;BYDAY='+BY[+e.rep]);for(const x of e.skip||[])if(x>=d)L.push('EXDATE;TZID=Europe/Berlin:'+stamp(x,e.time))}L.push('SUMMARY:'+esc(e.title[l]),'LOCATION:'+esc('Am Lippbach 1A, 59269 Beckum'),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+esc(e.title[l]),'TRIGGER:-PT1H','END:VALARM','END:VEVENT')}
L.push('END:VCALENDAR');fs.writeFileSync(path.join(__dirname,'..','calendar-'+l+'.ics'),L.map(fold).join('\r\n')+'\r\n')}
