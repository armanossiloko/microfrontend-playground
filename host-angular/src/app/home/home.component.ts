import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [
    RouterModule
  ],
  standalone: true,
  template: `
    <section class="home">
      <div class="card">
        <h1 class="title">Welcome</h1>
        <p class="subtitle">Select an application from the navigation to load a microfrontend.</p>
      </div>
      <router-outlet></router-outlet>
    </section>
  `,
  styles: [`
    .home { max-width: var(--max-width); margin: 0 auto; padding: 20px; }
    .card {
      background: var(--card);
      border-radius: var(--radius);
      box-shadow: var(--shadow);
      padding: 20px;
    }
    .title { margin: 0 0 6px; font-size: 1.35rem; font-weight: 700; color: #0f172a; }
    .subtitle { margin: 0; color: var(--muted); }
  `]
})
export class HomeComponent implements OnInit {

  ngOnInit(): void {
  }

}