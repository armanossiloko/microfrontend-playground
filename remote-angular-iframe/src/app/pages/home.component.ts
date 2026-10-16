import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  template: `
    <h2>Welcome</h2>
    <p>
      This Angular app is embedded in the host via an <code>&lt;iframe&gt;</code>.
      Use the links above to navigate — routing stays inside the iframe.
    </p>
    <span class="badge">iframe</span>
  `,
  styles: [`
    h2 { margin: 0 0 8px; font-size: 1.25rem; }
    p { margin: 0; color: #475569; line-height: 1.5; }
    code { font-size: 0.9em; }
    .badge {
      display: inline-block;
      margin-top: 12px;
      padding: 4px 10px;
      border-radius: 999px;
      background: #ea580c;
      color: #fff;
      font-size: 12px;
      font-weight: 700;
    }
  `],
})
export class HomeComponent {}
