import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/pages/Home.vue'
import Categories from '@/pages/Categories.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/categories', component: Categories },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router