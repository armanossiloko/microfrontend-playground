import { initFederation as initNativeFederation } from '@angular-architects/native-federation';
import { init as initModuleFederation } from '@module-federation/enhanced/runtime';
import { getShared } from './app/shared/federation-helpers';
import { Remote } from '@module-federation/runtime-core/types';
import { log } from 'node_modules/@module-federation/runtime-core/dist/src/utils';

// Defining constants to match RemoteEmbedMethod enum values
// This avoids importing the enum which causes rxjs/operators loading issues
const MODULE_FEDERATION = 'ModuleFederation';

(async () => {
  // Initialize native federation
  await initNativeFederation('federation.manifest.json');

  // Import fetchApps here before Module Federation initialization
  // to avoid import timing issues with rxjs
  const { fetchApps } = await import('@shared/fetch-apps.util');
  const apps = await fetchApps();
  
  // Module Federation remotes + web-component wrappers (kind: module).
  // Native Federation wrappers use a different runtime and are skipped here.
  const moduleFederatedApps: Remote[] = apps
    .filter(app =>
      app.embedMethod === MODULE_FEDERATION ||
      app.wrapper?.kind === 'module'
    )
    .map(app => ({
      name: app.remote?.name,
      entry: app.remote?.entry,
      type: app.remote?.entryType,
    }) as Remote);

  // Get shared dependencies
  const shared = getShared();

  // Initialize module federation with the remotes
  initModuleFederation({
    name: 'app-container',
    remotes: moduleFederatedApps,
    shared: {
      ...shared,
    },
  }).initializeSharing();

  // Import bootstrap module after shared dependencies are loaded
  const { bootstrapWithApps } = await import('./bootstrap');
  await bootstrapWithApps(apps);
})();
