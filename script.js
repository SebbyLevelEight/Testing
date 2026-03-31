const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const yearEl = document.getElementById('year');
const form = document.querySelector('.contact-form');
const note = document.querySelector('.form-note');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

if (form && note) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      note.textContent = 'Please complete all required fields before submitting.';
      note.style.color = '#b91c1c';
      return;
    }

    note.textContent = 'Thanks! Your enquiry has been received. Our team will contact you shortly.';
    note.style.color = '#065f46';
    form.reset();
  });
}
