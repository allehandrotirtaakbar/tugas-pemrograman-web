import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])

  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + item.qty, 0)
  )
  const totalHarga = computed(() =>
    items.value.reduce((sum, item) => sum + item.harga * item.qty, 0)
  )

  function tambah(produk) {
    const ada = items.value.find((item) => item.id === produk.id)
    if (ada) {
      ada.qty++
    } else {
      items.value.push({ ...produk, qty: 1 })
    }
  }

  function hapus(id) {
    items.value = items.value.filter((item) => item.id !== id)
  }

  return { items, totalItems, totalHarga, tambah, hapus }
})