import { Component, OnDestroy, OnInit, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { Subscription, filter } from 'rxjs';

@Component({
  selector: 'app-iframe-wrapper',
  standalone: true,
  template: `
    <div class="iframe-container">
      <iframe
        #iframeElement
        id="microfrontend-app-iframe"
        [src]="safeSrc"
        frameborder="0"
      ></iframe>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
        height: calc(100vh - var(--top-bar-height));
      }

      .iframe-container {
        width: 100%;
        height: 100%;
      }

      iframe {
        width: 100%;
        height: 100%;
        border: none;
      }
    `,
  ],
  imports: [CommonModule],
})
export class IframeWrapperComponent implements OnInit, OnDestroy {
  @ViewChild('iframeElement') iframeElement!: ElementRef<HTMLIFrameElement>;
  safeSrc: SafeResourceUrl | null = null;

  private baseUrl = '';
  private appPath = '';
  private routerSub?: Subscription;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sanitizer: DomSanitizer,
  ) {}

  ngOnInit(): void {
    this.baseUrl = (this.route.snapshot.data['src'] as string) || '';
    this.appPath = (this.route.snapshot.data['appPath'] as string) || '';
    this.updateIframeSrc();

    this.routerSub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => this.updateIframeSrc());
  }

  ngOnDestroy(): void {
    this.routerSub?.unsubscribe();
  }

  private updateIframeSrc(): void {
    if (!this.baseUrl) {
      return;
    }

    const hostPrefix = `/apps/${this.appPath}`;
    let childPath = '/';

    if (this.router.url === hostPrefix || this.router.url.startsWith(`${hostPrefix}/`)) {
      childPath = this.router.url.slice(hostPrefix.length) || '/';
    }

    // Drop query/hash from host when mapping into the iframe remote.
    childPath = childPath.split('?')[0].split('#')[0] || '/';
    if (!childPath.startsWith('/')) {
      childPath = `/${childPath}`;
    }

    const url = new URL(childPath, this.baseUrl.endsWith('/') ? this.baseUrl : `${this.baseUrl}/`);
    this.safeSrc = this.sanitizer.bypassSecurityTrustResourceUrl(url.toString());
  }
}
