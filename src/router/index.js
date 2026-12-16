import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ResultsView from '../views/ResultsView.vue'
import GameView from '../views/GameView.vue'
import DiaryView from '../views/DiaryView.vue'
import StatsView from '../views/StatsView.vue'
import NotFoundView from '../views/NotFoundView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/vysledky',
      name: 'vysledky',
      component: ResultsView,
    },
    {
      path: '/zapas/:id',
      name: 'zapas',
      component: GameView,
      props: true,
    },
    {
      path: '/dennik',
      name: 'dennik',
      component: DiaryView,
    },
    {
      path: '/statistiky',
      name: 'statistiky',
      component: StatsView,
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: NotFoundView,
    },
  ],
})

export default router
