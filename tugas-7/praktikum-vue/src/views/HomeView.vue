<script setup>
import ProductCard from '../components/ProductCard.vue'

const daftarProduk = [
  { id: 1, nama: 'Keyboard Mekanik', harga: 450000 },
  { id: 2, nama: 'Mouse Wireless', harga: 150000 },
  { id: 3, nama: 'Headset Gaming', harga: 300000 },
  { id: 4, nama: 'Webcam HD', harga: 250000 },
]
</script>

<template>
  <div>
    <h2>Katalog Produk</h2>
    <div class="grid">
      <ProductCard v-for="p in daftarProduk" :key="p.id" :produk="p" />
    </div>
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: 16px;
}
</style>