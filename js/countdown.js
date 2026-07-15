/**
 * countdown.js - Countdown Timer, Canvas Particles, Typist, and Launch Animation Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  const TARGET_DATE = new Date(2026, 7, 2, 0, 0, 0); // August 2, 2026 at 12:00 AM local time

  // Core components initialization
  initCountdownTimer(TARGET_DATE);
  initTypingAnimation();
  initParticlesBackground();
  initMobileMenu();
});

/**
 * 1. Mobile Menu Toggler
 */
function initMobileMenu() {
  const hamburger = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
      mobileNav.classList.toggle('flex');
    });

    // Close mobile nav when clicking a link
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.add('hidden');
        mobileNav.classList.remove('flex');
      });
    });
  }
}

/**
 * 2. Countdown Ticker & Launch Sequence Controller
 */
let countdownInterval;
let typingTimeoutId;
function initCountdownTimer(targetDate) {
  const container = document.getElementById('countdown-container');
  const badge = document.getElementById('launch-badge');
  const heroSub = document.getElementById('hero-typing-subtitle');
  const heroHeadingText = document.getElementById('hero-main-title');

  // URL override trigger for testing the August 2 launch transition
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get('launch') === 'true') {
    triggerLaunchCelebration();
    return;
  }

  function updateTicker() {
    const now = new Date();
    const diff = targetDate - now;

    // Check date state
    if (diff <= 0) {
      clearInterval(countdownInterval);
      
      const isAugust2 = now.getMonth() === 7 && now.getDate() === 2;
      
      if (isAugust2) {
        // Trigger celebration sequence
        triggerLaunchCelebration();
      } else {
        // Post-launch timeless view (August 3+)
        applyTimelessPortfolioState();
      }
      return;
    }

    // Still before launch: update UI values
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const dVal = document.getElementById('cd-days');
    const hVal = document.getElementById('cd-hours');
    const mVal = document.getElementById('cd-minutes');
    const sVal = document.getElementById('cd-seconds');

    if (dVal) dVal.textContent = String(days).padStart(2, '0');
    if (hVal) hVal.textContent = String(hours).padStart(2, '0');
    if (mVal) mVal.textContent = String(minutes).padStart(2, '0');
    if (sVal) sVal.textContent = String(seconds).padStart(2, '0');
  }

  // Initial call and set interval
  updateTicker();
  countdownInterval = setInterval(updateTicker, 1000);
}

/**
 * Birthday Launch Celebration Sequence (August 2)
 */
function triggerLaunchCelebration() {
  const container = document.getElementById('countdown-container');
  const badge = document.getElementById('launch-badge');
  const heading = document.getElementById('hero-heading-block');
  const description = document.getElementById('hero-description');
  const ctaBlock = document.getElementById('hero-cta-block');
  const typingBlock = document.getElementById('hero-typing-subtitle');

  // Hide countdown container during text sequence
  if (container) {
    container.classList.add('opacity-0', 'pointer-events-none');
    container.classList.remove('backdrop-blur-md');
  }

  // Highlight Launch Badge
  if (badge) {
    badge.innerHTML = `<span class="flex h-2 w-2 relative mr-2">
      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
      <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
    </span> Live: Launch Day Edition`;
    badge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-6";
  }

  // Change background to be more vibrant
  document.body.classList.add('shadow-[inset_0_0_100px_rgba(99,102,241,0.15)]');

  // Launch text sequence
  const sequence = [
    "Today is August 2.",
    "Today is my birthday.",
    "But this isn't about my birthday.",
    "Today marks Version 1.0 of my Software Engineering Journey.",
    "Welcome."
  ];

  if (heading && typingBlock && description && ctaBlock) {
    // Hide default items temporarily
    description.classList.add('opacity-0', 'transition-opacity', 'duration-500');
    ctaBlock.classList.add('opacity-0', 'transition-opacity', 'duration-500');
    typingBlock.classList.add('opacity-0', 'transition-opacity', 'duration-500');

    // Run typewriter sequence for heading
    let seqIdx = 0;

    function renderNextText() {
      if (seqIdx < sequence.length) {
        heading.classList.add('opacity-0', 'transition-opacity', 'duration-500');
        
        setTimeout(() => {
          heading.innerHTML = `<span class="bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-400">${sequence[seqIdx]}</span>`;
          heading.classList.remove('opacity-0');
          heading.classList.add('opacity-100');
          
          // Trigger confetti bursts on final text frames
          if (seqIdx >= 3) {
            triggerConfettiExplosion();
          }

          seqIdx++;
          setTimeout(renderNextText, 3200); // Pause on text
        }, 500);
      } else {
        // Complete state - restore buttons and add Explore portfolio CTA
        heading.innerHTML = `<span class="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-500 font-extrabold text-5xl md:text-7xl block mb-2">Version 1.0 Launched</span>`;
        description.textContent = "Explore my projects, skills, and engineering milestones. Leave your launch wishes below.";
        description.classList.remove('opacity-0');
        description.classList.add('opacity-100');

        ctaBlock.classList.remove('opacity-0');
        ctaBlock.classList.add('opacity-100');
        
        // Re-enable interactive typist
        initTypingAnimation();
        typingBlock.classList.remove('opacity-0');
        typingBlock.classList.add('opacity-100');

        // Restore status card
        if (container) {
          applyTimelessPortfolioState();
          container.classList.remove('opacity-0', 'pointer-events-none');
          container.classList.add('opacity-100', 'backdrop-blur-md', 'transition-opacity', 'duration-1000');
        }
      }
    }

    renderNextText();
  }
}

