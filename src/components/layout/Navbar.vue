<template>
  <header class="navbar">
    <div class="navbar-left">
      <button class="mobile-menu-btn btn-icon btn-ghost" @click="$emit('toggle-sidebar')">
        <Menu :size="20" />
      </button>
      <div class="navbar-greeting">
        <h2>{{ greeting }}, <span class="text-gradient">{{ authStore.userName }}</span> 👋</h2>
        <p>{{ currentDate }}</p>
      </div>
    </div>
    <div class="navbar-right">
      <!-- Theme toggle -->
      <button class="btn-icon btn-ghost theme-toggle" @click="toggleTheme" :title="isDark ? 'Mode Terang' : 'Mode Gelap'">
        <Sun v-if="isDark" :size="20" />
        <Moon v-else :size="20" />
      </button>
      <!-- Realtime indicator -->
      <div class="realtime-badge" title="Realtime aktif">
        <span class="realtime-dot"></span>
        <span class="realtime-text">Live</span>
      </div>
      <!-- User avatar -->
      <div class="navbar-user" @click="$router.push('/profile')">
        <div class="avatar avatar-placeholder">{{ authStore.userInitials }}</div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { useTheme } from '../../viewmodels/useTheme'
import { Sun, Moon, Menu } from 'lucide-vue-next'

defineEmits(['toggle-sidebar'])

const authStore = useAuthStore()
const { isDark, toggleTheme, initTheme } = useTheme()

onMounted(() => {
  initTheme()
})

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 11) return 'Selamat Pagi'
  if (hour < 14) return 'Selamat Siang'
  if (hour < 18) return 'Selamat Sore'
  return 'Selamat Malam'
})

const currentDate = computed(() => {
  return new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
})
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  right: 0;
  left: var(--sidebar-width);
  height: var(--navbar-height);
  background: var(--surface-bg);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--surface-glass-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  z-index: 90;
  transition: left var(--transition-slow);
}

.navbar-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.mobile-menu-btn {
  display: none;
}

.navbar-greeting h2 {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
}

.navbar-greeting p {
  font-size: 13px;
  color: var(--text-muted);
}

.navbar-right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.realtime-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(34, 197, 94, 0.2);
  border-radius: var(--radius-full);
  cursor: default;
}

.realtime-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--success-400);
  animation: pulse 2s ease-in-out infinite;
}

.realtime-text {
  font-size: 12px;
  font-weight: 600;
  color: var(--success-400);
  letter-spacing: 0.5px;
}

.navbar-user {
  cursor: pointer;
  transition: transform var(--transition-fast);
}

.navbar-user:hover {
  transform: scale(1.05);
}

@media (max-width: 768px) {
  .navbar {
    left: 0;
  }
  .mobile-menu-btn {
    display: flex;
  }
  .navbar-greeting h2 {
    font-size: 15px;
  }
}
</style>
