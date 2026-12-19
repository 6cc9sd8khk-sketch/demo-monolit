/* MONOLIT. Сайт — бетонная стена. Прокрутка — это день: солнце идёт по стене с 7:00 до заката. */
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const PAGE=document.body.dataset.page;
const R=document.documentElement;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ── проекты ── */
const P=[
 {id:'vrh',n:'Дом на хребте',t:'Частный дом',k:'house',city:'Сочи',y:2025,a:'420 м²',img:'p7',alt:'Бетонные консоли дома, вид снизу',x2:'p11',alt2:'Угол бетонной стены в косом утреннем солнце',
  d:'Дом врезан в склон так, что с дороги видна только бетонная плита кровли. Гостиная консолью нависает над долиной на 7 метров.',
  s:'Гостиная смотрит на запад: летом закат приходит прямо в торцевое окно, и шторы там не нужны до восьми вечера.',
  x:['Участок — крутой северный склон с видом на долину. Мы не стали выравнивать рельеф: дом ступенями повторяет его, а кровля стала зелёной террасой.','Монолитный бетон с отпечатком доски, дубовые полы, панорамное остекление без импостов. Дом греет тепловой насос, и со стороны дороги его почти не видно.']},
 {id:'pristan',n:'Пристань 9',t:'Жилой комплекс',k:'living',city:'Москва',y:2024,a:'18 400 м²',img:'p3',alt:'Бетонный фасад с вертикальными окнами',x2:'p6',alt2:'Бетонный корпус с тёплым светом в окнах',
  d:'Восемь корпусов вдоль Москвы-реки и общий променад. Террасы ступенями спускаются к воде.',
  s:'Корпуса развёрнуты так, что в каждой квартире солнце бывает не меньше трёх часов в день, даже на втором этаже.',
  x:['Квартал вырос на месте старых складов. Мы сохранили линию причала и сделали её общей: вдоль воды 600 метров променада, кафе и мастерские.','Каждый корпус развёрнут так, чтобы из всех квартир была видна река. Фасады из светлого кирпича и бетона повторяют ритм старых портовых построек.']},
 {id:'kamen',n:'Каменный павильон',t:'Общественное здание',k:'public',city:'Казань',y:2023,a:'960 м²',img:'p0',alt:'Белый потолок с рёбрами и верхним светом',x2:'p10',alt2:'Бетонная лестница без подступенков',
  d:'Выставочный павильон из местного известняка. Свет попадает только сверху, через 36 узких фонарей.',
  s:'В девять утра свет из фонарей лежит на западной стене, в три часа дня — на восточной. Экспозиция за день успевает выглядеть по-разному.',
  x:['Павильон стоит в парке, и ему нельзя было спорить с деревьями. Низкий объём, известняк из карьера в 40 километрах и ни одного окна на уровне глаз.','Верхний свет через 36 фонарей меняет пространство в течение дня, поэтому кураторы вешают работы по часам, а не только по темам.']},
 {id:'office',n:'Офис «Ракурс»',t:'Офис',k:'office',city:'Москва',y:2026,a:'3 200 м²',img:'p5',alt:'Стеклянный объём над кирпичным зданием',
  d:'Реконструкция табачной фабрики 1930-х: сохранили кирпич и фермы, добавили стеклянный атриум на всю высоту.',
  s:'Атриум застеклён только с севера: свет ровный весь день, и на мониторах нет бликов.',
  x:['Здание табачной фабрики 1934 года много лет пустовало. Мы обследовали каждую ферму и оставили всё, что можно было оставить.','Новый атриум собирает пять этажей в одно пространство. Офис на 260 рабочих мест, а кафе на первом этаже открыто для всего района.']},
 {id:'vinar',n:'Винодельня «Склон»',t:'Общественное здание',k:'public',city:'Абрау-Дюрсо',y:2025,a:'2 100 м²',img:'p8',alt:'Бетонная галерея с колоннами и мягким светом',
  d:'Погреба спрятаны в холм, над землёй только длинная дегустационная галерея с видом на виноградники.',
  s:'Галерея вытянута с востока на запад, а в погреба солнце не попадает совсем: там 14 °C круглый год без кондиционеров.',
  x:['Вино любит прохладу и темноту, поэтому производство и погреба ушли в холм. Над землёй остались галерея и терраса.','Стены погребов из бетона с местным щебнем. Они держат постоянную температуру без техники.']},
 {id:'loft',n:'Квартира на Патриарших',t:'Интерьер',k:'interior',city:'Москва',y:2024,a:'240 м²',img:'p12',alt:'Тёплый интерьер: круглый стол и диван у большого окна',x2:'p13',alt2:'Розовая ваза с сухоцветами на светлом фоне',
  d:'Интерьер двухуровневой квартиры: микроцемент, дуб и одна сквозная стальная лестница.',
  s:'Мы вскрыли часть перекрытия, и теперь утреннее солнце доходит до кухни на нижнем уровне.',
  x:['Квартира на последнем этаже дома 1920-х годов. Мы убрали лишние перегородки и вскрыли перекрытие, чтобы получить второй свет.','Палитра из трёх материалов: микроцемент, дуб и чёрная сталь. Свет встроен в архитектуру, светильников почти не видно.']}];
