(()=>{
 const files=['assets/certifications/acmegrade.jpg','assets/certifications/Deloitte.png','assets/certifications/Commonwealth.png','assets/certifications/Ai-Cybersecurity.jpg','assets/certifications/Cybersecurity.png','assets/certifications/Mastercard.png'];
 const modal=document.getElementById('cert-lightbox'), image=document.getElementById('cert-lightbox-image'), close=modal.querySelector('.cert-close');
 function hide(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('cert-open');}
 document.querySelectorAll('[data-cert]').forEach(btn=>btn.addEventListener('click',()=>{const n=Number(btn.getAttribute('data-cert'));if(!Number.isInteger(n)||!files[n])return;image.src=files[n];image.alt=btn.getAttribute('aria-label')||'Certificate preview';modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('cert-open');close.focus();}));
 close.addEventListener('click',hide);modal.addEventListener('click',e=>{if(e.target===modal)hide();});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))hide();});
})();
