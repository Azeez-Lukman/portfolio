/**
 * konami.js - Easter Egg #2: Konami Code detector and Hacker theme controller
 */

document.addEventListener('DOMContentLoaded', () => {
  initKonamiCode();
});

function initKonamiCode() {
  // Key sequence: Up, Up, Down, Down, Left, Right, Left, Right, B, A
  const konamiSeq = [
    'ArrowUp', 'ArrowUp',
    'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight',
    'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];
  let seqIdx = 0;
  let restoreTimeout;

  document.addEventListener('keydown', (e) => {
    // Standardize keys (especially case-insensitive B and A keys)
    let pressedKey = e.key;
    if (pressedKey === 'B' || pressedKey === 'b') pressedKey = 'b';
    if (pressedKey === 'A' || pressedKey === 'a') pressedKey = 'a';

    // Verify key match
    if (pressedKey === konamiSeq[seqIdx]) {
      seqIdx++;
      
      // Sequence completed
      if (seqIdx === konamiSeq.length) {
        seqIdx = 0;
        triggerHackerDeveloperMode();
      }
    } else {
      // Break sequence, reset index
      seqIdx = 0;
      // Double check if first key matches to start sequence again
      if (pressedKey === konamiSeq[0]) {
        seqIdx = 1;
      }
    }
  });

  function triggerHackerDeveloperMode() {
    clearTimeout(restoreTimeout);

    const hud = document.getElementById('hacker-hud-overlay');
    
    // 1. Toggle global body class for CSS style overrides
    document.body.classList.add('theme-hacker');
    
    // 2. Play screen shake effect
    document.body.classList.add('overflow-hidden');
    document.documentElement.classList.add('select-none');
    
    // Render dynamic overlay HUD
    if (hud) {
      hud.classList.remove('hidden');
      hud.classList.add('flex');
    }

    // Trigger canvas particle coloring update
    const canvas = document.getElementById('particles-canvas');
    if (canvas) {
      canvas.classList.remove('opacity-40');
      canvas.classList.add('opacity-80');
    }

    // Celebrate hacker mode with tiny console printouts
    console.log("%cSYSTEM OVERRIDE DETECTED: DEVELOPER STATE ACTIVE", "color: #22c55e; font-size: 16px; font-weight: bold;");

    // 3. Set Auto restore timer (8 seconds)
    restoreTimeout = setTimeout(() => {
      document.body.classList.remove('theme-hacker', 'overflow-hidden');
      document.documentElement.classList.remove('select-none');
      
      if (hud) {
        hud.classList.add('hidden');
        hud.classList.remove('flex');
      }

      if (canvas) {
        canvas.classList.remove('opacity-80');
        canvas.classList.add('opacity-40');
      }

      console.log("%cSystem restored to default secure configuration.", "color: #6366f1; font-size: 12px;");
    }, 8000);
  }
}
