
'use strict';
const menu=document.querySelector('.menu'), mobile=document.querySelector('.mobilelinks');function closeMenu(){mobile.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}menu.addEventListener('click',()=>{const open=mobile.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});mobile.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));window.addEventListener('resize',()=>{if(innerWidth>900)closeMenu()});
const tabs=[...document.querySelectorAll('.tab')], projects=[...document.querySelectorAll('.project')];
const count=document.querySelector('.project-count');const visible=()=>projects.filter(p=>!p.hidden);function updateCount(){count.textContent=String(visible().length).padStart(2,'0')+' / '+String(projects.length).padStart(2,'0');}updateCount();
tabs.forEach(t=>t.addEventListener('click',()=>{tabs.forEach(b=>{b.classList.toggle('active',b===t);b.setAttribute('aria-pressed',String(b===t))});projects.forEach(p=>{p.hidden=t.dataset.filter!=='all'&&p.dataset.type!==t.dataset.filter;if(!p.hidden){p.classList.remove('filter-in');void p.offsetWidth;p.classList.add('filter-in')}});updateCount()}));
const dialog=document.querySelector('dialog');let current=0;function showProject(i){const list=visible();if(!list.length)return;current=(i+list.length)%list.length;const p=list[current];const im=dialog.querySelector('img');im.src=p.querySelector('img').src;im.alt=p.querySelector('img').alt;dialog.querySelector('h3').textContent=p.querySelector('h3').textContent;dialog.querySelector('p').textContent=p.dataset.desc;dialog.querySelector('.gallery-count').textContent=String(current+1).padStart(2,'0')+' / '+String(list.length).padStart(2,'0');if(!dialog.open)dialog.showModal()}
projects.forEach(p=>p.addEventListener('click',()=>showProject(visible().indexOf(p))));dialog.querySelector('.gallery-prev').addEventListener('click',()=>showProject(current-1));dialog.querySelector('.gallery-next').addEventListener('click',()=>showProject(current+1));dialog.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')showProject(current-1);if(e.key==='ArrowRight')showProject(current+1)});dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.querySelector('.detailcontact').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
document.querySelector('#contact-form').addEventListener('submit',e=>{e.preventDefault();document.querySelector('.formstatus').textContent='Ukážka prebehla úspešne. Žiadne údaje neboli odoslané ani uložené.'});

// Motion enhancement: no external dependencies; content remains visible without JS.
(()=>{
 const preference=matchMedia('(prefers-reduced-motion: reduce)'); const reduce={get matches(){return preference.matches||document.documentElement.classList.contains('no-motion')},addEventListener:(...args)=>preference.addEventListener(...args)};
 const hero=document.querySelector('.hero'), bar=document.querySelector('.reading-progress'), header=document.querySelector('.nav');
 const links=[...document.querySelectorAll('.links a')];
 const sections=links.map(a=>document.querySelector(a.getAttribute('href'))).filter(Boolean);
 document.querySelectorAll('.strip a').forEach((el,i)=>el.style.setProperty('--i',i));
 let px=0,py=0,x=0,y=0,sy=0,targetY=0,raf=0,dirty=true;
 function queue(){if(!raf)raf=requestAnimationFrame(frame)}
 function frame(){raf=0;const top=scrollY, max=document.documentElement.scrollHeight-innerHeight;
  if(dirty){bar.style.transform=`scaleX(${max>0?Math.max(0,Math.min(1,top/max)):0})`;header.classList.toggle('is-scrolled',top>24);let current=sections[0];for(const sec of sections){if(sec.getBoundingClientRect().top<=innerHeight*.32)current=sec}links.forEach(a=>{if(a.hash==='#'+current.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});targetY=(!reduce.matches&&innerWidth>900)?Math.min(top,hero.offsetHeight)*.15:0;hero.style.setProperty('--fade',innerWidth>900&&!reduce.matches?Math.max(.15,1-top/(hero.offsetHeight*1.3)):1);dirty=false;}
  if(reduce.matches){px=py=x=y=sy=targetY=0;}else{x+=(px-x)*.075;y+=(py-y)*.075;sy+=(targetY-sy)*.10;}
  hero.style.setProperty('--mx',x.toFixed(2)+'px');hero.style.setProperty('--my',y.toFixed(2)+'px');hero.style.setProperty('--sy',sy.toFixed(2)+'px');
  if(Math.abs(px-x)+Math.abs(py-y)+Math.abs(targetY-sy)>.12)queue();
 }
 function update(){dirty=true;queue()}
 addEventListener('scroll',update,{passive:true});addEventListener('resize',()=>{px=py=0;update()},{passive:true});
 hero.addEventListener('pointermove',e=>{if(reduce.matches||innerWidth<=900||e.pointerType!=='mouse')return;const r=hero.getBoundingClientRect();px=((e.clientX-r.left)/r.width-.5)*24;py=((e.clientY-r.top)/r.height-.5)*14;queue()},{passive:true});hero.addEventListener('pointerleave',()=>{px=py=0;queue()});
 const items=[];function add(el,i=0){if(!el||items.includes(el))return;el.classList.add('motion-item');el.style.setProperty('--delay',Math.min(i,4)*90+'ms');items.push(el)}
 document.querySelectorAll('.section-head,.about>div,.process .eyebrow,.process h2,.contact>div,.contact form').forEach(el=>add(el));
 document.querySelector('.about>div:first-child').classList.add('motion-image');
 document.querySelectorAll('.services,.projectgrid,.steps,.values').forEach(group=>[...group.children].forEach((el,i)=>add(el,i)));
 let observer;
 function setup(){if(observer)observer.disconnect();items.forEach(el=>el.classList.remove('waiting'));if(reduce.matches||!('IntersectionObserver' in window))return;observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');observer.unobserve(e.target)}}),{threshold:0.06,rootMargin:'0px 0px -15px 0px'});items.forEach(el=>{if(el.getBoundingClientRect().top>innerHeight-35){el.classList.add('waiting');observer.observe(el)}})}
 setup();reduce.addEventListener('change',()=>{setup();update()});
 tabs.forEach(t=>t.addEventListener('click',()=>{projects.filter(p=>!p.hidden).forEach(p=>{p.classList.remove('waiting','filter-in');if(observer)observer.unobserve(p);if(!reduce.matches){void p.offsetWidth;p.classList.add('filter-in')}})}));
 update();
})();
