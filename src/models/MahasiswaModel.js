/**
 * Model: Mahasiswa
 * MVVM - Model layer representing the data structure
 */
export class MahasiswaModel {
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
    createdAt = new Date().toISOString(),
    updatedAt = null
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
    this.updatedAt = updatedAt
  }

  /** Validate required fields */
  validate() {
    const errors = {}
    if (!this.studentId?.trim()) errors.studentId = 'NIM wajib diisi'
    if (!this.name?.trim()) errors.name = 'Nama wajib diisi'
    if (!this.email?.trim()) errors.email = 'Email wajib diisi'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email)) errors.email = 'Format email tidak valid'
    if (!this.gender) errors.gender = 'Gender wajib dipilih'
    return { valid: Object.keys(errors).length === 0, errors }
  }

  /** Get display gender */
  get genderLabel() {
    return this.gender === 'male' ? 'Pria' : this.gender === 'female' ? 'Wanita' : '-'
  }

  /** Get initials */
  get initials() {
    return (this.name || 'U').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
  }

  /** Convert to plain object */
  toJSON() {
    return {
      id: this.id,
      studentId: this.studentId,
      name: this.name,
      username: this.username,
      gender: this.gender,
      email: this.email,
      phone: this.phone,
      bio: this.bio,
      avatar: this.avatar,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt
    }
  }

  /** Create from plain object */
  static fromJSON(data) {
    return new MahasiswaModel(data)
  }
}

/**
 * Seed Data Factory — generates 5-10 playground dummy data
 */
export function createDemoData() {
  return [
    new MahasiswaModel({ id: '1', studentId: '20210001', name: 'Ahmad Fauzi', username: 'ahmadf', gender: 'male', email: 'ahmad@university.ac.id', phone: '081234567890', bio: 'Mahasiswa Teknik Informatika angkatan 2021', createdAt: '2025-01-15T10:00:00Z' }),
    new MahasiswaModel({ id: '2', studentId: '20210002', name: 'Siti Nurhaliza', username: 'sitin', gender: 'female', email: 'siti@university.ac.id', phone: '081234567891', bio: 'Mahasiswa Sistem Informasi angkatan 2021', createdAt: '2025-02-01T10:00:00Z' }),
    new MahasiswaModel({ id: '3', studentId: '20210003', name: 'Budi Santoso', username: 'budis', gender: 'male', email: 'budi@university.ac.id', phone: '081234567892', bio: 'Mahasiswa Teknik Elektro angkatan 2021', createdAt: '2025-03-10T10:00:00Z' }),
    new MahasiswaModel({ id: '4', studentId: '20210004', name: 'Dewi Lestari', username: 'dewil', gender: 'female', email: 'dewi@university.ac.id', phone: '081234567893', bio: 'Mahasiswa Manajemen angkatan 2021', createdAt: '2025-04-05T10:00:00Z' }),
    new MahasiswaModel({ id: '5', studentId: '20220001', name: 'Rizky Pratama', username: 'rizkyp', gender: 'male', email: 'rizky@university.ac.id', phone: '081234567894', bio: 'Mahasiswa Teknik Informatika angkatan 2022', createdAt: '2025-05-20T10:00:00Z' }),
    new MahasiswaModel({ id: '6', studentId: '20220002', name: 'Putri Amelia', username: 'putria', gender: 'female', email: 'putri@university.ac.id', phone: '081234567895', bio: 'Mahasiswa Akuntansi angkatan 2022', createdAt: '2025-06-12T10:00:00Z' }),
    new MahasiswaModel({ id: '7', studentId: '20220003', name: 'Andi Wijaya', username: 'andiw', gender: 'male', email: 'andi@university.ac.id', phone: '081234567896', bio: 'Mahasiswa Hukum angkatan 2022', createdAt: '2025-07-08T10:00:00Z' }),
  ].map(m => m.toJSON())
}
