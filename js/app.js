/**
 * main.js - Core Portfolio Application Controller
 * Handles page initialization, mouse track glows, global states, and component loaders.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Glow Cards Mouse Listeners
  initMouseGlowTrack();

  // 2. Initialize Scroll Reveals (Fades and Slides)
  initScrollReveals();

  // 3. Handle Smooth Page Transition / Loading Screen Fadeout
  window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    const mainWrapper = document.getElementById('main-content-wrapper');

    // Smooth progress completion
    setTimeout(() => {
      if (loadingScreen) {
        loadingScreen.classList.add('opacity-0', 'scale-105');
        // Allow transition to finish before removal
        setTimeout(() => {
          loadingScreen.remove();
          if (mainWrapper) {
            mainWrapper.classList.remove('opacity-0');
            mainWrapper.classList.add('opacity-100');
          }
          // Initialize Lucide icons on dynamic content
          if (typeof lucide !== 'undefined') {
            lucide.createIcons();
          }
        }, 600);
      }
    }, 1800); // Pulse duration matched to loader animation
  });
});

/**
 * Tracks mouse movements to power dynamic glassmorphic card glows.
 * Maps coordinates onto elements with the class '.glow-card' using CSS variables.
 */
function initMouseGlowTrack() {
  document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.glow-card');
    cards.forEach(card => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/**
 * Monitors elements with class '.reveal-on-scroll' and transitions them into view.
 */
function initScrollReveals() {
  const elements = document.querySelectorAll('.reveal-on-scroll');
  
  const observerOptions = {
    root: null,
    threshold: 0.12, // Element is 12% visible
    rootMargin: '0px 0px -40px 0px' // Offset to trigger slightly before crossing line
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', 'translate-y-8');
        entry.target.classList.add('opacity-100', 'translate-y-0');
        obs.unobserve(entry.target); // Reveal only once
      }
    });
  }, observerOptions);

  elements.forEach(el => observer.observe(el));
}
