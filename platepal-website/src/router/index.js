import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../components/HomePage.vue';
import { auth, initAuth } from '../wiki/auth.js';

// The PlatePal Tracker legal pages bring their own full-width layout and
// background, so the app shell drops the page container and the particle
// playground for them.
const trackerLegal = { fullBleed: true, plainBackground: true };
// The PlatePal app legal pages have their own look and switch off the shell the same way.
const appLegal = { fullBleed: true, plainBackground: true };

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/privacy',
    name: 'Privacy',
    component: () => import('../views/PrivacyPolicy.vue') // Lazy-loaded
  },
  { path: '/datenschutz', redirect: '/privacy' },
  { path: '/privacy-policy', redirect: '/privacy' },
  {
    path: '/impressum',
    name: 'Impressum',
    component: () => import('../views/Impressum.vue')
  },
  {
    path: '/tracker/privacy',
    name: 'TrackerPrivacy',
    component: () => import('../views/TrackerLegal.vue'),
    props: { doc: 'privacy' },
    meta: trackerLegal
  },
  {
    path: '/tracker/terms',
    name: 'TrackerTerms',
    component: () => import('../views/TrackerLegal.vue'),
    props: { doc: 'terms' },
    meta: trackerLegal
  },
  {
    path: '/tracker/ai',
    name: 'TrackerAi',
    component: () => import('../views/TrackerLegal.vue'),
    props: { doc: 'ai-notice' },
    meta: trackerLegal
  },
  {
    path: '/tracker/delete-account',
    name: 'TrackerDeleteAccount',
    component: () => import('../views/TrackerLegal.vue'),
    props: { doc: 'delete-account' },
    meta: trackerLegal
  },
  {
    path: '/app/privacy',
    name: 'AppPrivacy',
    component: () => import('../views/PlatePalLegal.vue'),
    props: { doc: 'privacy' },
    meta: appLegal
  },
  {
    path: '/app/terms',
    name: 'AppTerms',
    component: () => import('../views/PlatePalLegal.vue'),
    props: { doc: 'terms' },
    meta: appLegal
  },
  {
    path: '/app/ai',
    name: 'AppAi',
    component: () => import('../views/PlatePalLegal.vue'),
    props: { doc: 'ai-notice' },
    meta: appLegal
  },
  {
    path: '/app/delete-account',
    name: 'AppDeleteAccount',
    component: () => import('../views/PlatePalLegal.vue'),
    props: { doc: 'delete-account' },
    meta: appLegal
  },
  { path: '/platepal/privacy', redirect: '/app/privacy' },
  { path: '/platepal/terms', redirect: '/app/terms' },
  { path: '/platepal/ai', redirect: '/app/ai' },
  { path: '/platepal/delete-account', redirect: '/app/delete-account' },
  {
    path: '/linktree',
    name: 'LinkTree',
    component: () => import('../views/LinkTree.vue') // Lazy-loaded
  },
  {
    path: '/waubble',
    name: 'Waubble',
    component: () => import('../views/Waubble.vue')
  },
  // --- Recipe wiki (public) ---
  {
    path: '/wiki',
    redirect: { name: 'WikiRecipes' }
  },
  {
    path: '/wiki/recipes',
    name: 'WikiRecipes',
    component: () => import('../views/wiki/RecipesList.vue')
  },
  {
    path: '/wiki/recipes/:slug',
    name: 'WikiRecipe',
    component: () => import('../views/wiki/RecipeDetail.vue'),
    props: true
  },
  {
    path: '/wiki/ingredients',
    name: 'WikiIngredients',
    component: () => import('../views/wiki/IngredientsList.vue')
  },
  {
    path: '/wiki/ingredients/:slug',
    name: 'WikiIngredient',
    component: () => import('../views/wiki/IngredientDetail.vue'),
    props: true
  },
  // --- Recipe wiki (admin) ---
  {
    path: '/wiki/admin/login',
    name: 'WikiAdminLogin',
    component: () => import('../views/wiki/AdminLogin.vue')
  },
  {
    path: '/wiki/admin',
    name: 'WikiAdminDashboard',
    component: () => import('../views/wiki/AdminDashboard.vue'),
    meta: { requiresAdmin: true }
  },
  {
    path: '/wiki/admin/recipes/new',
    name: 'WikiAdminRecipeNew',
    component: () => import('../views/wiki/RecipeEditor.vue'),
    meta: { requiresAdmin: true }
  },
  {
    path: '/wiki/admin/recipes/:id',
    name: 'WikiAdminRecipeEdit',
    component: () => import('../views/wiki/RecipeEditor.vue'),
    props: true,
    meta: { requiresAdmin: true }
  },
  {
    path: '/wiki/admin/ingredients/new',
    name: 'WikiAdminIngredientNew',
    component: () => import('../views/wiki/IngredientEditor.vue'),
    meta: { requiresAdmin: true }
  },
  {
    path: '/wiki/admin/ingredients/:id',
    name: 'WikiAdminIngredientEdit',
    component: () => import('../views/wiki/IngredientEditor.vue'),
    props: true,
    meta: { requiresAdmin: true }
  },
  { path: '/imprint', redirect: '/impressum' },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue')
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0 };
    }
  }
});

// Guard admin routes: wait for the initial silent refresh, then require auth.
router.beforeEach(async (to) => {
  if (!to.meta.requiresAdmin) return true;
  if (!auth.ready) await initAuth();
  if (!auth.isAuthenticated) {
    return { name: 'WikiAdminLogin' };
  }
  return true;
});

export default router;
