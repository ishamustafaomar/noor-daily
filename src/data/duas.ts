/**
 * Collection of authentic du'as from Qur'an and Sunnah
 */

export interface Dua {
  id: string;
  arabic: string;
  transliteration: string;
  translation: string;
  source: string;
  context: string; // When/why to recite
  reflection: string;
  category: string;
}

export const duas: Dua[] = [
  {
    id: 'dua-001',
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي',
    transliteration: 'Rabbi ishrah li sadri wa yassir li amri',
    translation: 'My Lord, expand for me my chest and ease for me my task.',
    source: 'Surah Taha 20:25-26',
    context: 'Before starting any task or when feeling overwhelmed',
    reflection: 'Musa (AS) made this du\'a before one of the most challenging tasks in history. You can make it before yours.',
    category: 'daily',
  },
  {
    id: 'dua-002',
    arabic: 'حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ',
    transliteration: 'Hasbiyallahu la ilaha illa huwa, alayhi tawakkaltu wa huwa Rabbul Arshil Azeem',
    translation: 'Allah is sufficient for me. There is no deity except Him. On Him I have relied, and He is the Lord of the Great Throne.',
    source: 'Surah At-Tawbah 9:129',
    context: 'When anxious, worried, or facing uncertainty',
    reflection: 'Seven times in the morning and evening — a shield of trust in Allah.',
    category: 'anxiety',
  },
  {
    id: 'dua-003',
    arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْهَمِّ وَالْحَزَنِ وَالْعَجْزِ وَالْكَسَلِ',
    transliteration: 'Allahumma inni a\'udhu bika minal-hammi wal-hazan, wal-\'ajzi wal-kasal',
    translation: 'O Allah, I seek refuge in You from worry and grief, from helplessness and laziness.',
    source: 'Sahih al-Bukhari',
    context: 'When feeling anxious, sad, or unmotivated',
    reflection: 'The Prophet (peace be upon him) used to seek refuge from these states regularly. It is sunnah to ask for protection.',
    category: 'anxiety',
  },
  {
    id: 'dua-004',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    transliteration: 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar',
    translation: 'Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.',
    source: 'Surah Al-Baqarah 2:201',
    context: 'A comprehensive daily du\'a for all occasions',
    reflection: 'One of the most frequently recited du\'as by the Prophet (peace be upon him). It covers everything you need.',
    category: 'daily',
  },
  {
    id: 'dua-005',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ',
    transliteration: 'Allahumma inni as\'alukal-\'afiyah fid-dunya wal-akhirah',
    translation: 'O Allah, I ask You for well-being in this world and the Hereafter.',
    source: 'Sunan Ibn Majah',
    context: 'Morning and evening remembrance',
    reflection: 'The Prophet (peace be upon him) said there is no du\'a better after certainty of faith than asking for \'afiyah (well-being).',
    category: 'morning',
  },
  {
    id: 'dua-006',
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    transliteration: 'Rabbi zidni ilma',
    translation: 'My Lord, increase me in knowledge.',
    source: 'Surah Taha 20:114',
    context: 'When studying, learning, or seeking understanding',
    reflection: 'The only thing Allah commanded the Prophet (peace be upon him) to ask for more of was knowledge.',
    category: 'daily',
  },
  {
    id: 'dua-007',
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
    transliteration: 'Allahumma innaka \'Afuwwun tuhibbul-\'afwa fa\'fu \'anni',
    translation: 'O Allah, You are the Pardoner, You love to pardon, so pardon me.',
    source: 'Sunan at-Tirmidhi',
    context: 'During the last ten nights of Ramadan and anytime seeking forgiveness',
    reflection: 'A\'isha (RA) asked the Prophet (peace be upon him) what to say on Laylatul Qadr, and he taught her this beautiful du\'a.',
    category: 'forgiveness',
  },
  {
    id: 'dua-008',
    arabic: 'لَا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
    transliteration: 'La ilaha illa anta subhanaka inni kuntu minadh-dhalimin',
    translation: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.',
    source: 'Surah Al-Anbiya 21:87',
    context: 'In times of distress and difficulty — the du\'a of Yunus (AS)',
    reflection: 'Yunus (AS) called out from the belly of the whale, and Allah answered. No darkness is too deep for Allah\'s light to reach.',
    category: 'distress',
  },
  {
    id: 'dua-009',
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    transliteration: 'Allahumma a\'inni \'ala dhikrika wa shukrika wa husni \'ibadatik',
    translation: 'O Allah, help me to remember You, to be grateful to You, and to worship You in the best manner.',
    source: 'Sunan Abu Dawud',
    context: 'After every prayer',
    reflection: 'The Prophet (peace be upon him) advised Mu\'adh (RA) to never leave this du\'a after every prayer.',
    category: 'daily',
  },
  {
    id: 'dua-010',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى',
    transliteration: 'Allahumma inni as\'alukal-huda wat-tuqa wal-\'afafa wal-ghina',
    translation: 'O Allah, I ask You for guidance, piety, chastity, and self-sufficiency.',
    source: 'Sahih Muslim',
    context: 'A comprehensive du\'a for spiritual and worldly well-being',
    reflection: 'Four things that cover your spiritual and worldly needs — guidance, taqwa, dignity, and contentment.',
    category: 'daily',
  },
  {
    id: 'dua-011',
    arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً',
    transliteration: 'Rabbana la tuzigh qulubana ba\'da idh hadaytana wa hab lana min ladunka rahmah',
    translation: 'Our Lord, let not our hearts deviate after You have guided us, and grant us from Yourself mercy.',
    source: 'Surah Ali \'Imran 3:8',
    context: 'When seeking steadfastness in faith',
    reflection: 'Even after being guided, we ask Allah to keep our hearts firm. Faith is a gift to be guarded.',
    category: 'guidance',
  },
  {
    id: 'dua-012',
    arabic: 'بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ',
    transliteration: 'Bismillahilladhi la yadurru ma\'asmihi shay\'un fil-ardi wa la fis-sama\'i wa huwas-Sami\'ul-\'Alim',
    translation: 'In the name of Allah, with whose name nothing in the earth or the heavens can cause harm, and He is the All-Hearing, the All-Knowing.',
    source: 'Sunan Abu Dawud, Sunan at-Tirmidhi',
    context: 'Morning and evening — for protection',
    reflection: 'Said three times in the morning and evening, this du\'a is a shield of divine protection throughout your day.',
    category: 'morning',
  },
];

/** Get a dua by index */
export function getDuaByIndex(index: number): Dua {
  return duas[index % duas.length];
}