const KINDS=[['all','Все'],['house','Частные дома'],['living','Жильё'],['public','Общественные'],['office','Офисы'],['interior','Интерьеры']];
const link=p=>`project.html?id=${p.id}`;
const card=(p,cls='',more=false)=>`<a class="wk ${cls}" href="${link(p)}">
 <span class="op"><img src="img/${p.img}.webp" alt="${esc(p.alt)}" loading="lazy"></span>
 <span class="wk-t"><b>${esc(p.n)}</b><span>${esc(p.t)}, ${esc(p.city)}, ${p.y}</span></span>
 <span class="wk-s">${esc(p.s)}</span>${more?`<span class="wk-m">Площадь ${esc(p.a)}</span>`:''}</a>`;

/* ── оболочка: шапка, подвал, свет ── */
const NAV=[['projects.html','Проекты','projects'],['index.html#about','Бюро','about'],['index.html#srv','Услуги','srv'],['contact.html','Контакты','contact']];
const act=PAGE==='project'?'projects':PAGE;
const navA=NAV.map(n=>`<a href="${n[0]}"${n[2]===act?' aria-current="page"':''}>${n[1]}</a>`).join('');
$('.skip').insertAdjacentHTML('afterend',`<header class="hd g"><a class="logo" href="index.html" aria-label="MONOLIT, на главную">MONOLIT</a>
<nav class="nav" aria-label="Разделы">${navA}</nav><a class="hd-p" href="tel:+74950000000">+7 495 000-00-00</a></header>
<button class="mbtn" id="mbtn" aria-expanded="false" aria-controls="mnav">Меню</button>
<nav class="mnav" id="mnav" aria-label="Меню" hidden>${navA}<p class="small">studio@monolit.example<br>+7 495 000-00-00<br>Москва, Пречистенка, 00</p></nav>`);
$('main').insertAdjacentHTML('afterend',`<footer class="ft g">
 <p class="ft-q c">Солнце зашло. Бюро тоже.</p>
 <div class="ft-qt c"><p>Работаем по будням с 10 до 19. Оставьте заявку сейчас — прочитаем утром и перезвоним.</p>${PAGE==='contact'?'':'<a class="slot" href="contact.html">Оставить заявку</a>'}</div>
 <div class="ft-c">
  <div><h3>Бюро</h3><p>Москва, Пречистенка, 00<br>Пн–Пт, 10:00–19:00</p></div>
  <div><h3>Связь</h3><p><a href="tel:+74950000000">+7 495 000-00-00</a><br><a href="mailto:studio@monolit.example">studio@monolit.example</a></p></div>
  <div><h3>Разделы</h3><p><a href="projects.html">Проекты</a><br><a href="index.html#srv">Услуги и цены</a><br><a href="contact.html">Контакты</a></p></div>
 </div>
 <div class="ft-b"><span>© 2026 MONOLIT, архитектурное бюро</span><span>Демо-проект студии noise. Компания вымышленная.</span></div>
</footer>
<div class="amb" aria-hidden="true"></div><div class="sun" aria-hidden="true"><i class="win"><b></b></i></div>
<div class="dial" aria-hidden="true"><svg viewBox="0 0 40 22"><path class="arc" d="M2 20A18 18 0 0 1 38 20"/><path class="hz" d="M0 20.5H40"/><circle class="dot" id="dot" cx="2" cy="20" r="3"/></svg><div><b id="clk">07:00</b><span id="dir">восток</span></div></div>`);

