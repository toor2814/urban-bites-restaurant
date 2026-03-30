// ── THE COOP — Main JavaScript ──

// Navbar scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Mobile menu toggle
const hamburger = document.querySelector('.nav-hamburger');
const navLinksEl = document.querySelector('.nav-links');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navLinksEl.style.display = navLinksEl.style.display === 'flex' ? 'none' : 'flex';
    navLinksEl.style.flexDirection = 'column';
    navLinksEl.style.position = 'absolute';
    navLinksEl.style.top = '72px';
    navLinksEl.style.left = '0';
    navLinksEl.style.right = '0';
    navLinksEl.style.background = 'rgba(13,13,13,0.98)';
    navLinksEl.style.padding = '24px';
    navLinksEl.style.gap = '20px';
    navLinksEl.style.backdropFilter = 'blur(20px)';
    navLinksEl.style.borderBottom = '1px solid rgba(255,107,0,0.15)';
  });
}

// Menu filter tabs
const filterTabs = document.querySelectorAll('.filter-tab');
const menuItems = document.querySelectorAll('.full-menu-card');

filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const category = tab.dataset.filter;
    menuItems.forEach(item => {
      if (category === 'all' || item.dataset.category === category) {
        item.style.display = 'flex';
        item.style.animation = 'fadeInUp 0.4s ease forwards';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.menu-card, .testimonial-card, .value-card, .team-card, .full-menu-card, .feature-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Reservation form submission
const reservationForm = document.getElementById('reservation-form');
if (reservationForm) {
  reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = reservationForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '✅ Reservation Confirmed!';
    btn.style.background = 'linear-gradient(135deg, #22C55E, #16A34A)';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.style.background = '';
      btn.disabled = false;
      reservationForm.reset();
    }, 4000);
  });
}

// Contact form submission
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    btn.innerHTML = '✅ Message Sent!';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.disabled = false;
      contactForm.reset();
    }, 3500);
  });
}

// Smooth active link highlighting
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// Interactive Rating Widget
const stars = document.querySelectorAll('.rating-stars .star');
const feedback = document.getElementById('rating-feedback');
let currentRating = 0;

if (stars.length > 0) {
  stars.forEach(star => {
    // Hover effects
    star.addEventListener('mouseover', function() {
      if (currentRating === 0) {
        const value = this.getAttribute('data-value');
        highlightStars(value, 'hovered');
      }
    });

    star.addEventListener('mouseout', function() {
      if (currentRating === 0) {
        removeHighlight('hovered');
      }
    });

    // Click to rate
    star.addEventListener('click', function() {
      currentRating = this.getAttribute('data-value');
      removeHighlight('hovered');
      highlightStars(currentRating, 'active');
      
      const messages = [
        "We're sorry to hear that. We'll do better!", 
        "Thanks for the feedback! We'll improve.", 
        "Not bad, but we aim for perfection!", 
        "Glad you liked it! See you again soon.", 
        "Awesome! Thank you for the glowing review!"
      ];
      
      feedback.style.opacity = 0;
      setTimeout(() => {
        feedback.textContent = messages[currentRating - 1];
        feedback.style.opacity = 1;
      }, 200);
    });
  });
}

function highlightStars(value, className) {
  stars.forEach(star => {
    if (star.getAttribute('data-value') <= value) {
      star.classList.add(className);
    }
  });
}

function removeHighlight(className) {
  stars.forEach(star => star.classList.remove(className));
}
