// iPad при возврате из другого приложения раздувает страницу. В установленном приложении масштаб закреплён, в браузере увеличивать можно
(()=>{const m=document.querySelector('meta[name=viewport]'),base=m.content,app=navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;if(!app)return;
const lock=base+',minimum-scale=1,maximum-scale=1';m.content=lock;
const fix=()=>{const v=window.visualViewport;if(document.hidden||!v||Math.abs(v.scale-1)<.01)return;m.content=base+',minimum-scale=1,maximum-scale=1.001';requestAnimationFrame(()=>{m.content=lock;scrollTo(0,0)})};
const still=()=>{const a=document.activeElement,v=window.visualViewport;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;if(scrollY||v&&v.offsetTop>1)scrollTo(0,0)};
let lt=0,lx=0,ly=0;document.addEventListener('touchend',e=>{const c=e.changedTouches[0],n=Date.now(),d=n-lt<380&&Math.hypot(c.clientX-lx,c.clientY-ly)<40;lt=n;lx=c.clientX;ly=c.clientY;if(d&&!e.touches.length&&!e.target.closest('button,a,input,select,textarea,label,summary'))e.preventDefault();setTimeout(still,350)},{passive:false});
addEventListener('scroll',still);if(window.visualViewport)visualViewport.addEventListener('scroll',still);document.addEventListener('focusout',()=>{setTimeout(still,300);setTimeout(still,900)});
let T=[];const back=()=>{T.forEach(clearTimeout);T=[0,120,400,1000].map(t=>setTimeout(fix,t))};
document.addEventListener('visibilitychange',()=>{if(!document.hidden)back()});addEventListener('pageshow',back);addEventListener('focus',back);if(window.visualViewport)visualViewport.addEventListener('resize',back)})();
