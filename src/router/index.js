import { createRouter, createWebHistory } from 'vue-router'
import DaftarView from '../views/DaftarView.vue'
import MatakuliahView from '../views/MatakuliahView.vue'
import TentangView from '../views/TentangView.vue'
import DetailView from '../views/DetailView.vue'
import NotFoundView from '../views/NotFoundView.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: DaftarView },
    { path: '/matakuliah', component: MatakuliahView },
    { path: '/tentang', component: TentangView },
    { path: '/mahasiswa/:id', component: DetailView },
    { path: '/:pathMatch(.*)*', component: NotFoundView },
  ],
})
