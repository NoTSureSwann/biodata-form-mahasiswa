<template>
  <div class="dashboard animate-fade-in-up">
    <div class="page-header">
      <h1>Dashboard</h1>
      <p>Ringkasan data mahasiswa dalam sistem</p>
    </div>

    <!-- Stats Cards -->
    <div class="stats-grid">
      <div class="stat-card" style="--delay: 0.1s">
        <div class="stat-icon" style="background: rgba(99, 102, 241, 0.15); color: #818cf8;">
          <Users :size="24" />
        </div>
        <div class="stat-value text-gradient">{{ store.totalMahasiswa }}</div>
        <div class="stat-label">Total Mahasiswa</div>
      </div>

      <div class="stat-card" style="--delay: 0.2s">
        <div class="stat-icon" style="background: rgba(34, 197, 94, 0.15); color: #4ade80;">
          <UserPlus :size="24" />
        </div>
        <div class="stat-value" style="color: var(--success-400);">{{ store.todayRegistrations }}</div>
        <div class="stat-label">Registrasi Hari Ini</div>
      </div>

      <div class="stat-card" style="--delay: 0.3s">
        <div class="stat-icon" style="background: rgba(59, 130, 246, 0.15); color: #60a5fa;">
          <User :size="24" />
        </div>
        <div class="stat-value" style="color: #60a5fa;">{{ store.genderStats.male }}</div>
        <div class="stat-label">Mahasiswa Pria</div>
      </div>

      <div class="stat-card" style="--delay: 0.4s">
        <div class="stat-icon" style="background: rgba(236, 72, 152, 0.15); color: #f472b6;">
          <User :size="24" />
        </div>
        <div class="stat-value" style="color: #f472b6;">{{ store.genderStats.female }}</div>
        <div class="stat-label">Mahasiswa Wanita</div>
      </div>
    </div>

    <!-- Recent Registrations -->
    <div class="glass-card recent-card">
      <div class="card-header">
        <h3>📋 Registrasi Terbaru</h3>
        <router-link to="/mahasiswa" class="btn btn-ghost btn-sm">
          Lihat Semua →
        </router-link>
      </div>
      <div class="recent-list" v-if="recentStudents.length">
        <div v-for="(mhs, idx) in recentStudents" :key="mhs.id" class="recent-item" :style="{ animationDelay: (idx * 0.05) + 's' }">
          <div class="recent-avatar avatar avatar-placeholder">
            {{ mhs.name?.charAt(0).toUpperCase() }}
          </div>
          <div class="recent-info">
            <h4>{{ mhs.name }}</h4>
            <p>{{ mhs.studentId }} · {{ mhs.email }}</p>
          </div>
          <span class="badge" :class="mhs.gender === 'male' ? 'badge-primary' : 'badge-danger'">
            {{ mhs.gender === 'male' ? 'Pria' : 'Wanita' }}
          </span>
          <span class="recent-date">{{ formatDate(mhs.createdAt) }}</span>
        </div>
      </div>
      <div v-else class="empty-state">
        <div class="empty-icon">📭</div>
        <h3>Belum ada data</h3>
        <p>Data mahasiswa akan muncul di sini</p>
      </div>
    </div>

    <!-- Gender Chart (Lucid Chart using Chart.js) -->
    <div class="glass-card chart-card">
      <div class="card-header">
        <h3>📊 Rasio Gender (Chart.js)</h3>
      </div>
      <div class="gender-chart" style="height: 250px; display: flex; justify-content: center; align-items: center;">
        <Doughnut v-if="chartData" :data="chartData" :options="chartOptions" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useMahasiswaStore } from '../stores/mahasiswa'
import { Users, UserPlus, User } from 'lucide-vue-next'
import { Doughnut } from 'vue-chartjs'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)

const store = useMahasiswaStore()

const recentStudents = computed(() => store.mahasiswaList.slice(0, 5))

// Chart.js data configuration
const chartData = computed(() => {
  return {
    labels: ['Pria', 'Wanita'],
    datasets: [
      {
        backgroundColor: ['#6366f1', '#ec4899'],
        hoverBackgroundColor: ['#818cf8', '#f472b6'],
        borderWidth: 0,
        data: [store.genderStats.male, store.genderStats.female]
      }
    ]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '70%',
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#94a3b8',
        font: {
          family: 'Inter',
          size: 13
        }
      }
    }
  }
}

function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin-bottom: 24px;
}

.stat-card {
  animation: fadeInUp 0.5s var(--ease-out) backwards;
  animation-delay: var(--delay, 0s);
}

.recent-card, .chart-card {
  padding: 0;
  margin-bottom: 24px;
  overflow: hidden;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid var(--surface-glass-border);
}

.card-header h3 {
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 700;
}

.recent-list {
  padding: 8px 0;
}

.recent-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 24px;
  transition: background var(--transition-fast);
  animation: fadeInUp 0.3s var(--ease-out) backwards;
}

.recent-item:hover {
  background: var(--surface-glass-hover);
}

.recent-avatar {
  width: 40px;
  height: 40px;
  flex-shrink: 0;
  font-size: 16px;
}

.recent-info {
  flex: 1;
  min-width: 0;
}

.recent-info h4 {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.recent-info p {
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.recent-date {
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;
}

/* Gender Chart */
.gender-chart {
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.chart-bar-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.chart-label {
  font-size: 14px;
  font-weight: 600;
  color: var(--text-secondary);
  width: 60px;
  flex-shrink: 0;
}

.chart-bar-bg {
  flex: 1;
  height: 32px;
  background: var(--gray-800);
  border-radius: var(--radius-full);
  overflow: hidden;
}

.chart-bar-fill {
  height: 100%;
  border-radius: var(--radius-full);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  min-width: 40px;
  transition: width 1s var(--ease-out);
}

.chart-bar-fill.male {
  background: linear-gradient(90deg, #6366f1, #818cf8);
}

.chart-bar-fill.female {
  background: linear-gradient(90deg, #ec4899, #f472b6);
}

.chart-count {
  font-size: 14px;
  font-weight: 700;
  color: var(--text-secondary);
  width: 30px;
  text-align: right;
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .recent-date {
    display: none;
  }
}
</style>
