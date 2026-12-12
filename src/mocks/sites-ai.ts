// Canned answers of the « Assistant STARK » drawer (admin). Pure module: no network, no model.
// An answer is identified by a KIND; its text lives in the `assistant` i18n namespace.
// The assistant never executes a technical action: requests to act are answered with `noAction`.

import type { AssistantIntent, AssistantMessage, AssistantSuggestion } from '@/types/sites';

/** the conversation shown by the design when the drawer opens */
export const SEED_MESSAGES: AssistantMessage[] = [
  { id: 'm1', from: 'user', text: 'seed.q1' }, // i18n keys (assistant:seed.*)
  { id: 'm2', from: 'ai', kind: 'underproduction' },
  { id: 'm3', from: 'user', text: 'seed.q2' },
  { id: 'm4', from: 'ai', kind: 'ticketRefusal' },
];
export const SUGGESTIONS: AssistantSuggestion[] = [
  { id: 'bills', kind: 'bills' },
  { id: 'tomorrow', kind: 'tomorrow' },
];

// words that must never be echoed or answered: database / query vocabulary
const TECH = /\b(flux|influx|bucket|select\s|from\s*\(|pzem_total|energy_cumul|power_w|sql|requ[eê]te)\b/i;
// verbs asking the assistant to DO something on the platform
const ACTION = /\b(cr[ée]e[rz]?|ajoute[rz]?|supprime[rz]?|modifie[rz]?|valide[rz]?|d[ée]sactive[rz]?|affecte[rz]?|envoie[rz]?|lance[rz]?|red[ée]marre[rz]?|corrige[rz]?|r[ée]initialise[rz]?)\b/i;

/** text typed by the user → kind of canned answer */
export function intentOf(text: string | null | undefined): AssistantIntent {
  const s = String(text || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  if (TECH.test(text as string)) return 'technical'; // RegExp#test coerces null / undefined to a string
  if (/(parler|humain|support|conseiller|personne)/.test(s)) return 'human';
  if (ACTION.test(text as string) || /(cree|creer|ticket pour)/.test(s)) return 'noAction';
  if (/facture|steg|report/.test(s)) return 'bills';
  if (/demain|intervention|planning|maintenance|mise en service/.test(s)) return 'tomorrow';
  if (/(moins|production|prevu|sous-prod|rendement)/.test(s)) return 'underproduction';
  if (/(hors ligne|defaut|alarme|panne|statut|etat|site)/.test(s)) return 'status';
  return 'fallback';
}
