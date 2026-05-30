
// Intersection Observer for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.fade-in-up').forEach(el => observer.observe(el));
});

// Lightbox logic
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');

document.querySelectorAll('.gallery-img').forEach(img => {
    img.addEventListener('click', () => {
        lightboxImg.src = img.src;
        lightbox.classList.add('active');
    });
});

if(lightboxClose) lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
if(lightbox) lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) lightbox.classList.remove('active');
});

// Menu Detail Modal
const menuItems = document.querySelectorAll('.menu-card');
const modal = document.getElementById('detail-modal');
const title = document.getElementById('modal-title');
const text = document.getElementById('modal-text');
const meta = document.getElementById('modal-meta');
const mImg = document.getElementById('modal-img');

menuItems.forEach(el => {
  el.addEventListener('click', (e) => {
    e.stopPropagation();
    title.textContent = el.dataset.detailTitle;
    text.textContent = el.dataset.detailText;
    meta.textContent = el.dataset.detailMeta;

    const imgSrc = el.dataset.detailImg;
    if(imgSrc) {
        mImg.src = imgSrc;
        mImg.style.display = 'block';
    } else {
        mImg.style.display = 'none';
    }
    modal.classList.add('is-open');
  });
});

document.querySelectorAll('.modal-close, .modal-overlay').forEach(el => {
  el.addEventListener('click', () => {
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('is-open'));
  });
});

const auth = document.getElementById('auth-modal');
const btnRegisterLoyalty = document.getElementById('register-loyalty');
if(btnRegisterLoyalty) btnRegisterLoyalty.addEventListener('click', () => auth.classList.add('is-open'));

const prof = document.getElementById('profile-modal');
const btnOpenProfile = document.getElementById('open-profile');
if(btnOpenProfile) btnOpenProfile.addEventListener('click', () => prof.classList.add('is-open'));

document.querySelectorAll('a[href="#booking"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
  });
});

// Обработка формы резерва (без отправки на сервер)
const bookingForm = document.getElementById('booking-form');
const bookingSuccess = document.getElementById('booking-success');

if (bookingForm && bookingSuccess) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    bookingSuccess.textContent = 'Заявка отправлена! Мы свяжемся с вами в ближайшее время.';
    bookingForm.reset();
  });
}

// Плавный скролл к секции бронирования
document.querySelectorAll('a[href="#booking"]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById('booking');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Бургер-меню
const navToggle = document.querySelector('.nav-toggle');
const mainNav = document.querySelector('.main-nav');
const navLinks = document.querySelectorAll('.nav-list a');

if (navToggle && mainNav) {
  navToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Закрываем меню после выбора пункта
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

