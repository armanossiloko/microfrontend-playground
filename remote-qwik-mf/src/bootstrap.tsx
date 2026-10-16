/** @jsxImportSource @builder.io/qwik */
import { component$, useSignal, render } from '@builder.io/qwik';

const styles = `
.qwik-shell {
  max-width: 900px;
  margin: 22px auto;
  padding: 0 16px;
  font-family: "Segoe UI", system-ui, sans-serif;
  color: #0f172a;
}
.qwik-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #fff;
  padding: 14px 16px;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(16, 24, 40, 0.08);
  border-top: 3px solid #18b6f6;
}
.qwik-title { margin: 0; font-size: 1.15rem; font-weight: 600; }
.qwik-nav { display: flex; gap: 8px; }
.qwik-nav button {
  border: 0;
  background: transparent;
  padding: 8px 12px;
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
}
.qwik-nav button.active,
.qwik-nav button:hover {
  background: rgba(24, 182, 246, 0.15);
  color: #0b8ec4;
}
.qwik-main {
  margin-top: 16px;
  background: #fff;
  padding: 18px;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(16, 24, 40, 0.08);
  min-height: 200px;
}
.badge {
  display: inline-block;
  margin-top: 8px;
  padding: 4px 10px;
  border-radius: 999px;
  background: #18b6f6;
  color: #042f3a;
  font-size: 12px;
  font-weight: 700;
}
`;

function injectStyles() {
  if (document.getElementById('qwik-mfe-styles')) return;
  const el = document.createElement('style');
  el.id = 'qwik-mfe-styles';
  el.textContent = styles;
  document.head.appendChild(el);
}

const App = component$(() => {
  const page = useSignal<'home' | 'about'>('home');

  return (
    <div class="qwik-shell">
      <header class="qwik-header">
        <h1 class="qwik-title">Hello from Qwik</h1>
        <nav class="qwik-nav">
          <button
            class={page.value === 'home' ? 'active' : ''}
            onClick$={() => {
              page.value = 'home';
            }}
          >
            Home
          </button>
          <button
            class={page.value === 'about' ? 'active' : ''}
            onClick$={() => {
              page.value = 'about';
            }}
          >
            About
          </button>
        </nav>
      </header>
      <main class="qwik-main">
        {page.value === 'home' ? (
          <div>
            <h1>Welcome to Qwik</h1>
            <p>Qwik focuses on resumability and lazy execution — a different take from classic SPA remotes.</p>
            <span class="badge">Qwik</span>
          </div>
        ) : (
          <div>
            <h1>About</h1>
            <p>This remote mounts a Qwik CSR app inside a web component for the Angular host.</p>
          </div>
        )}
      </main>
    </div>
  );
});

async function mountQwik(target: Element) {
  injectStyles();
  await render(target, <App />);
}

class QwikMfeElement extends HTMLElement {
  async connectedCallback() {
    await mountQwik(this);
  }
}

if (!customElements.get('qwik-element')) {
  customElements.define('qwik-element', QwikMfeElement);
}

if (!document.querySelector('qwik-element')) {
  const root = document.getElementById('root');
  if (root) {
    void mountQwik(root);
  }
}
