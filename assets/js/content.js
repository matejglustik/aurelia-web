/* CMS content is applied before interactive components are initialized. */
(async()=>{
const sections=['hero','services','projects','about','process','contact','footer','settings'];
const q=s=>document.querySelector(s);
function element(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n}
function media(value){if(typeof value!=='string')return null;const p=value.replace(/^\/+/, '');if(!p.startsWith('assets/images/')||p.split('/').includes('..'))return null;const url=new URL(p,document.baseURI);return url.origin===location.origin?url.href:null}
function lines(el,v){el.replaceChildren();String(v).split(/\r?\n/).forEach((line,i)=>{if(i)el.append(document.createElement('br'));el.append(document.createTextNode(line))})}
function icon(id,size){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('width',size);svg.setAttribute('height',size);svg.setAttribute('viewBox','0 0 28 28');svg.setAttribute('fill','none');svg.setAttribute('stroke','currentColor');const use=document.createElementNS(svg.namespaceURI,'use');use.setAttribute('href','#'+(['house','layers','wall','plan'].includes(id)?id:'house'));svg.append(use);return svg}
try{
if(location.protocol!=='file:'){
 const data=Object.fromEntries(await Promise.all(sections.map(async name=>{try{const r=await fetch(new URL(`content/${name}.json`,document.baseURI),{cache:'no-cache'});if(!r.ok)throw Error(r.status);return [name,await r.json()]}catch(e){console.warn('CMS fallback:',name,e);return [name,{}]}})));
 const attrs={'data-cms':null,'data-cms-lines':null,'data-cms-src':'src','data-cms-alt':'alt','data-cms-data-desc':'data-desc'};
 for(const [binding,attr] of Object.entries(attrs))for(const el of document.querySelectorAll(`[${binding}]`)){
 const [section,key]=el.getAttribute(binding).split('.');const v=data[section]?.[key];if(typeof v!=='string')continue;
 if(attr==='src'){const url=media(v);if(url)el.src=url}else if(attr)el.setAttribute(attr,v);else if(binding==='data-cms-lines')lines(el,v);else el.textContent=v;
 }
 if(Array.isArray(data.services?.items)){
 const grid=q('.services'),strip=q('.strip-inner');grid.replaceChildren();strip.replaceChildren();
 data.services.items.forEach((s,i)=>{const a=element('article','service');const top=element('div','service-top');top.append(icon(s.icon,36),document.createTextNode(String(i+1).padStart(2,'0')));const image=media(s.image);if(image){const im=element('img','service-image');im.src=image;im.alt='';im.loading='lazy';a.append(im)}a.append(top,element('h3','',s.title),element('p','',s.text));grid.append(a);if(i<4){const link=element('a');link.href='#sluzby';const txt=element('span');lines(txt,s.shortcut||s.title);link.append(icon(s.icon,30),txt);strip.append(link)}});
 q('.strip').hidden=data.services.items.length===0;
 }
 if(Array.isArray(data.projects?.items)){
 const grid=q('.projectgrid');grid.replaceChildren();for(const p of data.projects.items){const b=element('button','project');b.type='button';b.dataset.type=p.type||'home';b.dataset.desc=p.description||'';const photo=element('div','photo');const img=element('img');img.alt=p.alt||p.title||'';img.loading='lazy';const url=media(p.image);if(url)img.src=url;photo.append(img);const title=element('div','projecttitle');title.append(element('h3','',p.title),element('span','','↗'));b.append(photo,element('small','',p.category),title);grid.append(b)}
 }
 const hero=data.hero||{};if(hero.brand){q('.footer .brandname').textContent=hero.brand;q('.brand').setAttribute('aria-label',hero.brand+' — Domov');document.title=hero.brand+' — '+(hero.subtitle||'')}
 const logo=media(hero.logo);if(logo){q('#cms-logo').src=logo;q('#cms-logo').hidden=false;q('.nav .brand svg').hidden=true}
 const c=data.contact||{}, detail=q('#cms-contact-details');if(c.email&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)){const a=element('a','',c.email);a.href='mailto:'+c.email;detail.append(a)}if(c.phone){const a=element('a','',c.phone);a.href='tel:'+c.phone.replace(/[^\d+]/g,'');detail.append(a)}if(c.address){const p=element('p');lines(p,c.address);detail.append(p)}
 const footer=data.footer||{};const ft=q('.footer-inner');const footerImage=media(footer.image);if(footerImage)q('.footer-backdrop').style.setProperty('--footer-photo',`url(${JSON.stringify(footerImage)})`);if(typeof footer.glass_opacity==='number'&&Number.isFinite(footer.glass_opacity))ft.style.setProperty('--footer-opacity',String(Math.max(35,Math.min(90,footer.glass_opacity))/100));const footerDetails=q('#footer-contact-details');if(footer.show_contact!==false&&footerDetails){for(const node of detail.children)footerDetails.append(node.cloneNode(true))}
 const settings=data.settings||{};for(const [k,v] of Object.entries({background:'--bg',panel:'--panel',text:'--text',accent:'--accent',muted:'--muted'})){if(/^#[0-9a-f]{6}$/i.test(settings[k]||''))document.documentElement.style.setProperty(v,settings[k]);}
 if(settings.seo_title)document.title=settings.seo_title;if(settings.seo_description)q('meta[name=description]').content=settings.seo_description;
 if(settings.animations===false)document.documentElement.classList.add('no-motion');
}
}catch(e){console.warn('CMS content error; using available fallback',e)}
const script=document.createElement('script');script.src='assets/js/main.js';document.body.append(script);
})();
