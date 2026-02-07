/**
 * Islamic affirmations rooted in Qur'an, authentic hadith, and Islamic values
 * Categories: tawakkul, sabr, shukr, taqwa, mercy, strength, provision, prayer
 */

export interface Affirmation {
  id: string;
  text: string;
  category: string;
  source?: string; // Qur'anic or Hadith reference
  isPremium: boolean;
}

export type AffirmationCategory =
  | 'tawakkul'
  | 'sabr'
  | 'shukr'
  | 'taqwa'
  | 'mercy'
  | 'strength'
  | 'provision'
  | 'prayer'
  | 'gratitude'
  | 'anxiety'
  | 'hardship'
  | 'hope';

export const categoryLabels: Record<string, string> = {
  tawakkul: 'Trust in Allah',
  sabr: 'Patience & Perseverance',
  shukr: 'Gratitude',
  taqwa: 'God-Consciousness',
  mercy: 'Divine Mercy',
  strength: 'Inner Strength',
  provision: 'Provision & Rizq',
  prayer: 'Prayer & Du\'a',
  gratitude: 'Thankfulness',
  anxiety: 'Finding Peace',
  hardship: 'Through Hard Times',
  hope: 'Hope & Renewal',
};

export const affirmations: Affirmation[] = [
  // --- Tawakkul (Trust in Allah) ---
  {
    id: 'aff-001',
    text: 'Allah is with me in every hardship. He never burdens a soul beyond its capacity.',
    category: 'tawakkul',
    source: 'Qur\'an 2:286',
    isPremium: false,
  },
  {
    id: 'aff-002',
    text: 'My rizq is written, and Allah provides at the perfect time.',
    category: 'tawakkul',
    source: 'Qur\'an 11:6',
    isPremium: false,
  },
  {
    id: 'aff-003',
    text: 'I place my trust in Allah. He is sufficient for me, and He is the best Disposer of affairs.',
    category: 'tawakkul',
    source: 'Qur\'an 3:173',
    isPremium: false,
  },
  {
    id: 'aff-004',
    text: 'Allah\'s plan is better than any plan I could make for myself.',
    category: 'tawakkul',
    isPremium: false,
  },
  {
    id: 'aff-005',
    text: 'I do not fear the unknown, because Allah already knows what lies ahead.',
    category: 'tawakkul',
    isPremium: false,
  },
  {
    id: 'aff-006',
    text: 'When I rely on Allah, He opens doors I never knew existed.',
    category: 'tawakkul',
    source: 'Qur\'an 65:3',
    isPremium: true,
  },
  {
    id: 'aff-007',
    text: 'My affairs are in the hands of the Most Wise. I trust His timing completely.',
    category: 'tawakkul',
    isPremium: true,
  },

  // --- Sabr (Patience) ---
  {
    id: 'aff-010',
    text: 'Patience is not about waiting passively — it is trusting Allah actively.',
    category: 'sabr',
    isPremium: false,
  },
  {
    id: 'aff-011',
    text: 'Allah is with the patient. My perseverance is an act of worship.',
    category: 'sabr',
    source: 'Qur\'an 2:153',
    isPremium: false,
  },
  {
    id: 'aff-012',
    text: 'This difficulty is temporary. Allah\'s relief is closer than I think.',
    category: 'sabr',
    source: 'Qur\'an 94:5-6',
    isPremium: false,
  },
  {
    id: 'aff-013',
    text: 'Every hardship I endure with patience is recorded as a reward with Allah.',
    category: 'sabr',
    isPremium: false,
  },
  {
    id: 'aff-014',
    text: 'I am stronger than I realize, because Allah chose me for this test.',
    category: 'sabr',
    isPremium: true,
  },
  {
    id: 'aff-015',
    text: 'The most beautiful patience is the one shown at the first moment of calamity.',
    category: 'sabr',
    source: 'Sahih al-Bukhari',
    isPremium: true,
  },

  // --- Shukr (Gratitude) ---
  {
    id: 'aff-020',
    text: 'Alhamdulillah for everything — the seen blessings and the hidden ones.',
    category: 'shukr',
    isPremium: false,
  },
  {
    id: 'aff-021',
    text: 'When I am grateful, Allah increases my blessings.',
    category: 'shukr',
    source: 'Qur\'an 14:7',
    isPremium: false,
  },
  {
    id: 'aff-022',
    text: 'I choose to see Allah\'s blessings in every moment of my day.',
    category: 'shukr',
    isPremium: false,
  },
  {
    id: 'aff-023',
    text: 'Gratitude transforms what I have into enough.',
    category: 'shukr',
    isPremium: false,
  },
  {
    id: 'aff-024',
    text: 'My heart is at peace because I focus on what Allah has given, not what I lack.',
    category: 'shukr',
    isPremium: true,
  },

  // --- Mercy ---
  {
    id: 'aff-030',
    text: 'Allah\'s mercy encompasses everything. I am never beyond His compassion.',
    category: 'mercy',
    source: 'Qur\'an 7:156',
    isPremium: false,
  },
  {
    id: 'aff-031',
    text: 'No matter how many times I stumble, Allah\'s door of repentance is always open.',
    category: 'mercy',
    source: 'Qur\'an 39:53',
    isPremium: false,
  },
  {
    id: 'aff-032',
    text: 'Allah is more merciful to me than a mother is to her child.',
    category: 'mercy',
    source: 'Sahih al-Bukhari',
    isPremium: false,
  },
  {
    id: 'aff-033',
    text: 'I deserve kindness from myself, because Allah treats me with kindness.',
    category: 'mercy',
    isPremium: false,
  },
  {
    id: 'aff-034',
    text: 'Every sunrise is a sign of Allah\'s renewed mercy upon me.',
    category: 'mercy',
    isPremium: true,
  },

  // --- Strength ---
  {
    id: 'aff-040',
    text: 'I am capable because Allah created me with purpose and strength.',
    category: 'strength',
    isPremium: false,
  },
  {
    id: 'aff-041',
    text: 'My value is not defined by the world — it is defined by my Creator.',
    category: 'strength',
    isPremium: false,
  },
  {
    id: 'aff-042',
    text: 'I will not let fear stop me, because my Lord is the source of all courage.',
    category: 'strength',
    isPremium: false,
  },
  {
    id: 'aff-043',
    text: 'Allah does not waste the effort of anyone who strives sincerely.',
    category: 'strength',
    source: 'Qur\'an 3:195',
    isPremium: true,
  },

  // --- Provision (Rizq) ---
  {
    id: 'aff-050',
    text: 'My sustenance is guaranteed by Allah. I work with effort and leave the results to Him.',
    category: 'provision',
    isPremium: false,
  },
  {
    id: 'aff-051',
    text: 'There is no creature on earth whose provision is not guaranteed by Allah.',
    category: 'provision',
    source: 'Qur\'an 11:6',
    isPremium: false,
  },
  {
    id: 'aff-052',
    text: 'I will not compare my provision with others. Allah gives each soul what is best for it.',
    category: 'provision',
    isPremium: false,
  },
  {
    id: 'aff-053',
    text: 'Rizq comes in many forms — health, love, peace, and faith are all provisions from Allah.',
    category: 'provision',
    isPremium: true,
  },

  // --- Prayer & Du'a ---
  {
    id: 'aff-060',
    text: 'My du\'a is never wasted. Allah hears every whisper of my heart.',
    category: 'prayer',
    source: 'Qur\'an 2:186',
    isPremium: false,
  },
  {
    id: 'aff-061',
    text: 'In salah, I find peace that the world cannot offer.',
    category: 'prayer',
    isPremium: false,
  },
  {
    id: 'aff-062',
    text: 'Allah answers du\'a in three ways: He gives what I ask, He delays it for something better, or He protects me from harm.',
    category: 'prayer',
    source: 'Musnad Ahmad',
    isPremium: false,
  },
  {
    id: 'aff-063',
    text: 'Every prostration brings me closer to my Lord.',
    category: 'prayer',
    source: 'Sahih Muslim',
    isPremium: true,
  },

  // --- Taqwa (God-Consciousness) ---
  {
    id: 'aff-070',
    text: 'I am mindful of Allah in all that I do — in public and in private.',
    category: 'taqwa',
    isPremium: false,
  },
  {
    id: 'aff-071',
    text: 'Whoever has taqwa, Allah makes a way out for them.',
    category: 'taqwa',
    source: 'Qur\'an 65:2',
    isPremium: false,
  },
  {
    id: 'aff-072',
    text: 'My conscience is guided by my faith. I strive to do what is right, even when it is hard.',
    category: 'taqwa',
    isPremium: true,
  },

  // --- Anxiety / Finding Peace ---
  {
    id: 'aff-080',
    text: 'In the remembrance of Allah, hearts find rest.',
    category: 'anxiety',
    source: 'Qur\'an 13:28',
    isPremium: false,
  },
  {
    id: 'aff-081',
    text: 'I release my worries to Allah. He knows what I need before I ask.',
    category: 'anxiety',
    isPremium: false,
  },
  {
    id: 'aff-082',
    text: 'Peace is not the absence of difficulty — it is the presence of faith.',
    category: 'anxiety',
    isPremium: false,
  },
  {
    id: 'aff-083',
    text: 'I do not need to control everything. Allah is in control, and that is enough.',
    category: 'anxiety',
    isPremium: true,
  },
  {
    id: 'aff-084',
    text: 'My anxious thoughts do not define my reality. Allah\'s promise defines my reality.',
    category: 'anxiety',
    isPremium: true,
  },

  // --- Hardship ---
  {
    id: 'aff-090',
    text: 'After every hardship comes ease. This is Allah\'s unchanging promise.',
    category: 'hardship',
    source: 'Qur\'an 94:5-6',
    isPremium: false,
  },
  {
    id: 'aff-091',
    text: 'This trial is purifying me and elevating my rank with Allah.',
    category: 'hardship',
    source: 'Sahih Muslim',
    isPremium: false,
  },
  {
    id: 'aff-092',
    text: 'I may not understand why this is happening, but I trust the One who does.',
    category: 'hardship',
    isPremium: true,
  },

  // --- Hope ---
  {
    id: 'aff-100',
    text: 'No matter how dark the night, the dawn always comes by Allah\'s command.',
    category: 'hope',
    isPremium: false,
  },
  {
    id: 'aff-101',
    text: 'Allah never closes a door without opening a better one.',
    category: 'hope',
    isPremium: false,
  },
  {
    id: 'aff-102',
    text: 'I have hope in Allah\'s plan, even when I cannot see the path ahead.',
    category: 'hope',
    isPremium: false,
  },
  {
    id: 'aff-103',
    text: 'The best days of my life may still be ahead. I trust in Allah\'s timing.',
    category: 'hope',
    isPremium: true,
  },
];

/** Get free affirmations only */
export function getFreeAffirmations(): Affirmation[] {
  return affirmations.filter((a) => !a.isPremium);
}

/** Get affirmations by category */
export function getAffirmationsByCategory(category: string): Affirmation[] {
  return affirmations.filter((a) => a.category === category);
}

/** Get all unique categories */
export function getCategories(): string[] {
  return [...new Set(affirmations.map((a) => a.category))];
}
