import { createContext, useCallback, useContext, useSyncExternalStore } from 'react';
import { markets, requestedMarket, withProjectMarket, type Market } from './market-index';
import type { Page } from './routes';

const identity = (path: string) => path;
export const ProjectLinkContext = createContext(identity);
export const useProjectLink = () => useContext(ProjectLinkContext);

const projectRoute = /^\/(?:services|pricing|contact)\//;
const emptyMarket = () => undefined;
const marketFromQuery = () => requestedMarket(new URLSearchParams(window.location.search));
const marketChange = 'project-market-change';
function subscribe(listener: () => void) {
  window.addEventListener('popstate', listener);
  window.addEventListener(marketChange, listener);
  return () => {
    window.removeEventListener('popstate', listener);
    window.removeEventListener(marketChange, listener);
  };
}

export function projectLinkFor(path: string, market?: Market) {
  if (!market || !projectRoute.test(path) || path === '/contact/#faq') return path;
  return withProjectMarket(path, market);
}

export function useRequestedMarket() {
  return useSyncExternalStore(subscribe, marketFromQuery, emptyMarket);
}

export function removeRequestedMarket() {
  const url = new URL(window.location.href);
  url.searchParams.delete('market');
  window.history.replaceState(window.history.state, '', url);
  window.dispatchEvent(new Event(marketChange));
}

export function usePageProjectLink(page: Page) {
  const selected = useRequestedMarket();
  // A guide always starts a project in its own city. Catalog pages can only
  // continue a city explicitly carried by their URL, including after Back.
  const guideMarket = page.kind === 'market' ? markets[page.index!] : undefined;
  const market = projectRoute.test(page.path) ? selected : guideMarket;
  return useCallback((path: string) => projectLinkFor(path, market), [market]);
}
