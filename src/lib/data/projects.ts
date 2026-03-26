export type Agency = 'freelance' | 'marvelous' | 'macmac';

export interface Project {
  name: string;
  url: string;
  agency: Agency;
}

export const agencyLabels: Record<Agency, { fr: string; en: string }> = {
  freelance: { fr: 'Projet personnel', en: 'Personal project' },
  marvelous: { fr: 'avec Marvelous Digital', en: 'with Marvelous Digital' },
  macmac: { fr: 'avec macmac', en: 'with macmac' }
};

export const projects: Project[] = [
  { name: 'Melocoton', url: 'https://melocoton-club.ch/', agency: 'freelance' },
  { name: 'Swiss Cantons Quiz', url: 'https://swiss-cantons-quiz.netlify.app/', agency: 'freelance' },
  { name: 'Dietschweiler Stiftung', url: 'https://dietschweiler-stiftung.ch/', agency: 'marvelous' },
  { name: 'Gruyère Padel', url: 'https://gruyerepadel.ch/', agency: 'marvelous' },
  { name: 'Camping Muntelier', url: 'https://camping-muntelier.ch/', agency: 'marvelous' },
  { name: 'SPIE', url: 'https://spie.ch/', agency: 'marvelous' },
  { name: 'Bains de Lavey', url: 'https://bains-lavey.ch/', agency: 'marvelous' },
  { name: 'Marvelous Digital', url: 'https://marvelous.digital/', agency: 'marvelous' },
  { name: 'J30x Démarche', url: 'https://j30x.demarche.ch/', agency: 'marvelous' },
  { name: 'Opéra de Lausanne', url: 'https://opera-lausanne.ch/', agency: 'marvelous' },
  { name: 'Verbier Festival', url: 'https://verbierfestival.com/', agency: 'marvelous' },
  { name: 'Lausanne Tourisme', url: 'https://www.lausanne-tourisme.ch/fr/', agency: 'marvelous' },
  { name: 'Ardentis', url: 'https://ardentis.ch/', agency: 'marvelous' },
  { name: 'Retour', url: 'https://info-retour.ch/', agency: 'macmac' },
  { name: 'Metzgerei Aeberhard', url: 'https://metzgerei-aeberhard.ch/', agency: 'macmac' },
  { name: 'Familizy', url: 'https://familizy.ch/', agency: 'macmac' },
  { name: 'macmac', url: 'https://macmac.ch/', agency: 'macmac' },
  { name: 'niche', url: 'https://niche.cc/', agency: 'macmac' },
  { name: 'Sennlab', url: 'https://sennlab.ch/', agency: 'macmac' },
  { name: 'Isler & Pedrazzini', url: 'https://islerpedrazzini.ch/', agency: 'macmac' },
  { name: 'Hertigfleurs', url: 'https://hertigfleurs.ch/', agency: 'macmac' },
  { name: 'Adler Murten', url: 'https://adler-murten.ch/', agency: 'macmac' },
  { name: 'tks architekten', url: 'https://tksarchitekten.ch/', agency: 'macmac' },
  { name: 'cci-cotting', url: 'https://cci-cotting.ch/', agency: 'macmac' },
  { name: 'Bimbosan', url: 'https://bimbosan.ch/', agency: 'macmac' },
  { name: 'The Singlemalt Shop', url: 'https://singlemalt-shop.ch/', agency: 'macmac' },
  { name: 'Le Cric', url: 'https://cricprint.ch/', agency: 'macmac' },
  { name: 'Käserei Murten', url: 'https://kaeserei-murten.ch/', agency: 'macmac' },
  { name: 'AAS Architecture', url: 'https://aas-architecture.ch/', agency: 'macmac' }
];
