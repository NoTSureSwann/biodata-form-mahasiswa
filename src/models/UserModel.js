/**
 * Model: User
 * MVVM - Model layer for authentication user
 * Enforces max 1 user account per device using device fingerprint
 */
export class UserModel {
  constructor({
    id = '',
    studentId = '',
    name = '',
    username = '',
    gender = '',
    email = '',
    phone = '',
    bio = '',
    avatar = null,
    createdAt = new Date().toISOString()
  } = {}) {
    this.id = id || Date.now().toString()
    this.studentId = studentId
    this.name = name
    this.username = username
    this.gender = gender
    this.email = email
    this.phone = phone
    this.bio = bio
    this.avatar = avatar
    this.createdAt = createdAt
  }

  get initials() {
    return (this.name || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
  }

  toJSON() {
    const obj = { ...this }
    return obj
  }

  static fromJSON(data) {
    return new UserModel(data)
  }
}

/**
 * Device fingerprint generator
 * Creates a unique device ID stored permanently in localStorage
 */
export function getDeviceId() {
  let deviceId = localStorage.getItem('__device_id__')
  if (!deviceId) {
    deviceId = 'dev_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 10)
    localStorage.setItem('__device_id__', deviceId)
  }
  return deviceId
}

/**
 * Check if this device already has a registered account
 */
export function hasDeviceAccount() {
  const deviceId = getDeviceId()
  const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
  return users.some(u => u.deviceId === deviceId)
}

/**
 * Get the device's registered account
 */
export function getDeviceAccount() {
  const deviceId = getDeviceId()
  const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
  return users.find(u => u.deviceId === deviceId) || null
}

/**
 * Demo account for playground — auto-created for new devices
 */
export function createPlaygroundAccount() {
  const deviceId = getDeviceId()
  return {
    id: deviceId,
    deviceId,
    studentId: '20250001',
    name: 'Demo User',
    username: 'demo',
    password: 'Demo12345678',
    gender: 'male',
    email: 'demo@university.ac.id',
    phone: '081200000000',
    bio: 'Akun demo playground — 1 akun per device',
    createdAt: new Date().toISOString()
  }
}
