import { bootstrapApplication } from '@angular/platform-browser';
import { App } from '@app/app';
import { APP_ROUTES } from '@app/app.routes';
import { provideRouter, Route, withComponentInputBinding } from '@angular/router';
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';
import { IframeWrapperComponent } from '@app/iframe-wrapper/iframe-wrapper';
import { fetchApps } from "@shared/fetch-apps.util";
import { loadRemote as loadModuleRemote } from '@module-federation/enhanced/runtime';
import { loadRemoteModule as loadNativeRemote } from '@angular-architects/native-federation';
import { WrapperComponent, WrapperConfig } from '@app/wrapper/wrapper';
import { startsWith } from '@app/shared/starts-with';
import { MicrofrontendAppDTO, RemoteEmbedMethod } from '@app/models/MicrofrontendAppDTO';

async function transformToRoute(app: MicrofrontendAppDTO): Promise<Route>{
  try {
    switch (app.embedMethod) {
      case RemoteEmbedMethod.Iframe:
        // Consume nested segments so /apps/iframe-app/about stays on this shell
        // and can be forwarded into the iframe remote's own router.
        return {
          matcher: startsWith(app.routing.path),
          component: IframeWrapperComponent,
          data: {
            src: app.remote?.baseUrl,
            appPath: app.routing.path,
          }
        };
      case RemoteEmbedMethod.ModuleFederation:
        // This embedMethod is used for Angular-based applications only. Other frameworks should use a wrapper with kind set to 'module'.
        return {
          path: app.routing.path,
          loadComponent: () => loadModuleRemote<any>(`${app.remote?.name}/${app.remote?.exposedModule}`).then(m => m.AppComponent)
        };
      case RemoteEmbedMethod.NativeFederation:
        return {
          path: app.routing.path,
          loadChildren: () => loadNativeRemote({
            remoteEntry: app.remote?.entry || '',
            remoteName: app.remote?.name || '',
            exposedModule: app.remote?.exposedModule || '',
          }).then(m => m.APP_ROUTES),
        };
      case RemoteEmbedMethod.Wrapper:
        if (app.wrapper?.kind === 'native') {
          await loadNativeRemote({
            remoteEntry: app.remote?.entry || '',
            remoteName: app.remote?.name || '',
            exposedModule: app.remote?.exposedModule || '',
          });
        }

        return {
          matcher: startsWith(app.routing.path),
          // path: app.routing.path,
          component: WrapperComponent,
          data: {
            config: {
              kind: app.wrapper?.kind,
              remoteName: app.remote?.name,
              exposedModule: app.remote?.exposedModule,
              elementName: app.wrapper?.elementName,
            } as WrapperConfig
          }
        }
      default:
        throw new Error(`Invalid microfrontend embedMethod received ${app.embedMethod}`);
    }
  } catch (error) {
    console.error(`Error loading remote module for ${app.name}:`, error);
    throw error;
  }
}

async function createRoutes(applications?: MicrofrontendAppDTO[] | null | undefined): Promise<Route[]> {
  try {
    if (!applications) {
      applications = await fetchApps();
    }

    const dynamicRoutes: Route[] = await Promise.all(applications.map(transformToRoute));

    const updatedRoutes = [...APP_ROUTES];
    // TODO: do this based on app prefix added to Microfrontend app
    const dashboardRoute = updatedRoutes.find(route => route.path === '');
    const appsChild = dashboardRoute?.children?.find(child => child.path === 'apps');

    if (dashboardRoute && appsChild) {
      dynamicRoutes.forEach((route: Route) => {
        appsChild.children?.splice(appsChild.children.length - 1, 0, route);
      });
    }

    return updatedRoutes;
  } catch (error) {
    console.error('Error fetching data:', error);
    throw error;
  }
}

async function main(apps?: MicrofrontendAppDTO[]) {
  let routes: Route[] = await createRoutes(apps);

  const appConfig: ApplicationConfig = {
    providers: [
      provideZoneChangeDetection({ eventCoalescing: true }),
      provideRouter(routes, withComponentInputBinding()),
      provideHttpClient(),
      provideAnimations(),
    ]
  };

  try {
    await bootstrapApplication(App, appConfig);
  } catch (error) {
    console.error('Error bootstrapping the application:', error);
  }
}

/**
 * Bootstraps the application and its routing capabilities.
 * @param apps List of microfrontend applications to use for the bootstrap process.
 */
export async function bootstrapWithApps(apps: MicrofrontendAppDTO[]) {
  await main(apps);
}