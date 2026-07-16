<template>
  <teleport to="body">
    <transition-group name="toast-list" tag="div" class="toast-container">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="toast"
        :class="'toast-' + toast.type"
        @click="removeToast(toast.id)"
      >
        <div class="toast-icon">
          <svg v-if="toast.type === 'success'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <svg v-else-if="toast.type === 'error'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
          <svg v-else-if="toast.type === 'warning'" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <svg v-else width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
        </div>
        <span class="toast-message">{{ toast.message }}</span>
        <div class="toast-progress" :style="{ animationDuration: toast.duration + 'ms' }"></div>
      </div>
    </transition-group>
  </teleport>
</template>

<script setup>
import { ref, provide, onMounted, onUnmounted } from 'vue'

const toasts = ref([])
let idCounter = 0

function showToast(message, type = 'info', duration = 4000) {
  const id = ++idCounter
  toasts.value.push({ id, message, type, duration })
  setTimeout(() => removeToast(id), duration)
}

function removeToast(id) {
  toasts.value = toasts.value.filter(t => t.id !== id)
}

// Provide to child components
provide('showToast', showToast)

// Also expose globally via window for non-component use
onMounted(() => {
  window.__showToast = showToast
})
onUnmounted(() => {
  delete window.__showToast
})

defineExpose({ showToast })
</script>

<style scoped>
.toast-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 10000;
  display: flex;
  flex-direction: column;
  gap: 8px;
  pointer-events: none;
}

.toast {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 18px;
  border-radius: var(--radius-md);
  background: var(--gray-800);
  border: 1px solid var(--surface-glass-border);
  box-shadow: var(--shadow-lg);
  backdrop-filter: blur(10px);
  cursor: pointer;
  pointer-events: all;
  min-width: 280px;
  max-width: 420px;
  position: relative;
  overflow: hidden;
}

.toast-success { border-left: 3px solid var(--success-400); }
.toast-error { border-left: 3px solid var(--danger-400); }
.toast-warning { border-left: 3px solid var(--warning-400); }
.toast-info { border-left: 3px solid var(--primary-400); }

.toast-success .toast-icon { color: var(--success-400); }
.toast-error .toast-icon { color: var(--danger-400); }
.toast-warning .toast-icon { color: var(--warning-400); }
.toast-info .toast-icon { color: var(--primary-400); }

.toast-icon {
  flex-shrink: 0;
  display: flex;
}

.toast-message {
  font-size: 14px;
  font-weight: 500;
  color: var(--text-primary);
  flex: 1;
}

.toast-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  height: 2px;
  background: currentColor;
  opacity: 0.3;
  animation: toastProgress linear forwards;
  width: 100%;
}

@keyframes toastProgress {
  from { width: 100%; }
  to { width: 0%; }
}

/* Transitions */
.toast-list-enter-active {
  animation: slideInRight 0.3s var(--ease-bounce);
}
.toast-list-leave-active {
  animation: fadeIn 0.2s var(--ease-out) reverse;
}
.toast-list-move {
  transition: transform 0.3s var(--ease-out);
}

@media (max-width: 480px) {
  .toast-container {
    left: 12px;
    right: 12px;
  }
  .toast {
    min-width: unset;
  }
}
</style>
