/**
 * Sources de la veille technologique (flux RSS / Atom).
 * `auto: true` : source lue automatiquement pour le fil d'actualités du portfolio.
 * Les autres bloquent les robots et ne sont suivies que dans l'agrégateur (Inoreader).
 */
export type Categorie = 'officiel' | 'presse' | 'editeur';

export interface Source {
  nom: string;
  flux: string;
  site: string;
  categorie: Categorie;
  auto: boolean;
}

export const SOURCES: Source[] = [
  { nom: 'CERT-FR — Alertes', flux: 'https://www.cert.ssi.gouv.fr/alerte/feed/', site: 'https://www.cert.ssi.gouv.fr/', categorie: 'officiel', auto: true },
  { nom: 'CERT-FR — Actualités', flux: 'https://www.cert.ssi.gouv.fr/actualite/feed/', site: 'https://www.cert.ssi.gouv.fr/', categorie: 'officiel', auto: true },
  { nom: 'ANSSI', flux: 'https://cyber.gouv.fr/actualites/rss/', site: 'https://cyber.gouv.fr/', categorie: 'officiel', auto: true },
  { nom: 'Cybermalveillance.gouv.fr', flux: 'https://www.cybermalveillance.gouv.fr/feed/atom-flux-actualites', site: 'https://www.cybermalveillance.gouv.fr/', categorie: 'officiel', auto: true },
  { nom: 'CNIL', flux: 'https://www.cnil.fr/fr/rss.xml', site: 'https://www.cnil.fr/', categorie: 'officiel', auto: true },
  { nom: 'The Hacker News', flux: 'https://feeds.feedburner.com/TheHackersNews', site: 'https://thehackernews.com/', categorie: 'presse', auto: true },
  { nom: 'Google Actualités — agents IA (français)', flux: 'https://news.google.com/rss/search?q=%22agent+IA%22+cybersécurité+OR+%22agents+IA%22+sécurité&hl=fr&gl=FR&ceid=FR:fr', site: 'https://news.google.com/search?q=%22agent+IA%22+cybersécurité+OR+%22agents+IA%22+sécurité&hl=fr', categorie: 'presse', auto: true },
  { nom: 'Google Actualités — agents IA (anglais)', flux: 'https://news.google.com/rss/search?q=%22AI+agents%22+security+OR+%22agentic+AI%22+security&hl=en-US&gl=US&ceid=US:en', site: 'https://news.google.com/search?q=%22AI+agents%22+security+OR+%22agentic+AI%22+security&hl=en-US', categorie: 'presse', auto: true },
  { nom: 'ZATAZ', flux: 'https://www.zataz.com/feed/', site: 'https://www.zataz.com/', categorie: 'presse', auto: true },
  { nom: 'Google Security Blog', flux: 'https://security.googleblog.com/feeds/posts/default', site: 'https://security.googleblog.com/', categorie: 'editeur', auto: true },
  { nom: 'GitHub Blog — Sécurité', flux: 'https://github.blog/security/feed/', site: 'https://github.blog/security/', categorie: 'editeur', auto: true },
  { nom: 'OpenAI', flux: 'https://openai.com/news/rss.xml', site: 'https://openai.com/news/', categorie: 'editeur', auto: true },
  { nom: 'Microsoft Security Blog', flux: 'https://www.microsoft.com/en-us/security/blog/feed/', site: 'https://www.microsoft.com/en-us/security/blog/', categorie: 'editeur', auto: false },
];

/**
 * Mots-clés du sujet de veille (comparés sans accents ni majuscules).
 */
export const MOTS_CLES_FORTS = [
  'agent ia', 'agents ia', 'agent d’ia', "agent d'ia", 'agent autonome', 'agents autonomes',
  'ia agentique', 'ai agent', 'agentic ai', 'autonomous agent', 'prompt injection',
  'injection de consigne', 'injection de prompt', 'llm security', 'model context protocol',
];
export const MOTS_CLES_LARGES = [
  'llm', 'modèle de langage', 'modèles de langage', 'language model', 'ai safety',
  'ai security', 'sécurité de l’ia', 'superintelligence', 'sandbox escape',
];