/**
 * Transforms layout into timeless portfolio (August 3+)
 */
function applyTimelessPortfolioState() {
  const container = document.getElementById('countdown-container');
  const badge = document.getElementById('launch-badge');

  // Update launch badge
  if (badge) {
    badge.innerHTML = `<span class="flex h-2 w-2 relative mr-2">
      <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
      <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
    </span> Engineering Version 1.0 • Core Active`;
    badge.className = "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-6";
  }

  // Transform countdown container into System status card
  if (container) {
    container.innerHTML = `
      <div class="flex items-center justify-between pb-2 border-b border-white/5">
        <span class="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase">System Operational Status</span>
        <span class="inline-flex items-center px-1.5 py-0.5 rounded text-[8px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase tracking-wider">
          <span class="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse"></span>
          Active
        </span>
      </div>
      <div class="grid grid-cols-2 gap-3 text-[11px] font-mono text-zinc-400">
        <div class="flex flex-col bg-dark-900/60 p-2.5 rounded-lg border border-white/5">
          <span class="text-[9px] text-zinc-500 uppercase font-semibold">Core Version</span>
          <span class="text-zinc-100 mt-1">1.0.0 Stable</span>
        </div>
        <div class="flex flex-col bg-dark-900/60 p-2.5 rounded-lg border border-white/5">
          <span class="text-[9px] text-zinc-500 uppercase font-semibold">Last Compiled</span>
          <span class="text-zinc-100 mt-1">Aug 2, 2026</span>
        </div>
        <div class="flex flex-col bg-dark-900/60 p-2.5 rounded-lg border border-white/5">
          <span class="text-[9px] text-zinc-500 uppercase font-semibold">Server Health</span>
          <span class="text-emerald-400 mt-1">100% Online</span>
        </div>
        <div class="flex flex-col bg-dark-900/60 p-2.5 rounded-lg border border-white/5">
          <span class="text-[9px] text-zinc-500 uppercase font-semibold">Collaboration</span>
          <span class="text-indigo-400 mt-1">Open to Cycles</span>
        </div>
      </div>
    `;
  }
}

/**
 * Fires custom confetti celebration
 */
function triggerConfettiExplosion() {
  if (typeof confetti !== 'undefined') {
    const end = Date.now() + (3 * 1000); // 3 seconds burst

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ['#6366f1', '#a855f7', '#10b981']
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ['#6366f1', '#a855f7', '#10b981']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    }());
  }
}

/**
 * 3. Typewriter animation for dynamic subtitle
 */
function initTypingAnimation() {
  const target = document.getElementById('typing-text');
  if (!target) return;

  // Clear any existing typing animation loop to prevent duplicate threads
  if (typingTimeoutId) {
    clearTimeout(typingTimeoutId);
  }

  const words = ["Software Engineer", "Frontend Architect", "UI/UX Developer", "Tech Craftsman"];
  let wordIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let delay = 150;

  function type() {
    const currentWord = words[wordIdx];
    
    if (isDeleting) {
      target.textContent = currentWord.substring(0, charIdx - 1);
      charIdx--;
      delay = 75;
    } else {
      target.textContent = currentWord.substring(0, charIdx + 1);
      charIdx++;
      delay = 150;
    }

    if (!isDeleting && charIdx === currentWord.length) {
      // Pause at full word
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      wordIdx = (wordIdx + 1) % words.length;
      delay = 500;
    }

    typingTimeoutId = setTimeout(type, delay);
  }

  type();
}

/**
 * 4. Lightweight Canvas Particles Engine
 */
function initParticlesBackground() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let animationFrameId;

  // Set size
  function resizeCanvas() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const particles = [];
  const particleCount = 80;
  const connectionDistance = 110;
  let mouse = { x: null, y: null };

  // Create particles
  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 2 + 1
    });
  }

  // Mouse move tracking
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
  });

  // Loop
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw and move particles
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      // Bounce borders
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = document.body.classList.contains('theme-hacker') 
        ? 'rgba(74, 222, 128, 0.4)' 
        : 'rgba(255, 255, 255, 0.3)';
      ctx.fill();
    });

    // Draw connection lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * 0.15;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = document.body.classList.contains('theme-hacker')
            ? `rgba(34, 197, 94, ${alpha})`
            : `rgba(99, 102, 241, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Mouse interactive connection
      if (mouse.x !== null && mouse.y !== null) {
        const p = particles[i];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance + 30) {
          const alpha = (1 - dist / (connectionDistance + 30)) * 0.25;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = document.body.classList.contains('theme-hacker')
            ? `rgba(74, 222, 128, ${alpha})`
            : `rgba(168, 85, 247, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    animationFrameId = requestAnimationFrame(animate);
  }

  animate();
}
