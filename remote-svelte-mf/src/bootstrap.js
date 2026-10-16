import App from './App.svelte';

class SvelteMfeElement extends HTMLElement {
  connectedCallback() {
    this._app = new App({ target: this });
  }

  disconnectedCallback() {
    this._app?.$destroy();
    this._app = null;
  }
}

if (!customElements.get('svelte-element')) {
  customElements.define('svelte-element', SvelteMfeElement);
}

if (!document.querySelector('svelte-element')) {
  const root = document.getElementById('root');
  if (root) {
    new App({ target: root });
  }
}
