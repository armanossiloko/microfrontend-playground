import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  template: `
    <h2>Contact</h2>
    <p>
      Deep links work inside this remote, for example
      <code>/about</code> and <code>/contact</code> on port 4203.
    </p>
  `,
  styles: [`
    h2 { margin: 0 0 8px; font-size: 1.25rem; }
    p { margin: 0; color: #475569; line-height: 1.5; }
    code { font-size: 0.9em; }
  `],
})
export class ContactComponent {}
