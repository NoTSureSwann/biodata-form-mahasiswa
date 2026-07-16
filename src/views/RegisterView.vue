<template>
  <div class="auth-page">
    <div class="auth-container" style="max-width: 520px;">
      <div class="auth-card">
        <!-- Logo -->
        <div class="auth-logo">
          <h2>Register</h2>
          <p>Buat akun baru Biodata Mahasiswa</p>
        </div>

        <!-- Step Indicator -->
        <div class="step-indicator">
          <div class="step-dot" :class="{ active: currentStep === 1, completed: currentStep > 1 }">
            <span class="dot">{{ currentStep > 1 ? '✓' : '1' }}</span>
          </div>
          <div class="step-line" :class="{ active: currentStep > 1 }"></div>
          <div class="step-dot" :class="{ active: currentStep === 2, completed: currentStep > 2 }">
            <span class="dot">{{ currentStep > 2 ? '✓' : '2' }}</span>
          </div>
          <div class="step-line" :class="{ active: currentStep > 2 }"></div>
          <div class="step-dot" :class="{ active: currentStep === 3 }">
            <span class="dot">3</span>
          </div>
        </div>

        <!-- Error message removed (using sweetalert) -->

        <form @submit.prevent="handleSubmit" id="register-form">
          <!-- Step 1: Personal Info -->
          <transition name="step" mode="out-in">
            <div v-if="currentStep === 1" key="step1" class="step-content">
              <h3 class="step-title">📋 Informasi Personal</h3>

              <div class="form-group">
                <label class="form-label" for="reg-studentid">NIM (Student ID)</label>
                <div class="input-icon-wrapper">
                  <input id="reg-studentid" v-model="form.studentId" type="text" class="form-input" placeholder="Contoh: 20210001" required />
                  <span class="input-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg></span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="reg-name">Nama Lengkap</label>
                <div class="input-icon-wrapper">
                  <input id="reg-name" v-model="form.name" type="text" class="form-input" placeholder="Nama lengkap Anda" required />
                  <span class="input-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="reg-username">Username</label>
                <div class="input-icon-wrapper">
                  <input id="reg-username" v-model="form.username" type="text" class="form-input" placeholder="Username untuk login" required />
                  <span class="input-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg></span>
                </div>
              </div>

              <div class="form-row">
                <div class="form-group" style="flex:1">
                  <label class="form-label" for="reg-gender">Gender</label>
                  <select id="reg-gender" v-model="form.gender" class="form-input form-select" required>
                    <option value="" disabled>Pilih Gender</option>
                    <option value="male">Pria</option>
                    <option value="female">Wanita</option>
                  </select>
                </div>
                <div class="form-group" style="flex:1">
                  <label class="form-label" for="reg-phone">No. HP</label>
                  <input id="reg-phone" v-model="form.phone" type="tel" class="form-input" placeholder="081xxx" required />
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="reg-email">Email</label>
                <div class="input-icon-wrapper">
                  <input id="reg-email" v-model="form.email" type="email" class="form-input" :class="{ 'is-invalid': emailError }" placeholder="nama@email.com" required />
                  <span class="input-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></span>
                </div>
                <span v-if="emailError" class="form-error">{{ emailError }}</span>
              </div>

              <button type="button" class="btn btn-primary btn-lg w-full" @click="nextStep" id="reg-next-1">
                Selanjutnya →
              </button>
            </div>
          </transition>

          <!-- Step 2: Password & Bio -->
          <transition name="step" mode="out-in">
            <div v-if="currentStep === 2" key="step2" class="step-content">
              <h3 class="step-title">🔒 Password & Bio</h3>

              <div class="form-group">
                <label class="form-label" for="reg-bio">Bio</label>
                <textarea id="reg-bio" v-model="form.bio" class="form-input" placeholder="Ceritakan sedikit tentang diri Anda..." maxlength="300" rows="3"></textarea>
                <span class="form-hint">{{ form.bio.length }}/300 karakter</span>
              </div>

              <div class="form-group">
                <label class="form-label" for="reg-password">Password</label>
                <div class="input-icon-wrapper">
                  <input id="reg-password" v-model="form.password" :type="showPass1 ? 'text' : 'password'" class="form-input" placeholder="Minimal 12 karakter" required />
                  <span class="input-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
                  <button type="button" class="toggle-password" @click="showPass1 = !showPass1">
                    <svg v-if="!showPass1" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
              </div>

              <!-- Password Strength -->
              <div class="password-strength" v-if="form.password">
                <div class="strength-bar">
                  <div class="strength-fill" :style="{ width: strengthPercent + '%', background: strengthColor }"></div>
                </div>
                <div class="strength-checks">
                  <div class="check-item" :class="{ passed: checks.length }">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                    Min. 12 karakter
                  </div>
                  <div class="check-item" :class="{ passed: checks.number }">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                    Min. 1 angka
                  </div>
                  <div class="check-item" :class="{ passed: checks.upper }">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                    Min. 1 huruf besar
                  </div>
                </div>
              </div>

              <div class="form-group">
                <label class="form-label" for="reg-repassword">Konfirmasi Password</label>
                <div class="input-icon-wrapper">
                  <input id="reg-repassword" v-model="form.rePassword" :type="showPass2 ? 'text' : 'password'" class="form-input" :class="{ 'is-invalid': passMatchError }" placeholder="Ulangi password" required />
                  <span class="input-icon"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg></span>
                  <button type="button" class="toggle-password" @click="showPass2 = !showPass2">
                    <svg v-if="!showPass2" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                    <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                </div>
                <span v-if="passMatchError" class="form-error">Password tidak cocok</span>
              </div>

              <div class="btn-row">
                <button type="button" class="btn btn-secondary btn-lg" @click="currentStep = 1" id="reg-back-2">← Kembali</button>
                <button type="button" class="btn btn-primary btn-lg" @click="nextStep" :disabled="!canProceed" id="reg-next-2">Selanjutnya →</button>
              </div>
            </div>
          </transition>

          <!-- Step 3: Avatar Upload -->
          <transition name="step" mode="out-in">
            <div v-if="currentStep === 3" key="step3" class="step-content">
              <h3 class="step-title">📸 Foto Profil</h3>

              <div class="avatar-upload" @click="triggerUpload" @dragover.prevent @drop.prevent="handleDrop">
                <div v-if="avatarPreview" class="avatar-preview">
                  <img :src="avatarPreview" alt="Preview" />
                  <button type="button" class="avatar-remove" @click.stop="removeAvatar">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                  </button>
                </div>
                <div v-else class="avatar-placeholder-upload">
                  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                    <polyline points="17 8 12 3 7 8"/>
                    <line x1="12" y1="3" x2="12" y2="15"/>
                  </svg>
                  <p>Klik atau drag foto di sini</p>
                  <span>JPG, PNG (Max 5MB)</span>
                </div>
                <input type="file" ref="fileInput" accept=".jpg,.jpeg,.png" hidden @change="handleFileChange" />
              </div>

              <div class="btn-row mt-24">
                <button type="button" class="btn btn-secondary btn-lg" @click="currentStep = 2" id="reg-back-3">← Kembali</button>
                <button type="submit" class="btn btn-primary btn-lg" :disabled="authStore.isLoading" id="reg-submit">
                  <svg v-if="authStore.isLoading" class="spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
                  {{ authStore.isLoading ? 'Mendaftar...' : '🎉 Daftar Sekarang' }}
                </button>
              </div>
            </div>
          </transition>
        </form>

        <div class="auth-footer">
          Sudah punya akun? <router-link to="/login">Sign In</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useMahasiswaStore } from '../stores/mahasiswa'
