import { createRouter, createWebHistory } from 'vue-router'
import BerandaView from '../views/BerandaView.vue'
import DaftarView from '../views/DaftarView.vue'
import DetailView from '../views/DetailView.vue'
import TentangView from '../views/TentangView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const routes = [
  { path: '/', name: 'beranda', component: BerandaView },
  { path: '/destinasi', name: 'daftar', component: DaftarView },
  { path: '/destinasi/:id', name: 'detail', component: DetailView },
  { path: '/tentang', name: 'tentang', component: TentangView },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
