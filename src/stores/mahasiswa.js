import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { MahasiswaModel, createDemoData } from '../models/MahasiswaModel'

export const useMahasiswaStore = defineStore('mahasiswa', () => {
  // === MODEL (State) ===
  const mahasiswaList = ref(JSON.parse(localStorage.getItem('mahasiswaData') || '[]'))
  const isLoading = ref(false)
  const searchQuery = ref('')
  const sortField = ref('createdAt')
  const sortOrder = ref('desc')
  const currentPage = ref(1)
  const perPage = ref(10)

  // Seed 7 demo data if empty (5-10 range)
  if (mahasiswaList.value.length === 0) {
    const demoData = createDemoData()
    mahasiswaList.value = demoData
    localStorage.setItem('mahasiswaData', JSON.stringify(demoData))
  }

  // === VIEWMODEL (Getters / Computed) ===
  const filteredList = computed(() => {
    let list = [...mahasiswaList.value]

    // Search filter
    if (searchQuery.value) {
      const q = searchQuery.value.toLowerCase()
      list = list.filter(m =>
        m.name?.toLowerCase().includes(q) ||
        m.studentId?.toLowerCase().includes(q) ||
        m.email?.toLowerCase().includes(q) ||
        m.username?.toLowerCase().includes(q)
      )
    }

    // Sort
    list.sort((a, b) => {
      let valA = a[sortField.value] || ''
      let valB = b[sortField.value] || ''
      if (typeof valA === 'string') valA = valA.toLowerCase()
      if (typeof valB === 'string') valB = valB.toLowerCase()
      if (sortOrder.value === 'asc') return valA > valB ? 1 : -1
      return valA < valB ? 1 : -1
    })

    return list
  })

  const paginatedList = computed(() => {
    const start = (currentPage.value - 1) * perPage.value
    return filteredList.value.slice(start, start + perPage.value)
  })

  const totalPages = computed(() => Math.ceil(filteredList.value.length / perPage.value))

  const totalMahasiswa = computed(() => mahasiswaList.value.length)

  const genderStats = computed(() => {
    const male = mahasiswaList.value.filter(m => m.gender === 'male').length
    const female = mahasiswaList.value.filter(m => m.gender === 'female').length
    return { male, female }
  })

  const todayRegistrations = computed(() => {
    const today = new Date().toISOString().split('T')[0]
    return mahasiswaList.value.filter(m => m.createdAt?.startsWith(today)).length
  })

  /** Can add more data? Limit playground to max 10 */
  const canAddMore = computed(() => mahasiswaList.value.length < 10)
  const dataLimitMessage = computed(() => `Playground limit: ${mahasiswaList.value.length}/10 data`)

  // === VIEWMODEL (Actions / Commands) ===
  function persistData() {
    localStorage.setItem('mahasiswaData', JSON.stringify(mahasiswaList.value))
  }

  function addMahasiswa(data) {
    if (!canAddMore.value) {
      throw new Error('Limit tercapai! Playground maksimal 10 data.')
    }
    const model = new MahasiswaModel(data)
    const { valid, errors } = model.validate()
    if (!valid) {
      throw new Error(Object.values(errors).join(', '))
    }
    mahasiswaList.value.unshift(model.toJSON())
    persistData()
    return model
  }

  function updateMahasiswa(id, data) {
    const index = mahasiswaList.value.findIndex(m => m.id === id)
    if (index !== -1) {
      mahasiswaList.value[index] = {
        ...mahasiswaList.value[index],
        ...data,
        updatedAt: new Date().toISOString()
      }
      persistData()
      return mahasiswaList.value[index]
    }
    return null
  }

  function deleteMahasiswa(id) {
    mahasiswaList.value = mahasiswaList.value.filter(m => m.id !== id)
    persistData()
  }

  function getMahasiswaById(id) {
    return mahasiswaList.value.find(m => m.id === id)
  }

  function setSearch(query) {
    searchQuery.value = query
    currentPage.value = 1
  }

  function setSort(field) {
    if (sortField.value === field) {
      sortOrder.value = sortOrder.value === 'asc' ? 'desc' : 'asc'
    } else {
      sortField.value = field
      sortOrder.value = 'asc'
    }
  }

  function setPage(page) {
    currentPage.value = page
  }

  /** Reset all data back to demo seed */
  function resetToDemo() {
    const demoData = createDemoData()
    mahasiswaList.value = demoData
    persistData()
    currentPage.value = 1
    searchQuery.value = ''
  }

  return {
    // Model State
    mahasiswaList,
    isLoading,
    searchQuery,
    sortField,
    sortOrder,
    currentPage,
    perPage,
    // ViewModel Getters
    filteredList,
    paginatedList,
    totalPages,
    totalMahasiswa,
    genderStats,
    todayRegistrations,
    canAddMore,
    dataLimitMessage,
    // ViewModel Actions
    addMahasiswa,
    updateMahasiswa,
    deleteMahasiswa,
    getMahasiswaById,
    setSearch,
    setSort,
    setPage,
    resetToDemo
  }
})
