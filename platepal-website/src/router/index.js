import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../components/HomePage.vue';
import { applyRobots } from './seo.js';
import { setUnauthorizedHandler, token } from '../showcase/adminSession.js';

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
  // --- Recipes showcase ---
  {
    path: '/recipes',
    name: 'Recipes',
    component: () => import('../views/showcase/Feed.vue'),
    meta: { ...trackerLegal, titleKey: 'showcase.feed.metaTitle', descriptionKey: 'showcase.feed.metaDescription' }
  },
  {
    path: '/recipes/p/:id',
    name: 'RecipePost',
    component: () => import('../views/showcase/Post.vue'),
    meta: { ...trackerLegal, titleKey: 'showcase.post.metaTitle' }
  },
  {
    path: '/recipes/u/:publicId',
    name: 'RecipeAuthor',
    component: () => import('../views/showcase/Author.vue'),
    meta: { ...trackerLegal, robots: 'noindex, follow', titleKey: 'showcase.author.metaTitle' }
  },
  {
    path: '/recipes/report',
    name: 'RecipeReport',
    component: () => import('../views/showcase/Report.vue'),
    meta: { ...trackerLegal, robots: 'noindex', titleKey: 'showcase.report.metaTitle' }
  },
  {
    path: '/recipes/rules',
    name: 'RecipeRules',
    component: () => import('../views/TrackerLegal.vue'),
    props: { doc: 'community-rules' },
    meta: { ...trackerLegal, titleKey: 'showcase.rules.metaTitle' }
  },
  {
    path: '/recipes/transparency',
    name: 'RecipeTransparency',
    component: () => import('../views/showcase/Transparency.vue'),
    meta: { ...trackerLegal, titleKey: 'showcase.transparency.metaTitle', descriptionKey: 'showcase.transparency.metaDescription' }
  },
  {
    path: '/go/track/:id',
    name: 'GoTrack',
    component: () => import('../views/showcase/GoLanding.vue'),
    props: { app: 'tracker' },
    meta: { ...trackerLegal, robots: 'noindex', titleKey: 'showcase.go.metaTitle' }
  },
  {
    path: '/go/eat/:id',
    name: 'GoEat',
    component: () => import('../views/showcase/GoLanding.vue'),
    props: { app: 'platepal' },
    meta: { ...trackerLegal, robots: 'noindex', titleKey: 'showcase.go.metaTitle' }
  },
  {
    path: '/go/test/:app(tracker|platepal)',
    name: 'GoTest',
    component: () => import('../views/showcase/GoTest.vue'),
    meta: { ...trackerLegal, robots: 'noindex', titleKey: 'showcase.tester.title' }
  },
  // Moderation, not linked from the navigation. Every page here is noindex.
  {
    path: '/recipes/admin/login',
    name: 'AdminLogin',
    component: () => import('../views/showcase/AdminLogin.vue'),
    meta: { ...trackerLegal, robots: 'noindex, nofollow', titleKey: 'showcase.admin.metaTitle' }
  },
  {
    path: '/recipes/admin',
    name: 'AdminQueue',
    component: () => import('../views/showcase/AdminQueue.vue'),
    meta: { ...trackerLegal, requiresShowcaseAdmin: true, robots: 'noindex, nofollow', titleKey: 'showcase.admin.metaTitle' }
  },
  // Old wiki links.
  { path: '/wiki/admin/:rest(.*)*', redirect: '/recipes/admin' },
  { path: '/wiki/:rest(.*)*', redirect: '/recipes' },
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

// The admin token is in memory only: a visit without it, or after a reload, goes to the login.
router.beforeEach((to) => {
  if (to.meta.requiresShowcaseAdmin && !token.value) return { path: '/recipes/admin/login', replace: true };
  if (to.name === 'AdminLogin' && token.value) return { path: '/recipes/admin', replace: true };
  return true;
});
setUnauthorizedHandler(() => {
  if (router.currentRoute.value.path !== '/recipes/admin/login') router.push('/recipes/admin/login');
});

router.afterEach(applyRobots);

export default router;
