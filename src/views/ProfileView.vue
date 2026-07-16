<template>
  <div class="profile-page animate-fade-in-up">
    <div class="page-header">
      <h1>Profile</h1>
      <p>Kelola informasi profil Anda</p>
    </div>

    <div class="profile-grid">
      <!-- Profile Card -->
      <div class="glass-card profile-card">
        <div class="profile-banner"></div>
        <div class="profile-info">
          <div class="avatar avatar-xl avatar-placeholder profile-avatar">
            {{ authStore.userInitials }}
          </div>
          <h2>{{ authStore.user?.name || 'User' }}</h2>
          <p class="profile-role">{{ authStore.user?.studentId || 'Mahasiswa' }}</p>
          <p class="profile-bio">{{ authStore.user?.bio || 'Belum ada bio' }}</p>
        </div>
        <div class="profile-stats">
          <div class="p-stat">
            <span class="p-stat-value">{{ authStore.user?.studentId || '-' }}</span>
            <span class="p-stat-label">NIM</span>
          </div>
          <div class="p-stat">
            <span class="p-stat-value">{{ authStore.user?.gender === 'male' ? 'Pria' : authStore.user?.gender === 'female' ? 'Wanita' : '-' }}</span>
            <span class="p-stat-label">Gender</span>
          </div>
          <div class="p-stat">
            <span class="p-stat-value">{{ formatDate(authStore.user?.createdAt) }}</span>
            <span class="p-stat-label">Bergabung</span>
          </div>
        </div>
      </div>

      <!-- Edit Form -->
      <div class="glass-card edit-card">
        <div class="edit-header">
          <h3>✏️ Edit Profil</h3>
        </div>
        <div class="edit-body">
          <!-- success-alert removed (using sweetalert) -->

          <div class="form-group">
            <label class="form-label">Nama Lengkap</label>
            <input v-model="editForm.name" type="text" class="form-input" id="profile-name" />
          </div>
          <div class="form-row">
            <div class="form-group" style="flex:1">
              <label class="form-label">Email</label>
              <input v-model="editForm.email" type="email" class="form-input" id="profile-email" />
            </div>
            <div class="form-group" style="flex:1">
              <label class="form-label">No. HP</label>
              <input v-model="editForm.phone" type="tel" class="form-input" id="profile-phone" />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">Bio</label>
            <textarea v-model="editForm.bio" class="form-input" rows="3" maxlength="300" id="profile-bio"></textarea>
          </div>
          <button class="btn btn-primary" @click="saveProfile" id="profile-save">
            Simpan Perubahan
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useAuthStore } from '../stores/auth'
import { toastSuccess } from '../viewmodels/useSweetAlert'

const authStore = useAuthStore()

const editForm = reactive({
  name: authStore.user?.name || '',
  email: authStore.user?.email || '',
  phone: authStore.user?.phone || '',
  bio: authStore.user?.bio || ''
})

function saveProfile() {
  authStore.updateProfile(editForm)
  toastSuccess('Profil berhasil diperbarui! ✅')
}

function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}
</script>

<style scoped>
.profile-grid {
  display: grid;
  grid-template-columns: 320px 1fr;
  gap: 24px;
}

.profile-card {
  overflow: hidden;
  text-align: center;
}

.profile-banner {
  height: 100px;
  background: var(--gradient-primary);
  position: relative;
}

.profile-info {
  padding: 0 24px 20px;
  position: relative;
}

.profile-avatar {
  margin: -40px auto 12px;
  border: 4px solid var(--gray-900);
  font-size: 28px;
}

.profile-info h2 {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
}

.profile-role {
  font-size: 13px;
  color: var(--primary-400);
  font-weight: 600;
  margin-top: 2px;
}

.profile-bio {
  font-size: 13px;
  color: var(--text-muted);
  margin-top: 8px;
  line-height: 1.5;
}

.profile-stats {
  display: flex;
  border-top: 1px solid var(--surface-glass-border);
}

.p-stat {
  flex: 1;
  padding: 16px 8px;
  text-align: center;
  border-right: 1px solid var(--surface-glass-border);
}

.p-stat:last-child {
  border-right: none;
}

.p-stat-value {
  display: block;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-primary);
}

.p-stat-label {
  display: block;
  font-size: 11px;
  color: var(--text-muted);
  margin-top: 2px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.edit-card {
  overflow: hidden;
}

.edit-header {
  padding: 20px 24px;
  border-bottom: 1px solid var(--surface-glass-border);
}

.edit-header h3 {
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 700;
}

.edit-body {
  padding: 24px;
}

.form-row {
  display: flex;
  gap: 12px;
}

/* success-alert removed */

@media (max-width: 768px) {
  .profile-grid {
    grid-template-columns: 1fr;
  }
  .form-row {
    flex-direction: column;
    gap: 0;
  }
}
</style>