import { alertError, toastSuccess } from '../viewmodels/useSweetAlert'

const router = useRouter()
const authStore = useAuthStore()
const mahasiswaStore = useMahasiswaStore()

const currentStep = ref(1)
const fileInput = ref(null)
const avatarPreview = ref(null)
const showPass1 = ref(false)
const showPass2 = ref(false)

const form = reactive({
  studentId: '',
  name: '',
  username: '',
  gender: '',
  email: '',
  phone: '',
  bio: '',
  password: '',
  rePassword: '',
  avatar: null
})

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const emailError = computed(() => {
  if (form.email && !emailRegex.test(form.email)) return 'Format email tidak valid'
  return ''
})

const checks = computed(() => ({
  length: form.password.length >= 12,
  number: /[0-9]/.test(form.password),
  upper: /[A-Z]/.test(form.password)
}))

const strengthPercent = computed(() => {
  let score = 0
  if (checks.value.length) score += 33.33
  if (checks.value.number) score += 33.33
  if (checks.value.upper) score += 33.34
  return score
})

const strengthColor = computed(() => {
  if (strengthPercent.value <= 33) return '#ef4444'
  if (strengthPercent.value <= 66) return '#f97316'
  return '#22c55e'
})

const passMatchError = computed(() => {
  return form.rePassword && form.password !== form.rePassword
})

