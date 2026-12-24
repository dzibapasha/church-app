{
// ---------- Языки ----------
const T={
ru:{chtab:'Церковь',weekly:'Каждую неделю',back:'Назад',team:'Операторам',teamS:'План служений и список проверки',teamnote:'Пробный раздел, пока без входа. План с именами хранится только на том устройстве, куда вы его загрузили.',
route:'Маршрут',addr:'Дом молитвы',tel:'Телефон церкви',tg:'Отправить фото и видео',tgS:'Telegram @Kirche_UA, для материалов на церковный компьютер',yt:'YouTube-канал',ytS:'Записи богослужений и праздников',cal:'Добавить в календарь iPhone',calS:'Богослужения появятся в календаре и будут обновляться сами',
planT:'План ближайших служений',noplan:'План на этом устройстве не загружен. Выберите файл, который вам прислал ответственный.',load:'Загрузить план',unload:'Убрать план с устройства',badplan:'Этот файл не похож на план служений.',oldplan:'В загруженном плане нет будущих служений.',lead:'Ведущий',sing:'Пение',usher:'Распорядитель',prog:'Программа',
chkT:'Проверка перед служением',chk:['Микрофоны включены, батареи заряжены','Звук в зале проверен','Песни и слайды открыты на проекторе','Камера и звук трансляции проверены','Телефоны на беззвучном режиме','После служения: запись сохранена, техника выключена'],chkN:'Отметки сбрасываются сами для каждого нового служения.',
editT:'Изменение данных',editN:'Кнопки «Добавить» и «Изменить» видны только в этом режиме. Пока изменения остаются на вашем устройстве.',on:'Включить редактирование',off:'Выключить редактирование',edit:'Изменить',end:'Окончание',
church:'Церковь Beckum',icon:'ЦерковьBeckum',soon:'Скоро',all:'Все события',news:'Объявления',add:'Добавить',events:'События',home:'Главная',bdshort:'Дни рожд.',photo:'Фото',bdays:'Дни рождения',
note:'Пробная версия. Расписание и контакты настоящие, имена в днях рождения и альбомы вымышленные. Ваши изменения видны только на этом устройстве.',ver:'Версия',reset:'Вернуть примеры',sureReset:'Стереть всё моё и вернуть примеры?',evhint:'Нажмите на событие, чтобы увидеть подробности.',bdhint:'Ближайшие сверху. Год рождения указывать не нужно.',
now:'Идёт сейчас',next:'Ближайшее, ',at:'в',join:'Войти на собрание',joinS:'Войти',demo:'Показать напоминание',noev:'Событий пока нет',addev:'Добавить событие',congr:'Не забудьте поздравить',nextbd:'Ближайший день рождения',hi:'Поздравить',nobd:'Добавьте людей, и здесь появится, кого поздравить.',nosoon:'Больше ничего не запланировано.',firstev:'Добавьте первое событие.',firstbd:'Добавьте первого человека.',nonews:'Объявлений нет.',
week:['Каждое воскресенье','Каждый понедельник','Каждый вторник','Каждую среду','Каждый четверг','Каждую пятницу','Каждую субботу'],
albums:'Фото и видео',allalb:'Все альбомы',addph:'Добавить фото или видео',phnote:'В пробной версии файлы остаются только до закрытия приложения и никуда не отправляются.',added:'Добавлено: ',openalb:'Откройте и добавьте свои',phalt:'Фото из альбома',lake:'Крещение на озере',camp:'Летний лагерь',wheat:'Праздник урожая',
f:{event:['Добавить событие','Изменить событие'],news:['Добавить объявление','Изменить объявление'],person:['Добавить день рождения','Изменить день рождения'],title:'Название',rep:'Когда',once:'Один раз',date:'Дата',time:'Время',place:'Место',link:'Ссылка на собрание (https://…)',rem:'Напомнить',head:'Заголовок',text:'Текст',name:'Имя и фамилия',dd:'День',mm:'Месяц'},
rem:{10:'За 10 минут',60:'За 1 час',1440:'За 1 день',no:'Не напоминать'},in:{10:'через 10 минут',60:'через 1 час',1440:'завтра',no:'скоро'},
save:'Сохранить',cancel:'Отмена',del:'Удалить',sure:'Точно удалить?',close:'Закрыть',copy:'Скопировать',hiT:'Поздравить: ',hiL:'Текст можно изменить',hiH:'Скопируйте и вставьте в Signal или другое сообщение.',copied:'Скопировано. Теперь вставьте в сообщение.',sel:'Текст выделен, скопируйте его вручную.',
wish:n=>n+', с днём рождения! Пусть Господь благословит тебя здоровьем, радостью и миром в сердце. Мы рады, что ты с нами!',pnow:'сейчас',starts:'Начало в',inst:'Поставьте на экран телефона',instI:'В Safari нажмите «Поделиться», затем «На экран „Домой“».',instB:'Установить'},
uk:{chtab:'Церква',weekly:'Щотижня',back:'Назад',team:'Операторам',teamS:'План служінь і список перевірки',teamnote:'Пробний розділ, поки без входу. План з іменами зберігається лише на тому пристрої, куди ви його завантажили.',
route:'Маршрут',addr:'Дім молитви',tel:'Телефон церкви',tg:'Надіслати фото та відео',tgS:'Telegram @Kirche_UA, для матеріалів на церковний комп’ютер',yt:'YouTube-канал',ytS:'Записи богослужінь і свят',cal:'Додати в календар iPhone',calS:'Богослужіння з’являться в календарі й оновлюватимуться самі',
planT:'План найближчих служінь',noplan:'План на цьому пристрої не завантажено. Виберіть файл, який вам надіслав відповідальний.',load:'Завантажити план',unload:'Прибрати план із пристрою',badplan:'Цей файл не схожий на план служінь.',oldplan:'У завантаженому плані немає майбутніх служінь.',lead:'Ведучий',sing:'Спів',usher:'Розпорядник',prog:'Програма',
chkT:'Перевірка перед служінням',chk:['Мікрофони ввімкнено, батареї заряджено','Звук у залі перевірено','Пісні та слайди відкрито на проєкторі','Камеру та звук трансляції перевірено','Телефони в беззвучному режимі','Після служіння: запис збережено, техніку вимкнено'],chkN:'Позначки скидаються самі для кожного нового служіння.',
editT:'Зміна даних',editN:'Кнопки «Додати» та «Змінити» видно лише в цьому режимі. Поки зміни залишаються на вашому пристрої.',on:'Увімкнути редагування',off:'Вимкнути редагування',edit:'Змінити',end:'Закінчення',
church:'Церква Beckum',icon:'ЦеркваBeckum',soon:'Незабаром',all:'Усі події',news:'Оголошення',add:'Додати',events:'Події',home:'Головна',bdshort:'Дні нар.',photo:'Фото',bdays:'Дні народження',
note:'Пробна версія. Розклад і контакти справжні, імена в днях народження та альбоми вигадані. Ваші зміни видно лише на цьому пристрої.',ver:'Версія',reset:'Повернути приклади',sureReset:'Стерти все моє й повернути приклади?',evhint:'Натисніть на подію, щоб побачити подробиці.',bdhint:'Найближчі зверху. Рік народження вказувати не потрібно.',
now:'Триває зараз',next:'Найближче, ',at:'о',join:'Увійти на зібрання',joinS:'Увійти',demo:'Показати нагадування',noev:'Подій поки немає',addev:'Додати подію',congr:'Не забудьте привітати',nextbd:'Найближчий день народження',hi:'Привітати',nobd:'Додайте людей, і тут з’явиться, кого привітати.',nosoon:'Більше нічого не заплановано.',firstev:'Додайте першу подію.',firstbd:'Додайте першу людину.',nonews:'Оголошень немає.',
week:['Щонеділі','Щопонеділка','Щовівторка','Щосереди','Щочетверга','Щоп’ятниці','Щосуботи'],
albums:'Фото та відео',allalb:'Усі альбоми',addph:'Додати фото або відео',phnote:'У пробній версії файли залишаються лише до закриття застосунку й нікуди не надсилаються.',added:'Додано: ',openalb:'Відкрийте й додайте свої',phalt:'Фото з альбому',lake:'Хрещення на озері',camp:'Літній табір',wheat:'Свято врожаю',
f:{event:['Додати подію','Змінити подію'],news:['Додати оголошення','Змінити оголошення'],person:['Додати день народження','Змінити день народження'],title:'Назва',rep:'Коли',once:'Один раз',date:'Дата',time:'Час',place:'Місце',link:'Посилання на зібрання (https://…)',rem:'Нагадати',head:'Заголовок',text:'Текст',name:'Ім’я та прізвище',dd:'День',mm:'Місяць'},
rem:{10:'За 10 хвилин',60:'За 1 годину',1440:'За 1 день',no:'Не нагадувати'},in:{10:'через 10 хвилин',60:'через 1 годину',1440:'завтра',no:'незабаром'},
save:'Зберегти',cancel:'Скасувати',del:'Видалити',sure:'Точно видалити?',close:'Закрити',copy:'Скопіювати',hiT:'Привітати: ',hiL:'Текст можна змінити',hiH:'Скопіюйте та вставте в Signal або інше повідомлення.',copied:'Скопійовано. Тепер вставте в повідомлення.',sel:'Текст виділено, скопіюйте його вручну.',
wish:n=>n+', з днем народження! Нехай Господь благословить тебе здоров’ям, радістю та миром у серці. Ми раді, що ти з нами!',pnow:'зараз',starts:'Початок о',inst:'Додайте на екран телефона',instI:'У Safari натисніть «Поділитися», потім «На початковий екран».',instB:'Встановити'},
de:{chtab:'Kirche',weekly:'Jede Woche',back:'Zurück',team:'Für die Technik',teamS:'Gottesdienstplan und Checkliste',teamnote:'Testbereich, noch ohne Anmeldung. Der Plan mit Namen liegt nur auf dem Gerät, auf das Sie ihn geladen haben.',
route:'Route',addr:'Gebetshaus',tel:'Telefon der Kirche',tg:'Fotos und Videos senden',tgS:'Telegram @Kirche_UA, für Material auf den Kirchen-PC',yt:'YouTube-Kanal',ytS:'Aufnahmen von Gottesdiensten und Festen',cal:'Zum iPhone-Kalender hinzufügen',calS:'Gottesdienste erscheinen im Kalender und aktualisieren sich selbst',
planT:'Plan der nächsten Gottesdienste',noplan:'Auf diesem Gerät ist kein Plan geladen. Wählen Sie die Datei, die Ihnen der Verantwortliche geschickt hat.',load:'Plan laden',unload:'Plan vom Gerät entfernen',badplan:'Diese Datei sieht nicht wie ein Gottesdienstplan aus.',oldplan:'Der geladene Plan enthält keine kommenden Gottesdienste.',lead:'Leitung',sing:'Gesang',usher:'Ordner',prog:'Programm',
chkT:'Prüfung vor dem Gottesdienst',chk:['Mikrofone an, Batterien geladen','Ton im Saal geprüft','Lieder und Folien am Beamer geöffnet','Kamera und Ton der Übertragung geprüft','Telefone stumm geschaltet','Danach: Aufnahme gespeichert, Technik ausgeschaltet'],chkN:'Die Häkchen werden für jeden neuen Gottesdienst zurückgesetzt.',
editT:'Daten ändern',editN:'„Hinzufügen“ und „Ändern“ sind nur in diesem Modus sichtbar. Änderungen bleiben vorerst auf Ihrem Gerät.',on:'Bearbeiten einschalten',off:'Bearbeiten ausschalten',edit:'Ändern',end:'Ende',
church:'Kirche Beckum',icon:'Kirche Beckum',soon:'Demnächst',all:'Alle Termine',news:'Ankündigungen',add:'Hinzufügen',events:'Termine',home:'Start',bdshort:'Geburtst.',photo:'Fotos',bdays:'Geburtstage',
note:'Testversion. Zeiten und Kontakte sind echt, die Namen bei den Geburtstagen und die Alben sind erfunden. Ihre Änderungen sind nur auf diesem Gerät sichtbar.',ver:'Version',reset:'Beispiele wiederherstellen',sureReset:'Alles Eigene löschen und Beispiele laden?',evhint:'Für Einzelheiten auf einen Termin tippen.',bdhint:'Die nächsten stehen oben. Das Geburtsjahr ist nicht nötig.',
now:'Läuft gerade',next:'Als Nächstes, ',at:'um',join:'Am Treffen teilnehmen',joinS:'Beitreten',demo:'Erinnerung zeigen',noev:'Noch keine Termine',addev:'Termin hinzufügen',congr:'Gratulieren nicht vergessen',nextbd:'Nächster Geburtstag',hi:'Gratulieren',nobd:'Fügen Sie Personen hinzu, dann steht hier, wem Sie gratulieren können.',nosoon:'Sonst ist nichts geplant.',firstev:'Fügen Sie den ersten Termin hinzu.',firstbd:'Fügen Sie die erste Person hinzu.',nonews:'Keine Ankündigungen.',
week:['Jeden Sonntag','Jeden Montag','Jeden Dienstag','Jeden Mittwoch','Jeden Donnerstag','Jeden Freitag','Jeden Samstag'],
albums:'Fotos und Videos',allalb:'Alle Alben',addph:'Foto oder Video hinzufügen',phnote:'In der Testversion bleiben Dateien nur bis zum Schließen der App erhalten und werden nirgendwohin gesendet.',added:'Hinzugefügt: ',openalb:'Öffnen und eigene hinzufügen',phalt:'Foto aus dem Album',lake:'Taufe am See',camp:'Sommerlager',wheat:'Erntedankfest',
f:{event:['Termin hinzufügen','Termin ändern'],news:['Ankündigung hinzufügen','Ankündigung ändern'],person:['Geburtstag hinzufügen','Geburtstag ändern'],title:'Titel',rep:'Wann',once:'Einmalig',date:'Datum',time:'Uhrzeit',place:'Ort',link:'Link zum Treffen (https://…)',rem:'Erinnern',head:'Überschrift',text:'Text',name:'Vor- und Nachname',dd:'Tag',mm:'Monat'},
rem:{10:'10 Minuten vorher',60:'1 Stunde vorher',1440:'1 Tag vorher',no:'Nicht erinnern'},in:{10:'in 10 Minuten',60:'in 1 Stunde',1440:'morgen',no:'demnächst'},
save:'Speichern',cancel:'Abbrechen',del:'Löschen',sure:'Wirklich löschen?',close:'Schließen',copy:'Kopieren',hiT:'Gratulieren: ',hiL:'Der Text kann geändert werden',hiH:'Kopieren und in Signal oder eine andere Nachricht einfügen.',copied:'Kopiert. Jetzt in die Nachricht einfügen.',sel:'Text ist markiert, bitte von Hand kopieren.',
wish:n=>n+', alles Gute zum Geburtstag! Der Herr segne dich mit Gesundheit, Freude und Frieden im Herzen. Schön, dass du bei uns bist!',pnow:'jetzt',starts:'Beginn um',inst:'Zum Startbildschirm hinzufügen',instI:'In Safari auf „Teilen“ tippen, dann auf „Zum Home-Bildschirm“.',instB:'Installieren'}};
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=get('church-lang')||(navigator.language||'').slice(0,2);if(!T[lang])lang='ru';let t=T[lang];
const tx=v=>v&&typeof v==='object'?v[lang]||v.ru||'':v??'',all=(ru,uk,de)=>({ru,uk,de}),loc=(d,o)=>d.toLocaleDateString(lang,o);

// ---------- Данные ----------
const KEY='church-beckum-2',DAY=864e5,p2=n=>String(n).padStart(2,'0'),day0=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()),plus=n=>{const d=day0(new Date());d.setDate(d.getDate()+n);return d};
const iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const gap=d=>Math.round((day0(d)-plus(0))/DAY),when=n=>new Intl.RelativeTimeFormat(lang,{numeric:'auto'}).format(n,'day');
const ADDR='Am Lippbach 1A, 59269 Beckum',MAP='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ADDR);
const seed=()=>({event:SCHEDULE.map(e=>({link:'',...e})),
news:[{id:'n1',title:all('Отмена и перенос богослужений','Скасування та зміна часу богослужінь','Ausfall und Terminänderungen'),text:all('Если богослужение отменят или перенесут, всем участникам сообщат в Signal.','У разі скасування або зміни часу богослужінь усі учасники будуть проінформовані у Signal.','Fällt ein Gottesdienst aus oder ändert sich die Uhrzeit, werden alle Teilnehmer über Signal informiert.'),ts:+new Date(2026,11,24)}],
person:[['Анна Миллер','Анна Міллер','Anna Miller',0],['Виктор Браун','Віктор Браун','Viktor Braun',1],['Марина Вебер','Марина Вебер','Marina Weber',6],['Давид Кох','Давид Кох','David Koch',19],['Елена Фишер','Олена Фішер','Elena Fischer',48],['Пётр Шмидт','Петро Шмідт','Peter Schmidt',97]].map(([a,b,c,n],i)=>({id:'p'+i,name:all(a,b,c),md:iso(plus(n)).slice(5)}))});
let S=seed();try{const j=JSON.parse(get(KEY));if(j&&j.event&&j.news&&j.person)S=j}catch{}
const save=()=>{put(KEY,JSON.stringify(S));draw()};
const endOf=e=>{const x=new Date(e.at);if(e.end){const [h,m]=e.end.split(':').map(Number);x.setHours(h,m);if(x>e.at)return x}return new Date(+e.at+72e5)};
const start=e=>{const [h,m]=e.time.split(':').map(Number),n=new Date(),over=d=>endOf({...e,at:d})<n,ymd=s=>{const [y,mo,da]=s.split('-').map(Number);return new Date(y,mo-1,da)};
 if(e.rep===''){const d=ymd(e.date);d.setHours(h,m);return over(d)?null:d}
 let b=plus(0);if(e.from&&ymd(e.from)>b)b=ymd(e.from);
 const d=new Date(b);d.setDate(d.getDate()+(+e.rep-d.getDay()+7)%7);d.setHours(h,m);if(over(d))d.setDate(d.getDate()+7);return d};
