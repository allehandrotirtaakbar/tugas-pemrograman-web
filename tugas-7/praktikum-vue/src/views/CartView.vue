<script setup>
import { useCartStore } from '../stores/cart'

const cart = useCartStore()
</script>

<template>
  <div>
    <h2>Keranjang Belanja</h2>

    <p v-if="cart.items.length === 0">Keranjang masih kosong.</p>

    <ul v-else>
      <li v-for="item in cart.items" :key="item.id">
        <span>{{ item.nama }} x{{ item.qty }}</span>
        <span>Rp {{ (item.harga * item.qty).toLocaleString('id-ID') }}</span>
        <button @click="cart.hapus(item.id)">Hapus</button>
      </li>
    </ul>

    <p v-if="cart.items.length > 0">
      <strong>Total: Rp {{ cart.totalHarga.toLocaleString('id-ID') }}</strong>
    </p>

    <RouterLink to="/">← Kembali belanja</RouterLink>
  </div>
</template>

<style scoped>
ul {
  list-style: none;
  padding: 0;
}

li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}

button {
  padding: 4px 10px;
  border: none;
  border-radius: 6px;
  background: #e74c3c;
  color: white;
  cursor: pointer;
}
</style>