{
// ---------- Языки ----------
const T={
ru:{signT:'Вход для своих',signN:'После входа видны объявления, дни рождения и закрытые ссылки на собрания.',sign:'Войти',codeL:'Код приглашения',nameL:'Ваше имя и фамилия',codeH:'Код даёт администратор церкви. Ваше имя видят только администраторы. Данные хранятся на сервере в Германии.',iosFirst:'Сначала установите приложение на экран и вводите код уже там: код из Safari в приложение не перейдёт.',
hello:'Вы вошли: ',leave:'Выйти',sureLeave:'Точно выйти? Понадобится новый код',lastAdm:'Вы единственный администратор. Сначала назначьте ещё одного.',users:'Люди и приглашения',usersS:'Кто вошёл, роли и коды приглашений',needlog:'Видно после входа. Откройте вкладку «Церковь».',
role:{member:'Член церкви',operator:'Оператор',editor:'Редактор',admin:'Администратор'},roleN:'Член церкви видит общее. Оператор видит ещё план служений. Редактор меняет данные. Администратор управляет людьми.',invT:'Новое приглашение',invRole:'Роль',invUses:'На сколько человек',invGo:'Создать код',invOk:'Код действует 14 дней:',invOne:'Для редактора и администратора код всегда на одного человека.',invMsg:c=>'Церковь Beckum. Установите приложение: '+APP+' Затем откройте вкладку «Церковь», нажмите «Войти» и введите код: '+c,remove:'Убрать',
e:{bad:'Код не подошёл или уже использован.',many:'Слишком много попыток. Попробуйте через час.',name:'Впишите имя.',login:'Не удалось войти. Попробуйте ещё раз.',off:'Вход ещё не включён в настройках базы.',net:'Не получилось. Проверьте интернет и попробуйте ещё раз.',right:'У вас нет прав на это изменение.'},wait:'Подождите…',kind:'Раздел',kinds:['Богослужение или событие','Занятие недели'],
chtab:'Церковь',weekly:'Каждую неделю',back:'Назад',team:'Операторам',teamS:'План служений и список проверки',teamnote:'Имена и план видят только операторы, редакторы и администраторы.',
route:'Маршрут',addr:'Дом молитвы',tel:'Телефон церкви',tg:'Отправить фото и видео',tgS:'Telegram @Kirche_UA, для материалов на церковный компьютер',yt:'YouTube-канал',ytS:'Записи богослужений и праздников',cal:'Добавить в календарь iPhone',calS:'Богослужения с напоминанием за час',
planT:'План ближайших служений',noplan:'План ближайших служений ещё не внесён.',lead:'Ведущий',sing:'Пение',usher:'Распорядитель',prog:'Программа',
chkT:'Проверка перед служением',chk:['Микрофоны включены, батареи заряжены','Звук в зале проверен','Песни и слайды открыты на проекторе','Камера и звук трансляции проверены','Телефоны на беззвучном режиме','После служения: запись сохранена, техника выключена'],chkN:'Отметки сбрасываются сами для каждого нового служения.',
editT:'Изменение данных',editN:'Кнопки «Добавить» и «Изменить» видны только в этом режиме. Изменения сразу увидят все.',on:'Включить редактирование',off:'Выключить редактирование',edit:'Изменить',end:'Окончание',
church:'Церковь Beckum',icon:'ЦерковьBeckum',soon:'Скоро',all:'Все события',news:'Объявления',add:'Добавить',events:'События',home:'Главная',bdshort:'Дни рожд.',photo:'Фото',bdays:'Дни рождения',
note:'Пробная версия. Альбомы пока вымышленные, фото в них не сохраняются.',ver:'Версия',evhint:'Нажмите на событие, чтобы увидеть подробности.',bdhint:'Ближайшие сверху. Год рождения указывать не нужно.',
now:'Идёт сейчас',next:'Ближайшее, ',at:'в',join:'Войти на собрание',joinS:'Войти',demo:'Показать напоминание',noev:'Событий пока нет',addev:'Добавить событие',congr:'Не забудьте поздравить',nextbd:'Ближайший день рождения',hi:'Поздравить',nobd:'Дни рождения ещё не внесены.',nosoon:'Больше ничего не запланировано.',firstev:'Добавьте первое событие.',firstbd:'Дни рождения ещё не внесены.',nonews:'Объявлений нет.',
week:['Каждое воскресенье','Каждый понедельник','Каждый вторник','Каждую среду','Каждый четверг','Каждую пятницу','Каждую субботу'],
albums:'Фото и видео',allalb:'Все альбомы',addph:'Добавить фото или видео',phnote:'В пробной версии файлы остаются только до закрытия приложения и никуда не отправляются.',added:'Добавлено: ',openalb:'Откройте и добавьте свои',phalt:'Фото из альбома',lake:'Крещение на озере',camp:'Летний лагерь',wheat:'Праздник урожая',
f:{event:['Добавить событие','Изменить событие'],news:['Добавить объявление','Изменить объявление'],plan:['Добавить план служения','Изменить план служения'],person:['Добавить день рождения','Изменить день рождения'],title:'Название',rep:'Когда',once:'Один раз',date:'Дата',time:'Время',place:'Место',link:'Ссылка на собрание (https://…)',rem:'Напомнить',head:'Заголовок',text:'Текст',name:'Имя и фамилия',dd:'День',mm:'Месяц'},
rem:{10:'За 10 минут',60:'За 1 час',1440:'За 1 день',no:'Не напоминать'},in:{10:'через 10 минут',60:'через 1 час',1440:'завтра',no:'скоро'},
save:'Сохранить',cancel:'Отмена',del:'Удалить',sure:'Точно удалить?',close:'Закрыть',copy:'Скопировать',hiT:'Поздравить: ',hiL:'Текст можно изменить',hiH:'Скопируйте и вставьте в Signal или другое сообщение.',copied:'Скопировано. Теперь вставьте в сообщение.',sel:'Текст выделен, скопируйте его вручную.',
wish:n=>n+', с днём рождения! Пусть Господь благословит тебя здоровьем, радостью и миром в сердце. Мы рады, что ты с нами!',pnow:'сейчас',starts:'Начало в',inst:'Поставьте на экран телефона',instI:'В Safari нажмите «Поделиться», затем «На экран „Домой“».',instB:'Установить'},
uk:{signT:'Вхід для своїх',signN:'Після входу видно оголошення, дні народження та закриті посилання на зібрання.',sign:'Увійти',codeL:'Код запрошення',nameL:'Ваше ім’я та прізвище',codeH:'Код дає адміністратор церкви. Ваше ім’я бачать лише адміністратори. Дані зберігаються на сервері в Німеччині.',iosFirst:'Спершу встановіть застосунок на екран і вводьте код уже там: код із Safari до застосунку не перейде.',
hello:'Ви увійшли: ',leave:'Вийти',sureLeave:'Точно вийти? Потрібен буде новий код',lastAdm:'Ви єдиний адміністратор. Спершу призначте ще одного.',users:'Люди та запрошення',usersS:'Хто увійшов, ролі та коди запрошень',needlog:'Видно після входу. Відкрийте вкладку «Церква».',
role:{member:'Член церкви',operator:'Оператор',editor:'Редактор',admin:'Адміністратор'},roleN:'Член церкви бачить загальне. Оператор бачить ще план служінь. Редактор змінює дані. Адміністратор керує людьми.',invT:'Нове запрошення',invRole:'Роль',invUses:'На скільки людей',invGo:'Створити код',invOk:'Код діє 14 днів:',invOne:'Для редактора й адміністратора код завжди на одну людину.',invMsg:c=>'Церква Beckum. Встановіть застосунок: '+APP+' Потім відкрийте вкладку «Церква», натисніть «Увійти» та введіть код: '+c,remove:'Прибрати',
e:{bad:'Код не підійшов або вже використаний.',many:'Забагато спроб. Спробуйте за годину.',name:'Впишіть ім’я.',login:'Не вдалося увійти. Спробуйте ще раз.',off:'Вхід ще не ввімкнено в налаштуваннях бази.',net:'Не вийшло. Перевірте інтернет і спробуйте ще раз.',right:'У вас немає прав на цю зміну.'},wait:'Зачекайте…',kind:'Розділ',kinds:['Богослужіння або подія','Заняття тижня'],
chtab:'Церква',weekly:'Щотижня',back:'Назад',team:'Операторам',teamS:'План служінь і список перевірки',teamnote:'Імена та план бачать лише оператори, редактори й адміністратори.',
route:'Маршрут',addr:'Дім молитви',tel:'Телефон церкви',tg:'Надіслати фото та відео',tgS:'Telegram @Kirche_UA, для матеріалів на церковний комп’ютер',yt:'YouTube-канал',ytS:'Записи богослужінь і свят',cal:'Додати в календар iPhone',calS:'Богослужіння з нагадуванням за годину',
planT:'План найближчих служінь',noplan:'План найближчих служінь ще не внесено.',lead:'Ведучий',sing:'Спів',usher:'Розпорядник',prog:'Програма',
chkT:'Перевірка перед служінням',chk:['Мікрофони ввімкнено, батареї заряджено','Звук у залі перевірено','Пісні та слайди відкрито на проєкторі','Камеру та звук трансляції перевірено','Телефони в беззвучному режимі','Після служіння: запис збережено, техніку вимкнено'],chkN:'Позначки скидаються самі для кожного нового служіння.',
editT:'Зміна даних',editN:'Кнопки «Додати» та «Змінити» видно лише в цьому режимі. Зміни одразу побачать усі.',on:'Увімкнути редагування',off:'Вимкнути редагування',edit:'Змінити',end:'Закінчення',
church:'Церква Beckum',icon:'ЦеркваBeckum',soon:'Незабаром',all:'Усі події',news:'Оголошення',add:'Додати',events:'Події',home:'Головна',bdshort:'Дні нар.',photo:'Фото',bdays:'Дні народження',
note:'Пробна версія. Альбоми поки вигадані, фото в них не зберігаються.',ver:'Версія',evhint:'Натисніть на подію, щоб побачити подробиці.',bdhint:'Найближчі зверху. Рік народження вказувати не потрібно.',
now:'Триває зараз',next:'Найближче, ',at:'о',join:'Увійти на зібрання',joinS:'Увійти',demo:'Показати нагадування',noev:'Подій поки немає',addev:'Додати подію',congr:'Не забудьте привітати',nextbd:'Найближчий день народження',hi:'Привітати',nobd:'Дні народження ще не внесено.',nosoon:'Більше нічого не заплановано.',firstev:'Додайте першу подію.',firstbd:'Дні народження ще не внесено.',nonews:'Оголошень немає.',
week:['Щонеділі','Щопонеділка','Щовівторка','Щосереди','Щочетверга','Щоп’ятниці','Щосуботи'],
albums:'Фото та відео',allalb:'Усі альбоми',addph:'Додати фото або відео',phnote:'У пробній версії файли залишаються лише до закриття застосунку й нікуди не надсилаються.',added:'Додано: ',openalb:'Відкрийте й додайте свої',phalt:'Фото з альбому',lake:'Хрещення на озері',camp:'Літній табір',wheat:'Свято врожаю',
f:{event:['Додати подію','Змінити подію'],news:['Додати оголошення','Змінити оголошення'],plan:['Додати план служіння','Змінити план служіння'],person:['Додати день народження','Змінити день народження'],title:'Назва',rep:'Коли',once:'Один раз',date:'Дата',time:'Час',place:'Місце',link:'Посилання на зібрання (https://…)',rem:'Нагадати',head:'Заголовок',text:'Текст',name:'Ім’я та прізвище',dd:'День',mm:'Місяць'},
rem:{10:'За 10 хвилин',60:'За 1 годину',1440:'За 1 день',no:'Не нагадувати'},in:{10:'через 10 хвилин',60:'через 1 годину',1440:'завтра',no:'незабаром'},
save:'Зберегти',cancel:'Скасувати',del:'Видалити',sure:'Точно видалити?',close:'Закрити',copy:'Скопіювати',hiT:'Привітати: ',hiL:'Текст можна змінити',hiH:'Скопіюйте та вставте в Signal або інше повідомлення.',copied:'Скопійовано. Тепер вставте в повідомлення.',sel:'Текст виділено, скопіюйте його вручну.',
wish:n=>n+', з днем народження! Нехай Господь благословить тебе здоров’ям, радістю та миром у серці. Ми раді, що ти з нами!',pnow:'зараз',starts:'Початок о',inst:'Додайте на екран телефона',instI:'У Safari натисніть «Поділитися», потім «На початковий екран».',instB:'Встановити'},
de:{signT:'Anmeldung für Mitglieder',signN:'Nach der Anmeldung sehen Sie Ankündigungen, Geburtstage und interne Links zu Treffen.',sign:'Anmelden',codeL:'Einladungscode',nameL:'Ihr Vor- und Nachname',codeH:'Den Code gibt Ihnen die Verwaltung der Kirche. Ihren Namen sehen nur Administratoren. Die Daten liegen auf einem Server in Deutschland.',iosFirst:'Bitte zuerst die App zum Home-Bildschirm hinzufügen und den Code dort eingeben: Die Anmeldung aus Safari gilt nicht für die App.',
hello:'Angemeldet: ',leave:'Abmelden',sureLeave:'Wirklich abmelden? Sie brauchen dann einen neuen Code',lastAdm:'Sie sind der einzige Administrator. Bitte zuerst einen weiteren ernennen.',users:'Personen und Einladungen',usersS:'Wer angemeldet ist, Rollen und Einladungscodes',needlog:'Nach der Anmeldung sichtbar. Öffnen Sie den Bereich „Kirche“.',
role:{member:'Mitglied',operator:'Technik',editor:'Redaktion',admin:'Administrator'},roleN:'Mitglieder sehen Allgemeines. Technik sieht zusätzlich den Gottesdienstplan. Redaktion ändert Daten. Administratoren verwalten Personen.',invT:'Neue Einladung',invRole:'Rolle',invUses:'Für wie viele Personen',invGo:'Code erstellen',invOk:'Der Code gilt 14 Tage:',invOne:'Für Redaktion und Administratoren gilt ein Code immer nur für eine Person.',invMsg:c=>'Kirche Beckum. App installieren: '+APP+' Dann den Bereich „Kirche“ öffnen, auf „Anmelden“ tippen und den Code eingeben: '+c,remove:'Entfernen',
e:{bad:'Der Code ist falsch oder schon benutzt.',many:'Zu viele Versuche. Bitte in einer Stunde erneut versuchen.',name:'Bitte den Namen eingeben.',login:'Anmeldung fehlgeschlagen. Bitte erneut versuchen.',off:'Die Anmeldung ist in der Datenbank noch nicht eingeschaltet.',net:'Das hat nicht geklappt. Bitte Internet prüfen und erneut versuchen.',right:'Sie haben keine Rechte für diese Änderung.'},wait:'Bitte warten…',kind:'Bereich',kinds:['Gottesdienst oder Termin','Wöchentliche Gruppe'],
chtab:'Kirche',weekly:'Jede Woche',back:'Zurück',team:'Für die Technik',teamS:'Gottesdienstplan und Checkliste',teamnote:'Namen und Plan sehen nur Technik, Redaktion und Administratoren.',
route:'Route',addr:'Gebetshaus',tel:'Telefon der Kirche',tg:'Fotos und Videos senden',tgS:'Telegram @Kirche_UA, für Material auf den Kirchen-PC',yt:'YouTube-Kanal',ytS:'Aufnahmen von Gottesdiensten und Festen',cal:'Zum iPhone-Kalender hinzufügen',calS:'Gottesdienste mit Erinnerung eine Stunde vorher',
planT:'Plan der nächsten Gottesdienste',noplan:'Es ist noch kein Plan eingetragen.',lead:'Leitung',sing:'Gesang',usher:'Ordner',prog:'Programm',
chkT:'Prüfung vor dem Gottesdienst',chk:['Mikrofone an, Batterien geladen','Ton im Saal geprüft','Lieder und Folien am Beamer geöffnet','Kamera und Ton der Übertragung geprüft','Telefone stumm geschaltet','Danach: Aufnahme gespeichert, Technik ausgeschaltet'],chkN:'Die Häkchen werden für jeden neuen Gottesdienst zurückgesetzt.',
editT:'Daten ändern',editN:'„Hinzufügen“ und „Ändern“ sind nur in diesem Modus sichtbar. Änderungen sehen sofort alle.',on:'Bearbeiten einschalten',off:'Bearbeiten ausschalten',edit:'Ändern',end:'Ende',
church:'Kirche Beckum',icon:'Kirche Beckum',soon:'Demnächst',all:'Alle Termine',news:'Ankündigungen',add:'Hinzufügen',events:'Termine',home:'Start',bdshort:'Geburtst.',photo:'Fotos',bdays:'Geburtstage',
note:'Testversion. Die Alben sind noch erfunden, Fotos werden dort nicht gespeichert.',ver:'Version',evhint:'Für Einzelheiten auf einen Termin tippen.',bdhint:'Die nächsten stehen oben. Das Geburtsjahr ist nicht nötig.',
now:'Läuft gerade',next:'Als Nächstes, ',at:'um',join:'Am Treffen teilnehmen',joinS:'Beitreten',demo:'Erinnerung zeigen',noev:'Noch keine Termine',addev:'Termin hinzufügen',congr:'Gratulieren nicht vergessen',nextbd:'Nächster Geburtstag',hi:'Gratulieren',nobd:'Es sind noch keine Geburtstage eingetragen.',nosoon:'Sonst ist nichts geplant.',firstev:'Fügen Sie den ersten Termin hinzu.',firstbd:'Es sind noch keine Geburtstage eingetragen.',nonews:'Keine Ankündigungen.',
week:['Jeden Sonntag','Jeden Montag','Jeden Dienstag','Jeden Mittwoch','Jeden Donnerstag','Jeden Freitag','Jeden Samstag'],
albums:'Fotos und Videos',allalb:'Alle Alben',addph:'Foto oder Video hinzufügen',phnote:'In der Testversion bleiben Dateien nur bis zum Schließen der App erhalten und werden nirgendwohin gesendet.',added:'Hinzugefügt: ',openalb:'Öffnen und eigene hinzufügen',phalt:'Foto aus dem Album',lake:'Taufe am See',camp:'Sommerlager',wheat:'Erntedankfest',
f:{event:['Termin hinzufügen','Termin ändern'],news:['Ankündigung hinzufügen','Ankündigung ändern'],plan:['Gottesdienstplan hinzufügen','Gottesdienstplan ändern'],person:['Geburtstag hinzufügen','Geburtstag ändern'],title:'Titel',rep:'Wann',once:'Einmalig',date:'Datum',time:'Uhrzeit',place:'Ort',link:'Link zum Treffen (https://…)',rem:'Erinnern',head:'Überschrift',text:'Text',name:'Vor- und Nachname',dd:'Tag',mm:'Monat'},
rem:{10:'10 Minuten vorher',60:'1 Stunde vorher',1440:'1 Tag vorher',no:'Nicht erinnern'},in:{10:'in 10 Minuten',60:'in 1 Stunde',1440:'morgen',no:'demnächst'},
save:'Speichern',cancel:'Abbrechen',del:'Löschen',sure:'Wirklich löschen?',close:'Schließen',copy:'Kopieren',hiT:'Gratulieren: ',hiL:'Der Text kann geändert werden',hiH:'Kopieren und in Signal oder eine andere Nachricht einfügen.',copied:'Kopiert. Jetzt in die Nachricht einfügen.',sel:'Text ist markiert, bitte von Hand kopieren.',
wish:n=>n+', alles Gute zum Geburtstag! Der Herr segne dich mit Gesundheit, Freude und Frieden im Herzen. Schön, dass du bei uns bist!',pnow:'jetzt',starts:'Beginn um',inst:'Zum Startbildschirm hinzufügen',instI:'In Safari auf „Teilen“ tippen, dann auf „Zum Home-Bildschirm“.',instB:'Installieren'}};
const APP='https://dzibapasha.github.io/church-app/';
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let lang=get('church-lang')||(navigator.language||'').slice(0,2);if(!T[lang])lang='ru';let t=T[lang];
const tx=v=>v&&typeof v==='object'?v[lang]||v.ru||'':v??'',all=(ru,uk,de)=>({ru,uk,de}),loc=(d,o)=>d.toLocaleDateString(lang,o);

// ---------- Данные ----------
const DAY=864e5,p2=n=>String(n).padStart(2,'0'),day0=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()),plus=n=>{const d=day0(new Date());d.setDate(d.getDate()+n);return d};
const iso=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const gap=d=>Math.round((day0(d)-plus(0))/DAY),when=n=>new Intl.RelativeTimeFormat(lang,{numeric:'auto'}).format(n,'day');
const ADDR='Am Lippbach 1A, 59269 Beckum',MAP='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(ADDR);
for(const k of['church-proto-1','church-beckum-1','church-beckum-2','church-plan-1'])try{localStorage.removeItem(k)}catch{}
const CK='church-cache-1',sb=window.supabase?window.supabase.createClient(CONFIG.url,CONFIG.key,{auth:{storageKey:'church-auth',detectSessionInUrl:false}}):null;
// S это то, что показывает экран. До первой загрузки берём расписание из schedule.js
let me=null,S={event:SCHEDULE.map(e=>({link:'',...e})),news:[],person:[],plan:[]};
try{const c=JSON.parse(get(CK));if(c&&c.S&&c.S.event){S=c.S;me=c.me}}catch{}
const R={member:1,operator:2,editor:3,admin:4},rank=()=>me?R[me.role]||0:0;
const keep=()=>put(CK,JSON.stringify({S,me}));
let busy=false;
async function load(){if(!sb||busy)return;busy=true;try{
 const {data:{session}}=await sb.auth.getSession();let m=null;
 if(session){const r=await sb.from('members').select('user_id,name,role').eq('user_id',session.user.id).maybeSingle();if(r.error)throw r.error;m=r.data}
 const none={data:[]},q=(n,t,c='*')=>n?sb.from(t).select(c):none,rk=m?R[m.role]:0;
 const [ev,li,ne,pe,pn]=await Promise.all([q(1,'events','id,kind,rep,date,from_date,time,end_time,title,place,rem'),q(rk,'event_links','event_id,url'),q(rk,'news','id,title,body,created_at'),q(rk,'birthdays','id,name,md'),q(rk>1,'plans','id,date,time,title,lead,sing,usher,program')]);
 for(const x of[ev,li,ne,pe,pn])if(x.error)throw x.error;
 const L=Object.fromEntries(li.data.map(x=>[x.event_id,x.url]));me=m;
 S={event:ev.data.map(e=>({...e,date:e.date||'',from:e.from_date||'',end:e.end_time||'',place:e.place||'',link:L[e.id]||''})),news:ne.data.map(n=>({id:n.id,title:n.title,text:n.body||'',ts:+new Date(n.created_at)})),person:pe.data,plan:pn.data};
 keep();paint()}catch(e){console.warn('load',e&&e.message)}finally{busy=false}}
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
 $('hb').innerHTML=!me?`<h2>${t.signT}</h2><p>${t.signN}</p><div class="acts"><button class="b go" data-sign>${t.sign}</button></div>`:B.length?`<h2>${t.congr}</h2>`+B.map(pRow).join(''):P[0]?`<h2>${t.nextbd}</h2>${pRow(P[0])}`:`<h2>${t.bdays}</h2><p class="s">${t.nobd}</p>`;
 $('soon').innerHTML=L.slice(1,4).map(evRow).join('')||`<p class="s">${t.nosoon}</p>`;
 $('evs').innerHTML=L.map(evRow).join('')||`<p>${t.firstev}</p>`;$('wk').innerHTML=S.event.filter(e=>e.kind==='g').sort((a,b)=>(+a.rep+6)%7-(+b.rep+6)%7||(a.time<b.time?-1:1)).map(e=>`<div class="row"><button data-ed="event:${esc(e.id)}"><span class="g2"><h3>${esc(tx(e.title))}</h3><span class="s">${t.week[+e.rep]||''} ${t.at} ${tm(e)}${tx(e.place)?', '+esc(tx(e.place)):''}</span></span></button></div>`).join('');$('ppl').innerHTML=P.map(pRow).join('')||`<p>${me?t.firstbd:t.needlog}</p>`;
 $('news').innerHTML=[...S.news].sort((a,b)=>b.ts-a.ts).map(n=>`<div class="row"><button ${ed()?`data-ed="news:${esc(n.id)}"`:'disabled style="cursor:default"'}><span class="g2"><h3>${esc(tx(n.title))}</h3><p>${esc(tx(n.text))}</p><span class="s">${loc(new Date(n.ts),{day:'numeric',month:'long'})}</span></span></button></div>`).join('')||`<p class="s">${me?t.nonews:t.needlog}</p>`}
