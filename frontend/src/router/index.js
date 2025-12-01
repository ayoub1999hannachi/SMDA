import { createRouter, createWebHistory } from 'vue-router';
import Home from '../pages/Home.vue';
import Login from '../pages/Login.vue';
import Register from '../pages/Register.vue';
import DashboardAdmin from '../pages/DashboardAdmin.vue';
import DashboardDoctor from '../pages/DashboardDoctor.vue';
import DashboardPatient from '../pages/DashboardPatient.vue';

const routes = [
  { path: '/', component: Home },
  { path: '/login', component: Login },
  { path: '/register', component: Register },
  { path: '/dashboard/admin', component: DashboardAdmin },
  { path: '/dashboard/doctor', component: DashboardDoctor },
  { path: '/dashboard/patient', component: DashboardPatient },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
