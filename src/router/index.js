import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  // Mode hash (#) : compatible avec un hébergement statique comme Vercel
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'bestiaire',
      // Import dynamique : la vue est chargée seulement quand on visite la route
      component: () => import('../views/BestiaryView.vue'),
    },
  ],
})

export default router
