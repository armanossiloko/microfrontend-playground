import { Component, OnInit, OnDestroy, ElementRef, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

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
export class IframeWrapperComponent implements OnInit {
  @ViewChild('iframeElement') iframeElement!: ElementRef<HTMLIFrameElement>;
  safeSrc: SafeResourceUrl | null = null;

  constructor(
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer,
  ) {
  }

  ngOnInit(): void {
    const rawSrc = this.route.snapshot.data['src'];
    if (rawSrc) {
      const url = new URL(rawSrc, window.location.origin);
      this.safeSrc = this.sanitizer.bypassSecurityTrustResourceUrl(
        url.toString()
      );
    }
  }

}
