gsap.globalTimeline.timeScale(1.7); // MONOLIT: анимации быстрее
/* MONOLIT v2 — общий сценарий для 4 страниц */
(()=>{
const {$,$$,reduce,fine}=Kit;Kit.hold=!reduce;
const PAGE=document.body.dataset.page;
const pad=n=>String(n).padStart(2,'0');

/* ── данные ── */
const P=[
 {id:'vrh',n:'Дом на хребте',t:'Частный дом',city:'Сочи',y:2025,a:'420 м²',h:'+9,600',d:'Дом врезан в склон так, что с дороги видна только бетонная плита кровли. Гостиная консолью нависает над долиной на 7 метров.',
  x:['Участок — крутой северный склон с видом на долину. Мы не стали выравнивать рельеф: дом ступенями повторяет его, а кровля превращается в зелёную террасу.','Монолитный бетон с отпечатком доски, дубовые полы, панорамное остекление без импостов. Дом отапливается тепловым насосом и почти не виден со стороны дороги.']},
 {id:'pristan',n:'Пристань 9',t:'Жилой комплекс',city:'Москва',y:2024,a:'18 400 м²',h:'+42,300',d:'Восемь корпусов вдоль Савы с общим прогулочным променадом. Террасы ступенями спускаются к воде.',
  x:['Квартал вырос на месте старых складов. Мы сохранили линию причала и сделали её общественной: вдоль воды — 600 метров променада, кафе и мастерские.','Каждый корпус развёрнут так, чтобы из всех квартир была видна река. Фасады — светлый кирпич и бетон, они повторяют ритм старых портовых построек.']},
 {id:'kamen',n:'Каменный павильон',t:'Общественное',city:'Казань',y:2023,a:'960 м²',h:'+7,200',d:'Выставочный павильон из местного известняка. Свет попадает только сверху — через 36 узких фонарей.',
  x:['Павильон стоит в парке, и ему нельзя было спорить с деревьями. Низкий объём, известняк из карьера в 40 километрах и ни одного окна на уровне глаз.','Верхний свет через 36 фонарей меняет пространство в течение дня — экспозиция каждый час выглядит по-новому.']},
 {id:'office',n:'Офис «Ракурс»',t:'Офис',city:'Москва',y:2026,a:'3 200 м²',h:'+21,000',d:'Реконструкция табачной фабрики 1930-х: сохранили кирпич и фермы, добавили стеклянный атриум на всю высоту.',
  x:['Здание табачной фабрики 1934 года много лет пустовало. Мы обследовали каждую ферму и сохранили всё, что можно было сохранить.','Новый атриум собирает пять этажей в одно пространство. Офис на 260 рабочих мест, кафе на первом этаже открыто для всего района.']},
 {id:'vinar',n:'Винодельня «Абрау»',t:'Общественное',city:'Абрау-Дюрсо',y:2025,a:'2 100 м²',h:'+6,400',d:'Погреба спрятаны в холм, над землёй — только длинная дегустационная галерея с видом на виноградники.',
  x:['Вино любит прохладу и темноту, поэтому производство и погреба ушли в холм. Над землёй остались только галерея и терраса.','Стены погребов — бетон с местным щебнем. Они держат постоянные 14 °C без кондиционеров.']},
 {id:'loft',n:'Лофт на Патриарших',t:'Интерьер',city:'Москва',y:2024,a:'240 м²',h:'+5,800',d:'Интерьер двухуровневой квартиры: микроцемент, дуб и одна сквозная стальная лестница.',
  x:['Квартира на последнем этаже дома 1920-х на Патриарших. Мы убрали лишние перегородки и вскрыли перекрытие, чтобы получить второй свет.','Палитра из трёх материалов: микроцемент, дуб и чёрная сталь. Свет встроен в архитектуру — светильников почти не видно.']}];
const PH=['p3','p8','p6','p5','p7','p0'],PX=['p10','p11','p12','p13'];
const TALL={p5:1,p6:1,p7:1,p8:1,p10:1,p12:1};
const ph=(p,v=0)=>{const i=P.indexOf(p);return v?PX[(i+v)%4]:PH[i]};
const im=(f,cls='',alt='')=>`<img class="${cls}" src="img/${f}.webp" alt="${alt}" loading="lazy">`;
const pair=(f,alt)=>`${im(f,'ph',alt)}${im('s-'+f,'sk','')}<i class="pn"></i>`;
const link=p=>`project.html?id=${p.id}`;

/* ── оболочка ── */
const here=location.pathname.split('/').pop()||'index.html';
const NAV=[['projects.html','Проекты','projects'],['index.html#about','Бюро','about'],['index.html#srv','Услуги','srv'],['contact.html','Контакты','contact']];
const act=PAGE==='project'?'projects':PAGE;
document.body.insertAdjacentHTML('afterbegin',`
<header class="hd" id="hd"><a class="logo" href="index.html" aria-label="MONOLIT — на главную">MONOLIT</a>
<nav class="nav">${NAV.map(n=>`<a href="${n[0]}"${n[2]===act?' class="on"':''}>${n[1]}</a>`).join('')}</nav>
<span class="mono hd-c">55.75° N · 37.62° E · Москва <b id="clk">--:--</b></span>
<button class="bg" id="bg" aria-label="Меню" aria-expanded="false"><i></i><i></i></button></header>
<div class="mn" id="mn"><nav>${NAV.map((n,i)=>`<a href="${n[0]}"><span>${pad(i+1)}</span>${n[1]}</a>`).join('')}</nav>
<p class="mono">studio@monolit.example<br>+7 495 000-00-00<br>Москва, Пречистенка, 00</p></div>
<div class="xh" aria-hidden="true"><i class="xh-x"></i><i class="xh-y"></i><span class="xh-l mono"></span></div>`);
$('main').insertAdjacentHTML('afterend',`<footer class="ft${PAGE==='home'||PAGE==='contact'?' nocta':''}"><div class="w">
<a class="ft-cta" href="contact.html" data-cur="Написать"><span class="mono">(Новый проект)</span><span class="ft-q">Есть участок или здание? <em>Обсудим →</em></span></a>
<div class="ft-g"><div><p class="mono">Студия</p><p>Москва, Пречистенка, 00<br>Пн–Пт, 10:00–19:00</p></div>
<div><p class="mono">Связь</p><p><a href="mailto:studio@monolit.example">studio@monolit.example</a><br><a href="tel:+74950000000">+7 495 000-00-00</a></p></div>
<div><p class="mono">Разделы</p><p><a href="projects.html">Проекты</a><br><a href="index.html#about">Бюро</a><br><a href="contact.html">Контакты</a></p></div></div>
<div class="ft-big" aria-hidden="true">${[...'MONOLIT'].map(c=>`<span>${c}</span>`).join('')}</div>
<div class="ft-b mono"><span>© 2026 MONOLIT architects</span><span>Демо-проект студии noise. Компания вымышленная.</span><a href="#top">Наверх ↑</a></div></div></footer>`);

/* часы Москвы */
const clk=$('#clk'),tick=()=>{try{clk.textContent=new Intl.DateTimeFormat('ru-RU',{hour:'2-digit',minute:'2-digit',timeZone:'Europe/Moscow'}).format(new Date())}catch(e){}};tick();setInterval(tick,20000);

/* меню */
const mn=$('#mn'),hd=$('#hd');let mOpen=false;
function menu(o){if(o===mOpen)return;mOpen=o;$('#bg').setAttribute('aria-expanded',o);document.documentElement.classList.toggle('mo',o);
  if(reduce){mn.style.visibility=o?'visible':'hidden';mn.style.clipPath='none';return}
  if(o){Kit.stop();gsap.set(mn,{visibility:'visible'});gsap.to(mn,{clipPath:'inset(0 0 0% 0)',duration:.8,ease:'expo.inOut'});
    gsap.fromTo('.mn nav a',{yPercent:100,opacity:0},{yPercent:0,opacity:1,duration:.9,stagger:.06,ease:'expo.out',delay:.25})}
  else{Kit.start();gsap.to(mn,{clipPath:'inset(0 0 100% 0)',duration:.6,ease:'expo.inOut',onComplete:()=>gsap.set(mn,{visibility:'hidden'})})}}
$('#bg').onclick=()=>menu(!mOpen);
addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});

