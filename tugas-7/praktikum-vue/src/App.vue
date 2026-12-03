<script setup>
import { useCartStore } from './stores/cart'

const cart = useCartStore()
</script>

<template>
  <nav>
    <RouterLink to="/">Beranda</RouterLink>
    <RouterLink to="/cart">Keranjang ({{ cart.totalItems }})</RouterLink>
  </nav>

  <RouterView />
</template>

<style scoped>
nav {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

nav a.router-link-exact-active {
  font-weight: bold;
  color: #42b883;
}
</style>