const list=()=>S.event.filter(e=>e.kind!=='g').map(e=>({...e,at:start(e)})).filter(e=>e.at).sort((a,b)=>a.at-b.at);
const bday=p=>{const [m,d]=p.md.split('-').map(Number),n=plus(0);let x=new Date(n.getFullYear(),m-1,d);if(x<n)x=new Date(n.getFullYear()+1,m-1,d);return{...p,at:x,n:gap(x)}};
const folks=()=>S.person.map(bday).sort((a,b)=>a.at-b.at),url=u=>/^https:\/\//i.test(u||'')?u:'';

// ---------- Экран ----------
const cap=s=>s[0].toUpperCase()+s.slice(1),box=d=>`<span class="d"><b>${d.getDate()}</b>${loc(d,{month:'short'}).replace('.','')}</span>`;
const tm=e=>esc(e.time)+(e.end?'–'+esc(e.end):'');
const evRow=e=>`<div class="row"><button data-ed="event:${esc(e.id)}">${box(e.at)}<span class="g2"><h3>${esc(tx(e.title))}</h3><span class="s">${e.rep!==''?t.week[+e.rep]:cap(loc(e.at,{weekday:'long'}))} ${t.at} ${tm(e)}${tx(e.place)?', '+esc(tx(e.place)):''}</span></span></button>${url(e.link)?`<a class="link" target="_blank" rel="noopener" href="${esc(e.link)}">${t.joinS}</a>`:''}</div>`;
const pRow=p=>`<div class="row"><button data-ed="person:${esc(p.id)}">${box(p.at)}<span class="g2"><h3>${esc(tx(p.name))}</h3><span class="s">${when(p.n)}</span></span></button>${p.n<2?`<button class="b go" data-hi="${esc(p.id)}">${t.hi}</button>`:''}</div>`;
const scene={lake:'<path fill="#8cc4e8" d="M0 0h260v170H0z"/><path fill="#4c86ad" d="M0 82l60-40 50 34 60-48 90 54v20H0z"/><path fill="#1f649c" d="M0 96h260v74H0z"/><path stroke="#bfe0f5" stroke-width="4" d="M30 120h60M120 136h80M60 152h50"/><circle cx="205" cy="34" r="15" fill="#fff3d6"/>',
camp:'<path fill="#f7b98a" d="M0 0h260v170H0z"/><path fill="#2f6b4f" d="M0 110l24-50 22 44 24-60 26 62 30-48 28 46 30-60 26 56 24-40 26 44v66H0z"/><path fill="#1d4a37" d="M0 128h260v42H0z"/><path fill="#fff" d="M60 146l36-56 36 56z"/><path fill="#c9401c" d="M96 90l36 56h-22z"/><path fill="#17508f" d="M150 148l28-42 28 42z"/>',
wheat:'<path fill="#5b9bd0" d="M0 0h260v170H0z"/><path fill="#f0b23c" d="M0 92q130-30 260 0v78H0z"/><path fill="#d48f1d" d="M0 126q130-26 260 0v44H0z"/><circle cx="54" cy="40" r="18" fill="#fff0c2"/><g fill="#a8371a"><circle cx="112" cy="138" r="13"/><circle cx="136" cy="142" r="13"/></g><circle cx="158" cy="136" r="15" fill="#e8762c"/>'};
const pic=k=>`<svg viewBox="0 0 260 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${scene[k]}</svg>`;
const albums=['lake','camp','wheat'].map(k=>({k,f:[]}));let alb=null;
const drawPh=()=>{const a=albums[alb];$('pw').innerHTML=a?`<button class="link" data-al="">${t.allalb}</button><div class="hd"><h1>${t[a.k]}</h1></div><label class="b go" for="file" style="margin:8px 0">${t.addph}</label><input id="file" type="file" accept="image/*,video/*" multiple style="position:absolute;opacity:0;width:1px;height:1px;min-height:0;padding:0"><p class="s">${t.phnote}</p><div class="ph">${a.f.map(f=>f.v?`<video controls playsinline src="${f.u}"></video>`:`<a href="${f.u}" data-big="${f.u}"><img alt="${t.phalt}" src="${f.u}"></a>`).join('')}${pic(a.k)}</div>`
:`<h1>${t.albums}</h1><div class="al">${albums.map((a,i)=>`<button data-al="${i}">${pic(a.k)}<h3>${t[a.k]}</h3><span class="s">${a.f.length?t.added+a.f.length:t.openalb}</span></button>`).join('')}</div>`};
function draw(){const L=list(),e=L[0],P=folks(),B=P.filter(p=>p.n<2);
 if(e){const now=e.at<=new Date();$('next').innerHTML=`<p>${now?t.now:t.next+when(gap(e.at))}</p><h1>${esc(tx(e.title))}</h1><p>${cap(loc(e.at,{weekday:'long',day:'numeric',month:'long'}))}, ${t.at} ${tm(e)}<br>${esc(tx(e.place)||ADDR)}</p><div class="acts">${url(e.link)?`<a class="b go" target="_blank" rel="noopener" href="${esc(e.link)}">${t.join}</a>`:`<a class="b go" target="_blank" rel="noopener" href="${MAP}">${t.route}</a>`}<button class="b" id="demo">${t.demo}</button></div>`}
 else $('next').innerHTML=`<h1>${t.noev}</h1><div class="acts"><button class="b go" data-add="event">${t.addev}</button></div>`;
 $('hb').innerHTML=B.length?`<h2>${t.congr}</h2>`+B.map(pRow).join(''):P[0]?`<h2>${t.nextbd}</h2>${pRow(P[0])}`:`<h2>${t.bdays}</h2><p class="s">${t.nobd}</p>`;
 $('soon').innerHTML=L.slice(1,4).map(evRow).join('')||`<p class="s">${t.nosoon}</p>`;
 $('evs').innerHTML=L.map(evRow).join('')||`<p>${t.firstev}</p>`;$('wk').innerHTML=S.event.filter(e=>e.kind==='g').sort((a,b)=>(+a.rep+6)%7-(+b.rep+6)%7||(a.time<b.time?-1:1)).map(e=>`<div class="row"><button data-ed="event:${esc(e.id)}"><span class="g2"><h3>${esc(tx(e.title))}</h3><span class="s">${t.week[+e.rep]||''} ${t.at} ${tm(e)}${tx(e.place)?', '+esc(tx(e.place)):''}</span></span></button></div>`).join('');$('ppl').innerHTML=P.map(pRow).join('')||`<p>${t.firstbd}</p>`;
 $('news').innerHTML=[...S.news].sort((a,b)=>b.ts-a.ts).map(n=>`<div class="row"><button ${ed?`data-ed="news:${esc(n.id)}"`:'disabled style="cursor:default"'}><span class="g2"><h3>${esc(tx(n.title))}</h3><p>${esc(tx(n.text))}</p><span class="s">${loc(new Date(n.ts),{day:'numeric',month:'long'})}</span></span></button></div>`).join('')||`<p class="s">${t.nonews}</p>`}
