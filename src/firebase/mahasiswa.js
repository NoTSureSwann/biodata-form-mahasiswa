import {
  collection,
  doc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp
} from 'firebase/firestore'
import { db } from './config'

const COLLECTION_NAME = 'mahasiswa'
const colRef = collection(db, COLLECTION_NAME)

/**
 * Add a new mahasiswa document
 */
export async function addMahasiswa(data) {
  try {
    const docRef = await addDoc(colRef, {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
    return { id: docRef.id, ...data }
  } catch (error) {
    console.error('Error adding mahasiswa:', error)
    throw error
  }
}

/**
 * Get a single mahasiswa by ID
 */
export async function getMahasiswaById(id) {
  try {
    const docSnap = await getDoc(doc(db, COLLECTION_NAME, id))
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() }
    }
    return null
  } catch (error) {
    console.error('Error getting mahasiswa:', error)
    throw error
  }
}

/**
 * Get all mahasiswa (one-time fetch)
 */
export async function getAllMahasiswa() {
  try {
    const q = query(colRef, orderBy('createdAt', 'desc'))
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Error getting all mahasiswa:', error)
    throw error
  }
}

/**
 * Subscribe to realtime updates
 */
export function subscribeMahasiswa(callback) {
  const q = query(colRef, orderBy('createdAt', 'desc'))
  return onSnapshot(q, (snapshot) => {
    const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    callback(data)
  }, (error) => {
    console.error('Realtime listener error:', error)
  })
}

/**
 * Update a mahasiswa document
 */
export async function updateMahasiswa(id, data) {
  try {
    const docRef = doc(db, COLLECTION_NAME, id)
    await updateDoc(docRef, {
      ...data,
      updatedAt: serverTimestamp()
    })
    return { id, ...data }
  } catch (error) {
    console.error('Error updating mahasiswa:', error)
    throw error
  }
}

/**
 * Delete a mahasiswa document
 */
export async function deleteMahasiswaDoc(id) {
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, id))
    return id
  } catch (error) {
    console.error('Error deleting mahasiswa:', error)
    throw error
  }
}
