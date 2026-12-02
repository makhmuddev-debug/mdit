document.documentElement.classList.add('js');
(()=>{const h=document.querySelector('.hdr'),b=document.querySelector('.burger');
addEventListener('scroll',()=>h&&h.classList.toggle('scrolled',scrollY>20),{passive:true});
if(b)b.addEventListener('click',()=>{const o=document.body.classList.toggle('menu-open');b.setAttribute('aria-expanded',o)});
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu-open')));
document.querySelectorAll('[data-st]').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--i',i)));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('[data-rv],[data-st]').forEach(el=>io.observe(el));
})();
