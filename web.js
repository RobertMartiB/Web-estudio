(()=>{const H=document.documentElement;if(H.classList.contains('mw-em'))return;
const q=s=>document.querySelector(s),yo=location.pathname.split('/').pop()||'index.html';
document.querySelectorAll('.mw-side a').forEach(a=>{if(a.getAttribute('href')===yo){a.setAttribute('aria-current','page');a.scrollIntoView({block:'nearest'})}});
const m=q('.mw-top button'),abre=v=>{H.classList.toggle('mw-on',v);m.setAttribute('aria-expanded',v)};
m.onclick=()=>abre(!H.classList.contains('mw-on'));q('.mw-veil').onclick=()=>abre(false);
const b=q('.mw-cb'),c=q('.mw-calc');if(yo==='calculadora.html'){b.remove();c.remove()}
else b.onclick=()=>{if(!c.firstChild){const f=document.createElement('iframe');f.src='calculadora.html';f.title='Calculadora científica';c.append(f)}const v=c.classList.toggle('on');b.textContent=v?'Cerrar calculadora':'Calculadora';b.setAttribute('aria-expanded',v)};
addEventListener('keydown',e=>{if(e.key==='Escape')abre(false)});
})();
