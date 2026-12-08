
const toggle=document.getElementById('menuToggle'),nav=document.getElementById('navlinks');toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}));
const revealObserver=('IntersectionObserver' in window)?new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');revealObserver.unobserve(e.target)}}),{threshold:.08}):null;document.querySelectorAll('.reveal').forEach(el=>revealObserver?revealObserver.observe(el):el.classList.add('visible'));
const topBtn=document.getElementById('scrolltop');addEventListener('scroll',()=>topBtn.classList.toggle('show',scrollY>650),{passive:true});topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

const bits=[...document.querySelectorAll('.bit')], total=document.querySelector('#total'), feedback=document.querySelector('#feedback'); function update(){total.value=bits.filter(b=>b.getAttribute('aria-pressed')==='true').reduce((n,b)=>n+Number(b.dataset.weight),0)} bits.forEach(b=>b.addEventListener('click',()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));update();feedback.textContent='Проверь выбранные разряды.'}));document.querySelector('#checkBits').onclick=()=>{feedback.textContent=bits.every(b=>(b.getAttribute('aria-pressed')==='true')===(b.querySelector('strong').textContent==='1'))?'Верно! 32 + 8 + 4 + 1 = 45.':'Пока неверно. Выбери только разряды с единицами.'};document.querySelector('#resetBits').onclick=()=>{bits.forEach(b=>b.setAttribute('aria-pressed','false'));update();feedback.textContent='Выбери нужные разряды.'};const copyButton=document.querySelector('#copyEmail');
if(copyButton) copyButton.onclick=async()=>{
 const address=document.querySelector('#projectEmail');
 const status=document.querySelector('#copyStatus');
 const value=address.textContent.trim();
 try { if(!navigator.clipboard) throw new Error('Clipboard unavailable'); await navigator.clipboard.writeText(value); status.textContent='Адрес скопирован.'; return; } catch(e) {}
 const field=document.createElement('textarea'); field.value=value; field.setAttribute('readonly',''); field.style.position='fixed'; field.style.opacity='0'; document.body.appendChild(field); field.select();
 let copied=false; try { copied=document.execCommand('copy'); } catch(e) {} finally { field.remove(); }
 copyButton.focus();
 if(copied){status.textContent='Адрес скопирован.';} else { const selection=window.getSelection(); if(selection){const range=document.createRange();range.selectNodeContents(address);selection.removeAllRanges();selection.addRange(range);} status.textContent='Скопируй выделенный адрес вручную.'; }
};
