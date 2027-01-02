"""Быстрая проверка перед выпуском: все разделы, три языка, три ширины, подставная база.
Запуск из корня: python3 -m http.server 8123 &  затем  python3 tools/check/check.py
Нужны playwright и Chrome."""
import os
from playwright.sync_api import sync_playwright as P
M=os.path.join(os.path.dirname(os.path.abspath(__file__)),'mock.js');bad=[]
with P() as p:
    exe='/usr/bin/google-chrome';b=p.chromium.launch(executable_path=exe if os.path.exists(exe) else None)
    g=b.new_context(viewport={'width':393,'height':800},locale='ru-RU',service_workers='block').new_page();g.set_default_timeout(8000);g.on('pageerror',lambda e:bad.append('ошибка: '+str(e)))
    g.route('**/supabase.js',lambda r:r.fulfill(path=M,content_type='text/javascript'));g.goto('http://localhost:8123/');W=lambda n=300:g.wait_for_timeout(n);W(500)
    for who in('гость','администратор'):
        if who!='гость':
            g.evaluate("location.hash='church'");W();g.click('#me [data-sign]');g.evaluate("document.getElementById('f-name').value='Проверка'");g.fill('#f-code','ADM');g.click('#frm .go');W(1200)
            if not g.evaluate('!!me' if False else "!!document.querySelector('#me [data-leave]')"):bad.append('вход не сработал')
        for l in('uk','de','ru'):
            g.evaluate("location.hash='home'");W(150);g.click(f'[data-lang={l}]')
            for w in(320,393,1200):
                g.set_viewport_size({'width':w,'height':800})
                for h in('home','events','people','photos','church','year','dates','paste','mins','min-sound','kids','pray','inbox','call','users','names','probs','team','about','datenschutz'):
                    g.evaluate(f"location.hash='{h}'");W(180);x=g.evaluate("[document.getElementById('main').scrollWidth-innerWidth,/undefined|NaN|\\[object|=>/.test(document.body.innerText)]")
                    if x[0]>0 or x[1]:bad.append(f'{who} {l} {w} {h}: {x}')
    if g.evaluate("(async()=>{const s=await(await fetch('app.js')).text(),m=s.match(/const WN=\\[\\s*\\['([\\d.]+)'/);return !m||m[1]!==document.getElementById('ver').textContent})()"):bad.append('в «Что нового» нет текущей версии')
    b.close()
print('\n'.join(bad) or 'всё в порядке');raise SystemExit(bool(bad))
