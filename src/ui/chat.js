/**
 * chat.js — Classic Chat overlay UI
 */

const chatContainer = document.getElementById('classic-chat');
const chatLog = document.getElementById('classic-chat-log');
const inputContainer = document.getElementById('classic-chat-input-container');
const chatInput = document.getElementById('classic-chat-input');

let isChatOpen = false;

/* ── Helpers ────────────────────────────────────── */

function openChat() {
  if (isChatOpen) return;
  isChatOpen = true;
  inputContainer.classList.remove('hidden');
  chatInput.focus();
  // Tell Phaser to disable controls
  window.dispatchEvent(new CustomEvent('game:chatToggle', { detail: { open: true } }));
}

function closeChat() {
  if (!isChatOpen) return;
  isChatOpen = false;
  inputContainer.classList.add('hidden');
  chatInput.value = '';
  chatInput.blur();
  // Tell Phaser to enable controls
  window.dispatchEvent(new CustomEvent('game:chatToggle', { detail: { open: false } }));
}

function appendLog(author, text) {
  const msgWrap = document.createElement('div');
  msgWrap.className = 'r-msg';
  msgWrap.innerHTML = `<strong>[${author}]:</strong> ${text}`;
  
  chatLog.appendChild(msgWrap);
  chatLog.scrollTop = chatLog.scrollHeight;

  // Auto-remove message from log after 15 seconds
  setTimeout(() => {
    if (msgWrap.parentNode) {
      msgWrap.remove();
    }
  }, 15000);
}

/* ── Events ─────────────────────────────────────── */

// Listen for '/' key globally to open chat
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && !isChatOpen) {
    e.preventDefault(); // prevent '/' from being typed in the input immediately
    openChat();
  }
});

// Handle input keys
chatInput.addEventListener('keydown', (e) => {
  e.stopPropagation(); // prevent Phaser from catching keys
  
  if (e.key === 'Escape') {
    closeChat();
  } else if (e.key === 'Enter') {
    const text = chatInput.value.trim();
    if (text) {
      appendLog('Tú', text);
      // Emit event for Phaser to show the chat bubble above the player
      window.dispatchEvent(new CustomEvent('game:chatMessage', { detail: { text } }));
      
      // Simulate Bot reply
      setTimeout(() => {
        const replies = ['¡Hola!', 'Interesante...', 'Jaja', 'Claro que sí.', '¿Cómo estás?'];
        const reply = replies[Math.floor(Math.random() * replies.length)];
        appendLog('Bot', reply);
      }, 1000 + Math.random() * 2000);
    }
    closeChat();
  }
});

// If user clicks outside the input, close chat
document.addEventListener('mousedown', (e) => {
  if (isChatOpen && e.target !== chatInput) {
    closeChat();
  }
});

// Initial welcome message
setTimeout(() => appendLog('Sistema', 'Presiona "/" para chatear.'), 1000);
