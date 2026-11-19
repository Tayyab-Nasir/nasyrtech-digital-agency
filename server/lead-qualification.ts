import { markets } from '../src/market-index';
import { HttpError } from './validation';

// The contact form writes this header when a visitor selects a project market.
const marketHeaders = JSON.stringify(Object.fromEntries(
  markets.map(({ slug, city, country }) => [slug, 'Project market: ' + city + ', ' + country + '\nServices: ']),
));
const referencePattern = /^NT-[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i;
type Qualification = 'unreviewed' | 'qualified' | 'excluded';

export async function saveLeadQualification(db: D1Database, body: unknown, now: number) {
  const { reference, qualification } = (body ?? {}) as Record<string, unknown>;
  if (typeof reference !== 'string' || !referencePattern.test(reference)
    || (qualification !== 'qualified' && qualification !== 'excluded' && qualification !== 'unreviewed')) {
    throw new HttpError(400, 'invalid_review', 'Choose a valid enquiry and qualification.');
  }
  const saved = await db.prepare(`
    INSERT INTO assistant_lead_reviews (lead_id, market_slug, received_at, qualification)
    SELECT lead.id, COALESCE(market.key, 'unattributed'), lead.created_at, ?
    FROM assistant_leads AS lead
    LEFT JOIN json_each(?) AS market
      ON substr(replace(lead.brief, char(13) || char(10), char(10)), 1, length(market.value)) = market.value
    WHERE lead.id = ? AND lead.expires_at > ?
    ON CONFLICT(lead_id) DO UPDATE SET qualification = excluded.qualification
    RETURNING qualification
  `).bind(qualification, marketHeaders, reference.slice(3).toLowerCase(), now).first<{ qualification: Qualification }>();
  if (!saved) throw new HttpError(404, 'request_not_found', 'This enquiry is no longer available.');
  return saved;
}
