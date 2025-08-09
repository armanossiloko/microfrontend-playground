import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppLoaderService } from './services/app-loader.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `<router-outlet />`,
  styles: ``
})
export class App implements OnInit {
  protected readonly title = signal('host-angular');

  constructor(private appLoader: AppLoaderService){
  }

  async ngOnInit() {
    await this.appLoader.initialize();
  }

}
