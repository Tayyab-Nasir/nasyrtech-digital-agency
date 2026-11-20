import { campaignSources } from './workflow-campaign';

export const worksheetPath = '/services/workflow-automation/';
export const analyticsEvents = ['page_open', 'worksheet_open', 'worksheet_download', 'worksheet_brief_start'] as const;
export type AnalyticsEvent = (typeof analyticsEvents)[number];
export const analyticsChannels = ['untagged', ...campaignSources] as const;
export type AnalyticsChannel = (typeof analyticsChannels)[number];

export function countablePage(path: string) {
  return path !== '/privacy-policy/' && path !== '/terms-and-conditions/' && path !== '/404/';
}