/* перекрестие чертёжника */
if(fine&&!reduce){const xx=$('.xh-x'),xy=$('.xh-y'),xl=$('.xh-l'),H=document.documentElement;let on=false;
  addEventListener('mousemove',e=>{const z=!!e.target.closest('[data-xh]')&&!e.target.closest('a,button,label,input,textarea');
    if(z!==on){on=z;H.classList.toggle('xh-on',z)}
    if(!on)return;gsap.set(xx,{y:e.clientY});gsap.set(xy,{x:e.clientX});
    gsap.set(xl,{x:e.clientX+12,y:e.clientY+10});xl.textContent=`X ${String(Math.round(e.clientX*2.5)).padStart(4,'0')} · Y ${String(Math.round((e.clientY+scrollY)*2.5)).padStart(5,'0')}`},{passive:true})}

/* плавающее превью для списков */
let pv=null;
function preview(rows,get){if(!fine||reduce)return;
  if(!pv){pv=document.createElement('div');pv.className='pv';pv.innerHTML='<img alt="">';document.body.append(pv)}
  const img=pv.firstChild,mx=gsap.quickTo(pv,'x',{duration:.28,ease:'power3'}),my=gsap.quickTo(pv,'y',{duration:.28,ease:'power3'});
  let lx=0;
  rows.forEach(r=>{r.addEventListener('mouseenter',()=>{img.src='img/'+get(r)+'.webp';gsap.to(pv,{clipPath:'inset(0% 0% 0% 0%)',duration:.6,ease:'expo.out',overwrite:'auto'});gsap.fromTo(img,{scale:1.25},{scale:1,duration:.9,ease:'expo.out'})});
    r.addEventListener('mouseleave',()=>gsap.to(pv,{clipPath:'inset(50% 50% 50% 50%)',duration:.45,ease:'expo.out',overwrite:'auto'}))});
  addEventListener('mousemove',e=>{mx(e.clientX);my(e.clientY);gsap.to(pv,{rotate:gsap.utils.clamp(-8,8,(e.clientX-lx)*.5),duration:.4,overwrite:false});lx=e.clientX},{passive:true})}

