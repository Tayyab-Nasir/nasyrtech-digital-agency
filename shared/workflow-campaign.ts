export const campaignName = 'first-workflow';
export const campaignSources = ['linkedin', 'facebook', 'instagram', 'threads', 'youtube', 'reddit', 'quora', 'stackoverflow'] as const;
export type CampaignSource = (typeof campaignSources)[number];

export function workflowCampaignSource(query: URLSearchParams): CampaignSource | undefined {
  if (query.get('utm_campaign') !== campaignName || query.get('utm_medium') !== 'organic_social') return;
  return campaignSources.find(source => source === query.get('utm_source'));
}
