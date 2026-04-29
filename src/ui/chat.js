/**
 * chat.js — Chat overlay UI
 * Listens for  window 'game:openChat'  → opens the panel
 * Dispatches   window 'chat:closed'    → notifies Phaser to re-enable controls
 */

const overlay     = document.getElementById('chat-overlay');
const messagesEl  = document.getElementById('chat-messages');
const chatForm    = document.getElementById('chat-form');
const chatInput   = document.getElementById('chat-input');
const closeBtn    = document.getElementById('chat-close-btn');
const roomNameEl  = document.getElementById('chat-room-name');
const hudRoomEl   = document.getElementById('hud-current-room');

const LOCAL_USER = 'Tú';
const BOT_LINES = [
  '¡Hola! Bienvenido a la sala 👋',
  '¿En qué estás trabajando hoy?',
  'Interesante, cuéntame más.',
  '¡Buena idea! Anótalo en el tablero.',
  '¿Hay alguna actualización de tu parte?',
  'Entendido 👍  Seguimos adelante.',
  '¿Alguien tiene el link de la reunión?',
  'Genial, lo reviso ahora mismo.',
];
let botIdx = 0;

/* ── Helpers ────────────────────────────────────── */

function openChat(roomName = 'Sala') {
  roomNameEl.textContent = roomName;
  // Clear previous messages except first system msg
  messagesEl.innerHTML = `<div class="chat-system-msg">Entraste a <strong>${roomName}</strong> 🎉</div>`;
  overlay.classList.remove('hidden');
  setTimeout(() => chatInput.focus(), 60);
}

function closeChat() {
  overlay.classList.add('hidden');
  chatInput.value = '';
  if (hudRoomEl) hudRoomEl.textContent = 'Lobby Principal';
  window.dispatchEvent(new CustomEvent('chat:closed'));
}

function appendMsg(author, text, isOwn) {
  const wrap   = document.createElement('div');
  wrap.className = `chat-msg ${isOwn ? 'own' : 'other'}`;

  const auth   = document.createElement('div');
  auth.className = 'chat-msg-author';
  auth.textContent = author;

  const bubble = document.createElement('div');
  bubble.className = 'chat-msg-bubble';
  bubble.textContent = text;

  wrap.append(auth, bubble);
  messagesEl.appendChild(wrap);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function botReply() {
  const line = BOT_LINES[botIdx % BOT_LINES.length];
  botIdx++;
  setTimeout(() => appendMsg('Bot 🤖', line, false), 600 + Math.random() * 700);
}

/* ── Events ─────────────────────────────────────── */

window.addEventListener('game:openChat', e => openChat(e.detail?.roomName));
window.addEventListener('game:closeChat', closeChat);

closeBtn.addEventListener('click', closeChat);

// Esc key closes chat
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !overlay.classList.contains('hidden')) {
    closeChat();
  }
});

// Prevent Phaser from receiving keys typed in the chat
overlay.addEventListener('keydown', e => e.stopPropagation());

chatForm.addEventListener('submit', e => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  appendMsg(LOCAL_USER, text, true);
  chatInput.value = '';
  botReply();
});
