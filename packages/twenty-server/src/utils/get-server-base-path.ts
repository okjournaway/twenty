import { cleanServerUrl } from 'src/utils/clean-server-url';

export const getServerBasePath = (serverUrlEnv?: string): string | undefined => {
  const cleanedServerUrl = cleanServerUrl(serverUrlEnv);

  if (!cleanedServerUrl) return undefined;

  try {
    const serverUrl = new URL(cleanedServerUrl);
    const pathname = serverUrl.pathname.replace(/\/$/, '');

    if (!pathname || pathname === '/') return undefined;

    return pathname;
  } catch {
    return undefined;
  }
};
