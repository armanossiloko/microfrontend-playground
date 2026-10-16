import { Component, State, h } from '@stencil/core';

@Component({
  tag: 'stencil-mfe',
  styleUrl: 'stencil-mfe.css',
  shadow: true,
})
export class StencilMfe {
  @State() page: 'home' | 'about' = 'home';

  private go(page: 'home' | 'about') {
    this.page = page;
  }

  render() {
    return (
      <div class="shell">
        <header class="header">
          <h1 class="title">Hello from Stencil</h1>
          <nav>
            <button class={this.page === 'home' ? 'active' : ''} onClick={() => this.go('home')}>
              Home
            </button>
            <button class={this.page === 'about' ? 'active' : ''} onClick={() => this.go('about')}>
              About
            </button>
          </nav>
        </header>
        <main class="main">
          {this.page === 'home' ? (
            <div>
              <h1>Welcome to Stencil</h1>
              <p>Stencil compiles to standards-based web components — a natural fit for microfrontends.</p>
              <span class="badge">Stencil</span>
            </div>
          ) : (
            <div>
              <h1>About</h1>
              <p>This remote is built with the Stencil compiler and exposed through Module Federation.</p>
            </div>
          )}
        </main>
      </div>
    );
  }
}
