import { MicrofrontendAppDTO } from '@app/models/MicrofrontendAppDTO';
import { getConfiguration } from './get-configuration';

let cachedApps: MicrofrontendAppDTO[] | null = null;

export async function fetchApps(): Promise<MicrofrontendAppDTO[]> {
  if (cachedApps) return cachedApps;

  const config = await getConfiguration();

  const apiUrl = config['CORE_API_URL'];
  const response = await fetch(`${apiUrl}/apps.json`);
  const apps: MicrofrontendAppDTO[] = await response.json();

  sessionStorage.setItem('apps', JSON.stringify(apps));
  cachedApps = apps;
  return apps;
}
