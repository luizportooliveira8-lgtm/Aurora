// Small helper: compensate fixed nav when clicking anchors
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e){
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if(!target) return;
    const navHeight = document.querySelector('nav').offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// Fade-in on scroll using Intersection Observer
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // one-time reveal
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Basic form handler (no backend) - shows success message and clears form
function handleSubmit(e){
  e.preventDefault();
  const form = e.target;
  // Here you can integrate EmailJS or similar. For now we simulate success:
  const btn = form.querySelector('button[type="submit"]');
  const oldText = btn.textContent;
  btn.textContent = 'Enviando...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Enviado ✓';
    form.reset();
    setTimeout(()=> {
      btn.textContent = oldText;
      btn.disabled = false;
    }, 1600);
  }, 900);
  return false;
}
