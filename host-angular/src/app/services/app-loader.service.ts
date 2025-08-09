import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AppBreadcrumb } from '@app/models/AppBreadcrumb';
import { HttpClient } from '@angular/common/http';
import { MicrofrontendAppDTO, RemoteEmbedMethod } from '@app/models/MicrofrontendAppDTO';

@Injectable({
  providedIn: 'root'
})
export class AppLoaderService {
  public availableApps = signal<MicrofrontendAppDTO[]>([]);
  public currentApp = signal<MicrofrontendAppDTO | null>(null);
  public currentAppBreadcrumb = signal<AppBreadcrumb | null>(null);

  constructor(
    private router: Router,
    private http: HttpClient
  ) {}

  /**
   * Initializes the service by loading configuration and available microfrontend apps.
   * Loads dynamic app data from the API or from sessionStorage cache.
   */
  async initialize() {
    this.http.get<MicrofrontendAppDTO[]>('http://localhost:8080/apps.json').subscribe({
      next: (apps) => {
        this.availableApps.set(apps);
      },
      error: console.error
    });
    return;
  }

  /**
   * Returns a MicrofrontendApp object by its unique app ID.
   * @param appId - The identifier of the app
   */
  getAppById(appId: string): MicrofrontendAppDTO | undefined {
    return this.availableApps().find(app => app.id === appId);
  }

  /**
   * Returns a MicrofrontendApp object by its route path.
   * @param path - The routing path of the app
   */
  getAppByPath(path: string): MicrofrontendAppDTO | undefined {
    return this.availableApps().find(app => app.routing.path === path);
  }

  /**
   * Loads the specified app by ID. Updates the current app, breadcrumb,
   * and navigates to the app's route.
   * @param appId - The app ID to load
   * @returns True if the app was loaded successfully, false otherwise
   */
  async loadApp(appId: string): Promise<boolean> {
    const app = this.getAppById(appId);

    if (!app) {
      console.error(`App with ID '${appId}' not found`);
      return false;
    }

    try {
      this.currentApp.set(app);

      // Push updated URL to browser history
      if (app.embedMethod === RemoteEmbedMethod.Internal) {
        await this.router.navigate([app.routing.path]);
        history.pushState({ appId: app.id }, app.name, `/${app.routing.path}`);
      } else {
        await this.router.navigate(['apps', app.routing.path]);
        history.pushState({ appId: app.id }, app.name, `/apps/${app.routing.path}`);
      }

      return true;
    } catch (error) {
      console.error(`Error loading app '${app.name}':`, error);
      await this.router.navigate(['error']);
      return false;
    }
  }

  /**
   * Updates breadcrumb component based on the current URL path.
   * Useful during initialization or page reloads.
   * @param path - The full path from the URL
   * @returns True if an app was matched and loaded, false otherwise
   */
  loadAppFromUrl(path: string): boolean {
    let cleanPath = path;
    if (path.startsWith('/')) {
      if (path.startsWith('/apps/')) {
        cleanPath = path.substring(6);
      } else {
        cleanPath = path.substring(1);
      }
    }
    const appPath = cleanPath.split('/')[0];

    if (appPath) {
      const app = this.getAppByPath(appPath);
      if (app) {
        this.currentApp.set(app);
        return true;
      }
    }

    return false;
  }

}
