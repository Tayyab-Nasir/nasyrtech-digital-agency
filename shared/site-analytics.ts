import { campaignSourceFor, campaignSources, isRedesignJourney, redesignCampaign, workflowCampaignSource } from './workflow-campaign';

export const worksheetPath = '/services/workflow-automation/';
export const analyticsEvents = ['page_open', 'worksheet_open', 'worksheet_download', 'worksheet_brief_start'] as const;
export type AnalyticsEvent = (typeof analyticsEvents)[number];
export const analyticsChannels = [
  'untagged', ...campaignSources, ...campaignSources.map(source => `${redesignCampaign.name}:${source}` as const),
] as const;
export type AnalyticsChannel = (typeof analyticsChannels)[number];

export function analyticsChannelFor(page: string, query: URLSearchParams): AnalyticsChannel {
  if ((page === redesignCampaign.path || page === '/contact/') && isRedesignJourney(page, query)) {
    const source = campaignSourceFor(query, redesignCampaign.name);
    if (source) return `${redesignCampaign.name}:${source}`;
  }
  if (page === worksheetPath || page === '/contact/') return workflowCampaignSource(query) ?? 'untagged';
  return 'untagged';
}

export function countablePage(path: string) {
  return path !== '/privacy-policy/' && path !== '/terms-and-conditions/' && path !== '/404/';
}
