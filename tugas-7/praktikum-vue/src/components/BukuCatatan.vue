<script setup>
import { ref, computed } from 'vue'

const judul = ref('')
const kategori = ref('Fiksi')
const selesai = ref(false)
const daftarBuku = ref([])

const jumlahSelesai = computed(
  () => daftarBuku.value.filter((buku) => buku.selesai).length
)

function tambahBuku() {
  if (!judul.value.trim()) return

  daftarBuku.value.push({
    id: Date.now(),
    judul: judul.value.trim(),
    kategori: kategori.value,
    selesai: selesai.value,
  })

  judul.value = ''
  kategori.value = 'Fiksi'
  selesai.value = false
}
</script>

<template>
  <div class="buku-catatan">
    <h2>Catatan Buku</h2>

    <form @submit.prevent="tambahBuku">
      <input v-model="judul" type="text" placeholder="Judul buku" />

      <select v-model="kategori">
        <option value="Fiksi">Fiksi</option>
        <option value="Non-Fiksi">Non-Fiksi</option>
        <option value="Teknologi">Teknologi</option>
        <option value="Komik">Komik</option>
      </select>

      <label>
        <input v-model="selesai" type="checkbox" />
        Sudah dibaca
      </label>

      <button type="submit">Tambah</button>
    </form>

    <p>Buku selesai dibaca: {{ jumlahSelesai }} dari {{ daftarBuku.length }}</p>

    <ul>
      <li v-for="buku in daftarBuku" :key="buku.id">
        {{ buku.judul }} ({{ buku.kategori }})
        <span v-if="buku.selesai">✔ Selesai</span>
        <span v-else>📖 Belum</span>
      </li>
    </ul>

    <p v-if="daftarBuku.length === 0">Belum ada buku.</p>
  </div>
</template>

<style scoped>
.buku-catatan {
  background: white;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
}

form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 16px;
}

input[type='text'] {
  flex: 1;
  min-width: 180px;
}

input[type='text'],
select {
  padding: 8px 10px;
  border: 1px solid #ccc;
  border-radius: 6px;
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

ul {
  padding-left: 0;
  list-style: none;
}

li {
  padding: 8px 0;
  border-bottom: 1px solid #eee;
}
</style>