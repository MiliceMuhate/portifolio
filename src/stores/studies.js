import { defineStore } from 'pinia'
import { ref } from 'vue'
import { db, auth } from '@/firebase/config'
import {
  collection, doc, addDoc, updateDoc, deleteDoc,
  onSnapshot, query, orderBy, serverTimestamp
} from 'firebase/firestore'

const userCol = () => collection(db, `users/${auth.currentUser.uid}/studies`)

export const useStudiesStore = defineStore('studies', () => {
  const studies = ref([])
  const loading = ref(false)
  let unsubscribe = null

  function subscribe() {
    loading.value = true
    const q = query(userCol(), orderBy('updatedAt', 'desc'))
    unsubscribe = onSnapshot(q, snap => {
      studies.value = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      loading.value = false
    })
  }

  function unsubscribeAll() {
    if (unsubscribe) { unsubscribe(); unsubscribe = null }
    studies.value = []
  }

  async function add(data) {
    await addDoc(userCol(), {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
  }

  async function update(id, data) {
    await updateDoc(doc(db, `users/${auth.currentUser.uid}/studies`, id), {
      ...data,
      updatedAt: serverTimestamp()
    })
  }

  async function remove(id) {
    await deleteDoc(doc(db, `users/${auth.currentUser.uid}/studies`, id))
  }

  function getById(id) {
    return studies.value.find(s => s.id === id)
  }

  return { studies, loading, subscribe, unsubscribeAll, add, update, remove, getById }
})
