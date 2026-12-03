<script setup>
import { useCartStore } from '../stores/cart'

defineProps({
  produk: { type: Object, required: true },
})

const cart = useCartStore()
</script>

<template>
  <div class="card">
    <h3>{{ produk.nama }}</h3>
    <p class="harga">Rp {{ produk.harga.toLocaleString('id-ID') }}</p>
    <button @click="cart.tambah(produk)">Beli</button>
  </div>
</template>

<style scoped>
.card {
  background: white;
  padding: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

.harga {
  color: #42b883;
  font-weight: bold;
}

button {
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  background: #42b883;
  color: white;
  cursor: pointer;
}

button:hover {
  background: #369870;
}
</style>