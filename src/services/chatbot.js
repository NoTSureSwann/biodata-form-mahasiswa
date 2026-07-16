/**
 * Chatbot Customer Service - Neural Network (Backpropagation) Engine
 * FAQ database for university student registration system
 */

import { NeuralNetwork } from './neuralnet'
import { tokenize, bagOfWords, buildVocabulary } from './nlp'
import Groq from 'groq-sdk'

// Initialize Groq client
const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY || 'dummy_key', // prevent crash if undefined
  dangerouslyAllowBrowser: true // Required for client-side use
})

const FAQ_DATABASE = [
  {
    keywords: ['halo', 'hai', 'hi', 'hello', 'hey', 'selamat', 'pagi', 'siang', 'malam', 'sore'],
    response: 'Halo! 👋 Selamat datang di Customer Service Biodata Mahasiswa. Ada yang bisa saya bantu?',
    category: 'greeting'
  },
  {
    keywords: ['registrasi', 'daftar', 'register', 'cara daftar', 'mendaftar', 'buat akun'],
    response: '📝 **Cara Registrasi:**\n\n1. Klik tombol **Register** di halaman login\n2. Isi data personal (NIM, Nama, Username, Gender, Email, No. HP)\n3. Buat password yang kuat (min. 12 karakter, 1 angka, 1 huruf besar)\n4. Upload foto profil\n5. Klik **Submit**\n\nSetelah registrasi berhasil, Anda akan langsung masuk ke dashboard.',
    category: 'registration'
  },
  {
    keywords: ['login', 'masuk', 'sign in', 'cara login', 'tidak bisa login', 'gagal login'],
    response: '🔐 **Cara Login:**\n\n1. Masukkan **Username** yang sudah didaftarkan\n2. Masukkan **Password** Anda\n3. Klik tombol **Sign In**\n\n⚠️ Jika gagal login, pastikan username dan password sudah benar. Password bersifat case-sensitive.',
    category: 'auth'
  },
  {
    keywords: ['password', 'lupa password', 'reset password', 'ganti password', 'ubah password'],
    response: '🔑 **Mengenai Password:**\n\n• Password harus minimal **12 karakter**\n• Harus mengandung minimal **1 angka**\n• Harus mengandung minimal **1 huruf besar**\n\nUntuk ganti password, buka **Profile** → **Settings** → **Ubah Password**.',
    category: 'password'
  },
  {
    keywords: ['profil', 'profile', 'edit profil', 'ubah profil', 'ganti foto', 'update data'],
    response: '👤 **Edit Profil:**\n\n1. Klik menu **Profile** di sidebar\n2. Anda bisa mengubah: Nama, Email, No. HP, Bio\n3. Klik **Simpan Perubahan**\n\nUntuk ganti foto profil, klik area foto dan pilih file baru.',
    category: 'profile'
  },
  {
    keywords: ['data', 'mahasiswa', 'lihat data', 'tabel', 'daftar mahasiswa', 'cari'],
    response: '📊 **Data Mahasiswa:**\n\nBuka menu **Data Mahasiswa** di sidebar untuk:\n• 👁️ Melihat semua data mahasiswa\n• 🔍 Mencari berdasarkan nama, NIM, atau email\n• ➕ Menambah data baru\n• ✏️ Mengedit data yang ada\n• 🗑️ Menghapus data\n\nData akan terupdate secara **realtime**!',
    category: 'data'
  },
  {
    keywords: ['crud', 'tambah', 'edit', 'hapus', 'create', 'update', 'delete'],
    response: '🔄 **Operasi CRUD:**\n\n• **Create**: Klik tombol "Tambah Mahasiswa" → isi form → Submit\n• **Read**: Data otomatis ditampilkan di tabel\n• **Update**: Klik ikon ✏️ pada baris data → edit → Simpan\n• **Delete**: Klik ikon 🗑️ → konfirmasi penghapusan\n\nSemua perubahan disinkronkan secara **realtime**.',
    category: 'crud'
  },
  {
    keywords: ['dashboard', 'beranda', 'home', 'statistik', 'chart'],
    response: '📈 **Dashboard:**\n\nDashboard menampilkan:\n• Total mahasiswa terdaftar\n• Registrasi hari ini\n• Rasio gender (Pria/Wanita)\n• Daftar registrasi terbaru\n\nAkses melalui menu **Dashboard** di sidebar.',
    category: 'dashboard'
  },
  {
    keywords: ['kontak', 'contact', 'admin', 'bantuan', 'help', 'hubungi'],
    response: '📞 **Kontak Admin:**\n\n• 📧 Email: admin@university.ac.id\n• 📱 WhatsApp: 0812-3456-7890\n• 🏢 Kantor: Gedung Admin Lt. 2\n• ⏰ Jam kerja: Senin-Jumat, 08:00-16:00 WIB\n\nAtau hubungi langsung melalui chatbot ini!',
    category: 'contact'
  },
  {
    keywords: ['jurusan', 'prodi', 'program studi', 'fakultas'],
    response: '🎓 **Program Studi:**\n\nUniversitas kami memiliki berbagai program studi:\n• Teknik Informatika\n• Sistem Informasi\n• Teknik Elektro\n• Manajemen\n• Akuntansi\n• Hukum\n• Kedokteran\n\nUntuk info lebih lanjut, hubungi bagian akademik.',
    category: 'academic'
  },
  {
    keywords: ['jadwal', 'akademik', 'kalender', 'semester'],
    response: '📅 **Jadwal Akademik:**\n\n• Registrasi: Setiap awal semester\n• Kuliah: Sesuai jadwal per program studi\n• UTS: Minggu ke-8\n• UAS: Minggu ke-16\n\nCek kalender akademik di website resmi universitas.',
    category: 'schedule'
  },
  {
    keywords: ['error', 'bug', 'masalah', 'problem', 'tidak bisa', 'gagal', 'stuck'],
    response: '🛠️ **Troubleshooting:**\n\n1. **Refresh** halaman (Ctrl+F5)\n2. **Clear cache** browser Anda\n3. Pastikan koneksi internet stabil\n4. Coba gunakan browser lain\n\nJika masalah berlanjut, hubungi admin di admin@university.ac.id.',
    category: 'troubleshoot'
  },
  {
    keywords: ['terima kasih', 'thanks', 'thank you', 'makasih', 'ok', 'oke', 'baik', 'siap'],
    response: 'Sama-sama! 😊 Senang bisa membantu. Jika ada pertanyaan lain, jangan ragu untuk bertanya ya!',
    category: 'thanks'
  },
  {
    keywords: ['bye', 'selamat tinggal', 'sampai jumpa', 'dadah', 'tutup'],
    response: 'Sampai jumpa! 👋 Semoga harimu menyenangkan. Jangan ragu hubungi kami lagi jika butuh bantuan.',
    category: 'goodbye'
  }
]

