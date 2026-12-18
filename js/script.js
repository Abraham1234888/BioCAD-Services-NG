document.getElementById('year').textContent=new Date().getFullYear();
const nav=document.getElementById('nav');
document.getElementById('menuBtn').addEventListener('click',()=>nav.classList.toggle('open'));
nav.addEventListener('click',()=>nav.classList.remove('open'));
document.getElementById('bookingForm').addEventListener('submit',function(e){
 e.preventDefault();
 const d=new FormData(this);
 const msg=`Hello BioCAD Services, I want to register / make an enquiry.%0A%0AName: ${encodeURIComponent(d.get('name'))}%0APhone: ${encodeURIComponent(d.get('phone'))}%0AEmail: ${encodeURIComponent(d.get('email')||'-')}%0ALocation: ${encodeURIComponent(d.get('location'))}%0ACourse: ${encodeURIComponent(d.get('course'))}%0APreferred Start Date: ${encodeURIComponent(d.get('date')||'-')}%0AMessage: ${encodeURIComponent(d.get('message')||'-')}`;
 window.open(`https://wa.me/2348030849732?text=${msg}`,'_blank');
});