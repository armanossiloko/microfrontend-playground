import { createSignal, Show } from 'solid-js';
import { render } from 'solid-js/web';

const styles = `
.solid-shell {
  max-width: 900px;
  margin: 22px auto;
  padding: 0 16px;
  font-family: "Segoe UI", system-ui, sans-serif;
  color: #0f172a;
}
.solid-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #fff;
  padding: 14px 16px;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(16, 24, 40, 0.08);
  border-top: 3px solid #2c4f7c;
}
.solid-title { margin: 0; font-size: 1.15rem; font-weight: 600; }
.solid-nav { display: flex; gap: 8px; }
.solid-nav button {
  border: 0;
  background: transparent;
  padding: 8px 12px;
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
}
.solid-nav button.active,
.solid-nav button:hover {
  background: rgba(44, 79, 124, 0.12);
  color: #2c4f7c;
}
.solid-main {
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
  background: #2c4f7c;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}
`;

function injectStyles() {
  if (document.getElementById('solid-mfe-styles')) return;
  const el = document.createElement('style');
  el.id = 'solid-mfe-styles';
  el.textContent = styles;
  document.head.appendChild(el);
}

function App() {
  const [page, setPage] = createSignal('home');
  const [clicks, setClicks] = createSignal(0);

  return (
    <div class="solid-shell">
      <header class="solid-header">
        <h1 class="solid-title">Hello from Solid</h1>
        <nav class="solid-nav">
          <button class={page() === 'home' ? 'active' : ''} onClick={() => setPage('home')}>Home</button>
          <button class={page() === 'about' ? 'active' : ''} onClick={() => setPage('about')}>About</button>
        </nav>
      </header>
      <main class="solid-main">
        <Show when={page() === 'home'} fallback={
          <div>
            <h1>About</h1>
            <p>Solid uses fine-grained reactivity — a useful contrast next to React/Vue remotes in the same shell.</p>
          </div>
        }>
          <div>
            <h1>Welcome to Solid</h1>
            <p>This remote is a Solid app exposed as a web component via Module Federation.</p>
            <p>
              Counter: <strong>{clicks()}</strong>{' '}
              <button type="button" onClick={() => setClicks(clicks() + 1)}>Increment</button>
            </p>
            <span class="badge">SolidJS</span>
          </div>
        </Show>
      </main>
    </div>
  );
}

function mountSolid(target) {
  injectStyles();
  return render(() => <App />, target);
}

class SolidMfeElement extends HTMLElement {
  connectedCallback() {
    this._dispose = mountSolid(this);
  }

  disconnectedCallback() {
    this._dispose?.();
    this._dispose = null;
  }
}

if (!customElements.get('solid-element')) {
  customElements.define('solid-element', SolidMfeElement);
}

if (!document.querySelector('solid-element')) {
  const root = document.getElementById('root');
  if (root) mountSolid(root);
}
