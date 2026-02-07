/**
 * Qur'anic verses with Arabic, English translation, and reflections
 * All translations sourced from widely accepted English translations
 */

export interface Verse {
  id: string;
  arabic: string;
  translation: string;
  reference: string; // e.g., "Surah Al-Baqarah 2:286"
  reflection: string;
  category: string;
}

export const verses: Verse[] = [
  {
    id: 'verse-001',
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    translation: 'Allah does not burden a soul beyond that it can bear.',
    reference: 'Surah Al-Baqarah 2:286',
    reflection: 'Whatever you are going through, know that Allah has given you the strength to handle it.',
    category: 'strength',
  },
  {
    id: 'verse-002',
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ، إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    translation: 'For indeed, with hardship comes ease. Indeed, with hardship comes ease.',
    reference: 'Surah Ash-Sharh 94:5-6',
    reflection: 'Allah repeats this promise twice — ease is not just coming, it is already present with the hardship.',
    category: 'hardship',
  },
  {
    id: 'verse-003',
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    translation: 'Verily, in the remembrance of Allah do hearts find rest.',
    reference: 'Surah Ar-Ra\'d 13:28',
    reflection: 'True peace comes not from the world around us, but from turning our hearts toward Allah.',
    category: 'peace',
  },
  {
    id: 'verse-004',
    arabic: 'وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    translation: 'And whoever puts their trust in Allah, He is sufficient for them.',
    reference: 'Surah At-Talaq 65:3',
    reflection: 'Tawakkul means doing your best and leaving the outcome to Allah. He will never let you down.',
    category: 'tawakkul',
  },
  {
    id: 'verse-005',
    arabic: 'وَلَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    translation: 'If you are grateful, I will surely increase you in favor.',
    reference: 'Surah Ibrahim 14:7',
    reflection: 'Gratitude is the key that unlocks more blessings. Start by counting what you already have.',
    category: 'gratitude',
  },
  {
    id: 'verse-006',
    arabic: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ',
    translation: 'And when My servants ask you about Me, indeed I am near.',
    reference: 'Surah Al-Baqarah 2:186',
    reflection: 'Allah is always close — no appointment needed, no intermediary required. Just call upon Him.',
    category: 'prayer',
  },
  {
    id: 'verse-007',
    arabic: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ',
    translation: 'Say, "O My servants who have transgressed against themselves, do not despair of the mercy of Allah."',
    reference: 'Surah Az-Zumar 39:53',
    reflection: 'No matter your past, Allah\'s mercy is greater. Turn to Him sincerely, and He will turn to you.',
    category: 'mercy',
  },
  {
    id: 'verse-008',
    arabic: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    translation: 'Indeed, Allah is with the patient.',
    reference: 'Surah Al-Baqarah 2:153',
    reflection: 'Patience is not passive waiting — it is active trust in Allah during difficulty.',
    category: 'patience',
  },
  {
    id: 'verse-009',
    arabic: 'وَمَا مِن دَابَّةٍ فِي الْأَرْضِ إِلَّا عَلَى اللَّهِ رِزْقُهَا',
    translation: 'And there is no creature on earth but that upon Allah is its provision.',
    reference: 'Surah Hud 11:6',
    reflection: 'Your rizq was written before you were born. Trust that it will reach you at the perfect time.',
    category: 'provision',
  },
  {
    id: 'verse-010',
    arabic: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ',
    translation: 'And He is with you wherever you are.',
    reference: 'Surah Al-Hadid 57:4',
    reflection: 'You are never alone. Allah\'s presence surrounds you in every moment and every place.',
    category: 'comfort',
  },
  {
    id: 'verse-011',
    arabic: 'وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ',
    translation: 'And We are closer to him than his jugular vein.',
    reference: 'Surah Qaf 50:16',
    reflection: 'Allah knows your struggles, your silent prayers, and your deepest fears. He is closer than you think.',
    category: 'comfort',
  },
  {
    id: 'verse-012',
    arabic: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ',
    translation: 'Do not weaken and do not grieve, for you will be superior if you are true believers.',
    reference: 'Surah Ali \'Imran 3:139',
    reflection: 'Faith gives you an inner strength that no difficulty can take away.',
    category: 'strength',
  },
  {
    id: 'verse-013',
    arabic: 'وَعَسَىٰ أَن تَكْرَهُوا شَيْئًا وَهُوَ خَيْرٌ لَّكُمْ',
    translation: 'Perhaps you hate a thing and it is good for you.',
    reference: 'Surah Al-Baqarah 2:216',
    reflection: 'What seems like loss or pain now may be the very thing that leads you to something beautiful.',
    category: 'wisdom',
  },
  {
    id: 'verse-014',
    arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    translation: 'So remember Me; I will remember you. And be grateful to Me and do not deny Me.',
    reference: 'Surah Al-Baqarah 2:152',
    reflection: 'When you remember Allah, the Creator of the heavens and earth remembers you. What greater honor is there?',
    category: 'gratitude',
  },
  {
    id: 'verse-015',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    translation: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
    reference: 'Surah Al-Baqarah 2:201',
    reflection: 'A comprehensive du\'a that asks for the best of both worlds — balance in all things.',
    category: 'prayer',
  },
  {
    id: 'verse-016',
    arabic: 'وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ',
    translation: 'And My mercy encompasses all things.',
    reference: 'Surah Al-A\'raf 7:156',
    reflection: 'Allah\'s mercy is not limited — it embraces every creature, every moment, every soul that turns to Him.',
    category: 'mercy',
  },
  {
    id: 'verse-017',
    arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    translation: 'Indeed, with hardship comes ease.',
    reference: 'Surah Ash-Sharh 94:6',
    reflection: 'The ease is not after the hardship — it is with it. Look for the blessings within your trial.',
    category: 'hope',
  },
  {
    id: 'verse-018',
    arabic: 'وَتَوَكَّلْ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ',
    translation: 'And rely upon the Ever-Living who does not die.',
    reference: 'Surah Al-Furqan 25:58',
    reflection: 'Everything in this world is temporary, but Allah is eternal. Place your trust in the One who never changes.',
    category: 'tawakkul',
  },
  {
    id: 'verse-019',
    arabic: 'ادْعُونِي أَسْتَجِبْ لَكُمْ',
    translation: 'Call upon Me; I will respond to you.',
    reference: 'Surah Ghafir 40:60',
    reflection: 'Allah has promised to answer. Your du\'a is never lost, never ignored, never too small.',
    category: 'prayer',
  },
  {
    id: 'verse-020',
    arabic: 'وَلَا تَيْأَسُوا مِن رَّوْحِ اللَّهِ',
    translation: 'And do not despair of the mercy of Allah.',
    reference: 'Surah Yusuf 12:87',
    reflection: 'Hope in Allah is itself an act of worship. Never let despair extinguish the light of your faith.',
    category: 'hope',
  },
];

/** Get a verse by index */
export function getVerseByIndex(index: number): Verse {
  return verses[index % verses.length];
}
