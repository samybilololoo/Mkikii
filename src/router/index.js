// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'

// --- Pages publiques ---
import Home from '../views/Home.vue'
import ProjetList from '../views/ProjetList.vue'
import ProjetDetail from '../views/ProjetDetail.vue'
import RessourceMap from '../views/RessourceMap.vue'
import Login from '../views/Login.vue'
import Register from '../views/Register.vue'
//import Minimal from '../views/Minimal.vue'
import Villages from '../views/Villages.vue'
// --- Pages Admin ---
import AdminLayout from '../admin/layout/AdminLayout.vue'
import AdminHome from '../admin/pages/AdminHome.vue'
import AdminProjetList from '../admin/pages/Projets/ProjetList.vue'
import AdminProjetAdd from '../admin/pages/Projets/ProjetAdd.vue'
import AdminProjetEdit from '../admin/pages/Projets/ProjetEdit.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  {path: '/villages', name: 'Villages', component: Villages},
  //{path: '/minimal', name: 'Minimal', component: Minimal },
  { path: '/login', name: 'Login', component: Login },
  {path: '/register', name: 'Register', component: Register},
  // Public
  { path: '/projets', name: 'Projets', component: ProjetList },
  { path: '/projet/:id', name: 'ProjetDetail', component: ProjetDetail, props: true },
  { path: '/ressources', name: 'Ressources', component: RessourceMap },

  // Test
  { path: '/test', name: 'Test', component: () => import('../views/Test.vue') },

  // --- ADMIN ---
  {
    path: "/admin",
    component: AdminLayout,
    meta: { requiresAdmin: true },
    children: [
      { path: "", name: "AdminHome", component: AdminHome },

      { path: "projets", name: "AdminProjets", component: AdminProjetList },
      { path: "projets/add", name: "AdminProjetAdd", component: AdminProjetAdd },
      { path: "projets/:id/edit", name: "AdminProjetEdit", component: AdminProjetEdit, props: true },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// ----------------------
// 🔒 AUTH GUARD
// ----------------------
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token")
  const role = localStorage.getItem("role")

  // 1️⃣ Si route admin
  if (to.meta.requiresAdmin) {
    if (!token) {
      return next("/login")
    }
    if (role !== "ADMIN") {
      return next("/")
    }
  }

  next()
})

export default router
