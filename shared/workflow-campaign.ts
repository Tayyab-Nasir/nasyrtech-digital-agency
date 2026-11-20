export const campaignName = 'first-workflow';
export const campaignMedium = 'organic_social';
export const redesignCampaign = {
  name: 'website_redesign_brief',
  path: '/services/website-design/',
  offering: 'website-design',
} as const;
export const campaignSources = ['linkedin', 'facebook', 'instagram', 'threads', 'youtube', 'reddit', 'quora', 'stackoverflow'] as const;
export type CampaignSource = (typeof campaignSources)[number];
export type CampaignTag = {name: typeof campaignName | typeof redesignCampaign.name; source: CampaignSource};

export function campaignSourceFor(query: URLSearchParams, name: CampaignTag['name']): CampaignSource | undefined {
  if (query.get('utm_campaign') !== name || query.get('utm_medium') !== campaignMedium) return;
  return campaignSources.find(source => source === query.get('utm_source'));
}

export function workflowCampaignSource(query: URLSearchParams) {
  return campaignSourceFor(query, campaignName);
}

export function isRedesignJourney(path: string, query: URLSearchParams) {
  return path === redesignCampaign.path ||
    (path === '/pricing/' && query.get('service') === redesignCampaign.offering) ||
    (path === '/contact/' && query.get('offering') === redesignCampaign.offering);
}

export function campaignBriefLine({name, source}: CampaignTag) {
  return `Campaign link: ${name} / ${source}`;
}