// ---------- Церковь и операторы ----------
const ic={pin:'M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',tel:'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z',tg:'M21 4L3 11l6 2 2 6 3-4 5 4zM9 13l12-9',yt:'M3 6h18v12H3zM10 9l5 3-5 3z',cal:'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4M12 13v5M9.500 15.500h5',team:'M4 6h10v9H4zM14 9l6-3v9l-6-3M6 20h6'};
const ct=(i,h,a,b)=>`<a class="ct" href="${h}"${h[0]==='h'?' target="_blank" rel="noopener"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ic[i]}"/></svg><span><b>${a}</b><span class="s">${b}</span></span></a>`;
const calUrl=()=>'webcal://'+location.host+location.pathname.replace(/[^/]*$/,'')+'calendar-'+lang+'.ics';
const PK='church-plan-1';let plan=null;const okPlan=p=>p&&p.type==='church-plan'&&Array.isArray(p.services)&&p.services.every(x=>x&&/^\d{4}-\d\d-\d\d$/.test(x.date)&&/^\d\d:\d\d$/.test(x.time)&&Array.isArray(x.program));
try{const p=JSON.parse(get(PK));if(okPlan(p))plan=p}catch{}
const planAt=x=>{const [y,m,d]=x.date.split('-').map(Number),[h,i]=x.time.split(':').map(Number);return new Date(y,m-1,d,h,i)};
function drawTeam(msg){const up=plan?plan.services.filter(x=>+planAt(x)+72e5>Date.now()):[],e=list()[0],ck=e?'church-chk-'+iso(e.at)+e.time:'',done=(get(ck)||'').split(',');
 $('ch1').textContent=t.church;$('cts').innerHTML=ct('pin',MAP,t.addr,ADDR)+ct('cal',calUrl(),t.cal,t.calS)+ct('yt','https://www.youtube.com/@echbkbeckum218',t.yt,t.ytS)+ct('tg','https://t.me/Kirche_UA',t.tg,t.tgS)+ct('tel','tel:+380770050104',t.tel,'+380 77 005 01 04')+ct('team','#team',t.team,t.teamS);
 $('plan').innerHTML=`<h2 style="margin-bottom:8px">${t.planT}</h2>`+(up.map(x=>`<div class="pl"><h3>${esc(tx(x.title))}</h3><p class="s">${cap(loc(planAt(x),{weekday:'long',day:'numeric',month:'long'}))}, ${t.at} ${esc(x.time)}</p><dl>${[['lead',x.lead],['sing',x.sing],['usher',x.usher]].filter(r=>r[1]).map(([k,v])=>`<dt>${t[k]}</dt><dd>${esc(v)}</dd>`).join('')}${x.program.length?`<dt>${t.prog}</dt><dd>${x.program.map(q=>esc(tx(q))).join('<br>')}</dd>`:''}</dl></div>`).join('')||`<p>${plan?t.oldplan:t.noplan}</p>`)+`<p role="status" class="s">${msg||''}</p><div class="acts"><label class="b go" for="pf" style="margin:0">${t.load}</label><input id="pf" type="file" accept=".json,application/json,text/plain" style="position:absolute;opacity:0;width:1px;height:1px;min-height:0;padding:0">${plan?`<button class="b" id="unplan">${t.unload}</button>`:''}</div>`;
 $('chk').innerHTML=`<h2 style="margin-bottom:8px">${t.chkT}</h2>`+(e?`<p class="s" style="margin-bottom:8px">${esc(tx(e.title))}, ${loc(e.at,{day:'numeric',month:'long'})}</p>`:'')+t.chk.map((c,i)=>`<label class="ck"><input type="checkbox" id="ck${i}" data-ck="${ck}"${done.includes(String(i))?' checked':''}><span>${c}</span></label>`).join('')+`<p class="s" style="margin-top:8px">${t.chkN}</p>`;
 $('edit').textContent=ed?t.off:t.on}