/* меню на телефоне */
const mb=$('#mbtn'),mn=$('#mnav');
const menu=o=>{mb.setAttribute('aria-expanded',o);mn.hidden=!o;mb.textContent=o?'Закрыть':'Меню'};
mb.onclick=()=>menu(mn.hidden);
addEventListener('keydown',e=>{if(e.key==='Escape'&&!mn.hidden){menu(false);mb.focus()}});
$$('a',mn).forEach(a=>a.addEventListener('click',()=>menu(false)));

/* ── солнце ── */
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mixRGB=(a,b,k)=>a.map((v,i)=>Math.round(v+(b[i]-v)*k));
const ramp=(stops,t)=>{
  if(t<=stops[0][0])return hex(stops[0][1]);
  for(let i=1;i<stops.length;i++)if(t<=stops[i][0]){const[a,ca]=stops[i-1],[b,cb]=stops[i];return mixRGB(hex(ca),hex(cb),(t-a)/(b-a))}
  return hex(stops[stops.length-1][1]);
};
const rgb=c=>`rgb(${c[0]},${c[1]},${c[2]})`;
const AMB=[[7,'#dcd8de'],[8.5,'#f1ece8'],[11,'#ffffff'],[15,'#fdf7ee'],[17.3,'#f6e0c8'],[18.6,'#e9c7ad'],[19.3,'#c9b2ad'],[19.8,'#a29dab']];
const SUN=[[7,'#ffd2bb'],[8.5,'#ffe6cf'],[12,'#fff8ee'],[16,'#ffecd0'],[18,'#ffcf9c'],[19.2,'#ffb07a']];
const NIGHT=[96,100,118];
const DIRS=[[7.6,'восход'],[9.6,'восток'],[11.4,'юго-восток'],[13.4,'юг'],[15.6,'юго-запад'],[18.6,'запад'],[19.3,'закат'],[99,'сумерки']];
const T0=7,T1=19.7;
let dawn=reduce?1:0,last={};
const set=(k,v)=>{if(last[k]!==v){last[k]=v;R.style.setProperty(k,v)}};
const q=(v,s=.5)=>Math.round(v/s)*s;
const relief=$('#relief'),fsh=$('#fo-sh'),fhl=$('#fo-hl'),flp=$('#fo-lip'),fbl=$('#fo-bl');
const clk=$('#clk'),dir=$('#dir'),dot=$('#dot');
let heroVis=!!relief;
if(relief&&'IntersectionObserver'in window)new IntersectionObserver(e=>{heroVis=e[0].isIntersecting}).observe(relief);

