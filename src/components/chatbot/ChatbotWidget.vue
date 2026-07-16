<template>
  <div class="chatbot-wrapper">
    <!-- Chat Toggle Button -->
    <button class="chat-toggle" :class="{ open: isOpen }" @click="toggleChat" id="chatbot-toggle">
      <transition name="toggle-icon" mode="out-in">
        <svg v-if="!isOpen" key="open" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        <svg v-else key="close" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="18" y1="6" x2="6" y2="18"/>
          <line x1="6" y1="6" x2="18" y2="18"/>
        </svg>
      </transition>
      <span v-if="!isOpen && unreadCount" class="unread-badge">{{ unreadCount }}</span>
    </button>

    <!-- Chat Window -->
    <transition name="chat-window">
      <div v-if="isOpen" class="chat-window">
        <!-- Header -->
        <div class="chat-header">
          <div class="chat-header-info">
            <div class="chat-bot-avatar">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2a4 4 0 0 1 4 4v1h1a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h1V6a4 4 0 0 1 4-4z"/>
                <circle cx="9" cy="13" r="1" fill="currentColor"/>
                <circle cx="15" cy="13" r="1" fill="currentColor"/>
                <path d="M9 17h6"/>
              </svg>
            </div>
            <div>
              <h4>CS Support</h4>
              <span class="online-status">
                <span class="online-dot"></span>
                Online
              </span>
            </div>
          </div>
          <button class="btn btn-ghost btn-icon btn-sm" @click="isOpen = false">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="6 9 12 15 18 9"/>
            </svg>
          </button>
        </div>

        <!-- Messages -->
        <div class="chat-messages" ref="messagesContainer">
          <div
            v-for="(msg, idx) in messages"
            :key="idx"
            class="message-wrapper"
            :class="{ 'user-message': !msg.isBot, 'bot-message': msg.isBot }"
          >
            <div v-if="msg.isBot" class="msg-avatar">🤖</div>
            <div class="message-bubble">
              <div class="msg-text" v-html="formatMessage(msg.text)"></div>
              <span class="msg-time">{{ formatTime(msg.timestamp) }}</span>
            </div>
          </div>

          <!-- Typing indicator -->
          <div v-if="isTyping" class="message-wrapper bot-message">
            <div class="msg-avatar">🤖</div>
            <div class="message-bubble typing-bubble">
              <div class="typing-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Replies -->
        <div v-if="quickReplies.length && !isTyping" class="quick-replies">
          <button
            v-for="reply in quickReplies"
            :key="reply"
            class="quick-reply-btn"
            @click="sendQuickReply(reply)"
          >{{ reply }}</button>
        </div>

        <!-- Input -->
        <div class="chat-input-area">
          <input
            v-model="inputText"
            type="text"
            class="chat-input"
            placeholder="Ketik pesan..."
            @keydown.enter="sendMessage"
            :disabled="isTyping"
            id="chatbot-input"
          />
          <button class="chat-send-btn" @click="sendMessage" :disabled="!inputText.trim() || isTyping" id="chatbot-send">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="22" y1="2" x2="11" y2="13"/>
              <polygon points="22 2 15 22 11 13 2 9 22 2"/>
            </svg>
          </button>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, nextTick, onMounted } from 'vue'
import { getResponse, getGreeting } from '../../services/chatbot'

const isOpen = ref(false)
const inputText = ref('')
const messages = ref([])
const quickReplies = ref([])
const isTyping = ref(false)
const unreadCount = ref(1)
const messagesContainer = ref(null)

onMounted(() => {
  // Add initial greeting
  const greeting = getGreeting()
  messages.value.push(greeting)
  quickReplies.value = greeting.quickReplies || []
})

function toggleChat() {
  isOpen.value = !isOpen.value
  if (isOpen.value) {
    unreadCount.value = 0
    nextTick(scrollToBottom)
  }
}

async function sendMessage() {
  const text = inputText.value.trim()
  if (!text) return

  // Add user message
  messages.value.push({
    text,
    isBot: false,
    timestamp: new Date()
  })

  inputText.value = ''
  quickReplies.value = []
  scrollToBottom()

  // Show typing
  isTyping.value = true
  scrollToBottom()

  try {
    const response = await getResponse(text)
    isTyping.value = false
    messages.value.push({
      text: response.text,
      isBot: true,
      timestamp: new Date()
    })
    quickReplies.value = response.quickReplies || []

    if (!isOpen.value) {
      unreadCount.value++
    }
    scrollToBottom()
  } catch (error) {
    isTyping.value = false
    messages.value.push({
      text: "Maaf, terjadi kesalahan pada server (Offline).",
      isBot: true,
      timestamp: new Date()
    })
    scrollToBottom()
  }
}

function sendQuickReply(reply) {
  inputText.value = reply
  sendMessage()
}

function scrollToBottom() {
  nextTick(() => {
    if (messagesContainer.value) {
      messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
    }
  })
}

function formatMessage(text) {
  // Bold **text**
  let formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
  // Line breaks
  formatted = formatted.replace(/\n/g, '<br>')
  return formatted
}

function formatTime(date) {
  if (!date) return ''
  return new Date(date).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
}
</script>

<style scoped>
.chatbot-wrapper {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 9999;
}