const canProceed = computed(() => {
  return checks.value.length && checks.value.number && checks.value.upper && !passMatchError.value && form.rePassword
})

function nextStep() {
  if (currentStep.value === 1) {
    if (!form.studentId || !form.name || !form.username || !form.gender || !form.email || !form.phone) {
      alertError('Validasi Gagal', 'Semua field di formulir personal wajib diisi.')
      return
    }
    if (emailError.value) {
      alertError('Validasi Gagal', emailError.value)
      return
    }
    currentStep.value = 2
  } else if (currentStep.value === 2) {
    if (!canProceed.value) {
      alertError('Validasi Gagal', 'Pastikan password memenuhi kriteria dan cocok.')
      return
    }
    currentStep.value = 3
  }
}

function triggerUpload() {
  fileInput.value?.click()
}

function handleFileChange(e) {
  const file = e.target.files?.[0]
  if (file) processFile(file)
}

function handleDrop(e) {
  const file = e.dataTransfer.files?.[0]
  if (file) processFile(file)
}

function processFile(file) {
  if (!file.type.startsWith('image/')) return
  if (file.size > 5 * 1024 * 1024) {
    alertError('File Terlalu Besar', 'Maksimal ukuran foto profil adalah 5MB.')
    return
  }
  form.avatar = file
  const reader = new FileReader()
  reader.onload = (e) => { avatarPreview.value = e.target.result }
  reader.readAsDataURL(file)
}

function removeAvatar() {
  avatarPreview.value = null
  form.avatar = null
  if (fileInput.value) fileInput.value.value = ''
}

async function handleSubmit() {
  try {
    // Register user for auth
    await authStore.register({
      studentId: form.studentId,
      name: form.name,
      username: form.username,
      gender: form.gender,
      email: form.email,
      phone: form.phone,
      bio: form.bio,
      password: form.password
    })

    // Also add to mahasiswa store
    mahasiswaStore.addMahasiswa({
      studentId: form.studentId,
      name: form.name,
      username: form.username,
      gender: form.gender,
      email: form.email,
      phone: form.phone,
      bio: form.bio
    })

    toastSuccess('Registrasi berhasil! 🎉')
    router.push('/dashboard')
  } catch (err) {
    alertError('Gagal Register', err.message)
  }
}
</script>

<style scoped>
.step-content {
  animation: fadeInUp 0.4s var(--ease-out);
}

.step-title {
  font-family: var(--font-display);
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 20px;
  color: var(--text-primary);
}

.form-row {
  display: flex;
  gap: 12px;
}

.form-hint {
  font-size: 12px;
  color: var(--text-muted);
  text-align: right;
}

.btn-row {
  display: flex;
  gap: 12px;
}
.btn-row .btn {
  flex: 1;
}

.strength-checks {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 6px;
  margin-bottom: 12px;
}

.check-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-muted);
  transition: color var(--transition-fast);
}

.check-item svg {
  opacity: 0.3;
  transition: all var(--transition-fast);
}

.check-item.passed {
  color: var(--success-400);
}

.check-item.passed svg {
  opacity: 1;
  color: var(--success-400);
  stroke: var(--success-400);
}

.avatar-upload {
  width: 100%;
  min-height: 200px;
  border: 2px dashed var(--gray-700);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all var(--transition-base);
  overflow: hidden;
  position: relative;
}

.avatar-upload:hover {
  border-color: var(--primary-500);
  background: rgba(99, 102, 241, 0.05);
}

.avatar-placeholder-upload {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  padding: 20px;
}

.avatar-placeholder-upload p {
  font-size: 14px;
  color: var(--text-secondary);
}

.avatar-placeholder-upload span {
  font-size: 12px;
  color: var(--text-muted);
}

.avatar-preview {
  width: 100%;
  height: 200px;
  position: relative;
}

.avatar-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.avatar-remove {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.6);
  border: none;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: background var(--transition-fast);
}

.avatar-remove:hover {
  background: rgba(239, 68, 68, 0.8);
}

/* auth-error class removed */

.w-full {
  width: 100%;
}

.spinner {
  animation: spin 1s linear infinite;
}

/* Step transition */
.step-enter-active {
  animation: fadeInUp 0.3s var(--ease-out);
}
.step-leave-active {
  animation: fadeIn 0.15s var(--ease-out) reverse;
}
</style>
