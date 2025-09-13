document.addEventListener('DOMContentLoaded', () => {
  // Year in footer
  document.getElementById('year').textContent = new Date().getFullYear();

  // -------------------
  // MOBILE MENU TOGGLE
  // -------------------
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!expanded));
      mobileMenu.setAttribute('aria-hidden', String(expanded));
      mobileMenu.classList.toggle('open');
    });
  }

  // -------------------
  // SMOOTH SCROLL NAVIGATION
  // -------------------
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (mobileMenu.classList.contains('open')) {
          mobileMenu.classList.remove('open');
          hamburger.setAttribute('aria-expanded', "false");
        }
      }
    });
  });

  // -------------------
  // ACTIVE LINK HIGHLIGHT
  // -------------------
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".desktop-nav a, .mobile-nav a");
  const highlightLink = () => {
    let scrollPos = window.scrollY + window.innerHeight / 3;
    sections.forEach(sec => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        navLinks.forEach(link => link.classList.remove("active"));
        const activeLink = document.querySelector(`.nav a[href="#${sec.id}"]`);
        if (activeLink) activeLink.classList.add("active");
      }
    });
  };
  window.addEventListener("scroll", highlightLink);

  // -------------------
  // DARK/LIGHT MODE TOGGLE
  // -------------------
  const themeToggle = document.createElement("button");
  themeToggle.className = "theme-toggle";
  themeToggle.textContent = "🌙";
  document.body.appendChild(themeToggle);

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    themeToggle.textContent = document.body.classList.contains("light-mode") ? "☀️" : "🌙";
  });

  // -------------------
  // 3D TILT EFFECT + GLOW
  // -------------------
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const rx = (e.clientX - cx) / (rect.width / 2);
      const ry = (e.clientY - cy) / (rect.height / 2);
      const maxTilt = 10;
      const rotateY = rx * maxTilt;
      const rotateX = -ry * maxTilt;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`;

      // Glow effect
      const glowX = (e.clientX - rect.left) / rect.width * 100;
      const glowY = (e.clientY - rect.top) / rect.height * 100;
      card.style.background = `
        radial-gradient(circle at ${glowX}% ${glowY}%, rgba(255,255,255,0.25), transparent 70%)
        , rgba(255,255,255,0.1)
      `;
      card.classList.add('tilt-active');
    };
    const handleMouseLeave = () => {
      card.style.transform = '';
      card.style.background = 'rgba(255,255,255,0.05)';
      card.classList.remove('tilt-active');
    };
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      card.addEventListener('mousemove', handleMouseMove);
      card.addEventListener('mouseleave', handleMouseLeave);
    }
  });

  // -------------------
  // HERO STAGGER TEXT
  // -------------------
  const heroHeading = document.querySelector(".hero h1");
  if (heroHeading) {
    const words = heroHeading.textContent.split(" ");
    heroHeading.textContent = "";
    words.forEach((word, i) => {
      const span = document.createElement("span");
      span.textContent = word + " ";
      span.style.opacity = 0;
      span.style.display = "inline-block";
      span.style.transform = "translateY(30px)";
      span.style.transition = `all 0.6s ease ${i * 0.1}s`;
      heroHeading.appendChild(span);
      requestAnimationFrame(() => {
        setTimeout(() => {
          span.style.opacity = 1;
          span.style.transform = "translateY(0)";
        }, 100);
      });
    });
  }

  // -------------------
  // REVEAL ON SCROLL
  // -------------------
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });
  reveals.forEach(el => observer.observe(el));

  // -------------------
  // BACK TO TOP BUTTON
  // -------------------
  const backToTop = document.createElement("button");
  backToTop.className = "back-to-top";
  backToTop.textContent = "↑";
  document.body.appendChild(backToTop);

  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 400 ? "block" : "none";
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
