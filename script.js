/* ═══════════════════════════════════════
   PORTFOLIO - SCRIPT.JS
   ═══════════════════════════════════════ */

/* ── 1. TYPING ANIMATION ── */
const roles = ['AI Engineer', 'Machine Learning Engineer', 'Software Developer', 'Python Developer'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typedEl = document.getElementById('typed');

function typeEffect() {
  const currentWord = roles[roleIndex];

  if (!isDeleting) {
    typedEl.textContent = currentWord.slice(0, ++charIndex);
    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeEffect, 1600);
      return;
    }
  } else {
    typedEl.textContent = currentWord.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 55 : 100);
}

if (typedEl) {
  typeEffect();
}


/* ── 2. ACTIVE NAV LINK ON SCROLL & CLICK (FIXED) ── */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links a');

// Function jo active class ko update karegi
function changeActiveNav(currentId) {
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + currentId) {
      link.classList.add('active');
    }
  });
}

// Scroll detection logic
window.addEventListener('scroll', () => {
  let current = '';
  
  // Check karein agar user page ke bilkul end par pohanch gaya hai (Contact section ke liye)
  if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 50) {
    current = sections[sections.length - 1].id;
  } else {
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150; // Offset taake animation thoda pehle trigger ho
      if (window.scrollY >= sectionTop) {
        current = section.id;
      }
    });
  }

  if (current) {
    changeActiveNav(current);
  }
});

// Click detection logic (Jab user nav link par click kare)
navLinks.forEach(link => {
  link.addEventListener('click', function() {
    navLinks.forEach(l => l.classList.remove('active'));
    this.classList.add('active');
  });
});


/* ── 3. SKILL BARS & CIRCULAR CHARTS ANIMATION ON SCROLL ── */
const skillsSection = document.querySelector('#skills');

const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    /* Progress Bars */
    document.querySelectorAll('.skill-fill').forEach(bar => {
      bar.style.width = bar.dataset.w + '%';
    });

    /* Circular Charts */
    document.querySelectorAll('.circ-fg').forEach(circle => {
      const percent = parseInt(circle.dataset.pct);
      const radius = 45;
      const circumference = 2 * Math.PI * radius;
      circle.style.strokeDasharray = circumference;
      circle.style.strokeDashoffset = circumference - (circumference * percent / 100);
    });

    skillsObserver.unobserve(entry.target);
  });
}, { threshold: 0.3 });

if (skillsSection) {
  skillsObserver.observe(skillsSection);
}


/* ── 4. CONTACT FORM SUBMIT ── */
const submitBtn = document.querySelector('.btn-submit');

if (submitBtn) {
  submitBtn.addEventListener('click', () => {
    const name    = document.querySelector('input[placeholder="Enter Your Name"]').value.trim();
    const email   = document.querySelector('input[placeholder="Enter Your Email"]').value.trim();
    const subject = document.querySelector('input[placeholder="Enter Your Subject"]').value.trim();
    const message = document.querySelector('textarea[placeholder="Enter Your Message"]').value.trim();

    if (!name || !email || !subject || !message) {
      alert('Please fill in all fields before submitting.');
      return;
    }

    alert('Message sent successfully! Thank you, ' + name + '.');

    /* Clear form */
    document.querySelectorAll('.contact-form input').forEach(i => i.value = '');
    document.querySelector('.contact-form textarea').value = '';
  });
}