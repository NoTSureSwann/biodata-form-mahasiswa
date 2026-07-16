<template>
  <div class="auth-page">
    <div class="auth-container">
      <div class="auth-card">
        <!-- Logo -->
        <div class="auth-logo">
          <div class="auth-logo-icon">
            <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
              <rect width="56" height="56" rx="16" fill="url(#login-grad)"/>
              <path d="M16 28L22 22L28 28L34 22L40 28" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M16 36L22 30L28 36L34 30L40 36" stroke="white" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>
              <defs>
                <linearGradient id="login-grad" x1="0" y1="0" x2="56" y2="56">
                  <stop stop-color="#6366f1"/>
                  <stop offset="1" stop-color="#ec4899"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <h2>Sign In</h2>
          <p>Masuk ke akun Biodata Mahasiswa</p>
        </div>

        <!-- Error message removed (using sweetalert) -->

        <!-- Form -->
        <form @submit.prevent="handleLogin" id="login-form">
          <div class="form-group">
            <label class="form-label" for="login-username">Username</label>
            <div class="input-icon-wrapper">
              <input
                id="login-username"
                v-model="form.username"
                type="text"
                class="form-input"
                :class="{ 'is-invalid': errors.username }"
                placeholder="Masukkan username"
                autocomplete="username"
                required
              />
              <span class="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              </span>
            </div>
            <span v-if="errors.username" class="form-error">{{ errors.username }}</span>
          </div>

          <div class="form-group">
            <label class="form-label" for="login-password">Password</label>
            <div class="input-icon-wrapper">
              <input
                id="login-password"
                v-model="form.password"
                :type="showPassword ? 'text' : 'password'"
                class="form-input"
                :class="{ 'is-invalid': errors.password }"
                placeholder="Masukkan password"
                autocomplete="current-password"
                required
              />
              <span class="input-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              </span>
              <button type="button" class="toggle-password" @click="showPassword = !showPassword">
                <svg v-if="!showPassword" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                <svg v-else width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              </button>
            </div>
            <span v-if="errors.password" class="form-error">{{ errors.password }}</span>
          </div>

          <button
            type="submit"
            class="btn btn-primary btn-lg w-full"
            :disabled="authStore.isLoading"
            id="login-submit"
          >
            <svg v-if="authStore.isLoading" class="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
            {{ authStore.isLoading ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>

        <!-- Footer -->
        <div class="auth-footer">
          Belum punya akun? <router-link to="/register">Register sekarang</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { alertError, toastSuccess } from '../viewmodels/useSweetAlert'

const router = useRouter()
const authStore = useAuthStore()

const form = reactive({
  username: '',
  password: ''
})

const errors = reactive({
  username: '',
  password: ''
})

const showPassword = ref(false)

function validate() {
  let valid = true
  errors.username = ''
  errors.password = ''

  if (!form.username.trim()) {
    errors.username = 'Username wajib diisi'
    valid = false
  }
  if (!form.password) {
    errors.password = 'Password wajib diisi'
    valid = false
  }
  return valid
}

async function handleLogin() {
  if (!validate()) return

  try {
    await authStore.login(form)
    toastSuccess(`Selamat datang kembali, ${authStore.userName}!`)
    router.push('/dashboard')
  } catch (err) {
    alertError('Gagal Login', err.message)
  }
}
</script>

<style scoped>
/* .auth-error removed */

.auth-logo-icon {
  margin-bottom: 16px;
  animation: float 6s ease-in-out infinite;
}

.spinner {
  animation: spin 1s linear infinite;
}

.w-full {
  width: 100%;
  margin-top: 8px;
}
</style>
