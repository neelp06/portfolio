/* =============================================
   PORTFOLIO JAVASCRIPT
   This file controls how everything BEHAVES.
   ============================================= */


/* --- Smooth active nav link on scroll ---
   Highlights the correct nav link as you
   scroll through each section. */

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = 'var(--accent)';
    }
  });
});


/* --- Scroll-triggered fade-in ---
   Project cards and skill items fade in
   smoothly as you scroll down the page. */

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.project-card, .skill-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});


/* --- Project Modal ---
   Clicking a project card opens a popup
   with more details about that project. */

function openModal(title, desc, tags, link) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-desc').textContent = desc;
  document.getElementById('modal-link').href = link;

  const tagsContainer = document.getElementById('modal-tags');
  tagsContainer.innerHTML = tags
    .map(tag => `<span class="tag">${tag}</span>`)
    .join('');

  document.getElementById('modal-overlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(event) {
  if (event.target === document.getElementById('modal-overlay')) {
    closeModalDirect();
  }
}

function closeModalDirect() {
  document.getElementById('modal-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

// Close modal with Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModalDirect();
});


/* --- Toast Notification ---
   Shows a small popup message at the
   bottom of the screen. */

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}


/* --- Copy Email to Clipboard ---
   Clicking the email button copies the
   address and shows a confirmation toast. */

function copyEmail() {
  const email = 'alex@example.com';
  navigator.clipboard.writeText(email).then(() => {
    showToast('Email copied to clipboard!');
  }).catch(() => {
    showToast('Email: alex@example.com');
  });
}
