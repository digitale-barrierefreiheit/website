import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/kb',
      // route level code-splitting
      // this generates a separate chunk (About.[hash].js) for this route
      // which is lazy-loaded when the route is visited.
      children: [
        {
          path: '',
          name: 'kb-home',
          component: () => import('../views/KnowledgeBaseView.vue'),
        },
        {
          path: 'accessibility',
          name: 'kb-accessibility',
          component: () => import('../views/KnowledgeBase/AboutAccessibilityView.vue'),
        },
        {
          path: 'overlay-tools',
          name: 'kb-overlay-tools',
          component: () => import('../views/KnowledgeBase/OverlayToolsView.vue'),
        },
        {
          path: 'accessibility-providers',
          name: 'kb-accessibility-providers',
          component: () => import('../views/KnowledgeBase/AccessibilityProvidersView.vue'),
        },
      ],
    },
  ],
})

export default router
