/**
 * support.js - Journey Sponsorship Forms & LocalStorage Handler
 */

document.addEventListener('DOMContentLoaded', () => {
  initSupportModule();
});

function initSupportModule() {
  const tierCards = document.querySelectorAll('.support-tier-card');
  const supportForm = document.getElementById('support-form');
  const supportFeed = document.getElementById('support-feed');
  const supportEmptyState = document.getElementById('support-empty-state');
  const checkoutBtnText = document.getElementById('checkout-btn-text');

  let selectedTier = 'coffee';
  let tierPrice = '$5';
  let tierName = 'Buy Me Coffee';
  let tierEmoji = '☕';

  // 1. Selector Cards Listeners
  tierCards.forEach(card => {
    card.addEventListener('click', () => {
      // Clear previous active states
      tierCards.forEach(c => {
        c.classList.remove('border-purple-500', 'bg-purple-500/5', 'shadow-[0_0_20px_rgba(168,85,247,0.15)]');
        c.classList.add('border-white/5', 'bg-zinc-950/40');
      });

      // Set active state on clicked card
      card.classList.remove('border-white/5', 'bg-zinc-950/40');
      card.classList.add('border-purple-500', 'bg-purple-500/5', 'shadow-[0_0_20px_rgba(168,85,247,0.15)]');

      // Update state data
      selectedTier = card.dataset.tier;
      tierPrice = card.dataset.price;
      tierName = card.dataset.name;
      tierEmoji = card.dataset.emoji;

      // Update form CTA text
      if (checkoutBtnText) {
        checkoutBtnText.textContent = `Sponsor ${tierPrice} (${tierName})`;
      }
    });
  });

  // 2. Load Sponsors list
  function loadSponsors() {
    let sponsors = JSON.parse(localStorage.getItem('lukman_sponsors'));

    if (!sponsors) {
      sponsors = [
        {
          id: 1,
          name: "Alex Mercer",
          message: "Awesome work on the Chronos Engine! Love clean state libraries.",
          tier: "lunch",
          price: "$15",
          emoji: "🍕",
          date: "7/10/2026"
        },
        {
          id: 2,
          name: "Vercel Fanatic",
          message: "Sponsoring your future study loops! Keep crafting premium experiences.",
          tier: "learning",
          price: "$49",
          emoji: "🚀",
          date: "7/9/2026"
        },
        {
          id: 3,
          name: "Jane Miller",
          message: "Sponsoring some caffeine spikes for late coding sprints!",
          tier: "coffee",
          price: "$5",
          emoji: "☕",
          date: "7/8/2026"
        }
      ];
      localStorage.setItem('lukman_sponsors', JSON.stringify(sponsors));
    }

    if (sponsors.length === 0) {
      if (supportEmptyState) supportEmptyState.classList.remove('hidden');
      if (supportFeed) supportFeed.innerHTML = '';
      return;
    }

    if (supportEmptyState) supportEmptyState.classList.add('hidden');
    if (supportFeed) {
      supportFeed.innerHTML = sponsors.map(s => {
        // Classify tags
        let tagColor = 'bg-amber-500/10 text-amber-400 border-amber-500/10';
        if (s.tier === 'lunch') tagColor = 'bg-orange-500/10 text-orange-400 border-orange-500/10';
        if (s.tier === 'learning') tagColor = 'bg-purple-500/10 text-purple-400 border-purple-500/10';

        return `
          <div class="glass-panel p-4 rounded-xl border border-white/5 flex flex-col space-y-2 reveal-card-anim">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-2.5">
                <span class="text-sm">${s.emoji}</span>
                <h4 class="font-heading font-semibold text-xs text-zinc-200">${escapeHTML(s.name)}</h4>
              </div>
              <span class="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${tagColor}">
                ${s.price}
              </span>
            </div>
            <p class="text-[11px] text-zinc-400 leading-normal font-normal">${escapeHTML(s.message)}</p>
          </div>
        `;
      }).join('');
    }
  }

  // 3. Form Submit Actions
  if (supportForm) {
    supportForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('support-name');
      const messageInput = document.getElementById('support-message');
      const submitBtn = supportForm.querySelector('button[type="submit"]');

      const name = nameInput.value.trim();
      const message = messageInput.value.trim();

      // Validation
      let hasError = false;
      if (name.length < 2 || name.length > 30) {
        showInputErr(nameInput);
        hasError = true;
      } else {
        clearInputErr(nameInput);
      }

      if (message.length < 3 || message.length > 150) {
        showInputErr(messageInput);
        hasError = true;
      } else {
        clearInputErr(messageInput);
      }

      if (hasError) return;

      // Lock buttons
      if (submitBtn) submitBtn.disabled = true;

      // Create new sponsor log
      const newSponsor = {
        id: Date.now(),
        name,
        message,
        tier: selectedTier,
        price: tierPrice,
        emoji: tierEmoji,
        date: new Date().toLocaleDateString()
      };

      // Update LocalStorage
      const sponsors = JSON.parse(localStorage.getItem('lukman_sponsors')) || [];
      sponsors.unshift(newSponsor);
      localStorage.setItem('lukman_sponsors', JSON.stringify(sponsors));

      // Reload
      loadSponsors();

      // Confetti feedback
      if (typeof confetti !== 'undefined') {
        confetti({
          particleCount: 50,
          angle: 90,
          spread: 80,
          origin: { y: 0.7 },
          colors: ['#a855f7', '#ec4899', '#6366f1']
        });
      }

      // Reset
      nameInput.value = '';
      messageInput.value = '';
      if (submitBtn) submitBtn.disabled = false;
    });
  }

  function showInputErr(input) {
    input.classList.add('border-red-500/50', 'focus:border-red-500/50', 'focus:ring-red-500/20');
    input.classList.remove('border-white/5', 'focus:border-purple-500/40');
  }

  function clearInputErr(input) {
    input.classList.remove('border-red-500/50', 'focus:border-red-500/50', 'focus:ring-red-500/20');
    input.classList.add('border-white/5', 'focus:border-purple-500/40');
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

  // Load feed initially
  loadSponsors();
}
