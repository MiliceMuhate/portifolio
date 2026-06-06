import { defineStore } from 'pinia'
import { ref } from 'vue'
import { db, auth } from '@/firebase/config'
import {
  collection, doc, addDoc, updateDoc, deleteDoc,
  onSnapshot, query, orderBy, serverTimestamp
} from 'firebase/firestore'

const userCol = () => collection(db, `users/${auth.currentUser.uid}/todoLists`)

export const useTodosStore = defineStore('todos', () => {
  const lists = ref([])
  const loading = ref(false)
  let unsubscribe = null

  function subscribe() {
    loading.value = true
    const q = query(userCol(), orderBy('createdAt', 'asc'))
    unsubscribe = onSnapshot(q, snap => {
      lists.value = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      loading.value = false
    })
  }

  function unsubscribeAll() {
    if (unsubscribe) { unsubscribe(); unsubscribe = null }
    lists.value = []
  }

  async function addList(title, projectId = null) {
    await addDoc(userCol(), {
      title,
      projectId,
      items: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    })
  }

  async function updateList(id, data) {
    await updateDoc(doc(db, `users/${auth.currentUser.uid}/todoLists`, id), {
      ...data,
      updatedAt: serverTimestamp()
    })
  }

  async function removeList(id) {
    await deleteDoc(doc(db, `users/${auth.currentUser.uid}/todoLists`, id))
  }

  async function addItem(listId, text) {
    const list = lists.value.find(l => l.id === listId)
    if (!list) return
    const items = [...(list.items || []), {
      id: Date.now().toString(),
      text,
      done: false,
      createdAt: new Date().toISOString()
    }]
    await updateList(listId, { items })
  }

  async function toggleItem(listId, itemId) {
    const list = lists.value.find(l => l.id === listId)
    if (!list) return
    const items = list.items.map(i =>
      i.id === itemId ? { ...i, done: !i.done } : i
    )
    await updateList(listId, { items })
  }

  async function removeItem(listId, itemId) {
    const list = lists.value.find(l => l.id === listId)
    if (!list) return
    const items = list.items.filter(i => i.id !== itemId)
    await updateList(listId, { items })
  }

  return {
    lists, loading, subscribe, unsubscribeAll,
    addList, updateList, removeList, addItem, toggleItem, removeItem
  }
})
