import { h, render, Fragment } from 'preact';
import { useState } from 'preact/hooks';

const styles = `
.preact-shell {
  max-width: 900px;
  margin: 22px auto;
  padding: 0 16px;
  font-family: "Segoe UI", system-ui, sans-serif;
  color: #0f172a;
}
.preact-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: #fff;
  padding: 14px 16px;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(16, 24, 40, 0.08);
  border-top: 3px solid #673ab8;
}
.preact-title { margin: 0; font-size: 1.15rem; font-weight: 600; }
.preact-nav { display: flex; gap: 8px; }
.preact-nav button {
  border: 0;
  background: transparent;
  padding: 8px 12px;
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
}
.preact-nav button.active,
.preact-nav button:hover {
  background: rgba(103, 58, 184, 0.12);
  color: #673ab8;
}
.preact-main {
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
  background: #673ab8;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}
`;

function injectStyles() {
  if (document.getElementById('preact-mfe-styles')) return;
  const el = document.createElement('style');
  el.id = 'preact-mfe-styles';
  el.textContent = styles;
  document.head.appendChild(el);
}

function App() {
  const [page, setPage] = useState('home');

  return (
    <div class="preact-shell">
      <header class="preact-header">
        <h1 class="preact-title">Hello from Preact</h1>
        <nav class="preact-nav">
          <button class={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>Home</button>
          <button class={page === 'about' ? 'active' : ''} onClick={() => setPage('about')}>About</button>
        </nav>
      </header>
      <main class="preact-main">
        {page === 'home' ? (
          <Fragment>
            <h1>Welcome to Preact</h1>
            <p>Preact is a lightweight React alternative — same component model, smaller runtime.</p>
            <span class="badge">Preact 10</span>
          </Fragment>
        ) : (
          <Fragment>
            <h1>About</h1>
            <p>Useful next to the React remote to show a compatible, smaller option in the same host.</p>
          </Fragment>
        )}
      </main>
    </div>
  );
}

function mountPreact(target) {
  injectStyles();
  render(<App />, target);
}

class PreactMfeElement extends HTMLElement {
  connectedCallback() {
    mountPreact(this);
  }

  disconnectedCallback() {
    render(null, this);
  }
}

if (!customElements.get('preact-element')) {
  customElements.define('preact-element', PreactMfeElement);
}

if (!document.querySelector('preact-element')) {
  const root = document.getElementById('root');
  if (root) mountPreact(root);
}