const QUICK_REPLIES = [
  'Cara Registrasi',
  'Cara Login',
  'Data Mahasiswa',
  'Kontak Admin',
  'Bantuan'
]

const DEFAULT_RESPONSE = '🤔 Maaf, saya belum mengerti pertanyaan Anda. Coba ajukan pertanyaan lain atau pilih topik dari menu cepat di bawah.\n\nAnda juga bisa mengetik:\n• "registrasi" - Cara mendaftar\n• "login" - Cara masuk\n• "data" - Kelola data mahasiswa\n• "kontak" - Hubungi admin'

// Transform FAQ keywords to patterns for NLP
const trainingData = FAQ_DATABASE.map(faq => ({
  category: faq.category,
  patterns: faq.keywords,
  response: faq.response
}))

const categories = [...new Set(trainingData.map(t => t.category))].sort()
let vocabulary = []
let net = null

function initModel() {
  vocabulary = buildVocabulary(trainingData)
  
  // Prepare Training Data (X and y)
  const X = []
  const y = []
  
  trainingData.forEach(intent => {
    intent.patterns.forEach(pattern => {
      const bag = bagOfWords(tokenize(pattern), vocabulary)
      const outputRow = new Array(categories.length).fill(0)
      outputRow[categories.indexOf(intent.category)] = 1
      
      X.push(bag)
      y.push(outputRow)
    })
  })
  
  // Initialize Neural Network (Input: Vocab size, Hidden: 16, Output: Categories size)
  net = new NeuralNetwork(vocabulary.length, 16, categories.length, 0.1)
  
  // Train model (1000 epochs)
  console.log('[Chatbot ML] Training Neural Network...')
  for (let epoch = 0; epoch < 1000; epoch++) {
    for (let i = 0; i < X.length; i++) {
      net.train(X[i], y[i])
    }
  }
  console.log('[Chatbot ML] Training Complete!')
}

// Train immediately when service is imported
initModel()

/**
 * Predict the intent using Neural Network Feedforward
 */
function predictIntent(sentence) {
  const bow = bagOfWords(tokenize(sentence), vocabulary)
  
  // Check if input is completely empty of known words
  if (bow.every(val => val === 0)) return null

  const predictions = net.predict(bow)
  
  // Find highest probability
  let maxProb = 0
  let maxIdx = -1
  predictions.forEach((prob, idx) => {
    if (prob > maxProb) {
      maxProb = prob
      maxIdx = idx
    }
  })
  
  // Threshold (confidence score must be > 0.5)
  if (maxProb > 0.5 && maxIdx !== -1) {
    return categories[maxIdx]
  }
  return null
}

