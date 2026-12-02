<script setup>
import { computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { destinasiAwal } from '../data/destinasi.js'

const route = useRoute()

// route.params.id bertipe teks, id di data berupa angka -> ubah dulu dengan Number()
const destinasi = computed(() =>
  destinasiAwal.find((d) => d.id === Number(route.params.id))
)
</script>

<template>
  <section v-if="destinasi">
    <h1>{{ destinasi.nama }}</h1>
    <ul class="detail">
      <li><strong>ID:</strong> {{ destinasi.id }}</li>
      <li><strong>Lokasi:</strong> {{ destinasi.lokasi }}</li>
      <li><strong>Kategori:</strong> {{ destinasi.kategori }}</li>
      <li><strong>Tiket:</strong> {{ destinasi.tiket }}</li>
      <li><strong>Deskripsi:</strong> {{ destinasi.deskripsi }}</li>
    </ul>
    <RouterLink to="/destinasi">&larr; Kembali ke daftar</RouterLink>
  </section>

  <section v-else>
    <h1>Destinasi tidak ditemukan</h1>
    <p>Tidak ada destinasi dengan id "{{ route.params.id }}".</p>
    <RouterLink to="/destinasi">&larr; Kembali ke daftar</RouterLink>
  </section>
</template>
