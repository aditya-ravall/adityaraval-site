(()=>{
 const files=[
  'assets/certifications/acmegrade.jpg',
  'assets/certifications/Deloitte.png',
  'assets/certifications/Commonwealth.png',
  'assets/certifications/Ai-Cybersecurity.jpg',
  'assets/certifications/Cybersecurity.png',
  'assets/certifications/Mastercard.png'
 ];
 const modal=document.getElementById('cert-lightbox');
 const image=document.getElementById('cert-lightbox-image');
 const close=modal.querySelector('.cert-close');
 let returnFocusTo=null;

 function openCertificate(btn){
  const n=Number(btn.getAttribute('data-cert'));
  if(!Number.isInteger(n)||!files[n]||typeof modal.showModal!=='function')return;
  returnFocusTo=btn;
  image.src=files[n];
  image.alt=btn.getAttribute('aria-label')||'Certificate preview';
  document.body.classList.add('cert-open');
  modal.showModal();
  close.focus();
 }

 function closeCertificate(){
  if(modal.open) modal.close();
 }

 document.querySelectorAll('[data-cert]').forEach(btn=>{
  btn.addEventListener('click',()=>openCertificate(btn));
 });

 close.addEventListener('click',closeCertificate);
 modal.addEventListener('click',e=>{
  if(e.target===modal) closeCertificate();
 });
 modal.addEventListener('close',()=>{
  document.body.classList.remove('cert-open');
  if(returnFocusTo&&returnFocusTo.isConnected)returnFocusTo.focus();
  returnFocusTo=null;
 });
})();