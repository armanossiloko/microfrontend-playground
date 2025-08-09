let configuration: any | null = null;

export async function getConfiguration(): Promise<any> {
  if (configuration) return configuration;

  const configResponse = await fetch('/config.json');
  if (!configResponse.ok) {
	throw new Error(`HTTP error! Status: ${configResponse.status}`);
  }

  const config = await configResponse.json();
  sessionStorage.setItem('configuration', JSON.stringify(config));
  configuration = config;
  return config;
}
