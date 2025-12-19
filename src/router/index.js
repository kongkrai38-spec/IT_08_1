import { createRouter, createWebHistory } from 'vue-router'
import IT_08_1 from '../views/IT_08_1.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: IT_08_1
  },
  {

  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
