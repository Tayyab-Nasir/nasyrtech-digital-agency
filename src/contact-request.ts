import type { AssistantConfig, LeadInput, LeadReceipt } from '../shared/assistant';

/** Send a contact-page enquiry through the same protected intake as the assistant. */
export async function submitContactRequest(
  lead: LeadInput,
  fetcher: typeof fetch = fetch,
): Promise<LeadReceipt> {
  const configResponse = await fetcher('/api/assistant/config', {
    credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.timeout(15000),
  });
  if (!configResponse.ok) throw new Error('We could not connect to the enquiry form. Please try again.');
  const config = await configResponse.json() as AssistantConfig;
  if (!config.leadCapture || typeof config.csrf !== 'string' || !config.csrf) {
    throw new Error('Enquiries are temporarily unavailable. Please try again shortly.');
  }
  // An email option seen while the form was open cannot grant consent if the
  // sender was not connected at submission time.
  const payload = {...lead, emailConsent: config.emailConnected && lead.emailConsent};
  const response = await fetcher('/api/assistant/leads', {
    method: 'POST', credentials: 'same-origin', signal: AbortSignal.timeout(35000),
    headers: {'Content-Type': 'application/json', 'X-Assistant-CSRF': config.csrf},
    body: JSON.stringify(payload),
  });
  const data = await response.json() as Partial<LeadReceipt> & {message?: string};
  if (!response.ok) throw new Error(data.message || 'Your enquiry could not be saved. Please try again.');
  if (typeof data.reference !== 'string' || !/^NT-[a-f0-9-]{36}$/i.test(data.reference)
    || data.status !== 'received' || typeof data.message !== 'string') {
    throw new Error('We could not confirm whether your enquiry was saved. Please retry without changing your details.');
  }
  return data as LeadReceipt;
}
