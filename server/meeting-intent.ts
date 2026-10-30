import type { Specialist } from '../shared/assistant';

// Keep a clear request for a person when a model concentrates on package cards.
// Match the visitor's latest message only; a previous suggestion is not consent.
export function requestsMeeting(text:string):boolean {
  const declined=/\b(?:no|not|never|without|don't|do not|dont)\s+(?:(?:want|need|require|book|schedule|arrange|request|have)\s+)?(?:an?\s+|the\s+|to\s+)?(?:meeting|appointment|consultation|call)\b/i;
  if(declined.test(text)) return false;
  return /\b(?:meeting|appointment|consultation)\b|\b(?:book|schedule|arrange|request|set up|have|want|need)\s+(?:an?\s+)?call\b|\b(?:meet|speak|talk|chat)\s+(?:(?:to|with)\s+)?(?:an?\s+|the\s+|your\s+)?(?:developer|designer|specialist|consultant|salesperson|sales\s+representative|team|human|person)\b/i.test(text);
}

export function requestedSpecialist(text:string):Specialist|undefined {
  if(/\bdesigner\b/i.test(text)) return 'designer';
  if(/\bdeveloper\b/i.test(text)) return 'developer';
  if(/\bmarketing\s+specialist\b/i.test(text)) return 'marketing';
  if(/\banimation\s+specialist\b/i.test(text)) return 'animation';
  if(/\bai\s+specialist\b/i.test(text)) return 'ai';
  return undefined;
}
