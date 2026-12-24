// Настоящее расписание церкви. Имён людей здесь быть не должно: репозиторий открытый.
// kind: 's' богослужение, 'g' занятие недели. rep: '' один раз, '0' воскресенье ... '6' суббота. from: с какой даты повторять.
const SCHEDULE=[
{id:'s1225',kind:'s',rep:'',date:'2026-12-25',time:'10:00',title:{ru:'Рождественское богослужение',uk:'Різдвяне богослужіння',de:'Weihnachtsgottesdienst'},rem:'60'},
{id:'s1227a',kind:'s',rep:'',date:'2026-12-27',time:'10:00',title:{ru:'Рождественское богослужение',uk:'Різдвяне богослужіння',de:'Weihnachtsgottesdienst'},rem:'60'},
{id:'s1227b',kind:'s',rep:'',date:'2026-12-27',time:'16:00',end:'17:00',title:{ru:'Рождественская встреча',uk:'Різдвяна зустріч',de:'Weihnachtstreffen'},rem:'60'},
{id:'s1231',kind:'s',rep:'',date:'2026-12-31',time:'17:00',title:{ru:'Заключительное богослужение года',uk:'Завершальне богослужіння року',de:'Jahresabschlussgottesdienst'},rem:'60'},
{id:'sun',kind:'s',rep:'0',from:'2027-01-03',time:'10:00',title:{ru:'Воскресное богослужение',uk:'Недільне богослужіння',de:'Sonntagsgottesdienst'},rem:'60'},
{id:'thu',kind:'s',rep:'4',from:'2027-01-07',time:'18:30',title:{ru:'Молитвенное собрание и изучение Библии',uk:'Молитовне зібрання та вивчення Біблії',de:'Gebetsstunde und Bibelstudium'},rem:'60'},
{id:'g1',kind:'g',rep:'0',time:'17:00',title:{ru:'Занятия групп воскресной школы',uk:'Заняття груп недільної школи',de:'Gruppen der Sonntagsschule'},rem:'no'},
{id:'g2',kind:'g',rep:'0',time:'17:00',end:'18:00',title:{ru:'Братские общения',uk:'Братські',de:'Brüderstunde'},place:{ru:'раз в 2 недели',uk:'раз на 2 тижні',de:'alle 2 Wochen'},rem:'no'},
{id:'g3',kind:'g',rep:'1',time:'18:00',title:{ru:'Скрипичный ансамбль',uk:'Скрипковий ансамбль',de:'Geigenensemble'},rem:'no'},
{id:'g4',kind:'g',rep:'1',time:'19:00',title:{ru:'Молодёжное общение',uk:'Молодіжне спілкування',de:'Jugendtreffen'},rem:'no'},
{id:'g5',kind:'g',rep:'3',time:'18:00',title:{ru:'Музыкальный ансамбль или другие группы',uk:'Музичний ансамбль або інші групи',de:'Musikensemble oder andere Gruppen'},rem:'no'},
{id:'g6',kind:'g',rep:'3',time:'19:00',title:{ru:'Детский хор',uk:'Дитячий хор',de:'Kinderchor'},rem:'no'},
{id:'g7',kind:'g',rep:'3',time:'20:00',title:{ru:'Церковный хор',uk:'Церковний хор',de:'Gemeindechor'},rem:'no'}];
if(typeof module!=='undefined')module.exports=SCHEDULE;
