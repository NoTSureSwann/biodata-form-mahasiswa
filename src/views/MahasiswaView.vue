<template>
  <div class="mahasiswa-page animate-fade-in-up">
    <div class="page-header">
      <div>
        <h1>Data Mahasiswa</h1>
        <p>Kelola data biodata mahasiswa — CRUD & Realtime</p>
      </div>
      <button class="btn btn-primary" @click="openCreateModal" id="btn-add-mahasiswa">
        <Plus :size="16" />
        Tambah Mahasiswa
      </button>
    </div>

    <!-- Search & Filter Bar -->
    <div class="toolbar glass-card">
      <div class="search-bar" style="flex:1; max-width: 400px;">
        <span class="search-icon">
          <Search :size="16" />
        </span>
        <input
          type="text"
          class="form-input"
          placeholder="Cari nama, NIM, email..."
          :value="store.searchQuery"
          @input="store.setSearch($event.target.value)"
          id="search-mahasiswa"
        />
      </div>
      <div class="toolbar-info">
        <span class="badge badge-primary">{{ store.filteredList.length }} data</span>
      </div>
    </div>

    <!-- Data Table -->
    <div class="glass-card table-card">
      <div class="table-wrapper">
        <table class="data-table" v-if="store.paginatedList.length">
          <thead>
            <tr>
              <th @click="store.setSort('studentId')" :class="{ sorted: store.sortField === 'studentId' }">
                NIM
                <span class="sort-icon">{{ store.sortField === 'studentId' ? (store.sortOrder === 'asc' ? '↑' : '↓') : '' }}</span>
              </th>
              <th @click="store.setSort('name')" :class="{ sorted: store.sortField === 'name' }">
                Nama
                <span class="sort-icon">{{ store.sortField === 'name' ? (store.sortOrder === 'asc' ? '↑' : '↓') : '' }}</span>
              </th>
              <th>Gender</th>
              <th @click="store.setSort('email')" :class="{ sorted: store.sortField === 'email' }">
                Email
                <span class="sort-icon">{{ store.sortField === 'email' ? (store.sortOrder === 'asc' ? '↑' : '↓') : '' }}</span>
              </th>
              <th>No. HP</th>
              <th style="width: 100px; text-align: center;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="mhs in store.paginatedList" :key="mhs.id" class="animate-fade-in">
              <td><strong>{{ mhs.studentId }}</strong></td>
              <td>
                <div class="name-cell">
                  <div class="avatar avatar-sm avatar-placeholder">{{ mhs.name?.charAt(0).toUpperCase() }}</div>
                  {{ mhs.name }}
                </div>
              </td>
              <td>
                <span class="badge" :class="mhs.gender === 'male' ? 'badge-primary' : 'badge-danger'">
                  {{ mhs.gender === 'male' ? '♂ Pria' : '♀ Wanita' }}
                </span>
              </td>
              <td>{{ mhs.email }}</td>
              <td>{{ mhs.phone }}</td>
              <td>
                <div class="action-btns">
                  <button class="btn btn-ghost btn-icon btn-sm tooltip" data-tooltip="Edit" @click="openEditModal(mhs)" :id="'btn-edit-' + mhs.id">
                    <Edit2 :size="15" />
                  </button>
                  <button class="btn btn-ghost btn-icon btn-sm tooltip" data-tooltip="Hapus" @click="confirmDelete(mhs)" :id="'btn-delete-' + mhs.id" style="color: var(--danger-400);">
                    <Trash2 :size="15" />
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
        
        <!-- Empty State -->
        <div v-else class="empty-state">
          <div class="empty-icon">🔍</div>
          <h3>Tidak ada data ditemukan</h3>
          <p>Coba ubah kata kunci pencarian atau tambahkan data baru</p>
        </div>
      </div>

      <!-- Pagination -->
      <div class="pagination" v-if="store.totalPages > 1">
        <button @click="store.setPage(store.currentPage - 1)" :disabled="store.currentPage === 1">‹</button>
        <button
          v-for="page in store.totalPages"
          :key="page"
          :class="{ active: store.currentPage === page }"
          @click="store.setPage(page)"
        >{{ page }}</button>
        <button @click="store.setPage(store.currentPage + 1)" :disabled="store.currentPage === store.totalPages">›</button>
      </div>
    </div>

    <!-- Create/Edit Modal -->
    <teleport to="body">
      <transition name="modal">
        <div v-if="showModal" class="modal-overlay" @click.self="closeModal">
          <div class="modal-content" style="max-width: 560px;">
            <div class="modal-header">
              <h3>{{ editingMhs ? '✏️ Edit Mahasiswa' : '➕ Tambah Mahasiswa' }}</h3>
              <button class="btn btn-ghost btn-icon btn-sm" @click="closeModal">
                <X :size="18" />
              </button>
            </div>
            <div class="modal-body">
              <div class="form-row">
                <div class="form-group" style="flex:1">
                  <label class="form-label">NIM</label>
                  <input v-model="modalForm.studentId" type="text" class="form-input" placeholder="20210001" id="modal-nim" />
                </div>
                <div class="form-group" style="flex:1">
                  <label class="form-label">Gender</label>
                  <select v-model="modalForm.gender" class="form-input form-select" id="modal-gender">
                    <option value="" disabled>Pilih</option>
                    <option value="male">Pria</option>
                    <option value="female">Wanita</option>
                  </select>
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Nama Lengkap</label>
                <input v-model="modalForm.name" type="text" class="form-input" placeholder="Nama lengkap" id="modal-name" />
              </div>
              <div class="form-group">
                <label class="form-label">Username</label>
                <input v-model="modalForm.username" type="text" class="form-input" placeholder="Username" id="modal-username" />
              </div>
              <div class="form-row">
                <div class="form-group" style="flex:1">
                  <label class="form-label">Email</label>
                  <input v-model="modalForm.email" type="email" class="form-input" placeholder="email@example.com" id="modal-email" />
                </div>
                <div class="form-group" style="flex:1">
                  <label class="form-label">No. HP</label>
                  <input v-model="modalForm.phone" type="tel" class="form-input" placeholder="081xxx" id="modal-phone" />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">Bio</label>
                <textarea v-model="modalForm.bio" class="form-input" rows="3" placeholder="Bio singkat..." id="modal-bio"></textarea>
              </div>
            </div>
            <div class="modal-footer">
              <button class="btn btn-secondary" @click="closeModal">Batal</button>
              <button class="btn btn-primary" @click="saveModal" id="modal-save">
                {{ editingMhs ? 'Simpan Perubahan' : 'Tambah' }}
              </button>
            </div>
          </div>
        </div>
      </transition>
    </teleport>

    <!-- No delete confirm modal here anymore, handled by SweetAlert -->
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useMahasiswaStore } from '../stores/mahasiswa'
import { alertConfirm, alertError, toastSuccess, toastWarning } from '../viewmodels/useSweetAlert'
import { Plus, Search, Edit2, Trash2, X } from 'lucide-vue-next'