/* Toggle Button */
.chat-toggle {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: var(--gradient-primary);
  border: none;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 8px 32px rgba(99, 102, 241, 0.4);
  transition: all var(--transition-base);
  position: relative;
}

.chat-toggle:hover {
  transform: scale(1.08);
  box-shadow: 0 12px 40px rgba(99, 102, 241, 0.5);
}

.chat-toggle.open {
  background: var(--gray-800);
  box-shadow: var(--shadow-lg);
}

.unread-badge {
  position: absolute;
  top: -4px;
  right: -4px;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--danger-500);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  animation: pulse 2s ease-in-out infinite;
}

/* Icon toggle animation */
.toggle-icon-enter-active { transition: all 0.2s var(--ease-out); }
.toggle-icon-leave-active { transition: all 0.15s var(--ease-out); }
.toggle-icon-enter-from { opacity: 0; transform: scale(0.5) rotate(90deg); }
.toggle-icon-leave-to { opacity: 0; transform: scale(0.5) rotate(-90deg); }

/* Chat Window */
.chat-window {
  position: absolute;
  bottom: 72px;
  right: 0;
  width: 380px;
  max-height: 560px;
  background: var(--gray-900);
  border: 1px solid var(--surface-glass-border);
  border-radius: var(--radius-xl);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
}

.chat-window-enter-active {
  animation: chatOpen 0.35s var(--ease-bounce);
}
.chat-window-leave-active {
  animation: chatOpen 0.2s var(--ease-out) reverse;
}

@keyframes chatOpen {
  from {
    opacity: 0;
    transform: scale(0.8) translateY(20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

/* Header */
.chat-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
  background: rgba(99, 102, 241, 0.1);
  border-bottom: 1px solid var(--surface-glass-border);
}

.chat-header-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.chat-bot-avatar {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-md);
  background: var(--gradient-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
}

.chat-header-info h4 {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
}

.online-status {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--success-400);
}

.online-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--success-400);
  animation: pulse 2s ease-in-out infinite;
}

/* Messages Area */
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-height: 340px;
  min-height: 200px;
}

.message-wrapper {
  display: flex;
  gap: 8px;
  animation: fadeInUp 0.3s var(--ease-out);
}

.user-message {
  flex-direction: row-reverse;
}

.msg-avatar {
  width: 28px;
  height: 28px;
  flex-shrink: 0;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.message-bubble {
  max-width: 280px;
  padding: 10px 14px;
  border-radius: var(--radius-lg);
  font-size: 13px;
  line-height: 1.5;
  position: relative;
}

.bot-message .message-bubble {
  background: var(--surface-glass);
  border: 1px solid var(--surface-glass-border);
  color: var(--text-secondary);
  border-bottom-left-radius: 4px;
}

.user-message .message-bubble {
  background: var(--gradient-primary);
  color: #fff;
  border-bottom-right-radius: 4px;
}

.msg-text {
  word-break: break-word;
}

.msg-text :deep(strong) {
  color: var(--text-primary);
  font-weight: 600;
}

.user-message .msg-text :deep(strong) {
  color: #fff;
}

.msg-time {
  display: block;
  font-size: 10px;
  opacity: 0.6;
  margin-top: 4px;
  text-align: right;
}

/* Typing indicator */
.typing-bubble {
  padding: 14px 20px;
}

.typing-dots {
  display: flex;
  gap: 4px;
}

.typing-dots span {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--text-muted);
  animation: typingBounce 1.4s ease-in-out infinite;
}

.typing-dots span:nth-child(2) { animation-delay: 0.2s; }
.typing-dots span:nth-child(3) { animation-delay: 0.4s; }

@keyframes typingBounce {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
  30% { transform: translateY(-6px); opacity: 1; }
}

/* Quick Replies */
.quick-replies {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 8px 16px;
  border-top: 1px solid var(--surface-glass-border);
}

.quick-reply-btn {
  padding: 6px 14px;
  border-radius: var(--radius-full);
  border: 1px solid var(--surface-glass-border);
  background: transparent;
  color: var(--primary-400);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: all var(--transition-fast);
  white-space: nowrap;
}

.quick-reply-btn:hover {
  background: rgba(99, 102, 241, 0.1);
  border-color: var(--primary-500);
}

/* Input Area */
.chat-input-area {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-top: 1px solid var(--surface-glass-border);
  background: rgba(0, 0, 0, 0.2);
}

.chat-input {
  flex: 1;
  padding: 10px 14px;
  border-radius: var(--radius-full);
  border: 1px solid var(--surface-glass-border);
  background: var(--surface-glass);
  color: var(--text-primary);
  font-size: 13px;
  outline: none;
  transition: all var(--transition-fast);
}

.chat-input:focus {
  border-color: var(--primary-500);
  background: rgba(255, 255, 255, 0.06);
}

.chat-input::placeholder {
  color: var(--text-muted);
}

.chat-send-btn {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--gradient-primary);
  border: none;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-fast);
  flex-shrink: 0;
}

.chat-send-btn:hover:not(:disabled) {
  transform: scale(1.08);
}

.chat-send-btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

/* Mobile */
@media (max-width: 480px) {
  .chatbot-wrapper {
    bottom: 16px;
    right: 16px;
  }
  .chat-window {
    width: calc(100vw - 32px);
    right: 0;
    bottom: 68px;
    max-height: 70vh;
  }
}
</style>
