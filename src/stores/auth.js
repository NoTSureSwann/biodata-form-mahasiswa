import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getDeviceId, hasDeviceAccount, createPlaygroundAccount } from '../models/UserModel'

export const useAuthStore = defineStore('auth', () => {
  // === MODEL (State) ===
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const isLoading = ref(false)

  // Auto-seed playground account for new devices
  _seedPlaygroundAccount()

  // === VIEWMODEL (Getters / Computed) ===
  const isLoggedIn = computed(() => !!user.value)
  const userName = computed(() => user.value?.name || 'User')
  const userInitials = computed(() => {
    const name = user.value?.name || 'U'
    return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
  })

  /** Check if this device can register (max 1 account per device) */
  const canRegister = computed(() => !hasDeviceAccount())

  /** Get device account info */
  const deviceAccount = computed(() => {
    const deviceId = getDeviceId()
    const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    const acc = users.find(u => u.deviceId === deviceId)
    if (acc) {
      const { password, ...safe } = acc
      return safe
    }
    return null
  })

  // === VIEWMODEL (Actions / Commands) ===
  function login(credentials) {
    isLoading.value = true
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
        const found = storedUsers.find(
          u => u.username === credentials.username && u.password === credentials.password
        )
        if (found) {
          const userData = { ...found }
          delete userData.password
          user.value = userData
          localStorage.setItem('user', JSON.stringify(userData))
          isLoading.value = false
          resolve(userData)
        } else {
          isLoading.value = false
          reject(new Error('Username atau password salah'))
        }
      }, 800)
    })
  }

  function register(data) {
    isLoading.value = true
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const deviceId = getDeviceId()
        const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')

        // Check max 1 account per device
        const deviceHasAccount = storedUsers.some(u => u.deviceId === deviceId)
        if (deviceHasAccount) {
          isLoading.value = false
          reject(new Error('Device ini sudah memiliki 1 akun. Maksimal 1 akun per device.'))
          return
        }

        const exists = storedUsers.find(u => u.username === data.username)
        if (exists) {
          isLoading.value = false
          reject(new Error('Username sudah digunakan'))
          return
        }

        const newUser = {
          ...data,
          id: Date.now().toString(),
          deviceId,
          createdAt: new Date().toISOString()
        }
        storedUsers.push(newUser)
        localStorage.setItem('registeredUsers', JSON.stringify(storedUsers))

        const userData = { ...newUser }
        delete userData.password
        user.value = userData
        localStorage.setItem('user', JSON.stringify(userData))
        isLoading.value = false
        resolve(userData)
      }, 800)
    })
  }

  function logout() {
    user.value = null
    localStorage.removeItem('user')
  }

  function updateProfile(data) {
    if (user.value) {
      user.value = { ...user.value, ...data }
      localStorage.setItem('user', JSON.stringify(user.value))

      // Also update in registeredUsers
      const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
      const idx = storedUsers.findIndex(u => u.id === user.value.id)
      if (idx !== -1) {
        storedUsers[idx] = { ...storedUsers[idx], ...data }
        localStorage.setItem('registeredUsers', JSON.stringify(storedUsers))
      }
    }
  }

  /**
   * Auto-seed playground account for new devices
   * Creates demo account with username: demo, password: Demo12345678
   */
  function _seedPlaygroundAccount() {
    const deviceId = getDeviceId()
    const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
    const deviceHasAccount = storedUsers.some(u => u.deviceId === deviceId)
    if (!deviceHasAccount) {
      const demoAccount = createPlaygroundAccount()
      storedUsers.push(demoAccount)
      localStorage.setItem('registeredUsers', JSON.stringify(storedUsers))
    }
  }

  return {
    // Model State
    user,
    isLoading,
    // ViewModel Getters
    isLoggedIn,
    userName,
    userInitials,
    canRegister,
    deviceAccount,
    // ViewModel Actions
    login,
    register,
    logout,
    updateProfile
  }
})