let ed=get('church-edit')==='1';const setEd=v=>{ed=v;put('church-edit',v?'1':'0');document.body.classList.toggle('ed',v);draw();drawTeam()};
document.addEventListener('change',async ev=>{const x=ev.target;if(x.dataset.ck)put(x.dataset.ck,[...document.querySelectorAll('[data-ck]')].map((c,i)=>c.checked?i:'').filter(v=>v!=='').join(','));
 if(x.id==='pf'&&x.files[0]){let p=null;try{p=JSON.parse(await x.files[0].text())}catch{}if(okPlan(p)){plan=p;put(PK,JSON.stringify(p));drawTeam()}else drawTeam(t.badplan)}});
function info(id){const e=S.event.find(x=>x.id===id);if(!e)return;const at=start(e);
 $('frm').innerHTML=`<h2>${esc(tx(e.title))}</h2><p style="margin-top:8px">${e.kind==='g'?t.week[+e.rep]:cap(loc(at,{weekday:'long',day:'numeric',month:'long'}))} ${t.at} ${tm(e)}</p>${tx(e.place)?`<p>${esc(tx(e.place))}</p>`:''}<p class="s">${ADDR}</p><div class="acts">${url(e.link)?`<a class="b go" target="_blank" rel="noopener" href="${esc(e.link)}">${t.join}</a>`:''}<a class="b${url(e.link)?'':' go'}" target="_blank" rel="noopener" href="${MAP}">${t.route}</a>${ed?`<button type="button" class="b" data-form="event:${esc(id)}">${t.edit}</button>`:''}<button type="button" class="b" data-x>${t.close}</button></div>`;if(!$('dlg').open)$('dlg').showModal()}
