import React from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider, Link, Outlet } from 'react-router-dom';
function injectMfeStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('mfe4-styles')) return;
  const css = `
:root{
  --bg: #f6f8fb;
  --card: #ffffff;
  --muted: #6b7280;
  --accent: #2563eb;
  --accent-600: #1e40af;
  --radius: 8px;
  --shadow: 0 6px 18px rgba(16,24,40,0.08);
  --max-width: 900px;
  --font-sans: "Inter", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif;
}

* { box-sizing: border-box; }

html, body, #root {
  height: 100%;
  margin: 0;
  font-family: var(--font-sans);
  background: linear-gradient(180deg, var(--bg) 0%, #eef2f8 100%);
  color: #0f172a;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Shell */
.react-shell {
  max-width: var(--max-width);
  margin: 22px auto;
  padding: 0 16px;
}

/* Header / nav */
.react-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background: var(--card);
  padding: 14px 16px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}
.react-title {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 600;
}
.react-nav .nav-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: 8px;
}
.nav-item a {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 999px;
  text-decoration: none;
  color: #0f172a;
  font-weight: 600;
  transition: all 140ms ease;
}
.nav-item a:hover {
  background: rgba(37,99,235,0.08);
  color: var(--accent);
  transform: translateY(-1px);
}

/* Main content */
.react-main {
  margin-top: 16px;
  background: var(--card);
  padding: 18px;
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  min-height: 200px;
}

/* Useful helpers */
.container { max-width: 820px; margin: 0 auto; }
.text-muted { color: var(--muted); font-weight: 500; }
.btn {
  display: inline-flex;
  gap: 8px;
  align-items: center;
  padding: 8px 12px;
  border-radius: 6px;
  background: var(--accent);
  color: #fff;
  text-decoration: none;
  border: 0;
  font-weight: 600;
  cursor: pointer;
}

@media (max-width: 720px) {
  .react-header {
    flex-direction: column;
    align-items: flex-start;
  }
  .react-main { padding: 14px; }
  .nav-item a { padding: 6px 10px; font-size: 14px; }
}
`;
  const s = document.createElement('style');
  s.id = 'mfe4-styles';
  s.textContent = css;
  document.head.appendChild(s);
}
injectMfeStyles();

const Home = () => (
  <div>
    <h1>Welcome to React Router</h1>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
    </p>
  </div>
);

const About = () => (
  <div>
    <h1>About Us</h1>
    <p>
      Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
    </p>
  </div>
);

const Contact = () => (
  <div>
    <h1>Contact Us</h1>
    <p>
      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
    </p>
  </div>
);

const Layout = () => {
  return (
    <div className="react-shell">
      <header className="react-header">
        <h1 className="react-title">Hello from React 18.2.0</h1>
        <nav className="react-nav">
          <ul className="nav-list">
            <li className="nav-item"><Link to="">Home</Link></li>
            <li className="nav-item"><Link to="about">About</Link></li>
            <li className="nav-item"><Link to="contact">Contact</Link></li>
          </ul>
        </nav>
      </header>

      <main className="react-main">
        <div className="container">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

const App = () => {
  // Check if we're running inside Angular by checking the URL
  const isInAngular = window.location.href.includes('/apps/react');
  const basename = isInAngular ? '/apps/react-mf' : '/';

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        { path: '', element: <Home /> },
        { path: 'about', element: <About /> },
        { path: 'contact', element: <Contact /> }
      ]
    }
  ], { basename });

  return <RouterProvider router={router} />;
};

// Web Component definition for micro-frontend use
class Mfe4Element extends HTMLElement {
  connectedCallback() {
    const root = createRoot(this);
    root.render(<App />);
  }

  disconnectedCallback() {
    // Cleanup when the element is removed
    if (this._root) {
      this._root.unmount();
    }
  }
}

customElements.define('react-element', Mfe4Element);

// Standalone mode - mount the app if we're not running as a web component
if (!document.querySelector('react-element')) {
  const rootElement = document.getElementById('root');
  if (rootElement) {
    const root = createRoot(rootElement);
    root.render(<App />);
  }
}
