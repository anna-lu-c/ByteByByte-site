(() => {
 const gallery=document.querySelector('[data-gallery]'); if(!gallery)return;
 const portrait=gallery.querySelector('#heroPortrait'), name=gallery.querySelector('#heroName'), role=gallery.querySelector('#heroRole');
 const buttons=[...gallery.querySelectorAll('.hero-choice')];
 buttons.forEach(button=>button.addEventListener('click',()=>{
  if(button.getAttribute('aria-pressed')==='true')return;
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  portrait.src=button.dataset.src; portrait.alt=button.dataset.name;
  name.textContent=button.dataset.name; role.textContent=button.dataset.role;
  portrait.classList.remove('swap'); void portrait.offsetWidth; portrait.classList.add('swap');
 }));
})();
