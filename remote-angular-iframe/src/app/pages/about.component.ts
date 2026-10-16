import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <h2>About</h2>
    <p>
      Iframe remotes are fully isolated. They keep their own router, styles, and
      bundle — at the cost of a heavier integration boundary than Module Federation.
    </p>
  `,
  styles: [`
    h2 { margin: 0 0 8px; font-size: 1.25rem; }
    p { margin: 0; color: #475569; line-height: 1.5; }
  `],
})
export class AboutComponent {}
