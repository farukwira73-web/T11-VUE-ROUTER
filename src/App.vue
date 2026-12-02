<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="menu">
    <strong class="logo">Wisata Lombok</strong>
    <nav>
      <RouterLink to="/" exact-active-class="aktif">Beranda</RouterLink>
      <RouterLink to="/destinasi" active-class="aktif">Daftar</RouterLink>
      <RouterLink to="/tentang" active-class="aktif">Tentang</RouterLink>
    </nav>
  </header>
  <main class="isi">
    <RouterView />
  </main>
</template>
