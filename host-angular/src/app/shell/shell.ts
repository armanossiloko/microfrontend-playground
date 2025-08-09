import { Component, OnInit, OnDestroy, HostListener, ViewEncapsulation, effect } from '@angular/core';
import { Router, NavigationEnd, RouterModule } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { CommonModule } from '@angular/common';
import { MicrofrontendAppDTO } from '@app/models/MicrofrontendAppDTO';
import { AppLoaderService } from '@app/services/app-loader.service';

@Component({
  selector: 'app-shell',
  imports: [
    CommonModule,
    RouterModule,
  ],
  standalone: true,
  templateUrl: './shell.html',
  styles: ``,
  encapsulation: ViewEncapsulation.None,
})
export class ShellComponent implements OnInit {
  public navItems: any[] = [];

  availableApps: MicrofrontendAppDTO[] = [];

  constructor(
    private appLoader: AppLoaderService,
    private router: Router
  ) {
    effect(() => {
      this.availableApps = this.appLoader.availableApps();
    });
  }

  public openApp(item: MicrofrontendAppDTO) {
    this.appLoader.loadApp(item.id);
  }

  async ngOnInit() {
  }

}
