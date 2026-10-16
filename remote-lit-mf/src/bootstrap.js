import { LitElement, css, html } from 'lit';

class LitMfeElement extends LitElement {
  static properties = {
    page: { type: String },
  };

  static styles = css`
    :host {
      display: block;
      font-family: "Segoe UI", system-ui, sans-serif;
      color: #0f172a;
    }
    .shell {
      max-width: 900px;
      margin: 22px auto;
      padding: 0 16px;
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      background: #fff;
      padding: 14px 16px;
      border-radius: 8px;
      box-shadow: 0 6px 18px rgba(16, 24, 40, 0.08);
      border-top: 3px solid #324fff;
    }
    h1.title {
      margin: 0;
      font-size: 1.15rem;
      font-weight: 600;
    }
    nav {
      display: flex;
      gap: 8px;
    }
    button {
      border: 0;
      background: transparent;
      padding: 8px 12px;
      border-radius: 999px;
      font-weight: 600;
      cursor: pointer;
    }
    button.active,
    button:hover {
      background: rgba(50, 79, 255, 0.12);
      color: #324fff;
    }
    .main {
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
      background: #324fff;
      color: #fff;
      font-size: 12px;
      font-weight: 700;
    }
  `;

  constructor() {
    super();
    this.page = 'home';
  }

  render() {
    return html`
      <div class="shell">
        <header class="header">
          <h1 class="title">Hello from Lit 3</h1>
          <nav>
            <button class=${this.page === 'home' ? 'active' : ''} @click=${() => (this.page = 'home')}>Home</button>
            <button class=${this.page === 'about' ? 'active' : ''} @click=${() => (this.page = 'about')}>About</button>
          </nav>
        </header>
        <main class="main">
          ${this.page === 'home'
            ? html`
                <h1>Welcome to Lit</h1>
                <p>Lit is a natural fit for microfrontends because components are web components by default.</p>
                <span class="badge">Lit 3</span>
              `
            : html`
                <h1>About</h1>
                <p>This remote shows a standards-based custom element loaded by the Angular host via Module Federation.</p>
              `}
        </main>
      </div>
    `;
  }
}

if (!customElements.get('lit-mfe')) {
  customElements.define('lit-mfe', LitMfeElement);
}
