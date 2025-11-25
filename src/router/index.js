import { createRouter, createWebHistory } from "vue-router"

import Login from "../components/Login.vue"
import Dashboard from "../components/Dashboard.vue"
import pbl0203 from "../components/pbl0203.vue"
import pbl0401 from "../components/pbl0401.vue"
import pbl0402 from "../components/pbl0402.vue"

const routes = [
  { path: "/", component: Login },
  { path: "/dashboard", component: Dashboard },
  { path: "/pbl0203", component: pbl0203 },
  { path: "/pbl0401", component: pbl0401 },
  { path: "/pbl0402", component: pbl0402 }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
