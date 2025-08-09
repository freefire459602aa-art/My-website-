
/* FILE: script.js */
// Simple interactions for the page
window.addEventListener('DOMContentLoaded', ()=>{
  const card = document.querySelector('.card');
  card.style.transform = 'translateY(10px)';
  setTimeout(()=>{ card.style.transition = 'transform .6s cubic-bezier(.2,.9,.2,1)'; }, 30);
  setTimeout(()=>{ card.style.transform = 'translateY(0)'; }, 60);

  const cta = document.getElementById('cta');
  const contact = document.getElementById('contact');
  attachWave(cta); attachWave(contact);

  cta.addEventListener('click', ()=> alert('Thanks for exploring — scroll the page or replace this with routing to your Story section.'));
  contact.addEventListener('click', ()=> window.location.href = 'mailto:your@email.example?subject=Hello%20Sajid');
});

function attachWave(btn){
  if(!btn) return;
  btn.addEventListener('mousemove', e=>{
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left;
    // Using the same accent colors as CSS
    btn.style.background = `linear-gradient(90deg, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0) 40%), conic-gradient(from ${x}deg at 50% 50%, #ff4d6d, #7c4dff, #00d4ff)`;
  });
  btn.addEventListener('mouseleave', ()=>{ btn.style.background = ''; });
}

// Add keyboard accessible focus styles
document.addEventListener('focusin', (e)=>{ if(e.target.classList && e.target.classList.contains('btn')) e.target.style.boxShadow = '0 10px 40px rgba(0,0,0,0.5)'; });
document.addEventListener('focusout', (e)=>{ if(e.target.classList && e.target.classList.contains('btn')) e.target.style.boxShadow = ''; });
