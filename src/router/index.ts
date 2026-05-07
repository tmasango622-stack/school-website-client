/*
  router/index.ts
  - Application routes and a small auth guard.
  - Routes can specify `meta.requiresAuth` and `meta.role` to protect pages.
  - The guard decodes a JWT (from localStorage.token) to validate expiry and role.
*/
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AdmissionsView from '../views/AdmissionsView.vue'
import AuthPortalView from '@/views/AuthPortalView.vue'
import TeachersDashboardView from '@/views/TeachersDashboardView.vue'
import StudentsDashboardView from '@/views/StudentsDashboardView.vue'
import { jwtDecode } from 'jwt-decode'
import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    requiresAuth?: boolean
    role?: string
  }
}

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/admissions',
      name: 'admissions',
      component: AdmissionsView,
    },
    {
      path: '/authportal',
      name: 'authportal',
      component: AuthPortalView,
    },
    {
      path: '/teacher',
      name: 'teacher-dashboard',
      component: TeachersDashboardView,
      meta: { requiresAuth: true, role: 'teacher' },
    },
    {
      path: '/student',
      name: 'student-dashboard',
      component: StudentsDashboardView,
      meta: { requiresAuth: true, role: 'student' },
    },
  ],
})

router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token') // Get user role from localStorage|| replace with actual auth logic
  //Check if route requires auth and if user is authenticated
  if (to.meta.requiresAuth) {
    if (!token) {
      return next('/authportal') // Redirect to auth portal if not authenticated
    }
    try {
      //decode token to get user role and expirationtime
      const decodedToken: { exp?: number; role: string } = jwtDecode(token || '')
      const currentTime = Date.now() / 1000 // Current time in seconds

      //Automatic clearing if token is expired, wipe everything
      if (decodedToken.exp && decodedToken.exp < currentTime) {
        localStorage.clear()
        alert('Session expired. Please log in again.')
        return next('/authportal')
      }
      const userRole = decodedToken.role?.toLowerCase() // Normalize role to lowercase
      const requiredRole = (to.meta.role as string)?.toLowerCase() // Normalize required role to lowercase
      //ROLE CHECK: Ensure students can't access teacher dashboard and vice versa
      if (requiredRole && userRole !== requiredRole) {
        alert('Unauthorized access. Please log in with the correct account.')
        return next({
          name: decodedToken.role === 'teacher' ? 'teacher-dashboard' : 'student-dashboard',
        }) // Redirect to their respective dashboard
      }
      next()
    } catch (error) {
      localStorage.clear() // Clear any invalid token
      console.log('Invalid token. Redirecting to login.', error)
      alert('Invalid session. Please log in again.')
      return next('/authportal')
    }
  }
  next()
})
export default router
