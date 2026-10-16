import {
  Component,
  OnInit,
  OnDestroy,
  ViewChild,
  ElementRef,
  AfterViewInit,
  effect,
  ViewEncapsulation,
} from '@angular/core';
import { RouterModule } from '@angular/router';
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
export class ShellComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('topBar') topBar?: ElementRef<HTMLElement>;
  @ViewChild('appList') appList?: ElementRef<HTMLElement>;

  availableApps: MicrofrontendAppDTO[] = [];
  navVertical = false;

  private resizeObserver?: ResizeObserver;
  private measureScheduled = false;

  constructor(private appLoader: AppLoaderService) {
    effect(() => {
      this.availableApps = this.appLoader.availableApps();
      queueMicrotask(() => this.scheduleNavMeasure());
    });
  }

  public openApp(item: MicrofrontendAppDTO) {
    this.appLoader.loadApp(item.id);
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.scheduleNavMeasure();

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.scheduleNavMeasure());
      this.resizeObserver.observe(document.documentElement);
    } else {
      window.addEventListener('resize', this.onWindowResize);
    }
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    window.removeEventListener('resize', this.onWindowResize);
  }

  private onWindowResize = () => this.scheduleNavMeasure();

  private scheduleNavMeasure(): void {
    if (this.measureScheduled) {
      return;
    }
    this.measureScheduled = true;
    requestAnimationFrame(() => {
      this.measureScheduled = false;
      this.updateNavOrientation();
    });
  }

  private updateNavOrientation(): void {
    const list = this.appList?.nativeElement;
    if (!list || this.availableApps.length === 0) {
      return;
    }

    // Measure a horizontal clone so current sidebar/top layout does not skew widths.
    const probe = list.cloneNode(true) as HTMLElement;
    probe.setAttribute('aria-hidden', 'true');
    probe.style.cssText = [
      'position:absolute',
      'left:-9999px',
      'top:0',
      'visibility:hidden',
      'pointer-events:none',
      'display:flex',
      'flex-wrap:nowrap',
      'align-items:center',
      'gap:8px',
      'margin:0',
      'padding:0',
      'list-style:none',
      'width:max-content',
    ].join(';');
    document.body.appendChild(probe);
    const needed = probe.scrollWidth;
    probe.remove();

    const horizontalPadding = 40;
    const available = Math.max(0, window.innerWidth - horizontalPadding);
    const nextVertical = needed > available;

    if (nextVertical === this.navVertical) {
      return;
    }

    this.navVertical = nextVertical;
    document.documentElement.style.setProperty(
      '--top-bar-height',
      nextVertical ? '0px' : 'var(--header-height)',
    );
  }
}
