// Sticky header shadow on scroll
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 20);
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  nav.classList.toggle('open');
  document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
});

// Close nav when a link is clicked
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// Contact form – WhatsApp redirect
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const name    = document.getElementById('name').value.trim();
  const phone   = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const message = document.getElementById('message').value.trim();

  const text = `Hello, I need plumbing help!\n\nName: ${name}\nPhone: ${phone}\nService: ${service || 'General enquiry'}\nMessage: ${message || 'Please contact me.'}`;
  const url  = `https://wa.me/971563889560?text=${encodeURIComponent(text)}`;

  document.getElementById('form-success').style.display = 'block';
  this.reset();

  setTimeout(() => { window.open(url, '_blank'); }, 600);
  setTimeout(() => { document.getElementById('form-success').style.display = 'none'; }, 5000);
});

// Scroll-in animation for cards
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.service-card, .feature-card, .review-card, .step').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .45s ease, transform .45s ease';
  observer.observe(el);
});
