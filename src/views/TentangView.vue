<script setup>
import { destinasiAwal } from '../data/destinasi.js'

const nama = 'Muhammad Faruk Wira Prabuana Jamaludin'
const nim = 'F1D02310147'
</script>

<template>
  <section>
    <h1>Tentang</h1>
    <ul class="detail">
      <li><strong>Nama:</strong> {{ nama }}</li>
      <li><strong>NIM:</strong> {{ nim }}</li>
      <li><strong>Jumlah data:</strong> {{ destinasiAwal.length }} destinasi</li>
    </ul>
  </section>
</template>