function frac(){const m=Math.max(1,R.scrollHeight-innerHeight);let f=Math.min(1,Math.max(0,scrollY/m));if(reduce)f=Math.round(f*6)/6;return f}
function apply(){
  const t=T0+(T1-T0)*frac();
  const u=Math.min(1,Math.max(0,(t-7)/12)),s=Math.sin(Math.PI*u),c=Math.cos(Math.PI*u);
  const el=7+55*s,L=Math.min(4,1/Math.tan(el*Math.PI/180));
  let dx=c,dy=.35+.65*s;const n=Math.hypot(dx,dy);dx/=n;dy/=n;
  const len=(.7+L*.85)*dawn;
  const sx=dx*len,sy=dy*len;
  set('--ox',q(sx*3.2)+'px');set('--oy',q(sy*3.2)+'px');set('--ob',q(6+len*4,1)+'px');
  set('--dx',q(sx*2.6)+'px');set('--dy',q(sy*2.6)+'px');set('--db',q(4+len*3,1)+'px');
  set('--hx',(c>.2?1:c<-.2?-1:0)+'px');
  set('--u',u.toFixed(3));set('--s',s.toFixed(3));
  // окно света
  const so=Math.max(0,Math.min(1,(19.45-t)/.45))*(1-.28*s)*dawn;
  set('--so',so.toFixed(2));
  set('--wx',(-16+u*74).toFixed(1)+'vw');set('--wy',(4+s*30+(1-dawn)*16).toFixed(1)+'vh');
  set('--sk',(-c*36).toFixed(1)+'deg');set('--sw',(1+(1-s)*.75).toFixed(2));
  set('--sun',rgb(ramp(SUN,t)));
  set('--amb',rgb(mixRGB(NIGHT,ramp(AMB,t),dawn)));
  // часы
  const tt=dawn<1?6.2+(t-6.2)*dawn:t;
  const mins=Math.round(tt*60/5)*5,hh=Math.floor(mins/60),mm=mins%60;
  clk.textContent=`${String(hh).padStart(2,'0')}:${String(mm).padStart(2,'0')}`;
  dir.textContent=dawn<1?'рассвет':DIRS.find(d=>tt<d[0])[1];
  const ua=Math.min(1.08,Math.max(-.08,(tt-7)/12));
  dot.setAttribute('cx',(20-18*Math.cos(Math.PI*ua)).toFixed(2));dot.setAttribute('cy',(20-18*Math.sin(Math.PI*ua)).toFixed(2));
  // рельеф букв: длинные тени утром, короткие в полдень
  if(relief&&heroVis){
    const k=2.6;
    fsh.setAttribute('dx',(sx*k).toFixed(1));fsh.setAttribute('dy',(sy*k).toFixed(1));
    fbl.setAttribute('stdDeviation',(.8+len*.35).toFixed(2));
    fhl.setAttribute('dx',(-dx*1.8*dawn).toFixed(2));fhl.setAttribute('dy',(-dy*1.8*dawn).toFixed(2));
    flp.setAttribute('dx',(dx*1.3).toFixed(2));flp.setAttribute('dy',(dy*1.3).toFixed(2));
  }
}
let raf=0;const req=()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;apply()})};
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
apply();

/* рассвет при загрузке: стена из темноты, буквы проявляются в косом свете */
if(!reduce){
  const t0=performance.now(),D=2600;
  const ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  const step=now=>{const x=Math.min(1,(now-t0)/D);dawn=ease(x);apply();if(x<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}

/* надпись MONOLIT подгоняется под ширину стены */
if(relief){
  const tx=$('#relief-t');
  const fit=()=>{try{
    const b=tx.getBBox();const cv=document.createElement('canvas').getContext('2d');
    cv.font='190px "Tenor Sans", serif';const m=cv.measureText('MONOLIT');
    const asc=m.actualBoundingBoxAscent||136,desc=m.actualBoundingBoxDescent||0;
    const top=150-asc,h=asc+desc,pad=14;
    relief.setAttribute('viewBox',`${(b.x-pad).toFixed(1)} ${(top-pad).toFixed(1)} ${(b.width+pad*2).toFixed(1)} ${(h+pad*2).toFixed(1)}`);
  }catch(e){}};
  fit();(document.fonts&&document.fonts.ready||Promise.resolve()).then(()=>{fit();req()});
}

/* ── главная: шесть проёмов ── */
if(PAGE==='home'){
  const order=['vrh','pristan','vinar','kamen','office','loft'];
  $('#wk-g').innerHTML=order.map((id,i)=>card(P.find(p=>p.id===id),'L'+(i+1))).join('');
}

/* ── проекты с фильтром ── */
if(PAGE==='projects'){
  const fl=$('#flt'),g=$('#pj-g');
  const has=k=>k==='all'||P.some(p=>p.k===k);
  fl.innerHTML=KINDS.filter(k=>has(k[0])).map(k=>`<button type="button" data-k="${k[0]}" aria-pressed="${k[0]==='all'}">${k[1]}</button>`).join('')+'<span class="flt-n" id="flt-n"></span>';
  const plural=n=>n%10===1&&n%100!==11?'проект':(n%10>=2&&n%10<=4&&(n%100<10||n%100>=20))?'проекта':'проектов';
  const show=k=>{const L=P.filter(p=>k==='all'||p.k===k);g.innerHTML=L.map(p=>card(p,'',true)).join('');$('#flt-n').textContent=`${L.length} ${plural(L.length)}`;
    $$('button',fl).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));req()};
  fl.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.k)});
  show('all');
}

