import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { countablePage, worksheetPath, type AnalyticsEvent } from '../shared/site-analytics';
import { workflowCampaignSource } from '../shared/workflow-campaign';
import './site-analytics.css';

type Choice = 'loading' | 'undecided' | 'on' | 'off' | 'blocked';
type Settings = {choice: Choice; choose: (enabled: boolean) => void; count: (event: AnalyticsEvent) => void};
const Preferences = createContext<Settings>({choice: 'loading', choose: () => {}, count: () => {}});
const preferenceKey = 'nasyrtech-optional-counts';

function privacySignal() {
  const browser = navigator as Navigator & {globalPrivacyControl?: boolean};
  return browser.globalPrivacyControl === true || browser.doNotTrack === '1';
}

function tabChoice(): Choice {
  if (privacySignal()) return 'blocked';
  try {
    const value = sessionStorage.getItem(preferenceKey);
    if (value === 'on' || value === 'off') return value;
  } catch { /* The page can still offer the choice when storage is unavailable. */ }
  return 'undecided';
}

export function SiteAnalytics({page, children}: {page: string; children: ReactNode}) {
  const [choice, setChoice] = useState<Choice>('loading');
  const current = useRef<Choice>('loading');
  const sent = useRef({page, events: new Set<AnalyticsEvent>()});
  useEffect(() => {
    const restore = () => {
      current.current = tabChoice();
      setChoice(current.current);
    };
    restore();
    window.addEventListener('pageshow', restore);
    return () => window.removeEventListener('pageshow', restore);
  }, []);

  const choose = useCallback((enabled: boolean) => {
    const value = privacySignal() ? 'blocked' : enabled ? 'on' : 'off';
    current.current = value;
    setChoice(value);
    try { sessionStorage.setItem(preferenceKey, value === 'on' ? 'on' : 'off'); }
    catch { /* In this case the choice applies to the current document only. */ }
  }, []);

  const count = useCallback((event: AnalyticsEvent) => {
    if (current.current !== 'on' || privacySignal() || document.visibilityState !== 'visible' ||
        !countablePage(page)) return;
    if (sent.current.page !== page) sent.current = {page, events: new Set<AnalyticsEvent>()};
    if (sent.current.events.has(event)) return;
    if (event !== 'page_open' && page !== worksheetPath) return;
    sent.current.events.add(event);
    const campaignPage = page === worksheetPath || page === '/contact/';
    const channel = campaignPage ? workflowCampaignSource(new URLSearchParams(location.search)) : undefined;
    void fetch('/api/site-count', {
      method: 'POST', mode: 'same-origin', credentials: 'omit', referrerPolicy: 'no-referrer',
      cache: 'no-store', redirect: 'error', keepalive: true, headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({consent: true, event, page, channel: channel ?? 'untagged'}),
    }).catch(() => { /* Measurement never blocks the visit, download or enquiry. */ });
  }, [page]);

  useEffect(() => {
    if (choice !== 'on') return;
    const opened = () => count('page_open');
    opened();
    document.addEventListener('visibilitychange', opened);
    return () => document.removeEventListener('visibilitychange', opened);
  }, [choice, count]);

  return <Preferences.Provider value={{choice, choose, count}}>{children}</Preferences.Provider>;
}

export const useSiteCounts = () => useContext(Preferences);

export function AnalyticsInvite() {
  const {choice, choose} = useSiteCounts();
  if (choice !== 'undecided') return null;
  return <aside className="counts-invite" aria-label="Optional analytics">
    <div><strong>Allow anonymous usage counts?</strong>
      <p>Help us see which pages and worksheet tools people use. <a href="/privacy-policy/#analytics">Privacy details</a></p></div>
    <div className="counts-actions">
      <button type="button" onClick={() => choose(true)}>Allow counts</button>
      <button type="button" onClick={() => choose(false)}>Keep off</button>
    </div>
  </aside>;
}

export function AnalyticsChoices() {
  const {choice, choose} = useSiteCounts();
  const blocked = choice === 'blocked';
  const status = blocked ? 'Off. Your browser sends a privacy signal, which we respect.' :
    choice === 'on' ? 'On for this tab.' : 'Off for this tab.';
  return <div className="counts-settings">
    <p role="status"><strong>Optional analytics</strong> {status}</p>
    {!blocked && <div className="counts-actions" role="group" aria-label="Analytics preference for this tab">
      <button type="button" disabled={choice === 'loading'} aria-pressed={choice === 'on'} onClick={() => choose(true)}>Allow counts</button>
      <button type="button" disabled={choice === 'loading'} aria-pressed={choice !== 'on'} onClick={() => choose(false)}>Keep off</button>
    </div>}
    <noscript>Optional analytics stay off while JavaScript is unavailable.</noscript>
  </div>;
}