let inst=null;const drawInst=()=>{const b=$('inst');b.hidden=!inst;if(inst)b.innerHTML=`<h2>${t.inst}</h2>`+(inst==='ios'?`<p>${t.instI}</p>`:`<div class="acts"><button class="b go" data-ins>${t.instB}</button></div>`)};
function setLang(l){lang=l;t=T[l];put('church-lang',l);document.documentElement.lang=l;document.title=$('cname').textContent=t.church;$('apptitle').content=t.icon;
 for(const e of document.querySelectorAll('[data-t]'))e.textContent=t[e.dataset.t];for(const b of document.querySelectorAll('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang===l);
 $('reset').textContent=t.reset;delete $('reset').dataset.sure;$('push').hidden=true;draw();drawPh();drawTeam();drawInst()}

// ---------- Формы ----------
let cur=null;const F={
event:[['title','title','text',1],['rep','rep','sel',0,()=>[['',t.f.once],...[1,2,3,4,5,6,0].map(i=>[String(i),t.week[i]])]],['date','date','date',1],['time','time','time',1],['place','place','text'],['end','end','time'],['link','link','url'],['rem','rem','sel',0,()=>['10','60','1440','no'].map(k=>[k,t.rem[k]])]],
news:[['title','head','text',1],['text','text','area']],
person:[['name','name','text',1],['dd','dd','sel',0,()=>Array.from({length:31},(_,i)=>[p2(i+1),i+1])],['mm','mm','sel',0,()=>Array.from({length:12},(_,i)=>[p2(i+1),new Date(2024,i,1).toLocaleDateString(lang,{month:'long'})])]]};
const D={event:()=>({rep:'',date:iso(plus(7)),time:'10:00',rem:'60'}),news:()=>({}),person:()=>({dd:'01',mm:'01'})};
function form(k,id){const o=id&&S[k].find(x=>x.id===id),v={...D[k](),...o};cur={k,id};if(k==='person'&&o)[v.mm,v.dd]=o.md.split('-');
 $('frm').innerHTML=`<h2>${t.f[k][id?1:0]}</h2>`+F[k].map(([n,l,ty,r,op])=>{const x=tx(v[n]);return`<label id="l-${n}">${t.f[l]}${ty==='sel'?`<select id="f-${n}" name="${n}">${op().map(([a,b])=>`<option value="${a}"${a===x?' selected':''}>${b}</option>`).join('')}</select>`:ty==='area'?`<textarea id="f-${n}" name="${n}">${esc(x)}</textarea>`:`<input id="f-${n}" name="${n}" type="${ty}" ${r?'required':''} value="${esc(x)}"${ty==='url'?' pattern="https://.+"':''}>`}</label>`}).join('')+`<div class="acts"><button class="b go">${t.save}</button><button type="button" class="b" data-x>${t.cancel}</button>${id?`<button type="button" class="b del" data-del>${t.del}</button>`:''}</div>`;
 sync();if(!$('dlg').open)$('dlg').showModal()}
const sync=()=>{const r=$('f-rep');if(r){$('l-date').hidden=r.value!=='';$('f-date').disabled=r.value!==''}};
$('frm').addEventListener('change',sync);
$('frm').addEventListener('submit',ev=>{ev.preventDefault();if(!cur||!F[cur.k])return;const v=Object.fromEntries(new FormData($('frm'))),{k,id}=cur;
 if(k==='person'){v.md=v.mm+'-'+p2(Math.min(+v.dd,new Date(2024,+v.mm,0).getDate()));delete v.dd;delete v.mm}
 const o=id&&S[k].find(x=>x.id===id);
 // переводы на других языках остаются, меняется только текущий язык
 if(o){for(const n in v)if(o[n]&&typeof o[n]==='object')v[n]=v[n]===tx(o[n])?o[n]:{...o[n],[lang]:v[n]};Object.assign(o,v)}else S[k].push({id:uid(),ts:Date.now(),...v});
 $('dlg').close();save()});
$('dlg').addEventListener('close',()=>cur=null);
function greet(id){const p=S.person.find(x=>x.id===id);if(!p)return;
 $('frm').innerHTML=`<h2>${t.hiT}${esc(tx(p.name))}</h2><label>${t.hiL}<textarea id="f-hi">${esc(t.wish(tx(p.name).split(' ')[0]))}</textarea></label><p class="s" id="cp" role="status" style="margin-top:8px">${t.hiH}</p><div class="acts"><button type="button" class="b go" data-copy>${t.copy}</button><button type="button" class="b" data-x>${t.close}</button></div>`;$('dlg').showModal()}
let pt;function push(){const e=list()[0];if(!e)return;
 $('push').innerHTML=`<div class="s"><span>${t.church}, ${t.pnow}</span><button data-px>${t.close}</button></div><h3>${esc(tx(e.title))} ${t.in[e.rem]||t.in.no}</h3><p>${t.starts} ${esc(e.time)}</p>${url(e.link)?`<a class="link" style="color:#17508f" target="_blank" rel="noopener" href="${esc(e.link)}">${t.join}</a>`:`<a class="link" style="color:#17508f" target="_blank" rel="noopener" href="${MAP}">${t.route}</a>`}`;$('push').hidden=false;clearTimeout(pt);pt=setTimeout(()=>$('push').hidden=true,9000)}
document.addEventListener('click',ev=>{const b=ev.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.lang)setLang(d.lang);else if(b.id==='demo')push();else if('px'in d)$('push').hidden=true;
 else if(b.id==='reset'){if(d.sure){delete d.sure;b.textContent=t.reset;S=seed();save()}else{d.sure=1;b.textContent=t.sureReset}}
 else if(d.add)form(d.add);else if(d.ed){const i=d.ed.indexOf(':'),k=d.ed.slice(0,i),id=d.ed.slice(i+1);if(k==='event')info(id);else if(ed)form(k,id);else if(k==='person')greet(id)}
 else if(d.form)form('event',d.form.slice(6));else if(b.id==='edit')setEd(!ed);else if(b.id==='unplan'){plan=null;try{localStorage.removeItem(PK)}catch{}drawTeam()}
 else if(d.hi)greet(d.hi);else if('x'in d)$('dlg').close();
 else if('del'in d){if(d.sure){const{k,id}=cur;S[k]=S[k].filter(x=>x.id!==id);$('dlg').close();save()}else{d.sure=1;b.textContent=t.sure}}
 else if('copy'in d){const x=$('f-hi'),ok=m=>$('cp').textContent=m,no=()=>{x.select();ok(t.sel)};navigator.clipboard?navigator.clipboard.writeText(x.value).then(()=>ok(t.copied),no):no()}
 else if('al'in d){alb=d.al===''?null:+d.al;drawPh();$('main').scrollTop=0}
 else if(d.big){ev.preventDefault();$('frm').innerHTML=`<img alt="${t.phalt}" style="width:100%;border-radius:12px" src="${d.big}"><div class="acts"><button type="button" class="b" data-x>${t.close}</button></div>`;$('dlg').showModal()}
 else if('ins'in d&&inst){inst.prompt();inst=null;drawInst()}});
$('pw').addEventListener('change',ev=>{if(ev.target.id!=='file')return;for(const f of ev.target.files)albums[alb].f.unshift({u:URL.createObjectURL(f),v:f.type.startsWith('video')});drawPh()});
const route=()=>{const h=location.hash.slice(1),v=['home','events','people','photos','church','team'].includes(h)?h:'home';for(const s of document.querySelectorAll('main>section'))s.hidden=s.id!==v;for(const a of document.querySelectorAll('nav a'))a.hash==='#'+(v==='team'?'church':v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');$('main').scrollTop=0};
addEventListener('hashchange',route);

// ---------- Установка и обновления ----------
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),app=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(ios&&!app)inst='ios';
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;drawInst()});
document.body.classList.toggle('ed',ed);setLang(lang);route();setInterval(draw,60000);
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