/* ── страница проекта ── */
if(PAGE==='project'){
  const id=new URLSearchParams(location.search).get('id');
  const i=Math.max(0,P.findIndex(p=>p.id===id)),p=P[i],prev=P[(i+P.length-1)%P.length],next=P[(i+1)%P.length];
  const found=P.some(x=>x.id===id);
  document.title=`${p.n} — MONOLIT, архитектурное бюро`;
  $('#pd').innerHTML=`<div class="pd-h g" style="grid-column:1/-1">
   <p class="pd-back"><a class="ln" href="projects.html">Все проекты</a>${found||!id?'':'. Такого проекта нет, поэтому показываем первый.'}</p>
   <h1 class="cast">${esc(p.n)}</h1>
   <dl class="pd-facts"><div><dt>Тип</dt><dd>${esc(p.t)}</dd></div><div><dt>Город</dt><dd>${esc(p.city)}</dd></div><div><dt>Год</dt><dd>${p.y}</dd></div><div><dt>Площадь</dt><dd>${esc(p.a)}</dd></div></dl>
   <span class="op pd-main"><img src="img/${p.img}.webp" alt="${esc(p.alt)}"></span>
   <p class="pd-sun cast"><small>Где солнце</small>${esc(p.s)}</p>
   <div class="pd-x"><p class="lead">${esc(p.d)}</p>${p.x.map(x=>`<p>${esc(x)}</p>`).join('')}</div>
   ${p.x2?`<span class="op pd-x2"><img src="img/${p.x2}.webp" alt="${esc(p.alt2)}" loading="lazy"></span>`:''}
   <nav class="pd-nav" aria-label="Другие проекты"><a href="${link(prev)}"><span>Предыдущий</span><b>${esc(prev.n)}</b></a><a href="${link(next)}"><span>Следующий</span><b>${esc(next.n)}</b></a></nav>
  </div>`;
  req();
}

/* ── заявка ── */
if(PAGE==='contact'){
  const TYPES=[['house','Частный дом','дом'],['living','Жильё','жилой проект'],['public','Общественное','здание'],['interior','Интерьер','интерьер'],['rebuild','Реконструкция','реконструкцию']];
  const BUD=['до 30 млн ₽','30–100 млн ₽','больше 100 млн ₽','пока не знаю'];
  const pre=new URLSearchParams(location.search).get('t');
  $('#ch-type').innerHTML=TYPES.map(([k,v])=>`<label><input type="radio" name="type" value="${v}"${k===pre?' checked':''}><span>${v}</span></label>`).join('');
  $('#ch-budget').innerHTML=BUD.map(v=>`<label><input type="radio" name="budget" value="${v}"><span>${v}</span></label>`).join('');
  const f=$('#form'),ok=$('#ok');
  const bad=(el,on)=>{el.setAttribute('aria-invalid',on);$('#e-'+el.name).hidden=!on};
  ['name','contact'].forEach(n=>f[n].addEventListener('input',()=>{if(f[n].value.trim())bad(f[n],false)}));
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const nm=f.name.value.trim(),ct=f.contact.value.trim();
    bad(f.name,!nm);bad(f.contact,!ct);
    if(!nm){f.name.focus();return}if(!ct){f.contact.focus();return}
    const tv=(f.querySelector('[name=type]:checked')||{}).value,type=(TYPES.find(x=>x[1]===tv)||[])[2];
    ok.innerHTML=`<h2 class="cast">Спасибо, ${esc(nm)}. Заявка у&nbsp;нас.</h2>
     <p class="lead">Архитектор позвонит в&nbsp;течение рабочего дня${type?` и&nbsp;расспросит про ${esc(type)}`:''}. Потом договоримся о&nbsp;выезде — лучше утром, пока солнце низко и&nbsp;хорошо видно рельеф.</p>
     <span class="op"><img src="img/p11.webp" alt="Угол бетонной стены в утреннем солнце"></span>
     <p style="margin-top:22px"><a class="ln" href="projects.html">Пока ждёте — посмотрите проекты</a></p>`;
    f.hidden=true;ok.hidden=false;ok.focus();req();
  });
}
})();
