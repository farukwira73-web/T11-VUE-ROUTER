<script setup>
import { RouterLink } from 'vue-router'
import { destinasiAwal } from '../data/destinasi.js'
</script>

<template>
  <section>
    <h1>Daftar Destinasi</h1>
    <div class="grid">
      <article v-for="d in destinasiAwal" :key="d.id" class="kartu">
        <h2>{{ d.nama }}</h2>
        <p>{{ d.lokasi }} &middot; {{ d.kategori }}</p>
        <RouterLink :to="`/destinasi/${d.id}`">Lihat detail</RouterLink>
      </article>
    </div>
  </section>
</template>
