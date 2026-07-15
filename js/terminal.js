/**
 * terminal.js - Easter Egg #1: Interactive Developer Terminal modal (7 logo clicks)
 */

let logoClickCount = 0;
let logoClickTimeout;

// 1. Navbar logo click logger
window.registerLogoClick = function() {
  logoClickCount++;
  
  clearTimeout(logoClickTimeout);
  logoClickTimeout = setTimeout(() => {
    logoClickCount = 0;
  }, 3000); // Reset clicks if user pauses for more than 3 seconds

  if (logoClickCount === 7) {
    logoClickCount = 0;
    openDeveloperTerminal();
  }
};

function openDeveloperTerminal() {
  const modal = document.getElementById('terminal-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    
    // Auto-focus terminal inputs
    const input = document.getElementById('terminal-input');
    if (input) setTimeout(() => input.focus(), 100);
    
    // Clear terminal history on initial launch
    const output = document.getElementById('terminal-output');
    if (output) {
      output.innerHTML = `
        <div class="text-zinc-500">// Lukman Core Terminal Engine v1.0.0</div>
        <div class="text-zinc-500">// Type 'help' to check available commands.</div>
        <div class="mt-2 text-zinc-400">Welcome. Terminal initialized successfully.</div>
      `;
    }
  }
}

// 2. Terminal modal controller
document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('terminal-modal');
  const closeBtn = document.getElementById('terminal-close-btn');
  const input = document.getElementById('terminal-input');
  const output = document.getElementById('terminal-output');
  const termBody = document.getElementById('terminal-body');

  // Close actions
  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    });
  }

  // Refocus inputs when clicking terminal workspace
  if (termBody && input) {
    termBody.addEventListener('click', () => {
      input.focus();
    });
  }

  // Process enter key commands
  if (input && output) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const cmd = input.value.trim().toLowerCase();
        input.value = '';

        if (!cmd) return;

        // Print entered query
        const cmdLine = document.createElement('div');
        cmdLine.className = 'mt-3 text-zinc-300 flex items-center';
        cmdLine.innerHTML = `<span class="text-indigo-400 mr-2">lukman@dev:~$</span> ${escapeHTML(cmd)}`;
        output.appendChild(cmdLine);

        // Process response
        const respLine = document.createElement('div');
        respLine.className = 'mt-1 text-emerald-400 font-mono text-xs leading-relaxed pl-2 border-l border-white/5';
        
        switch (cmd) {
          case 'help':
            respLine.innerHTML = `
              Available commands:<br>
              &nbsp;&nbsp;<span class="text-zinc-300">whoami</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Details about Lukman's path<br>
              &nbsp;&nbsp;<span class="text-zinc-300">mission</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Engineering core objective<br>
              &nbsp;&nbsp;<span class="text-zinc-300">occupation</span>&nbsp;&nbsp;- Professional role status<br>
              &nbsp;&nbsp;<span class="text-zinc-300">birthday</span>&nbsp;&nbsp;&nbsp;&nbsp;- Birth milestone details<br>
              &nbsp;&nbsp;<span class="text-zinc-300">status</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- System configuration metrics<br>
              &nbsp;&nbsp;<span class="text-zinc-300">version</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Shell version info<br>
              &nbsp;&nbsp;<span class="text-zinc-300">clear</span>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- Clears terminal dashboard logs
            `;
            break;
          case 'whoami':
            respLine.innerHTML = "Lukman: Software engineer, creative developer, and frontend architect driven by high-end design craftsmanship.";
            break;
          case 'mission':
            respLine.innerHTML = "To translate complex algorithms into smooth, beautiful, and accessible web systems that wows user interactions.";
            break;
          case 'occupation':
            respLine.innerHTML = "Frontend Engineer & Design System Craftsman. Ready for new collaboration cycles.";
            break;
          case 'birthday':
            respLine.innerHTML = "August 2. The annual launch day milestone marking new system updates.";
            break;
          case 'status':
            respLine.innerHTML = `
              [SYSTEM OK]<br>
              - Developer Mode: Ready<br>
              - Target Launch: August 2<br>
              - Core Engine: Vanilla JS / CSS / Tailwind v3<br>
              - Local DB: Active (LocalStorage loaded)
            `;
            break;
          case 'version':
            respLine.innerHTML = "Version 1.0.0 (Launch Code Build 0802)";
            break;
          case 'clear':
            output.innerHTML = '';
            return;
          default:
            respLine.className = 'mt-1 text-red-400 font-mono text-xs pl-2 border-l border-red-500/20';
            respLine.innerHTML = `Command '${escapeHTML(cmd)}' not found. Type 'help' to view options.`;
            break;
        }

        output.appendChild(respLine);

        // Auto-scroll to bottom of terminal
        output.scrollTop = output.scrollHeight;
      }
    });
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
});
