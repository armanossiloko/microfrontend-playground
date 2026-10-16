import { createApp, defineComponent, h } from 'vue';
import { createRouter, createWebHistory, RouterView, RouterLink } from 'vue-router';

const styles = `
.vue-shell {
  max-width: 900px;
  margin: 22px auto;
  padding: 0 16px;
  font-family: "Segoe UI", system-ui, sans-serif;
  color: #0f172a;
}
.vue-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #fff;
  padding: 14px 16px;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(16,24,40,0.08);
  border-top: 3px solid #42b883;
}
.vue-title { margin: 0; font-size: 1.15rem; font-weight: 600; }
.vue-nav { display: flex; gap: 8px; list-style: none; margin: 0; padding: 0; }
.vue-nav a {
  display: inline-flex;
  padding: 8px 12px;
  border-radius: 999px;
  text-decoration: none;
  color: #0f172a;
  font-weight: 600;
}
.vue-nav a.router-link-active,
.vue-nav a:hover {
  background: rgba(66,184,131,0.12);
  color: #347474;
}
.vue-main {
  margin-top: 16px;
  background: #fff;
  padding: 18px;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(16,24,40,0.08);
  min-height: 200px;
}
.badge {
  display: inline-block;
  margin-top: 8px;
  padding: 4px 10px;
  border-radius: 999px;
  background: #42b883;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}
`;

function injectStyles() {
  if (document.getElementById('vue-mfe-styles')) return;
  const el = document.createElement('style');
  el.id = 'vue-mfe-styles';
  el.textContent = styles;
  document.head.appendChild(el);
}

const Home = defineComponent({
  name: 'Home',
  setup() {
    return () =>
      h('div', [
        h('h1', 'Welcome to Vue'),
        h('p', 'This remote is a Vue 3 app exposed as a web component via Module Federation.'),
        h('span', { class: 'badge' }, 'Vue 3'),
      ]);
  },
});

const About = defineComponent({
  name: 'About',
  setup() {
    return () =>
      h('div', [
        h('h1', 'About'),
        h('p', 'Vue remotes work well when wrapped as custom elements and loaded by the Angular host.'),
      ]);
  },
});

const Layout = defineComponent({
  name: 'Layout',
  setup() {
    return () =>
      h('div', { class: 'vue-shell' }, [
        h('header', { class: 'vue-header' }, [
          h('h1', { class: 'vue-title' }, 'Hello from Vue 3'),
          h('nav', [
            h('ul', { class: 'vue-nav' }, [
              h('li', [h(RouterLink, { to: '/' }, () => 'Home')]),
              h('li', [h(RouterLink, { to: '/about' }, () => 'About')]),
            ]),
          ]),
        ]),
        h('main', { class: 'vue-main' }, [h(RouterView)]),
      ]);
  },
});

function createVueApp(mountEl) {
  injectStyles();
  const inHost = window.location.pathname.includes('/apps/vue');
  const router = createRouter({
    history: createWebHistory(inHost ? '/apps/vue-mf' : '/'),
    routes: [
      {
        path: '/',
        component: Layout,
        children: [
          { path: '', component: Home },
          { path: 'about', component: About },
        ],
      },
    ],
  });

  const app = createApp({ render: () => h(RouterView) });
  app.use(router);
  app.mount(mountEl);
  return app;
}

class VueMfeElement extends HTMLElement {
  connectedCallback() {
    this._app = createVueApp(this);
  }

  disconnectedCallback() {
    this._app?.unmount();
    this._app = null;
  }
}

if (!customElements.get('vue-element')) {
  customElements.define('vue-element', VueMfeElement);
}

if (!document.querySelector('vue-element')) {
  const root = document.getElementById('root');
  if (root) createVueApp(root);
}
