function createSlider(sliderSelector, autoplay = true, interval = 3000) {
  const container = document.querySelector(sliderSelector);
  if (!container) return;

  const slides = container.querySelectorAll('.slide');
  const prevBtn = container.querySelector('.prev');
  const nextBtn = container.querySelector('.next');
  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active');
      if (i === index) slide.classList.add('active');
    });
  }

  prevBtn.addEventListener('click', () => {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  });

  nextBtn.addEventListener('click', () => {
    current = (current + 1) % slides.length;
    showSlide(current);
  });
    if (autoplay) {
    setInterval(() => {
      current = (current + 1) % slides.length;
      showSlide(current);
    }, interval);
  }

  showSlide(current); // Initialize
}

// Call for each slider
createSlider('#achiev-slider');
createSlider('#certi-slider');
createSlider('#academic-slider');

/* ========================================================================= */
/* --- Ultra-Premium UI Integrations --- */
/* ========================================================================= */

  document.addEventListener("DOMContentLoaded", () => {
  // --- 1. Preloader Logic ---
  const preloader = document.getElementById('preloader');
  const loaderBar = document.querySelector('.loader-bar');
  const loaderStatus = document.querySelector('.loader-status');

  if (preloader) {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 20;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        loaderStatus.textContent = "System Ready";
        setTimeout(() => {
          preloader.classList.add('preloader-hidden');
          startHeroAnimations();
        }, 500);
      }
      if (loaderBar) loaderBar.style.width = `${progress}%`;
      if (loaderStatus) {
        if (progress < 40) loaderStatus.textContent = "Loading Assets...";
        else if (progress < 80) loaderStatus.textContent = "Syncing Nebula...";
      }
    }, 150);

    // Failsafe: Hide preloader after 5 seconds if something hangs
    setTimeout(() => {
      if (!preloader.classList.contains('preloader-hidden')) {
        preloader.classList.add('preloader-hidden');
        startHeroAnimations();
      }
    }, 5000);
  }

  // --- 2. Vanta.js Smooth Fluid/Smoke Background ---
  if (typeof VANTA !== 'undefined') {
    VANTA.FOG({
      el: "#vanta-bg",
      mouseControls: true,
      touchControls: true,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
      highlightColor: 0x6a00aa,
      midtoneColor: 0x3d0055,
      lowlightColor: 0x040006,
      baseColor: 0x040006,
      blurFactor: 0.75,
      speed: 0.80,
      zoom: 0.80
    });
  }

  // --- 3. Custom Magnetic Cursor ---
  const cursor = document.querySelector('.custom-cursor');
  const follower = document.querySelector('.cursor-follower');
  
  if (cursor && follower) {
    document.addEventListener('mousemove', (e) => {
      if (typeof gsap !== 'undefined') {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0, ease: "none" });
        gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.3, ease: "power2.out" });
      }
    });

    const interactables = document.querySelectorAll('a, button, input, textarea');
    interactables.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('cursor-hover');
        follower.classList.add('follower-hover');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('cursor-hover');
        follower.classList.remove('follower-hover');
      });
    });
  }

  // --- 4. Lenis Smooth Scroll ---
  if (typeof Lenis !== 'undefined') {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    if (typeof gsap !== 'undefined') {
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    // Back to top button
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        lenis.scrollTo('#home');
      });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('nav a').forEach(anchor => {
      anchor.addEventListener('click', function(e) {
        e.preventDefault();
        lenis.scrollTo(this.getAttribute('href'));
      });
    });
  }

  // --- 5. GSAP Animations & ScrollTrigger ---
  function initYouTubeVideos() {
    const players = document.querySelectorAll('iframe[data-src]');
    players.forEach(iframe => {
      const src = iframe.getAttribute('data-src');
      // Add origin parameter to prevent localhost config errors (Error 153)
      const origin = window.location.origin;
      iframe.src = `${src}&origin=${origin}`;
    });
  }

  function startHeroAnimations() {
    if (typeof gsap !== 'undefined') {
      const heroTL = gsap.timeline();
      heroTL.from(".hero h1", { y: 50, opacity: 0, duration: 1, ease: "power4.out" })
            .from(".hero p", { y: 30, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.5")
            .from(".hero .fa-brands, .hero .social-link", { y: 20, opacity: 0, stagger: 0.1, duration: 0.6, ease: "back.out(1.7)" }, "-=0.5")
            .from(".hero .cta-button", { scale: 0.8, opacity: 0, duration: 0.4, ease: "back.out" }, "-=0.2");
      
      // Delay video ignition slightly more to ensure absolute environment stability
      setTimeout(initYouTubeVideos, 800);
    }
  }

  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Active Nav Highlighting
    document.querySelectorAll('section').forEach(section => {
      const id = section.getAttribute('id');
      ScrollTrigger.create({
        trigger: section,
        start: "top 200px",
        end: "bottom 200px",
        onToggle: self => {
          if (self.isActive) {
            document.querySelectorAll('nav a').forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`nav a[href="#${id}"]`);
            if (activeLink) activeLink.classList.add('active');
          }
        }
      });
    });

  }

  // --- 6. Magnetic Buttons Logic ---
  const magneticItems = document.querySelectorAll('.cta-button, .social-link, .achievement-badge, .back-to-top');
  magneticItems.forEach(item => {
    item.addEventListener('mousemove', function(e) {
      const position = item.getBoundingClientRect();
      const x = e.clientX - position.left - position.width / 2;
      const y = e.clientY - position.top - position.height / 2;
      
      if (typeof gsap !== 'undefined') {
        gsap.to(item, {
          x: x * 0.4,
          y: y * 0.4,
          duration: 0.4,
          ease: "power2.out"
        });
      }
    });
    item.addEventListener('mouseleave', function(e) {
      if (typeof gsap !== 'undefined') {
        gsap.to(item, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "elastic.out(1, 0.3)"
        });
      }
    });
  });

  // --- 7. Vanilla Tilt ---
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll(".project-card:not(.video-card)"), {
      max: 5,
      speed: 400,
      glare: true,
      "max-glare": 0.2,
    });
    
    VanillaTilt.init(document.querySelectorAll(".skill-item, .stat-item"), {
      max: 10,
      speed: 300,
      scale: 1.05
    });
  }
});