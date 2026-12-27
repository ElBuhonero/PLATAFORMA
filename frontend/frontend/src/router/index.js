import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import StoreView from '../views/StoreView.vue'
const routes = [
  {
    path: '/',
    name: 'inicio',
    component: HomeView
  },
  {
    path: '/tienda',
    name: 'tienda',
    component: StoreView
  }
  
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router