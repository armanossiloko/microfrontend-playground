class VanillaMfeElement extends HTMLElement {
  static get observedAttributes() {
    return [];
  }

  connectedCallback() {
    this.page = 'home';
    this.render();
  }

  setPage(page) {
    this.page = page;
    this.render();
  }

  render() {
    const homeActive = this.page === 'home' ? 'active' : '';
    const aboutActive = this.page === 'about' ? 'active' : '';
    const body =
      this.page === 'home'
        ? `
          <h1>Welcome to Vanilla JS</h1>
          <p>No framework — just a custom element loaded by the Angular host via Module Federation.</p>
          <span class="badge">Web Component</span>
        `
        : `
          <h1>About</h1>
          <p>Useful as a baseline: if a remote only needs a custom element, you do not need React/Vue/etc.</p>
        `;

    this.innerHTML = `
      <style>
        :host, vanilla-mfe {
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
          border-top: 3px solid #0f766e;
        }
        h1.title {
          margin: 0;
          font-size: 1.15rem;
          font-weight: 600;
        }
        nav { display: flex; gap: 8px; }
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
          background: rgba(15, 118, 110, 0.12);
          color: #0f766e;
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
          background: #0f766e;
          color: #fff;
          font-size: 12px;
          font-weight: 700;
        }
      </style>
      <div class="shell">
        <header class="header">
          <h1 class="title">Hello from Vanilla JS</h1>
          <nav>
            <button type="button" data-page="home" class="${homeActive}">Home</button>
            <button type="button" data-page="about" class="${aboutActive}">About</button>
          </nav>
        </header>
        <main class="main">${body}</main>
      </div>
    `;

    this.querySelectorAll('button[data-page]').forEach((button) => {
      button.addEventListener('click', () => this.setPage(button.dataset.page));
    });
  }
}

if (!customElements.get('vanilla-mfe')) {
  customElements.define('vanilla-mfe', VanillaMfeElement);
}
