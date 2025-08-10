console.log("Portfolio script running ✔");
// Smooth scrolling for nav links
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const targetId = link.getAttribute('href');
    const target = document.querySelector(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Change header background on scroll
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 50);
});

// Simple form submission feedback
const form = document.querySelector('form');
form.addEventListener('submit', e => {
  e.preventDefault();
  alert('✅ Thanks for your message! I will get back to you soon. 🙌');
  form.reset();
});
