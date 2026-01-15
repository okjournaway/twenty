import { cleanServerUrl } from 'src/utils/clean-server-url';

const normalizePathname = (pathname: string) => {
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed === '/' ? '' : trimmed;
};

export const getServerBasePath = (serverUrlEnv?: string): string => {
  const cleaned = cleanServerUrl(serverUrlEnv);

  if (!cleaned) {
    return '';
  }

  try {
    const { pathname } = new URL(cleaned);
    return normalizePathname(pathname);
  } catch {
    return '';
  }
};