// ---------- Церковь и операторы ----------
const ic={pin:'M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12zM12 12.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5z',tel:'M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z',tg:'M21 4L3 11l6 2 2 6 3-4 5 4zM9 13l12-9',yt:'M3 6h18v12H3zM10 9l5 3-5 3z',cal:'M4 6h16v15H4zM4 10h16M8 3v4M16 3v4M12 13v5M9.500 15.500h5',ppl:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 3.500a4 4 0 0 1 0 7M22 21v-2a5 5 0 0 0-4-5',team:'M4 6h10v9H4zM14 9l6-3v9l-6-3M6 20h6'};
const ct=(i,h,a,b)=>`<a class="ct" href="${h}"${h[0]==='h'?' target="_blank" rel="noopener"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ic[i]}"/></svg><span><b>${a}</b><span class="s">${b}</span></span></a>`;
const calUrl=()=>'webcal://'+location.host+location.pathname.replace(/[^/]*$/,'')+'calendar-'+lang+'.ics';
const planAt=x=>{const [y,m,d]=x.date.split('-').map(Number),[h,i]=x.time.split(':').map(Number);return new Date(y,m-1,d,h,i)};
function drawTeam(){const rk=rank(),up=S.plan.filter(x=>+planAt(x)+72e5>Date.now()).sort((a,b)=>planAt(a)-planAt(b)),e=list()[0],ck=e?'church-chk-'+iso(e.at)+e.time:'',done=(get(ck)||'').split(',');
 $('ch1').textContent=t.church;
 $('me').innerHTML=me?`<h2>${t.hello}${esc(me.name)}</h2><p class="s">${t.role[me.role]}</p><p role="status" id="mest"></p><div class="acts"><button class="b" data-leave>${t.leave}</button></div>`:`<h2>${t.signT}</h2><p>${t.signN}</p><div class="acts"><button class="b go" data-sign>${t.sign}</button></div>`;
 $('cts').innerHTML=(rk>1?ct('team','#team',t.team,t.teamS):'')+(rk>3?ct('ppl','#users',t.users,t.usersS):'')+ct('pin',MAP,t.addr,ADDR)+ct('cal',calUrl(),t.cal,t.calS)+ct('yt','https://www.youtube.com/@echbkbeckum218',t.yt,t.ytS)+ct('tg','https://t.me/Kirche_UA',t.tg,t.tgS)+ct('tel','tel:+380770050104',t.tel,'+380 77 005 01 04');
 $('plan').innerHTML=rk<2?`<p>${t.needlog}</p>`:`<div class="hd"><h2>${t.planT}</h2><button class="b" data-add="plan">${t.add}</button></div>`+(up.map(x=>`<div class="pl"><h3>${esc(tx(x.title))}</h3><p class="s">${cap(loc(planAt(x),{weekday:'long',day:'numeric',month:'long'}))}, ${t.at} ${esc(x.time)}</p><dl>${[['lead',x.lead],['sing',x.sing],['usher',x.usher]].filter(r=>r[1]).map(([k,v])=>`<dt>${t[k]}</dt><dd>${esc(v)}</dd>`).join('')}${x.program?`<dt>${t.prog}</dt><dd style="white-space:pre-line">${esc(x.program)}</dd>`:''}</dl>${ed()?`<button class="link" data-ed="plan:${esc(x.id)}">${t.edit}</button>`:''}</div>`).join('')||`<p>${t.noplan}</p>`);
 $('chk').innerHTML=rk<2?'':`<h2 style="margin-bottom:8px">${t.chkT}</h2>`+(e?`<p class="s" style="margin-bottom:8px">${esc(tx(e.title))}, ${loc(e.at,{day:'numeric',month:'long'})}</p>`:'')+t.chk.map((c,i)=>`<label class="ck"><input type="checkbox" id="ck${i}" data-ck="${ck}"${done.includes(String(i))?' checked':''}><span>${c}</span></label>`).join('')+`<p class="s" style="margin-top:8px">${t.chkN}</p>`;
 $('edbox').hidden=rk<3;$('edit').textContent=ed()?t.off:t.on}
let edOn=get('church-edit')==='1';const ed=()=>edOn&&rank()>2;
const paint=()=>{document.body.classList.toggle('ed',ed());draw();drawTeam()},setEd=v=>{edOn=v;put('church-edit',v?'1':'0');paint()};

// ---------- Вход, люди и приглашения ----------
const why=e=>!e?t.e.net:/last_admin/.test(e.message)?t.lastAdm:e.code==='42501'||/forbidden|row-level/.test(e.message)?t.e.right:t.e.net;
function signForm(){cur={k:'sign'};$('frm').innerHTML=`<h2>${t.signT}</h2>${ios&&!app?`<p style="margin-top:8px;font-weight:600">${t.iosFirst}</p>`:''}<label>${t.nameL}<input id="f-name" name="name" required maxlength="80" autocomplete="name"></label><label>${t.codeL}<input id="f-code" name="code" required maxlength="20" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXXX-XXXXX"></label><p class="s" style="margin-top:8px">${t.codeH}</p><p role="status" id="fst" style="margin-top:8px;font-weight:600"></p><div class="acts"><button class="b go">${t.sign}</button><button type="button" class="b" data-x>${t.cancel}</button></div>`;$('dlg').showModal()}
async function signIn(v){if(!sb)return t.e.net;let {data:{session}}=await sb.auth.getSession();
 if(!session){const r=await sb.auth.signInAnonymously();if(r.error)return r.error.code==='anonymous_provider_disabled'||/disabled/i.test(r.error.message)?t.e.off:r.error.status===429?t.e.many:t.e.net}
 const {data,error}=await sb.rpc('redeem_invite',{p_code:v.code,p_name:v.name});if(error)return t.e.net;if(data!=='ok')return t.e[data]||t.e.net;
 try{navigator.storage.persist()}catch{}await load();return''}
async function leave(){const {error}=await sb.from('members').delete().eq('user_id',me.user_id);if(error){$('mest').textContent=why(error);return}
 await sb.auth.signOut();me=null;S.news=[];S.person=[];S.plan=[];S.event=S.event.map(e=>({...e,link:''}));keep();paint();load()}
let made='';
async function drawUsers(msg){if(rank()<4){$('ulist').innerHTML=`<p>${t.needlog}</p>`;$('uinv').innerHTML='';return}
 const {data,error}=await sb.from('members').select('user_id,name,role').order('name');const opt=r=>Object.keys(R).map(k=>`<option value="${k}"${k===r?' selected':''}>${t.role[k]}</option>`).join('');
 $('ulist').innerHTML=`<p class="s">${t.roleN}</p><p role="status" style="font-weight:600">${msg||(error?why(error):'')}</p>`+(data||[]).map((m,i)=>`<div class="pl"><h3>${esc(m.name)}</h3><div style="display:flex;gap:10px;align-items:center;margin-top:6px"><select id="ur${i}" data-role="${esc(m.user_id)}" aria-label="${t.invRole}" style="margin:0">${opt(m.role)}</select>${m.user_id===me.user_id?'':`<button class="b" style="color:var(--del)" data-rm="${esc(m.user_id)}">${t.remove}</button>`}</div></div>`).join('');
 $('uinv').innerHTML=`<div class="bd"><h2>${t.invT}</h2><label for="iv-r">${t.invRole}</label><select id="iv-r">${opt('member')}</select><label for="iv-n">${t.invUses}</label><select id="iv-n">${[1,5,10,30,100].map(n=>`<option>${n}</option>`).join('')}</select><p class="s" style="margin-top:8px">${t.invOne}</p><div class="acts"><button class="b go" data-inv>${t.invGo}</button></div><div id="ivo" role="status"></div></div>`;showMade()}
const showMade=()=>{if(made&&$('ivo'))$('ivo').innerHTML=`<p style="margin-top:16px">${t.invOk}</p><p style="font-size:28px;font-weight:700">${esc(made)}</p><textarea id="f-hi" readonly aria-label="${t.invT}">${esc(t.invMsg(made))}</textarea><p class="s" id="cp"></p><div class="acts"><button class="b" data-copy>${t.copy}</button></div>`};
document.addEventListener('change',async ev=>{const x=ev.target;if(x.dataset.ck)put(x.dataset.ck,[...document.querySelectorAll('[data-ck]')].map((c,i)=>c.checked?i:'').filter(v=>v!=='').join(','));
 if(x.id==='iv-r'){const one=R[x.value]>2;$('iv-n').disabled=one;if(one)$('iv-n').value='1'}
 if(x.dataset.role){const {data,error}=await sb.from('members').update({role:x.value}).eq('user_id',x.dataset.role).select('user_id');await load();drawUsers(error||!data.length?why(error||{code:'42501'}):'')}});
function info(id){const e=S.event.find(x=>x.id===id);if(!e)return;const at=start(e);
 $('frm').innerHTML=`<h2>${esc(tx(e.title))}</h2><p style="margin-top:8px">${e.kind==='g'?t.week[+e.rep]:cap(loc(at,{weekday:'long',day:'numeric',month:'long'}))} ${t.at} ${tm(e)}</p>${tx(e.place)?`<p>${esc(tx(e.place))}</p>`:''}<p class="s">${ADDR}</p><div class="acts">${url(e.link)?`<a class="b go" target="_blank" rel="noopener" href="${esc(e.link)}">${t.join}</a>`:''}<a class="b${url(e.link)?'':' go'}" target="_blank" rel="noopener" href="${MAP}">${t.route}</a>${ed()?`<button type="button" class="b" data-form="event:${esc(id)}">${t.edit}</button>`:''}<button type="button" class="b" data-x>${t.close}</button></div>`;if(!$('dlg').open)$('dlg').showModal()}
let inst=null;const drawInst=()=>{const b=$('inst');b.hidden=!inst;if(inst)b.innerHTML=`<h2>${t.inst}</h2>`+(inst==='ios'?`<p>${t.instI}</p>`:`<div class="acts"><button class="b go" data-ins>${t.instB}</button></div>`)};
function setLang(l){lang=l;t=T[l];put('church-lang',l);document.documentElement.lang=l;document.title=$('cname').textContent=t.church;$('apptitle').content=t.icon;
 for(const e of document.querySelectorAll('[data-t]'))e.textContent=t[e.dataset.t];for(const b of document.querySelectorAll('[data-lang]'))b.setAttribute('aria-pressed',b.dataset.lang===l);
 $('push').hidden=true;paint();drawPh();drawInst();if(location.hash==='#users')drawUsers()}

// ---------- Формы ----------
let cur=null;const F={
event:[['title','title','text',1],['kind','kind','sel',0,()=>[['s',t.kinds[0]],['g',t.kinds[1]]]],['rep','rep','sel',0,()=>[['',t.f.once],...[1,2,3,4,5,6,0].map(i=>[String(i),t.week[i]])]],['date','date','date',1],['time','time','time',1],['place','place','text'],['end','end','time'],['link','link','url'],['rem','rem','sel',0,()=>['10','60','1440','no'].map(k=>[k,t.rem[k]])]],
news:[['title','head','text',1],['text','text','area']],
plan:[['date','date','date',1],['time','time','time',1],['title','title','text',1],['lead','lead','text'],['sing','sing','text'],['usher','usher','text'],['program','prog','area']],
person:[['name','name','text',1],['dd','dd','sel',0,()=>Array.from({length:31},(_,i)=>[p2(i+1),i+1])],['mm','mm','sel',0,()=>Array.from({length:12},(_,i)=>[p2(i+1),new Date(2024,i,1).toLocaleDateString(lang,{month:'long'})])]]};
const D={plan:()=>({date:iso(plus(7)),time:'10:00'}),event:()=>({kind:'s',rep:'',date:iso(plus(7)),time:'10:00',rem:'60'}),news:()=>({}),person:()=>({dd:'01',mm:'01'})};
function form(k,id){const o=id&&S[k].find(x=>x.id===id),v={...D[k](),...o};cur={k,id};if(k==='person'&&o)[v.mm,v.dd]=o.md.split('-');
 $('frm').innerHTML=`<h2>${t.f[k][id?1:0]}</h2>`+F[k].map(([n,l,ty,r,op])=>{const x=tx(v[n]);return`<label id="l-${n}">${t.f[l]||t[l]}${ty==='sel'?`<select id="f-${n}" name="${n}">${op().map(([a,b])=>`<option value="${a}"${a===x?' selected':''}>${b}</option>`).join('')}</select>`:ty==='area'?`<textarea id="f-${n}" name="${n}">${esc(x)}</textarea>`:`<input id="f-${n}" name="${n}" type="${ty}" ${r?'required':''} value="${esc(x)}"${ty==='url'?' pattern="https://.+"':''}>`}</label>`}).join('')+`<p role="status" id="fst" style="margin-top:12px;font-weight:600"></p><div class="acts"><button class="b go">${t.save}</button><button type="button" class="b" data-x>${t.cancel}</button>${id?`<button type="button" class="b del" data-del>${t.del}</button>`:''}</div>`;
 sync();if(!$('dlg').open)$('dlg').showModal()}
const sync=()=>{const r=$('f-rep');if(r){$('l-date').hidden=r.value!=='';$('f-date').disabled=r.value!==''}};
$('frm').addEventListener('change',sync);
const TB={event:'events',news:'news',person:'birthdays',plan:'plans'};
async function store(k,id,v){const o=id&&S[k].find(x=>x.id===id),n=x=>x===''||x===undefined?null:x;
 // переводы на других языках остаются, меняется только текущий язык
 if(o)for(const f of['title','place','text'])if(v[f]&&o[f]&&typeof o[f]==='object')v[f]=v[f]===tx(o[f])?o[f]:{...o[f],[lang]:v[f]};
 const row=k==='event'?{kind:v.kind,rep:v.rep,date:v.rep===''?v.date:null,from_date:v.rep===''?null:n(o&&o.from),time:v.time,end_time:n(v.end),title:v.title,place:n(v.place),rem:v.rem}
 :k==='news'?{title:v.title,body:n(v.text)}:k==='plan'?{date:v.date,time:v.time,title:v.title,lead:n(v.lead),sing:n(v.sing),usher:n(v.usher),program:n(v.program)}
 :{name:v.name,md:v.mm+'-'+p2(Math.min(+v.dd,new Date(2024,+v.mm,0).getDate()))};
 const T=sb.from(TB[k]),r=await(id?T.update(row).eq('id',id):T.insert(row)).select('id');if(r.error)return why(r.error);if(!r.data.length)return t.e.right;
 if(k==='event'){const eid=r.data[0].id,l=sb.from('event_links'),z=v.link?await l.upsert({event_id:eid,url:v.link}):o&&o.link?await l.delete().eq('event_id',eid):{};if(z.error){cur&&(cur.id=eid);return why(z.error)}}
 await load();return''}
async function run(fn){const b=$('frm').querySelectorAll('button'),m=cur;b.forEach(x=>x.disabled=true);$('fst').textContent=t.wait;let r;try{r=await fn()}catch{r=t.e.net}
 if(cur!==m)return;b.forEach(x=>x.disabled=false);if(r)$('fst').textContent=r;else $('dlg').close()}
$('frm').addEventListener('submit',ev=>{ev.preventDefault();if(!cur)return;const v=Object.fromEntries(new FormData($('frm'))),{k,id}=cur;if(k==='sign')run(()=>signIn(v));else if(F[k])run(()=>store(k,id,v))});
$('dlg').addEventListener('close',()=>cur=null);
function greet(id){const p=S.person.find(x=>x.id===id);if(!p)return;
 $('frm').innerHTML=`<h2>${t.hiT}${esc(tx(p.name))}</h2><label>${t.hiL}<textarea id="f-hi">${esc(t.wish(tx(p.name).split(' ')[0]))}</textarea></label><p class="s" id="cp" role="status" style="margin-top:8px">${t.hiH}</p><div class="acts"><button type="button" class="b go" data-copy>${t.copy}</button><button type="button" class="b" data-x>${t.close}</button></div>`;$('dlg').showModal()}
let pt;function push(){const e=list()[0];if(!e)return;
 $('push').innerHTML=`<div class="s"><span>${t.church}, ${t.pnow}</span><button data-px>${t.close}</button></div><h3>${esc(tx(e.title))} ${t.in[e.rem]||t.in.no}</h3><p>${t.starts} ${esc(e.time)}</p>${url(e.link)?`<a class="link" style="color:#17508f" target="_blank" rel="noopener" href="${esc(e.link)}">${t.join}</a>`:`<a class="link" style="color:#17508f" target="_blank" rel="noopener" href="${MAP}">${t.route}</a>`}`;$('push').hidden=false;clearTimeout(pt);pt=setTimeout(()=>$('push').hidden=true,9000)}
document.addEventListener('click',ev=>{const b=ev.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.lang)setLang(d.lang);else if(b.id==='demo')push();else if('px'in d)$('push').hidden=true;
 else if('sign'in d)signForm();
 else if('leave'in d){if(d.sure)leave();else{d.sure=1;b.textContent=t.sureLeave}}
 else if(d.rm){if(d.sure)sb.from('members').delete().eq('user_id',d.rm).then(({error})=>drawUsers(error?why(error):''));else{d.sure=1;b.textContent=t.sure}}
 else if('inv'in d){b.disabled=true;sb.rpc('create_invite',{p_role:$('iv-r').value,p_uses:+$('iv-n').value,p_days:14}).then(({data,error})=>{b.disabled=false;if(error)$('ivo').textContent=why(error);else{made=data;showMade()}})}
 else if(d.add)form(d.add);else if(d.ed){const i=d.ed.indexOf(':'),k=d.ed.slice(0,i),id=d.ed.slice(i+1);if(k==='event')info(id);else if(ed())form(k,id);else if(k==='person')greet(id)}
 else if(d.form)form('event',d.form.slice(6));else if(b.id==='edit')setEd(!edOn)
 else if(d.hi)greet(d.hi);else if('x'in d)$('dlg').close();
 else if('del'in d){if(d.sure){const{k,id}=cur;run(async()=>{const r=await sb.from(TB[k]).delete().eq('id',id).select('id');if(r.error)return why(r.error);if(!r.data.length)return t.e.right;await load();return''})}else{d.sure=1;b.textContent=t.sure}}
 else if('copy'in d){const x=$('f-hi'),ok=m=>$('cp').textContent=m,no=()=>{x.select();ok(t.sel)};navigator.clipboard?navigator.clipboard.writeText(x.value).then(()=>ok(t.copied),no):no()}
 else if('al'in d){alb=d.al===''?null:+d.al;drawPh();$('main').scrollTop=0}
 else if(d.big){ev.preventDefault();$('frm').innerHTML=`<img alt="${t.phalt}" style="width:100%;border-radius:12px" src="${d.big}"><div class="acts"><button type="button" class="b" data-x>${t.close}</button></div>`;$('dlg').showModal()}
 else if('ins'in d&&inst){inst.prompt();inst=null;drawInst()}});
$('pw').addEventListener('change',ev=>{if(ev.target.id!=='file')return;for(const f of ev.target.files)albums[alb].f.unshift({u:URL.createObjectURL(f),v:f.type.startsWith('video')});drawPh()});
const route=()=>{const h=location.hash.slice(1),v=['home','events','people','photos','church','team','users'].includes(h)?h:'home';for(const s of document.querySelectorAll('main>section'))s.hidden=s.id!==v;for(const a of document.querySelectorAll('nav a'))a.hash==='#'+(v==='team'||v==='users'?'church':v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');$('main').scrollTop=0;made='';if(v==='users')drawUsers()};
addEventListener('hashchange',route);

// ---------- Установка и обновления ----------
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),app=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
if(ios&&!app)inst='ios';
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;drawInst()});
setLang(lang);route();load();setInterval(()=>{draw();if(!document.hidden)load()},120000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)load()});
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
}
