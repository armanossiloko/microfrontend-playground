import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-apps-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  template: `
    <div class="microfrontend-container-container">
      <router-outlet></router-outlet>
    </div>
  `,
  styleUrls: [],
  // encapsulation: ViewEncapsulation.ShadowDom,
})
export class MicrofrontendContainerComponent {}