/* ── переходы между страницами ── */
const pt=$('#pt'),ptT=$('.pt-t'),ptL=$('.pt-l'),ptN=$('.pt-n');
const NAMES={'index.html':'Бюро','projects.html':'Проекты','project.html':'Проект','contact.html':'Контакты'};
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||a.target||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
  const h=a.getAttribute('href');if(!/^[\w-]+\.html/.test(h))return;
  const [f,hash]=h.split('#'),file=f.split('?')[0],cur=here+location.search;
  if(f===cur||(f===here&&!f.includes('?')&&!location.search)){if(hash||f===cur){e.preventDefault();menu(false);const t=hash&&$('#'+hash);t?Kit.scrollTo(t,{offset:-40}):Kit.scrollTo(0)}return}
  if(reduce)return;e.preventDefault();
  const p=P.find(x=>f.includes('id='+x.id));
  pt.classList.remove('off');ptT.textContent=p?p.n:(NAMES[file]||'MONOLIT');ptN.textContent=p?'Лист '+pad(P.indexOf(p)+1)+' / 06':'Загрузка листа';
  gsap.set(ptL,{scaleX:0});gsap.set(ptT,{yPercent:0,opacity:1});
  gsap.timeline().fromTo(pt,{yPercent:100},{yPercent:0,duration:.75,ease:'expo.inOut'})
    .to(ptL,{scaleX:1,duration:.45,ease:'power2.inOut'},'-=.2').add(()=>location.href=h)});
addEventListener('pageshow',e=>{if(e.persisted){gsap.set(pt,{yPercent:-100});pt.classList.add('off')}});

/* ── страницы: построение DOM ── */
const S=innerWidth<=860?{l:6,t:50,r:94,b:86}:{l:51,t:17,r:94.5,b:85};
let rh=()=>{},hst={w:0,rise:0,open:0};