/**
 * Find the best matching response for user input
 */
export async function getResponse(input) {
  const normalizedInput = input.trim()
  
  if (!normalizedInput) {
    return {
      text: DEFAULT_RESPONSE,
      quickReplies: QUICK_REPLIES
    }
  }

  // Attempt to use Groq API first
  try {
    if (import.meta.env.VITE_GROQ_API_KEY && import.meta.env.VITE_GROQ_API_KEY !== 'your_groq_api_key_here') {
      const systemPrompt = `Anda adalah Customer Service cerdas dari Sistem Registrasi Biodata Mahasiswa. 
Gunakan informasi FAQ berikut sebagai dasar pengetahuan Anda (jawab dengan gaya yang ramah, sopan, dan luwes, serta gunakan emoji secukupnya):

DATA FAQ:
${JSON.stringify(FAQ_DATABASE, null, 2)}

Jika ada pertanyaan di luar konteks biodata mahasiswa atau FAQ di atas, jawablah secara sopan bahwa Anda hanya melayani seputar pendaftaran dan data mahasiswa.`

      const chatCompletion = await groq.chat.completions.create({
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: normalizedInput }
        ],
        model: 'llama3-8b-8192',
        temperature: 0.3,
        max_tokens: 512,
      })
      
      return {
        text: chatCompletion.choices[0]?.message?.content || DEFAULT_RESPONSE,
        quickReplies: QUICK_REPLIES, // Default quick replies since API doesn't know our UI logic perfectly
        category: 'groq_ai'
      }
    }
  } catch (error) {
    console.warn('[Chatbot ML] Groq API failed or not configured, falling back to local Neural Network:', error.message)
  }

  // Fallback: Use Neural Network to predict category
  const predictedCategory = predictIntent(normalizedInput)

  if (predictedCategory) {
    const matchedFaq = FAQ_DATABASE.find(f => f.category === predictedCategory)
    if (matchedFaq) {
      return {
        text: matchedFaq.response,
        category: matchedFaq.category,
        quickReplies: getContextualReplies(matchedFaq.category)
      }
    }
  }

  return {
    text: DEFAULT_RESPONSE,
    quickReplies: QUICK_REPLIES
  }
}

/**
 * Get contextual quick replies based on category
 */
function getContextualReplies(category) {
  const contextMap = {
    greeting: ['Cara Registrasi', 'Cara Login', 'Data Mahasiswa', 'Kontak Admin'],
    registration: ['Cara Login', 'Password', 'Profil'],
    auth: ['Lupa Password', 'Registrasi', 'Kontak Admin'],
    password: ['Cara Login', 'Profil', 'Bantuan'],
    profile: ['Data Mahasiswa', 'Dashboard', 'Password'],
    data: ['CRUD', 'Dashboard', 'Bantuan'],
    crud: ['Data Mahasiswa', 'Dashboard', 'Kontak Admin'],
    dashboard: ['Data Mahasiswa', 'Profil', 'Bantuan'],
    contact: ['Registrasi', 'Login', 'Data Mahasiswa'],
    academic: ['Jadwal', 'Registrasi', 'Kontak Admin'],
    schedule: ['Jurusan', 'Registrasi', 'Kontak Admin'],
    troubleshoot: ['Kontak Admin', 'Login', 'Registrasi'],
    thanks: QUICK_REPLIES,
    goodbye: QUICK_REPLIES
  }
  return contextMap[category] || QUICK_REPLIES
}

/**
 * Get the initial greeting message
 */
export function getGreeting() {
  const hour = new Date().getHours()
  let timeGreeting = 'Selamat pagi'
  if (hour >= 11 && hour < 14) timeGreeting = 'Selamat siang'
  else if (hour >= 14 && hour < 18) timeGreeting = 'Selamat sore'
  else if (hour >= 18 || hour < 4) timeGreeting = 'Selamat malam'

  return {
    text: `${timeGreeting}! 👋\n\nSaya adalah asisten virtual **Biodata Mahasiswa**. Saya siap membantu Anda dengan:\n\n• 📝 Registrasi & Login\n• 📊 Kelola data mahasiswa\n• 👤 Pengaturan profil\n• ❓ FAQ & Bantuan\n\nSilakan ketik pertanyaan Anda atau pilih topik di bawah!`,
    quickReplies: QUICK_REPLIES,
    isBot: true,
    timestamp: new Date()
  }
}

export { QUICK_REPLIES }
