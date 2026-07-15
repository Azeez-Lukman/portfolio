/**
 * wishes.js - Wishes Wall LocalStorage Controller & Render Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  initWishesWall();
});

function initWishesWall() {
  const wishesForm = document.getElementById('wishes-form');
  const wishesFeed = document.getElementById('wishes-feed');
  const emptyState = document.getElementById('wishes-empty-state');
  const emojiButtons = document.querySelectorAll('.emoji-select-btn');
  let selectedEmoji = '🚀'; // Default emoji

  // 1. Emoji Tactile Buttons Selection
  emojiButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Clear previous active states
      emojiButtons.forEach(b => {
        b.classList.remove('bg-indigo-500/20', 'border-indigo-500', 'text-white', 'scale-105', 'shadow-[0_0_15px_rgba(99,102,241,0.2)]');
        b.classList.add('bg-zinc-900', 'border-white/5', 'text-zinc-400');
      });
      // Add active state to clicked button
      btn.classList.remove('bg-zinc-900', 'border-white/5', 'text-zinc-400');
      btn.classList.add('bg-indigo-500/20', 'border-indigo-500', 'text-white', 'scale-105', 'shadow-[0_0_15px_rgba(99,102,241,0.2)]');
      selectedEmoji = btn.dataset.emoji;
    });
  });

  // 2. Load Wishes from LocalStorage
  function loadWishes() {
    let wishes = JSON.parse(localStorage.getItem('lukman_wishes'));
    
    if (!wishes) {
      wishes = [
        {
          id: 1,
          name: "Sarah Connor",
          emoji: "🚀",
          message: "Amazing portfolio, Lukman! The design details and interaction flow are outstanding. Congratulations on the launch! 🚀",
          date: "Jul 10, 2026"
        },
        {
          id: 2,
          name: "David Chen",
          emoji: "🎨",
          message: "Obsessed with the glassmorphism and the interactive mouse tracking glows. World-class work! 🎨",
          date: "Jul 9, 2026"
        },
        {
          id: 3,
          name: "Elena Rostova",
          emoji: "💻",
          message: "The Konami code hacker theme is such a fun touch! Beautiful frontend execution. 💻",
          date: "Jul 8, 2026"
        }
      ];
      localStorage.setItem('lukman_wishes', JSON.stringify(wishes));
    }
    
    if (wishes.length === 0) {
      if (emptyState) emptyState.classList.remove('hidden');
      if (wishesFeed) wishesFeed.innerHTML = '';
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');
    if (wishesFeed) {
      wishesFeed.innerHTML = wishes.map(wish => `
        <div class="glass-panel p-5 rounded-xl border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col space-y-3.5 reveal-card-anim">
          <div class="flex items-center justify-between">
            <div class="flex items-center space-x-3">
              <div class="w-8 h-8 rounded-lg bg-zinc-950 flex items-center justify-center text-base border border-white/10 shadow-inner">
                ${wish.emoji}
              </div>
              <div>
                <h4 class="font-heading font-semibold text-xs text-zinc-100">${escapeHTML(wish.name)}</h4>
                <span class="text-[9px] text-zinc-500 font-medium uppercase tracking-wider">${wish.date}</span>
              </div>
            </div>
            <span class="text-[9px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/10">Sponsor</span>
          </div>
          <p class="text-xs text-zinc-400 leading-relaxed font-normal">${escapeHTML(wish.message)}</p>
        </div>
      `).join('');
    }
  }

  // 3. Handle Form Submission
  if (wishesForm) {
    wishesForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('wish-name');
      const messageInput = document.getElementById('wish-message');
      const submitBtn = wishesForm.querySelector('button[type="submit"]');

      const name = nameInput.value.trim();
      const message = messageInput.value.trim();

      // Simple validations
      let hasError = false;
      if (name.length < 2 || name.length > 30) {
        showInputError(nameInput);
        hasError = true;
      } else {
        clearInputError(nameInput);
      }

      if (message.length < 3 || message.length > 200) {
        showInputError(messageInput);
        hasError = true;
      } else {
        clearInputError(messageInput);
      }

      if (hasError) return;

      // Disable submission briefly
      if (submitBtn) submitBtn.disabled = true;

      // Create wish object
      const newWish = {
        id: Date.now(),
        name,
        emoji: selectedEmoji,
        message,
        date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
      };

      // Push to LocalStorage
      const wishes = JSON.parse(localStorage.getItem('lukman_wishes')) || [];
      wishes.unshift(newWish); // Newest at the top
      localStorage.setItem('lukman_wishes', JSON.stringify(wishes));

      // Reload UI with transition
      loadWishes();

      // Confetti burst for feedback
      if (typeof confetti !== 'undefined') {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.75 },
          colors: ['#6366f1', '#a855f7']
        });
      }

      // Reset Form fields
      nameInput.value = '';
      messageInput.value = '';
      if (submitBtn) submitBtn.disabled = false;
    });
  }

  // Helper validation alerts
  function showInputError(input) {
    input.classList.add('border-red-500/50', 'focus:border-red-500/50', 'focus:ring-red-500/20');
    input.classList.remove('border-white/5', 'focus:border-indigo-500/40');
  }

  function clearInputError(input) {
    input.classList.remove('border-red-500/50', 'focus:border-red-500/50', 'focus:ring-red-500/20');
    input.classList.add('border-white/5', 'focus:border-indigo-500/40');
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }

  // Run initializer loader
  loadWishes();
}
