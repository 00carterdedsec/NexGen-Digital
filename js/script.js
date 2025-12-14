// Lightweight interactions: reveal on scroll, contact mailto handler
document.addEventListener('DOMContentLoaded',function(){
  // set year
  const y = new Date().getFullYear();
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = y;

  // reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('active');
        obs.unobserve(e.target);
      }
    })
  },{threshold:0.12});
  reveals.forEach(r=>obs.observe(r));

  // contact form: open mailto with contents (fallback to mail client)
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(ev){
      ev.preventDefault();
      const data = new FormData(form);
      const name = data.get('name')||'';
      const email = data.get('email')||'';
      const message = data.get('message')||'';
      const to = 'info@nextgendigital.co.za'; // replace with your Google Workspace address
      const subject = encodeURIComponent('New project inquiry from '+name);
      const body = encodeURIComponent('Name: '+name+"\nEmail: "+email+"\n\nMessage:\n"+message);
      const mailto = `mailto:${to}?subject=${subject}&body=${body}`;
      window.location.href = mailto;
    });
  }
});
