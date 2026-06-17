// =============================================
// SHREYA KUILA PORTFOLIO - JavaScript
// =============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Navbar Scroll Effect ----
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveNavLink();
  }, { passive: true });

  // ---- Hamburger Menu ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    hamburger.classList.toggle('active');
  });

  // Close menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
    });
  });

  // ---- Active Nav Link on Scroll ----
  function updateActiveNavLink() {
    const sections = ['hero', 'about', 'education', 'skills', 'certifications', 'contact'];
    const navMap = { hero: 'nav-home', about: 'nav-about', education: 'nav-education', skills: 'nav-skills', certifications: 'nav-certs', contact: 'nav-contact' };
    let currentSection = 'hero';

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 120) {
        currentSection = id;
      }
    });

    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const activeLink = document.getElementById(navMap[currentSection]);
    if (activeLink) activeLink.classList.add('active');
  }

  // ---- Scroll Reveal Animation ----
  const revealElements = document.querySelectorAll('.glass-card, .timeline-item, .section-header, .hero-badge, .hero-name, .hero-tagline, .hero-contacts, .hero-cta, .hero-photo-wrapper');

  revealElements.forEach((el, i) => {
    el.classList.add('reveal');
    const delay = Math.min(i % 5, 4);
    if (delay > 0) el.classList.add(`reveal-delay-${delay}`);
  });

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  // ---- 3D Tilt Effect on Glass Cards ----
  document.querySelectorAll('.glass-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -6;
      const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 6;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px) scale(1.01)`;
      card.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)';
    });
  });

  // ---- 3D Tilt on Photo Wrapper ----
  const photoWrapper = document.querySelector('.hero-photo-wrapper');
  if (photoWrapper) {
    photoWrapper.addEventListener('mousemove', (e) => {
      const rect = photoWrapper.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const rotateX = ((e.clientY - centerY) / (rect.height / 2)) * -8;
      const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 8;

      photoWrapper.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
      photoWrapper.style.transition = 'transform 0.1s ease';
    });

    photoWrapper.addEventListener('mouseleave', () => {
      photoWrapper.style.transform = '';
      photoWrapper.style.transition = 'transform 0.4s ease';
    });
  }

  // ---- Skill Tags Staggered Animation ----
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const tags = entry.target.querySelectorAll('.skill-tag');
        tags.forEach((tag, i) => {
          setTimeout(() => {
            tag.style.opacity = '1';
            tag.style.transform = 'translateY(0)';
          }, i * 60);
        });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.skill-card').forEach(card => {
    card.querySelectorAll('.skill-tag').forEach(tag => {
      tag.style.opacity = '0';
      tag.style.transform = 'translateY(16px)';
      tag.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    });
    skillObserver.observe(card);
  });

  // ---- Parallax Orbs on Mouse Move ----
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    const orb1 = document.querySelector('.orb-1');
    const orb2 = document.querySelector('.orb-2');
    const orb3 = document.querySelector('.orb-3');

    if (orb1) orb1.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
    if (orb2) orb2.style.transform = `translate(${x * -15}px, ${y * -15}px)`;
    if (orb3) orb3.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
  }, { passive: true });

  // ---- Typing Effect for Hero Name ----
  const nameLine = document.querySelector('.name-line');
  if (nameLine) {
    const originalText = nameLine.textContent;
    nameLine.textContent = '';
    let i = 0;
    const typeInterval = setInterval(() => {
      nameLine.textContent += originalText[i];
      i++;
      if (i >= originalText.length) clearInterval(typeInterval);
    }, 80);
  }

  // ---- Contact Form ----
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = document.getElementById('btn-send-message');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = '<span>⏳</span> Sending...';
    btn.disabled = true;

    const formData = new FormData(contactForm);

    fetch(contactForm.action, {
      method: 'POST',
      body: formData,
      headers: {
          'Accept': 'application/json'
      }
    })
    .then(response => {
      if (response.ok) {
        btn.innerHTML = '<span>✅</span> Message Sent!';
        btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
        setTimeout(() => {
          btn.innerHTML = originalText;
          btn.style.background = '';
          btn.disabled = false;
          contactForm.reset();
        }, 3000);
      } else {
        throw new Error('Network response was not ok');
      }
    })
    .catch(error => {
      btn.innerHTML = '<span>❌</span> Error! Try Again';
      btn.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    });
  });

  // ---- Timeline Items Animation ----
  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
          const node = entry.target.querySelector('.timeline-node');
          if (node) {
            node.style.transform = 'scale(1.1)';
            setTimeout(() => { node.style.transform = ''; }, 300);
          }
        }, i * 150);
        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.timeline-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    timelineObserver.observe(item);
  });

  // ---- Floating Badge Hover ----
  document.querySelectorAll('.floating-badge').forEach(badge => {
    badge.addEventListener('mouseenter', () => {
      badge.style.transform = 'translateY(-5px) scale(1.05)';
      badge.style.borderColor = 'rgba(0, 212, 170, 0.5)';
      badge.style.boxShadow = '0 8px 24px rgba(0, 212, 170, 0.2)';
    });
    badge.addEventListener('mouseleave', () => {
      badge.style.transform = '';
      badge.style.borderColor = '';
      badge.style.boxShadow = '';
    });
  });

  // ---- Cert Cards 3D Depth ----
  document.querySelectorAll('.cert-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const img = card.querySelector('.cert-img-wrapper');
      if (img) img.style.transform = 'perspective(400px) rotateX(3deg)';
    });
    card.addEventListener('mouseleave', () => {
      const img = card.querySelector('.cert-img-wrapper');
      if (img) img.style.transform = '';
    });
  });

  // ---- Page Load Animation ----
  document.body.style.opacity = '0';
  window.addEventListener('load', () => {
    document.body.style.transition = 'opacity 0.6s ease';
    document.body.style.opacity = '1';
  });

  // Initialize visible elements on load
  setTimeout(() => {
    document.querySelectorAll('.reveal').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('visible');
      }
    });
  }, 100);

});