if(PAGE==='home'){
  /* чертёж героя */
  const {l,t,r,b}=S,ax=[.12,.5,.88].map(k=>l+(r-l)*k);
  const L=(x1,y1,x2,y2,c='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" pathLength="1"${c?` class="${c}"`:''}/>`;
  const tk=(x,y)=>L(x-.45,y+.7,x+.45,y-.7);
  const dy=t-5,dx=r+(S.l<10?2.6:2);
  $('#dims').innerHTML=`<svg viewBox="0 0 100 100" preserveAspectRatio="none">
   ${L(l,t,r,t,'fr')}${L(r,t,r,b,'fr')}${L(r,b,l,b,'fr')}${L(l,b,l,t,'fr')}
   ${L(l,t-1.2,l,dy-1.6)}${L(r,t-1.2,r,dy-1.6)}${L(l-1.2,dy,r+1.2,dy)}${tk(l,dy)}${tk(r,dy)}
   ${L(r+.6,t,dx+1,t)}${L(r+.6,b,dx+1,b)}${L(dx,t-1,dx,b+1)}${tk(dx,t)}${tk(dx,b)}
   ${ax.map(x=>L(x,t-2,x,b+3.2,'ax')).join('')}
   ${S.l>10?L(l-6,b,l-.8,b)+L(l-6,t,l-.8,t):''}</svg>
   <span class="dl mono" style="left:${(l+r)/2}%;top:${dy}%;transform:translate(-50%,-125%)">24 600</span>
   <span class="dl mono rot" style="left:${dx}%;top:${(t+b)/2}%">18 300</span>
   ${S.l>10?`<span class="dl mono" style="left:${l-1}%;top:${b}%;transform:translate(-100%,-120%)">±0,000</span>
   <span class="dl mono" style="left:${l-1}%;top:${t}%;transform:translate(-100%,-120%)">+18,300</span>`:''}
   ${ax.map((x,i)=>`<span class="ax-b" style="left:${x}%;top:${b+5}%">${'АБВ'[i]}</span>`).join('')}`;
  const pen=$('.pen');pen.style.top=t+'%';pen.style.height=(b-t)+'%';
  const lv=$('#lvl');lv.style.left=l+'%';lv.style.width=(r-l)+'%';
  const tb=$('.tb');tb.style.right=(100-r)+'%';tb.style.bottom=(100-b)+'%';
  const sk=$('#hsk'),phI=$('#hph'),dims=$('#dims'),htx=$('.h-tx'),cap=$('.h-cap'),stg=$('.stg'),lvt=$('#lvl span');
  const STG=[[.02,'Эскиз'],[.45,'Рабочий проект'],[.999,'Строительство'],[2,'Построен · 2025']];
  rh=()=>{const s=hst,e=1-s.open,c=v=>Math.max(0,Math.min(1,v));
    const T=t*e,Rr=(100-r)*e,B=(100-b)*e,Ll=l*e,wR=(100-(l+(r-l)*s.w))*e;
    sk.style.clipPath=`inset(${T}% ${wR}% ${B}% ${Ll}%)`;
    const top=b-(b-t)*s.rise;
    phI.style.clipPath=`inset(${top*e}% ${Rr}% ${B}% ${Ll}%)`;
    const sc=1.06-.06*s.open;sk.style.transform=phI.style.transform=`scale(${sc})`;
    pen.style.left=(l+(r-l)*s.w)+'%';pen.style.opacity=s.w>0&&s.w<1?1:0;
    lv.style.top=top+'%';lv.style.opacity=s.rise>0&&s.rise<1?1:0;
    lvt.textContent='отм. +'+(18.3*s.rise).toFixed(3).replace('.',',');
    stg.textContent=STG.find(x=>s.rise<x[0])[1];
    dims.style.opacity=tb.style.opacity=c(1-s.open*3);
    htx.style.opacity=c(1-s.open*2.2);htx.style.transform=`translateY(${-s.open*12}vh)`;
    cap.style.opacity=c((s.open-.75)/.25);cap.style.pointerEvents=s.open>.9?'auto':'none'};

  /* рельса */
  $('#rt').insertAdjacentHTML('beforeend',P.map((p,i)=>{const f=ph(p);return `<a class="rc${TALL[f]?'':' wd'}" href="${link(p)}" data-cur="Открыть"><div class="im">${pair(f,p.n)}</div>
   <div class="rc-c"><div><span class="mono">${pad(i+1)} / 06</span><h3>${p.n}</h3></div><p class="mono">${p.t}<br>${p.city} · ${p.y}<br>${p.a}</p></div></a>`}).join(''));
}

if(PAGE==='projects'){
  const T=['Все',...new Set(P.map(p=>p.t))];
  $('#chips').innerHTML=T.map((t,i)=>`<button type="button" data-t="${t}"${i?'':' class="on"'}>${t}<sup>${pad(i?P.filter(p=>p.t===t).length:P.length)}</sup></button>`).join('')+'<i class="pill"></i>';
  $('#pg').innerHTML=P.map((p,i)=>`<a class="gc" href="${link(p)}" data-t="${p.t}" data-cur="Открыть"><div class="im" data-img>${pair(ph(p),p.n)}<span class="tag mono">${p.t}</span></div>
   <div class="rc-c"><div><span class="mono">${pad(i+1)}</span><h3>${p.n}</h3></div><p class="mono">${p.city} · ${p.y}<br>${p.a}</p></div></a>`).join('');
  $('#pl').innerHTML=`<div class="lr lr-h mono"><span>№</span><span>Объект</span><span>Тип</span><span>Город</span><span>Год</span><span>Площадь</span><span></span></div>`+
   P.map((p,i)=>`<a class="lr" href="${link(p)}" data-t="${p.t}" data-f="${ph(p)}"><span class="mono">${pad(i+1)}</span><h3>${p.n}</h3><span>${p.t}</span><span>${p.city}</span><span class="mono">${p.y}</span><span class="mono">${p.a}</span><span class="ar">→</span></a>`).join('');
  preview($$('.lr:not(.lr-h)'),r=>r.dataset.f);
  if(reduce)$('.ctl').classList.remove('hid');
  const pill=$('.chips .pill'),cb=$$('#chips button');
  const movePill=(b,inst)=>{const o=b.offsetParent.getBoundingClientRect(),q=b.getBoundingClientRect();gsap.to(pill,{x:q.left-o.left,y:q.top-o.top,width:q.width,duration:inst||reduce?0:.6,ease:'expo.out'})};
  movePill(cb[0],1);addEventListener('resize',()=>movePill($('#chips .on'),1));
  const items=()=>$$('#pg .gc, #pl .lr:not(.lr-h)');
  cb.forEach(b=>b.onclick=()=>{if(b.classList.contains('on'))return;cb.forEach(x=>x.classList.toggle('on',x===b));movePill(b);
    const t=b.dataset.t,show=items().filter(x=>t==='Все'||x.dataset.t===t),hide=items().filter(x=>!show.includes(x));
    $('#cnt').textContent=pad(show.length/2);
    const done=()=>{hide.forEach(x=>x.style.display='none');show.forEach(x=>x.style.display='');ScrollTrigger.refresh();
      if(!reduce)gsap.fromTo(show.filter(x=>x.offsetParent),{opacity:0,y:50},{opacity:1,y:0,duration:.9,stagger:.07,ease:'expo.out',clearProps:'transform'})};
    if(reduce)return done();
    gsap.to(items().filter(x=>x.offsetParent),{opacity:0,y:-20,duration:.3,stagger:.03,ease:'power2.in',onComplete:done})});
  const vb=$$('#vw button');vb.forEach(b=>b.onclick=()=>{if(b.classList.contains('on'))return;vb.forEach(x=>x.classList.toggle('on',x===b));
    const sw=()=>{document.body.classList.toggle('list',b.dataset.v==='list');ScrollTrigger.refresh();
      if(!reduce)gsap.fromTo(items().filter(x=>x.offsetParent),{opacity:0,y:40},{opacity:1,y:0,duration:.8,stagger:.06,ease:'expo.out',clearProps:'transform'})};
    if(reduce)return sw();gsap.to('#pg,#pl',{opacity:0,duration:.25,onComplete:()=>{sw();gsap.set('#pg,#pl',{opacity:1})}})});
}

if(PAGE==='project'){
  const id=new URLSearchParams(location.search).get('id'),p=P.find(x=>x.id===id)||P[0],i=P.indexOf(p),nx=P[(i+1)%P.length];
  const f=ph(p),g1=ph(p,1),g2=ph(p,2);
  document.title=`${p.n} — MONOLIT architects`;
  $('#prj').innerHTML=`
  <section class="pp-hd w"><p class="mono">(Лист ${pad(i+1)} / 06) · ${p.t}</p><h1 data-split="chars">${p.n}</h1>
   <div class="pp-m mono" data-stagger><span><b>Место</b>${p.city}, Россия</span><span><b>Год</b>${p.y}</span><span><b>Площадь</b>${p.a}</span><span><b>Стадия</b>Построен</span></div></section>
  <figure class="pp-im" data-img="center" style="margin-top:0;margin-bottom:0">${im(f,'',p.n)}</figure>
  <section class="pp-i w">
   <div class="stamp" data-up><div class="hd2">MONOLIT<span>Лист ${pad(i+1)}</span></div>
    <span>Объект</span><span>${p.n}</span><span>Тип</span><span>${p.t}</span><span>Место</span><span>${p.city}</span>
    <span>Площадь</span><span>${p.a}</span><span>Отметка</span><span>${p.h}</span><span>Эскиз</span><span>${p.y-3}</span>
    <span>Сдан</span><span>${p.y}</span><span>Масштаб</span><span>1:200</span></div>
   <div class="pp-t"><p class="lead" data-scrub-words>${p.d}</p>${p.x.map(t=>`<p data-up>${t}</p>`).join('')}</div></section>
  <section class="pp-g w"><figure data-img>${im(g1,'','')}<figcaption class="mono">Фрагмент · ${pad(2)}</figcaption></figure><figure data-img>${im(g2,'','')}<figcaption class="mono">Фрагмент · ${pad(3)}</figcaption></figure></section>
  <section class="cmp w"><div class="cmp-hd"><div><p class="mono lab">(Было на бумаге)</p><h2 data-split>От эскиза<br>к зданию</h2></div><p class="mono">Потяните, чтобы сравнить →</p></div>
   <div class="cmp-b" id="cmpb" data-cur="Тяните">${im('s-'+f,'s','Эскиз')}${im(f,'r',p.n)}<span class="mono a">Эскиз · ${p.y-3}</span><span class="mono b">Реализация · ${p.y}</span>
   <div class="cmp-h"><b>⟷</b></div><input class="cmp-r" type="range" min="0" max="100" value="50" step=".1" aria-label="Сравнение эскиза и реализации"></div></section>
  <a class="nx" href="${link(nx)}" data-cur="Дальше"><p class="mono">Следующий проект · ${pad(P.indexOf(nx)+1)} / 06</p><h2>${nx.n} <span class="ar">→</span></h2><div class="nx-im">${im(ph(nx),'',nx.n)}</div></a>`;
  const cb=$('#cmpb'),rg=$('.cmp-r');const setX=v=>cb.style.setProperty('--x',v+'%');rg.oninput=()=>setX(rg.value);
  hst.cmp={v:50,set:v=>{hst.cmp.v=v;rg.value=v;setX(v)}};
}

if(PAGE==='contact'){
  const fm=$('#fm'),plot=$('#plot'),hs=$('#hs'),ar=$('#ar');
  const draw=()=>{const A=+ar.value,type=(fm.querySelector('[name=type]:checked')||{}).value||'Частный дом';
    $('#arv').textContent=A.toLocaleString('ru-RU')+' м²';
    const wm=Math.sqrt(A*1.45),hm=A/wm;
    const sc=300/Math.sqrt(5000*1.45),w=Math.max(70,wm*sc),h=Math.max(50,hm*sc),x=200-w/2,y=210-h/2;
    gsap.to(plot,{attr:{x,y,width:w,height:h},duration:reduce?0:.8,ease:'expo.out'});
    $('#dw').textContent=Math.round(wm)+' м';$('#dh').textContent=Math.round(hm)+' м';
    gsap.to('#dwg',{attr:{transform:`translate(0 ${y-16})`},duration:reduce?0:.8,ease:'expo.out'});
    gsap.to('#dhg',{attr:{transform:`translate(${x+w+16} 0)`},duration:reduce?0:.8,ease:'expo.out'});
    const cx=200,cy=210,u=Math.min(w,h);let s='';
    if(type==='Частный дом')s=`<rect class="ht" x="${cx-u*.28}" y="${cy-u*.2}" width="${u*.56}" height="${u*.34}"/><rect x="${cx-u*.28}" y="${cy+u*.14}" width="${u*.32}" height="${u*.16}" stroke-dasharray="4 3"/><path d="M${cx-u*.28} ${cy-u*.2}L${cx+u*.28} ${cy+u*.14}"/>`;
    else if(type==='Жильё')s=[0,1,2].map(j=>`<rect class="ht" x="${cx-w*.36+j*w*.26}" y="${cy-h*.32}" width="${w*.16}" height="${h*.64}"/>`).join('');
    else if(type==='Общественное')s=`<rect class="ht" x="${cx-w*.34}" y="${cy-h*.3}" width="${w*.68}" height="${h*.6}"/><rect x="${cx-w*.14}" y="${cy-h*.12}" width="${w*.28}" height="${h*.24}" fill="var(--p)"/>`;
    else if(type==='Интерьер')s=`<rect x="${cx-u*.36}" y="${cy-u*.3}" width="${u*.72}" height="${u*.6}"/><path d="M${cx-u*.08} ${cy-u*.3}V${cy+u*.05}M${cx-u*.36} ${cy+u*.05}H${cx+u*.12}M${cx+u*.12} ${cy+u*.05}V${cy+u*.3}M${cx+u*.12} ${cy-u*.3}V${cy-u*.12}"/>`;
    else s=`<rect class="old" x="${cx-u*.34}" y="${cy-u*.22}" width="${u*.4}" height="${u*.44}"/><rect x="${cx+u*.06}" y="${cy-u*.1}" width="${u*.28}" height="${u*.32}"/>`;
    if(hs.dataset.k!==type){hs.dataset.k=type;hs.innerHTML=s;if(!reduce)gsap.from(hs.children,{opacity:0,scale:.8,transformOrigin:'50% 50%',duration:.7,stagger:.06,ease:'expo.out'})}
    else hs.innerHTML=s;
    const bud=(fm.querySelector('[name=bud]:checked')||{}).value||'—';$('#plc').textContent=type+' · '+bud};
  fm.addEventListener('input',draw);fm.addEventListener('change',draw);draw();
  fm.addEventListener('submit',e=>{e.preventDefault();let ok=true;
    ['nm','ph'].forEach(n=>{const el=fm.elements[n],bad=!el.value.trim();el.closest('.fl').classList.toggle('err',bad);if(bad)ok=false});
    if(!ok)return;$('#okn').textContent=fm.elements.nm.value.trim().split(' ')[0];
    const box=$('.ct-f');
    const fin=()=>{box.classList.add('sent');if(!reduce){gsap.from('.fm-ok>*',{y:30,opacity:0,stagger:.08,duration:.9,ease:'expo.out'});gsap.to('.stampok',{opacity:1,scale:1,duration:.5,ease:'back.out(2)',delay:.3})}else $('.stampok').style.cssText='opacity:1;transform:rotate(-8deg)';ScrollTrigger.refresh()};
    reduce?fin():gsap.to('#fm',{opacity:0,y:-20,duration:.35,onComplete:fin})});
}

/* ── reduced motion ── */
if(reduce){pt.classList.add('off');if(PAGE==='home'){hst={w:1,rise:1,open:0};rh()}return}

/* ── прелоадер / вход ── */
Kit.stop();
const tl=gsap.timeline({onComplete:()=>pt.classList.add('off')});
if(PAGE==='home'){ptT.textContent='MONOLIT';const o={v:0};
  tl.fromTo(ptT,{letterSpacing:'.6em',opacity:0},{letterSpacing:'.18em',opacity:1,duration:1.3,ease:'expo.out'})
   .to(o,{v:100,duration:1.5,ease:'power2.inOut',onUpdate:()=>{ptN.textContent='М 1:'+(1000-Math.round(o.v*9)).toString();gsap.set(ptL,{scaleX:o.v/100})}},0)
   .to(ptT,{yPercent:-60,opacity:0,duration:.5,ease:'power2.in'},1.55)
   .to(pt,{yPercent:-100,duration:1,ease:'expo.inOut'},1.7)}
else{const p=PAGE==='project'?P.find(x=>x.id===new URLSearchParams(location.search).get('id'))||P[0]:null;
  ptT.textContent=p?p.n:NAMES[here]||'MONOLIT';ptN.textContent=p?'Лист '+pad(P.indexOf(p)+1)+' / 06':'Загрузка листа';gsap.set(ptL,{scaleX:1});
  tl.to(pt,{yPercent:-100,duration:.9,ease:'expo.inOut',delay:.15})}
tl.add(()=>{Kit.start();Kit.release();intro()},PAGE==='home'?1.95:.55);

function intro(){
  if(PAGE==='home'){
    const s=new SplitText('.h-tx h1',{type:'lines,words',mask:'lines'});
    const it=gsap.timeline();
    it.from('#hero .gbg',{opacity:0,duration:1.2,ease:'power2.out'})
     .fromTo('#dims line',{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,duration:1.3,stagger:.035,ease:'power3.inOut'},0)
     .from('#dims .dl,#dims .ax-b',{opacity:0,y:8,duration:.6,stagger:.05,ease:'power2.out'},.7)
     .to(hst,{w:1,duration:1.8,ease:'power2.inOut',onUpdate:rh},.25)
     .from('.tb',{opacity:0,y:14,duration:.8,ease:'expo.out'},1.6)
     .from(s.words,{yPercent:115,duration:1.3,stagger:.07,ease:'expo.out'},.15)
     .from('.h-tx .mono span,.h-lead,.h-sc',{opacity:0,y:20,duration:1,stagger:.08,ease:'expo.out'},.6);
  }
  if(PAGE==='project'){const c=hst.cmp;if(c){const o={v:50};gsap.timeline({scrollTrigger:{trigger:'#cmpb',start:'top 70%'}})
    .fromTo(o,{v:92},{v:28,duration:1.6,ease:'power3.inOut',onUpdate:()=>c.set(o.v)}).to(o,{v:50,duration:1,ease:'expo.out',onUpdate:()=>c.set(o.v)})}}
}

/* ── сцены на прокрутке ── */
Kit.ready(()=>{
  const mm=gsap.matchMedia();
  /* подвал */
  gsap.from('.ft-big span',{yPercent:100,duration:1.3,stagger:.06,ease:'expo.out',scrollTrigger:{trigger:'.ft-big',start:'top 98%'}});

  if(PAGE==='home'){
    rh();
    gsap.timeline({onUpdate:rh,scrollTrigger:{trigger:'#hero',start:'top top',end:()=>'+='+innerHeight*1.6,pin:true,scrub:.6,refreshPriority:2}})
      .to(hst,{rise:1,duration:1.3,ease:'none'}).to(hst,{open:1,duration:1,ease:'power2.inOut'}).to({},{duration:.25});

    /* бюро */
    $$('.st hr').forEach(h=>gsap.fromTo(h,{scaleX:0},{scaleX:1,transformOrigin:'left',duration:1.6,ease:'expo.inOut',scrollTrigger:{trigger:h,start:'top 92%'}}));
    gsap.fromTo('.ab-im img',{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:'.ab-im',start:'top bottom',end:'bottom top',scrub:true}});

    /* рельса */
    mm.add('(min-width:861px)',()=>{
      const tr=$('#rt'),dist=()=>tr.scrollWidth-innerWidth,rm=$('.rm'),rml=$('.rm span');
      const tw=gsap.to(tr,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#rail',pin:true,start:'top top',end:()=>'+='+dist(),scrub:.6,invalidateOnRefresh:true,refreshPriority:1,
        onUpdate:s=>{gsap.set(rm,{left:s.progress*100+'%'});rml.textContent='Лист '+pad(Math.min(6,1+Math.floor(s.progress*6)))+' / 06'}}});
      $$('.rc').forEach(c=>{const sk=c.querySelector('.sk'),pn=c.querySelector('.pn'),ph=c.querySelector('.ph');
        const t=gsap.timeline({scrollTrigger:{trigger:c,containerAnimation:tw,start:'left 82%',end:'left 22%',scrub:true}});
        t.fromTo(sk,{clipPath:'inset(0 0 0 0%)'},{clipPath:'inset(0 0 0 100%)',ease:'none'},0).fromTo(pn,{left:'0%',opacity:1},{left:'100%',ease:'none'},0)
         .to(pn,{opacity:0,duration:.05},.95).fromTo(ph,{scale:1.15},{scale:1,ease:'none'},0)});
      return()=>gsap.set(tr,{x:0})});
    mm.add('(max-width:860px)',()=>{
      $$('.rc').forEach(c=>{const sk=c.querySelector('.sk'),pn=c.querySelector('.pn');
        gsap.timeline({scrollTrigger:{trigger:c,start:'top 75%',end:'top 15%',scrub:true}})
         .fromTo(sk,{clipPath:'inset(0 0 0 0%)'},{clipPath:'inset(0 0 0 100%)',ease:'none'},0).fromTo(pn,{left:'0%',opacity:1},{left:'100%',ease:'none'},0)})});

    /* услуги */
    preview($$('.srv .row'),r=>r.dataset.pv);
    /* метод */
    const sg=$$('.sg'),nEl=$('.prc-n span');let cur=1;
    gsap.to('.prc-line',{scaleY:1,ease:'none',scrollTrigger:{trigger:'.prc-r',start:'top 50%',end:'bottom 50%',scrub:true}});
    sg.forEach((g,i)=>ScrollTrigger.create({trigger:g,start:'top 55%',end:'bottom 55%',onToggle:s=>{g.classList.toggle('on',s.isActive||s.progress===1);
      if(s.isActive&&cur!==i+1){const dir=i+1>cur?1:-1;cur=i+1;gsap.timeline().to(nEl,{yPercent:-100*dir,duration:.35,ease:'power3.in'}).add(()=>nEl.textContent=pad(cur)).fromTo(nEl,{yPercent:100*dir},{yPercent:0,duration:.6,ease:'expo.out'})}}}));
    /* призыв */
    gsap.fromTo('.cta img',{yPercent:-6,scale:1.1},{yPercent:6,scale:1,ease:'none',scrollTrigger:{trigger:'.cta',start:'top bottom',end:'bottom top',scrub:true}});
  }

  if(PAGE==='projects'){
    gsap.delayedCall(.5,()=>$('.ctl').classList.remove('hid'));
    ScrollTrigger.create({trigger:'.ft',start:'top 95%',onToggle:s=>$('.ctl').classList.toggle('hid',s.isActive)});
    {$$('.gc').forEach(c=>{const sk=c.querySelector('.sk'),pn=c.querySelector('.pn');
      gsap.timeline({scrollTrigger:{trigger:c,start:'top 80%',end:'top 25%',scrub:true}}).fromTo(sk,{clipPath:'inset(0 0 0 0%)'},{clipPath:'inset(0 0 0 100%)',ease:'none'},0).fromTo(pn,{left:'0%',opacity:1},{left:'100%',ease:'none'},0)})}
    gsap.from('.pj-hd h1 sup',{opacity:0,y:-20,duration:1,delay:.4,ease:'expo.out'});
  }

  if(PAGE==='project'){
    gsap.fromTo('.pp-im img',{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:'.pp-im',start:'top bottom',end:'bottom top',scrub:true}});
    $$('.pp-g figure').forEach((f,i)=>gsap.fromTo(f.querySelector('img'),{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:f,start:'top bottom',end:'bottom top',scrub:true}}));
    if(fine){const nx=$('.nx'),ni=$('.nx-im'),mx=gsap.quickTo(ni,'x',{duration:.5,ease:'power3'}),my=gsap.quickTo(ni,'y',{duration:.5,ease:'power3'});
      nx.addEventListener('mousemove',e=>{const r=nx.getBoundingClientRect();mx((e.clientX-r.left-r.width*.7)*.25);my((e.clientY-r.top-r.height/2)*.25)})}
  }

  if(PAGE==='contact'){
    gsap.fromTo('.ci-im img',{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:'.ci-im',start:'top bottom',end:'bottom top',scrub:true}});
    gsap.fromTo('#plan line.gl',{strokeDasharray:400,strokeDashoffset:400},{strokeDashoffset:0,duration:1.4,stagger:.01,ease:'power2.inOut',delay:.2});
  }
  ScrollTrigger.sort();ScrollTrigger.refresh();
});
})();