const store = useMahasiswaStore()

const showModal = ref(false)
const editingMhs = ref(null)
const deletingMhs = ref(null)

const modalForm = reactive({
  studentId: '',
  name: '',
  username: '',
  gender: '',
  email: '',
  phone: '',
  bio: ''
})

function resetForm() {
  Object.assign(modalForm, {
    studentId: '', name: '', username: '', gender: '', email: '', phone: '', bio: ''
  })
}

function openCreateModal() {
  if (!store.canAddMore) {
    alertError('Limit Tercapai', store.dataLimitMessage)
    return
  }
  editingMhs.value = null
  resetForm()
  showModal.value = true
}

function openEditModal(mhs) {
  editingMhs.value = mhs
  Object.assign(modalForm, {
    studentId: mhs.studentId || '',
    name: mhs.name || '',
    username: mhs.username || '',
    gender: mhs.gender || '',
    email: mhs.email || '',
    phone: mhs.phone || '',
    bio: mhs.bio || ''
  })
  showModal.value = true
}

function closeModal() {
  showModal.value = false
  editingMhs.value = null
}

function saveModal() {
  if (!modalForm.studentId || !modalForm.name || !modalForm.email) {
    toastWarning('NIM, Nama, dan Email wajib diisi')
    return
  }

  try {
    if (editingMhs.value) {
      store.updateMahasiswa(editingMhs.value.id, { ...modalForm })
      toastSuccess('Data berhasil diperbarui! ✅')
    } else {
      store.addMahasiswa({ ...modalForm })
      toastSuccess('Mahasiswa berhasil ditambahkan! 🎉')
    }
    closeModal()
  } catch (error) {
    alertError('Validasi Gagal', error.message)
  }
}

async function confirmDelete(mhs) {
  deletingMhs.value = mhs
  const result = await alertConfirm(
    'Konfirmasi Hapus',
    `Apakah Anda yakin ingin menghapus data ${mhs.name}? Tindakan ini tidak bisa dibatalkan.`,
    'Ya, Hapus',
    'Batal'
  )
  if (result.isConfirmed) {
    doDelete()
  }
}

function doDelete() {
  if (deletingMhs.value) {
    store.deleteMahasiswa(deletingMhs.value.id)
    toastSuccess('Data berhasil dihapus')
  }
  deletingMhs.value = null
}
</script>

<style scoped>
.page-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  margin-bottom: 16px;
}

.table-card {
  overflow: hidden;
}

.table-wrapper {
  overflow-x: auto;
}

.name-cell {
  display: flex;
  align-items: center;
  gap: 10px;
}

.action-btns {
  display: flex;
  justify-content: center;
  gap: 4px;
}

.form-row {
  display: flex;
  gap: 12px;
}

/* Modal transition */
.modal-enter-active { animation: fadeIn 0.2s var(--ease-out); }
.modal-leave-active { animation: fadeIn 0.15s var(--ease-out) reverse; }
.modal-enter-active .modal-content { animation: modalSlide 0.3s var(--ease-bounce); }
.modal-leave-active .modal-content { animation: modalSlide 0.2s var(--ease-out) reverse; }

.sort-icon {
  font-size: 12px;
  margin-left: 2px;
}

@media (max-width: 768px) {
  .form-row {
    flex-direction: column;
    gap: 0;
  }
  .toolbar {
    flex-direction: column;
    align-items: stretch;
  }
  .toolbar-info {
    text-align: right;
  }
}
</style>
