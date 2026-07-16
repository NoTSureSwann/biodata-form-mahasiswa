<template>
  <div id="app">
    <!-- Auth pages (no sidebar/navbar) -->
    <template v-if="isAuthRoute">
      <router-view />
    </template>

    <!-- App layout (with sidebar/navbar) -->
    <template v-else>
      <div class="app-layout">
        <Sidebar :collapsed="sidebarCollapsed" @toggle="sidebarCollapsed = !sidebarCollapsed" />
        <div class="app-main" :class="{ 'sidebar-collapsed': sidebarCollapsed }">
          <Navbar @toggle-sidebar="sidebarCollapsed = !sidebarCollapsed" />
          <div class="app-content">
            <router-view v-slot="{ Component }">
              <transition name="page" mode="out-in">
                <component :is="Component" />
              </transition>
            </router-view>
          </div>
        </div>
      </div>
    </template>

    <!-- Chatbot (always visible when logged in) -->
    <ChatbotWidget v-if="authStore.isLoggedIn" />

    <!-- Toast notifications -->
    <Toast />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from './stores/auth'
import Sidebar from './components/layout/Sidebar.vue'
import Navbar from './components/layout/Navbar.vue'
import ChatbotWidget from './components/chatbot/ChatbotWidget.vue'
import Toast from './components/common/Toast.vue'

const route = useRoute()
const authStore = useAuthStore()
const sidebarCollapsed = ref(false)

const isAuthRoute = computed(() => {
  return ['Login', 'Register'].includes(route.name)
})
</script>

<style>
/* Page transition */
.page-enter-active {
  animation: fadeInUp 0.35s var(--ease-out);
}
.page-leave-active {
  animation: fadeIn 0.15s var(--ease-out) reverse;
}
</style>
