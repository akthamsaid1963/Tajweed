"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const lessons = [
  {
    number: "01",
    title: "Introduction",
    range: "Verses 1–5",
    summary: "The author introduces himself, praises Allah, sends blessings upon Prophet Muhammad ﷺ, and explains that this short poem is a teaching guide to the rules of Noon Sakinah, Tanween, and Madd.",
    points: [
      "The poem is called Tuhfat al-Atfal wa al-Ghilman fi Tajwid al-Qur'an (A Gift for Young Learners in the Rules of Qur'anic Recitation).",
      "It is attributed to Imam Sulayman al-Jamzuri.",
      "The author hopes the poem will benefit students and be accepted as a good deed."
    ]
  },
  {
    number: "02",
    title: "Noon Sakinah and Tanween",
    range: "Verses 6–16",
    summary: "When Noon Sakinah (نْ) or Tanween (ً ٍ ٌ) is followed by another letter, one of four rules applies.",
    points: [
      "Izhar (clear pronunciation): pronounce the Noon clearly before the six throat letters ء ه ع ح غ خ.",
      "Idgham (merging): merge the sound into ي ر م ل و ن. It is with ghunnah for ي ن م و, and without ghunnah for ل ر. The poem also points out the special case within a single word, such as دُنْيَا and صِنْوَان.",
      "Iqlab (conversion): before ب, the Noon or Tanween sound changes to a concealed Meem with ghunnah.",
      "Ikhfa (concealment): pronounce the sound between clear pronunciation and merging, with ghunnah, before the remaining fifteen letters."
    ],
    cue: "Memory phrase for the Idgham letters: يَرْمَلُونَ. The Ikhfa letters are the remaining fifteen letters after the Izhar, Idgham, and Iqlab letters are excluded."
  },
  {
    number: "03",
    title: "Ghunnah and Meem Sakinah",
    range: "Verses 17–23",
    summary: "The poem reminds the learner to give a nasal sound to a Noon or Meem carrying a shaddah, then explains the three rules of Meem Sakinah (مْ).",
    points: [
      "A Noon or Meem with shaddah is recited with a clear, held ghunnah.",
      "Ikhfa Shafawi: a Meem Sakinah before ب is concealed with ghunnah.",
      "Idgham Shafawi: a Meem Sakinah before another م merges into it, with ghunnah.",
      "Izhar Shafawi: before all other letters, pronounce the Meem clearly. Take particular care before و and ف."
    ]
  },
  {
    number: "04",
    title: "The Lam of the Definite Article",
    range: "Verses 24–29",
    summary: "The Lam in ال has two familiar rules, and the poem also reminds the reader that the Lam in an ordinary verb is pronounced clearly.",
    points: [
      "Lam Qamariyyah (moon Lam): pronounce the ل clearly. Its letters are ا ب غ ح ج ك و خ ف ع ق ي م ه.",
      "Lam Shamsiyyah (sun Lam): do not pronounce the ل separately; it merges into the following sun letter, which carries a shaddah.",
      "The Lam in a verb is pronounced clearly, as in قُلْ نَعَمْ."
    ],
    cue: "Look for the shaddah on the letter after ال: it is a useful visual sign of Lam Shamsiyyah."
  },
  {
    number: "05",
    title: "Similar, Close, and Matching Letters",
    range: "Verses 30–34",
    summary: "These verses introduce relationships between two consecutive letters according to their articulation points (makharij) and characteristics (sifat).",
    points: [
      "Mithlayn (identical letters): the two letters share the same articulation point and characteristics.",
      "Mutaqaribayn (close letters): their articulation points or characteristics are close.",
      "Mutajanisayn (matching in articulation): they share an articulation point but differ in characteristics.",
      "The poem also distinguishes a small form, where the first letter is sakin, from a large form, where both letters are vowelled."
    ],
    cue: "These categories describe how adjacent letters interact. Apply the detailed recitation rules with a qualified teacher."
  },
  {
    number: "06",
    title: "The Natural and Secondary Madd",
    range: "Verses 35–42",
    summary: "Madd means lengthening a vowel sound. The poem divides Madd into original (natural) and secondary types.",
    points: [
      "The Madd letters are ا و ي, with their required preceding vowel: Fathah before ا, Dammah before و, and Kasrah before ي.",
      "Madd Asli or Tabii (natural Madd) is the basic lengthening that does not depend on a Hamzah or a Sukoon.",
      "Madd Far'i (secondary Madd) occurs because of a Hamzah or a Sukoon.",
      "The two Lin letters are وْ and يْ when preceded by Fathah; their treatment is learned in context, especially at a stopping point."
    ]
  },
  {
    number: "07",
    title: "The Main Rulings of Madd",
    range: "Verses 43–47",
    summary: "The poem names three broad rulings: necessary, permissible, and obligatory Madd, then gives examples of the causes.",
    points: [
      "Madd Wajib Muttasil: a Madd letter is followed by a Hamzah in the same word.",
      "Madd Ja'iz Munfasil: a Madd letter is at the end of one word and a Hamzah begins the next word.",
      "Madd 'Arid li-s-Sukun: a temporary Sukoon occurs because the reader stops at the end of a word.",
      "Madd Badal: the Hamzah comes before the Madd letter, as in آمَنُوا and إِيمَانًا.",
      "The exact length depends on the recitation transmission being followed; learn and apply one consistent riwayah with a teacher."
    ]
  },
  {
    number: "08",
    title: "Madd Lazim and the Closing Verses",
    range: "Verses 48–61",
    summary: "The final teaching section explains Madd Lazim, then the author concludes the poem with praise and blessings.",
    points: [
      "Madd Lazim occurs when a permanent Sukoon follows a Madd letter, in connected recitation and at a stop.",
      "It is divided into Kalimi (within a word) and Harfi (in an individual letter at the beginning of certain Surahs).",
      "Each type may be Muthaqqal (heavy, with assimilation) or Mukhaffaf (light, without assimilation).",
      "The poem names the opening-letter group حَيٌّ طَاهِرٌ and the letters collected in كَمْ عَسَلْ نَقَصْ; the letter ع has more than one permitted length in the relevant recitation."
    ]
  }
];


const bilingualVerses = [
  {
    "n": 1,
    "a": "يَقُولُ رَاجِي رَحْمَةِ الْغَفُورِ",
    "b": "دَوْمًا سُلَيْمَانُ هُوَ الْجَمْزُورِي",
    "meaning": "I begin, seeking the mercy of the Most Forgiving; I am Sulayman al-Jamzuri."
  },
  {
    "n": 2,
    "a": "الْحَمْدُ لِلَّهِ مُصَلِّيًا عَلَى",
    "b": "مُحَمَّدٍ وَآلِهِ وَمَنْ تَلَا",
    "meaning": "Praise belongs to Allah; I send blessings upon Muhammad, his family, and all who follow him."
  },
  {
    "n": 3,
    "a": "وَبَعْدُ هَذَا النَّظْمُ لِلْمُرِيدِ",
    "b": "فِي النُّونِ وَالتَّنْوِينِ وَالْمُدُودِ",
    "meaning": "This poem is for students; it teaches the rules of Noon Sakinah, Tanween, and Madd."
  },
  {
    "n": 4,
    "a": "سَمَّيْتُهُ بِتُحْفَةِ الْأَطْفَالِ",
    "b": "عَنْ شَيْخِنَا الْمَيْهِيِّ ذِي الْكَمَالِ",
    "meaning": "I named it Tuhfat al-Atfal, following the teaching of our accomplished teacher al-Mihi."
  },
  {
    "n": 5,
    "a": "أَرْجُو بِهِ أَنْ يَنْفَعَ الطُّلَّابَا",
    "b": "وَالْأَجْرَ وَالْقَبُولَ وَالثَّوَابَا",
    "meaning": "I hope it benefits students and brings reward, acceptance, and recompense."
  },
  {
    "n": 6,
    "a": "لِلنُّونِ إِنْ تَسْكُنْ وَلِلتَّنْوِينِ",
    "b": "أَرْبَعُ أَحْكَامٍ فَخُذْ تَبْيِينِي",
    "meaning": "Noon Sakinah and Tanween have four rules; listen as I explain them."
  },
  {
    "n": 7,
    "a": "فَالْأَوَّلُ الْإِظْهَارُ قَبْلَ أَحْرُفِ",
    "b": "لِلْحَلْقِ سِتٌّ رُتِّبَتْ فَلْتَعْرِفِ",
    "meaning": "The first is Izhar, clear pronunciation, before the six letters of the throat."
  },
  {
    "n": 8,
    "a": "هَمْزٌ فَهَاءٌ ثُمَّ عَيْنٌ حَاءُ",
    "b": "مُهْمَلَتَانِ ثُمَّ غَيْنٌ خَاءُ",
    "meaning": "Those letters are Hamzah, Ha, 'Ayn, Ha, Ghayn, and Kha."
  },
  {
    "n": 9,
    "a": "وَالثَّانِ إِدْغَامٌ بِسِتَّةٍ أَتَتْ",
    "b": "فِي يَرْمَلُونَ عِنْدَهُمْ قَدْ ثَبَتَتْ",
    "meaning": "The second rule is Idgham, merging, with six letters gathered in Yarmalun."
  },
  {
    "n": 10,
    "a": "لَكِنَّهَا قِسْمَانِ قِسْمٌ يُدْغَمَا",
    "b": "فِيهِ بِغُنَّةٍ بِيَنْمُو عُلِمَا",
    "meaning": "It is divided: some letters are merged with nasalisation, as gathered in Yanmu."
  },
  {
    "n": 11,
    "a": "إِلَّا إِذَا كَانَا بِكِلْمَةٍ فَلَا",
    "b": "تُدْغِمْ كَدُنْيَا ثُمَّ صِنْوَانٌ تَلَا",
    "meaning": "But when Noon and the following letter occur in one word, do not merge them, as in dunya and sinwan."
  },
  {
    "n": 12,
    "a": "وَالثَّانِ إِدْغَامٌ بِغَيْرِ غُنَّةْ",
    "b": "فِي اللَّامِ وَالرَّا ثُمَّ كَرِّرَنَّهْ",
    "meaning": "The other Idgham is without nasalisation, with Lam and Ra."
  },
  {
    "n": 13,
    "a": "وَالثَّالِثُ الْإِقْلَابُ عِنْدَ الْبَاءِ",
    "b": "مِيمًا بِغُنَّةٍ مَعَ الْإِخْفَاءِ",
    "meaning": "The third rule is Iqlab before Ba: the sound changes to Meem with ghunnah and concealment."
  },
  {
    "n": 14,
    "a": "وَالرَّابِعُ الْإِخْفَاءُ عِنْدَ الْفَاضِلِ",
    "b": "مِنَ الْحُرُوفِ وَاجِبٌ لِلْفَاضِلِ",
    "meaning": "The fourth rule is Ikhfa, concealment, before the remaining letters."
  },
  {
    "n": 15,
    "a": "فِي خَمْسَةٍ مِنْ بَعْدِ عَشْرٍ رَمْزُهَا",
    "b": "فِي كِلْمِ هَذَا الْبَيْتِ قَدْ ضَمَّنْتُهَا",
    "meaning": "These fifteen letters are indicated by the words of the following mnemonic."
  },
  {
    "n": 16,
    "a": "صِفْ ذَا ثَنَا كَمْ جَادَ شَخْصٌ قَدْ سَمَا",
    "b": "دُمْ طَيِّبًا زِدْ فِي تُقًى ضَعْ ظَالِمَا",
    "meaning": "Remember the mnemonic phrase; its letters identify the fifteen Ikhfa letters."
  },
  {
    "n": 17,
    "a": "وَغُنَّ مِيمًا ثُمَّ نُونًا شُدِّدَا",
    "b": "وَسَمِّ كُلًّا حَرْفَ غُنَّةٍ بَدَا",
    "meaning": "Give a nasal sound to a Meem and Noon when each bears a shaddah."
  },
  {
    "n": 18,
    "a": "وَالْمِيمُ إِنْ تَسْكُنْ تَجِي قَبْلَ الْهِجَا",
    "b": "لَا أَلِفٍ لَيِّنَةٍ لِذِي الْحِجَا",
    "meaning": "Meem Sakinah occurs before the letters of the alphabet, apart from the lengthening alif."
  },
  {
    "n": 19,
    "a": "أَحْكَامُهَا ثَلَاثَةٌ لِمَنْ ضَبَطْ",
    "b": "إِخْفَاءٌ ادْغَامٌ وَإِظْهَارٌ فَقَطْ",
    "meaning": "It has three rules: Ikhfa, Idgham, and Izhar."
  },
  {
    "n": 20,
    "a": "فَالْأَوَّلُ الْإِخْفَاءُ عِنْدَ الْبَاءِ",
    "b": "وَسَمِّهِ الشَّفَوِيَّ لِلْقُرَّاءِ",
    "meaning": "The first is Ikhfa before Ba; it is called Ikhfa Shafawi."
  },
  {
    "n": 21,
    "a": "وَالثَّانِ إِدْغَامٌ بِمِثْلِهَا أَتَى",
    "b": "وَسَمِّ إِدْغَامًا صَغِيرًا يَا فَتَى",
    "meaning": "The second is Idgham when another Meem follows; it is called small merging."
  },
  {
    "n": 22,
    "a": "وَالثَّالِثُ الْإِظْهَارُ فِي الْبَقِيَّةْ",
    "b": "مِنْ أَحْرُفٍ وَسَمِّهَا شَفَوِيَّهْ",
    "meaning": "The third is clear pronunciation before the remaining letters; this is Izhar Shafawi."
  },
  {
    "n": 23,
    "a": "وَاحْذَرْ لَدَى وَاوٍ وَفَا أَنْ تَخْتَفِي",
    "b": "لِقُرْبِهَا وَلِاتِّحَادِ فَاعْرِفِ",
    "meaning": "Take care that Meem does not become concealed before Waw or Fa, because of their closeness."
  },
  {
    "n": 24,
    "a": "لِلَامِ أَلْ حَالَانِ قَبْلَ الْأَحْرُفِ",
    "b": "أُولَاهُمَا إِظْهَارُهَا فَلْتَعْرِفِ",
    "meaning": "The Lam of the definite article has two states; the first is clear pronunciation."
  },
  {
    "n": 25,
    "a": "قَبْلَ ارْبَعٍ مَعْ عَشْرَةٍ خُذْ عِلْمَهُ",
    "b": "مِنْ إِبْغِ حَجَّكَ وَخَفْ عَقِيمَهُ",
    "meaning": "It is clear before fourteen letters, identified by the mnemonic in this verse."
  },
  {
    "n": 26,
    "a": "ثَانِيهِمَا إِدْغَامُهَا فِي أَرْبَعِ",
    "b": "وَعَشْرَةٍ أَيْضًا وَرَمْزَهَا فَعِ",
    "meaning": "The second state is merging, before ten letters, identified by the next mnemonic."
  },
  {
    "n": 27,
    "a": "طِبْ ثُمَّ صِلْ رَحِمًا تَفُزْ ضِفْ ذَا نِعَمْ",
    "b": "دَعْ سُوءَ ظَنٍّ زُرْ شَرِيفًا لِلْكَرَمْ",
    "meaning": "Remember these letters through the mnemonic phrase given in the poem."
  },
  {
    "n": 28,
    "a": "وَاللَّامَ الْأُولَى سَمِّهَا قَمْرِيَّهْ",
    "b": "وَاللَّامَ الْأُخْرَى سَمِّهَا شَمْسِيَّهْ",
    "meaning": "Call the first Lam lunar and the second solar."
  },
  {
    "n": 29,
    "a": "وَأَظْهِرَنَّ لَامَ فِعْلٍ مُطْلَقًا",
    "b": "فِي نَحْوِ قُلْ نَعَمْ وَقُلْنَا وَالْتَقَى",
    "meaning": "Pronounce the Lam of a verb clearly, as in the examples quoted."
  },
  {
    "n": 30,
    "a": "إِنْ فِي الصِّفَاتِ وَالْمَخَارِجِ اتَّفَقْ",
    "b": "حَرْفَانِ فَالْمِثْلَانِ فِيهِمَا أَحَقْ",
    "meaning": "When two letters agree in articulation point and qualities, they are called identical (Mithlayn)."
  },
  {
    "n": 31,
    "a": "وَإِنْ يَكُونَا مَخْرَجًا تَقَارَبَا",
    "b": "وَفِي الصِّفَاتِ اخْتَلَفَا يُلَقَّبَا",
    "meaning": "When their articulation points are close and their qualities differ, they are described as close (Mutaqaribayn)."
  },
  {
    "n": 32,
    "a": "مُتَقَارِبَيْنِ أَوْ يَكُونَا اتَّفَقَا",
    "b": "فِي مَخْرَجٍ دُونَ الصِّفَاتِ حُقِّقَا",
    "meaning": "When they share an articulation point but differ in qualities, they are called Mutajanisayn."
  },
  {
    "n": 33,
    "a": "بِالْمُتَجَانِسَيْنِ ثُمَّ إِنْ سَكَنْ",
    "b": "أَوَّلُ كُلٍّ فَالصَّغِيرَ سَمِّيَنْ",
    "meaning": "When the first of a pair is vowelless, the interaction is called the small form."
  },
  {
    "n": 34,
    "a": "أَوْ حُرِّكَ الْحَرْفَانِ فِي كُلٍّ فَقُلْ",
    "b": "كُلٌّ كَبِيرٌ وَافْهَمَنْهُ بِالْمُثُلْ",
    "meaning": "When both letters are vowelled, it is called the large form; understand this through examples."
  },
  {
    "n": 35,
    "a": "وَالْمَدُّ أَصْلِيٌّ وَفَرْعِيٌّ لَهُ",
    "b": "وَسَمِّ أَوَّلًا طَبِيعِيًّا وَهُو",
    "meaning": "Madd is of two kinds: original and secondary; the first is called natural Madd."
  },
  {
    "n": 36,
    "a": "مَا لَا تَوَقُّفٌ لَهُ عَلَى سَبَبْ",
    "b": "وَلَا بِدُونِهِ الْحُرُوفُ تُجْتَلَبْ",
    "meaning": "Natural Madd does not depend on a separate cause."
  },
  {
    "n": 37,
    "a": "بَلْ أَيُّ حَرْفٍ غَيْرِ هَمْزٍ أَوْ سُكُونْ",
    "b": "جَا بَعْدَ مَدٍّ فَالطَّبِيعِيَّ يَكُونْ",
    "meaning": "It occurs when a Madd letter is not followed by Hamzah or Sukoon."
  },
  {
    "n": 38,
    "a": "وَالْآخَرُ الْفَرْعِيُّ مَوْقُوفٌ عَلَى",
    "b": "سَبَبْ كَهَمْزٍ أَوْ سُكُونٍ مُسْجَلَا",
    "meaning": "Secondary Madd depends on a cause, such as Hamzah or Sukoon."
  },
  {
    "n": 39,
    "a": "حُرُوفُهُ ثَلَاثَةٌ فَعِيهَا",
    "b": "مِنْ لَفْظِ وَايٍ وَهْيَ فِي نُوحِيهَا",
    "meaning": "The Madd letters are three; remember them in the expression Waw, Alif, Ya, and the word Nuhihā."
  },
  {
    "n": 40,
    "a": "وَالْكَسْرُ قَبْلَ الْيَا وَقَبْلَ الْوَاوِ ضَمْ",
    "b": "شَرْطٌ وَفَتْحٌ قَبْلَ أَلْفٍ يُلْتَزَمْ",
    "meaning": "Kasrah comes before Ya, Dammah before Waw, and Fathah before Alif."
  },
  {
    "n": 41,
    "a": "وَاللِّينُ مِنْهَا الْيَا وَوَاوٌ سُكِنَا",
    "b": "إِنِ انْفِتَاحٌ قَبْلَ كُلٍّ أُعْلِنَا",
    "meaning": "The two Lin letters are a vowelless Ya and Waw preceded by Fathah."
  },
  {
    "n": 42,
    "a": "لِلْمَدِّ أَحْكَامٌ ثَلَاثَةٌ تَدُومْ",
    "b": "وَهْيَ الْوُجُوبُ وَالْجَوَازُ وَاللُّزُومْ",
    "meaning": "Madd has three broad rulings: obligatory, permissible, and necessary."
  },
  {
    "n": 43,
    "a": "فَوَاجِبٌ إِنْ جَاءَ هَمْزٌ بَعْدَ مَدْ",
    "b": "فِي كِلْمَةٍ وَذَا بِمُتَّصِلْ يُعَدْ",
    "meaning": "It is obligatory when Hamzah follows a Madd letter in the same word: this is connected Madd."
  },
  {
    "n": 44,
    "a": "وَجَائِزٌ مَدٌّ وَقَصْرٌ إِنْ فُصِلْ",
    "b": "كُلٌّ بِكِلْمَةٍ وَهَذَا الْمُنْفَصِلْ",
    "meaning": "It is permissible when the Madd letter and Hamzah are separated into two words: disconnected Madd."
  },
  {
    "n": 45,
    "a": "وَمِثْلُ ذَا إِنْ عَرَضَ السُّكُونُ",
    "b": "وَقْفًا كَتَعْلَمُونَ نَسْتَعِينُ",
    "meaning": "A similar lengthening occurs when a temporary Sukoon arises at a stopping point."
  },
  {
    "n": 46,
    "a": "أَوْ قُدِّمَ الْهَمْزُ عَلَى الْمَدِّ وَذَا",
    "b": "بَدَلْ كَآمَنُوا وَإِيمَانًا خُذَا",
    "meaning": "If Hamzah comes before the Madd letter, the type is Madd Badal, as in the examples."
  },
  {
    "n": 47,
    "a": "وَلَازِمٌ إِنِ السُّكُونُ أُصِّلَا",
    "b": "وَصْلًا وَوَقْفًا بَعْدَ مَدٍّ طُوِّلَا",
    "meaning": "Madd Lazim occurs when a permanent Sukoon follows a Madd letter, in connection and at a stop."
  },
  {
    "n": 48,
    "a": "أَقْسَامُ لَازِمٍ لَدَيْهِمْ أَرْبَعَةْ",
    "b": "وَتِلْكَ كِلْمِيٌّ وَحَرْفِيٌّ مَعَهْ",
    "meaning": "Madd Lazim has four categories: word-based and letter-based, each with two forms."
  },
  {
    "n": 49,
    "a": "كِلَاهُمَا مُخَفَّفٌ مُثَقَّلُ",
    "b": "فَهَذِهِ أَرْبَعَةٌ تُفَصَّلُ",
    "meaning": "Each may be light (Mukhaffaf) or heavy (Muthaqqal), making four categories."
  },
  {
    "n": 50,
    "a": "فَإِنْ بِكِلْمَةٍ سُكُونٌ اجْتَمَعْ",
    "b": "مَعْ حَرْفِ مَدٍّ فَهْوَ كِلْمِيٌّ وَقَعْ",
    "meaning": "When a Madd letter and Sukoon meet within a word, it is word-based Madd Lazim."
  },
  {
    "n": 51,
    "a": "أَوْ فِي ثُلَاثِيِّ الْحُرُوفِ وُجِدَا",
    "b": "وَالْمَدُّ وَسْطُهُ فَحَرْفِيٌّ بَدَا",
    "meaning": "When they occur within a three-letter opening letter, with Madd in its middle, it is letter-based."
  },
  {
    "n": 52,
    "a": "كِلَاهُمَا مُثَقَّلٌ إِنْ أُدْغِمَا",
    "b": "مُخَفَّفٌ كُلٌّ إِذَا لَمْ يُدْغَمَا",
    "meaning": "Both are heavy when assimilation occurs, and light when it does not."
  },
  {
    "n": 53,
    "a": "وَاللَّازِمُ الْحَرْفِيُّ أَوَّلَ السُّوَرْ",
    "b": "وُجُودُهُ وَفِي ثَمَانٍ انْحَصَرْ",
    "meaning": "Letter-based Madd Lazim is found at the beginnings of Surahs, in eight letters."
  },
  {
    "n": 54,
    "a": "يَجْمَعُهَا حُرُوفُ كَمْ عَسَلْ نَقَصْ",
    "b": "وَعَيْنُ ذُو وَجْهَيْنِ وَالطُّولُ أَخَصْ",
    "meaning": "The letters are gathered in the phrase Kam 'Asal Naqas; 'Ayn has two permitted lengths, with the longer preferred."
  },
  {
    "n": 55,
    "a": "وَمَا سِوَى الْحَرْفِ الثُّلَاثِيِّ لَا أَلِفْ",
    "b": "فَمَدُّهُ مَدٌّ طَبِيعِيٌّ أُلِفْ",
    "meaning": "Letters other than the three-letter openings (excluding Alif) receive natural-length Madd."
  },
  {
    "n": 56,
    "a": "وَذَاكَ أَيْضًا فِي فَوَاتِحِ السُّوَرْ",
    "b": "فِي لَفْظِ حَيٌّ طَاهِرٌ قَدِ انْحَصَرْ",
    "meaning": "This natural-length rule also applies in the opening letters, gathered in the phrase Hayy Tahir."
  },
  {
    "n": 57,
    "a": "وَيَجْمَعُ الْفَوَاتِحَ الْأَرْبَعْ عَشَرْ",
    "b": "صِلْهُ سُحَيْرًا مَنْ قَطَعْكَ ذَا اشْتَهَرْ",
    "meaning": "The fourteen opening letters are gathered in the mnemonic phrase given in this verse."
  },
  {
    "n": 58,
    "a": "وَتَمَّ ذَا النَّظْمُ بِحَمْدِ اللَّهِ",
    "b": "عَلَى تَمَامِهِ بِلَا تَنَاهِي",
    "meaning": "The poem is now complete, with praise to Allah, without end."
  },
  {
    "n": 59,
    "a": "أَبْيَاتُهُ نَدٌّ بَدَا لِذِي النُّهَى",
    "b": "تَارِيخُهَا بُشْرَى لِمَنْ يُتْقِنُهَا",
    "meaning": "Its verses are like fragrant dew to the thoughtful; its date is a glad tiding for its memoriser."
  },
  {
    "n": 60,
    "a": "ثُمَّ الصَّلَاةُ وَالسَّلَامُ أَبَدَا",
    "b": "عَلَى خِتَامِ الْأَنْبِيَاءِ أَحْمَدَا",
    "meaning": "May blessings and peace always be upon Ahmad, the Seal of the Prophets."
  },
  {
    "n": 61,
    "a": "وَالْآلِ وَالصَّحْبِ وَكُلِّ تَابِعِ",
    "b": "وَكُلِّ قَارِئٍ وَكُلِّ سَامِعِ",
    "meaning": "And upon his family, Companions, all who follow them, every reciter, and every listener."
  }
];

export default function EnglishTuhfatAlAtfalPage() {
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return lessons;
    return lessons.filter((lesson) =>
      [lesson.title, lesson.range, lesson.summary, ...lesson.points, lesson.cue || ""]
        .join(" ").toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main lang="en" style={{minHeight:"100vh",background:"#f7f5ef",color:"#203b30",padding:"28px 16px 64px"}}>
      <div style={{maxWidth:960,margin:"0 auto"}}>
        <div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap",marginBottom:24}}>
          <Link href="/en" style={{color:"#47745a",textDecoration:"none",fontWeight:700}}>← English home</Link>
          <Link href="/tuhfat-al-atfal" style={{color:"#47745a",textDecoration:"none",fontWeight:700}}>اقرأ المتن العربي ←</Link>
        </div>

        <header style={{textAlign:"center",padding:"38px 20px",borderRadius:24,background:"linear-gradient(135deg,#e9efe5,#f4ead8)",border:"1px solid #d8dfd1",marginBottom:24}}>
          <div style={{fontSize:13,color:"#8b7040",letterSpacing:".12em",fontWeight:800,marginBottom:12}}>A CLASSICAL TAJWEED POEM</div>
          <h1 style={{fontSize:"clamp(29px,5vw,46px)",lineHeight:1.35,margin:"0 0 8px",fontFamily:"Georgia,serif"}}>Tuhfat al-Atfal</h1>
          <div dir="rtl" style={{fontSize:"clamp(23px,4vw,32px)",fontFamily:"serif",marginBottom:12}}>تُحْفَةُ الأَطْفَالِ</div>
          <p style={{fontSize:"clamp(16px,2.5vw,20px)",lineHeight:1.8,margin:0,color:"#526458"}}>An accessible English study guide to the famous Tajweed poem by Imam Sulayman al-Jamzuri.</p>
          <p style={{fontSize:13,color:"#657568",margin:"14px 0 0"}}>Eight learning sections · Arabic terminology · Practical study notes</p>
        </header>

        <section style={{background:"#fff",border:"1px solid #e4e3da",borderRadius:18,padding:20,marginBottom:22}}>
          <h2 style={{fontSize:22,margin:"0 0 10px",fontFamily:"Georgia,serif"}}>About the poem</h2>
          <p style={{lineHeight:1.9,margin:"0 0 10px",color:"#526458"}}><em>Tuhfat al-Atfal wa al-Ghilman fi Tajwid al-Qur'an</em> is a concise instructional poem traditionally studied by learners of Qur'anic recitation. It introduces important rules involving Noon Sakinah and Tanween, Meem Sakinah, the Lam of the definite article, letter relationships, and the different types of Madd (lengthening).</p>
          <p style={{lineHeight:1.9,margin:0,color:"#526458"}}>This page explains the poem's subject matter in clear English while retaining the Arabic names used in traditional Tajweed study. It is a learning aid, not a substitute for listening to a qualified teacher and practising recitation aloud.</p>
        </section>

        <section aria-labelledby="audio-title" style={{background:"#fffdf6",border:"1px solid #d8d0b9",borderTop:"5px solid #398b89",borderRadius:18,padding:20,marginBottom:24,boxShadow:"0 5px 16px rgba(32,59,48,.04)"}}>
          <div style={{color:"#98733b",fontSize:12,fontWeight:850,letterSpacing:".08em"}}>LISTEN AND PRACTISE</div>
          <h2 id="audio-title" style={{color:"#286c70",fontFamily:"Georgia,serif",fontSize:25,margin:"8px 0"}}>Recitation and Explanation by Sheikh Yasser Al-Qurashi</h2>
          <p style={{color:"#53675a",lineHeight:1.85,margin:"0 0 16px"}}>The recordings are in Arabic. Listen to the explanation, follow the corresponding topic in this English guide, and practise the examples with a qualified Tajweed teacher. The playlist may not follow the exact section order shown below.</p>
          <div style={{position:"relative",width:"100%",aspectRatio:"16 / 9",background:"#172d27",overflow:"hidden",borderRadius:12}}>
            <iframe
              src="https://www.youtube-nocookie.com/embed/videoseries?list=PLwel5ubeaOfCAYg38nU4xH2ocF_Rroz9R"
              title="Tuhfat al-Atfal playlist by Sheikh Yasser Al-Qurashi"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              style={{position:"absolute",inset:0,width:"100%",height:"100%",border:0}}
            />
          </div>
          <p style={{margin:"14px 0 0",fontSize:14}}>
            <a href="https://www.youtube.com/playlist?list=PLwel5ubeaOfCAYg38nU4xH2ocF_Rroz9R" target="_blank" rel="noreferrer" style={{color:"#315d45",fontWeight:750}}>Open the playlist on YouTube</a>
          </p>
        </section>

        <section style={{marginBottom:20}}>
          <h2 style={{fontFamily:"Georgia,serif",fontSize:25,margin:"0 0 8px"}}>Study the poem, topic by topic</h2>
          <p style={{color:"#657568",lineHeight:1.8,margin:"0 0 14px"}}>Each summary follows the subject of the corresponding verses in the Arabic poem. The English explanations are meaning-based study notes, not a word-for-word poetic translation.</p>
          <label htmlFor="lesson-search" style={{display:"block",fontWeight:700,marginBottom:8}}>Find a topic or Tajweed term</label>
          <input id="lesson-search" value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search: Ikhfa, Madd, Meem..." style={{width:"100%",boxSizing:"border-box",padding:"13px 15px",border:"1px solid #d8dfd1",borderRadius:12,fontSize:16,background:"#fff",marginBottom:18}} />
        </section>

        <div style={{display:"grid",gap:16}}>
          {filtered.map((lesson)=>(
            <article key={lesson.number} style={{background:"#fff",border:"1px solid #e8e5dc",borderRadius:16,padding:"20px 20px 18px",boxShadow:"0 2px 8px rgba(30,60,40,.035)"}}>
              <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:8}}>
                <span style={{width:38,height:38,flex:"0 0 38px",borderRadius:"50%",background:"#edf2e9",color:"#47745a",display:"grid",placeItems:"center",fontWeight:800,fontSize:13}}>{lesson.number}</span>
                <div>
                  <h3 style={{fontFamily:"Georgia,serif",fontSize:21,margin:0,color:"#315b43"}}>{lesson.title}</h3>
                  <div style={{fontSize:13,color:"#8b7040",fontWeight:700,marginTop:3}}>{lesson.range}</div>
                </div>
              </div>
              <p style={{lineHeight:1.85,color:"#526458",margin:"10px 0 12px"}}>{lesson.summary}</p>
              <ul style={{paddingLeft:23,margin:"0 0 4px",lineHeight:1.9,color:"#344d3e"}}>
                {lesson.points.map((point,index)=><li key={index} style={{paddingLeft:3,marginBottom:5}}>{point}</li>)}
              </ul>
              {lesson.cue && <p style={{background:"#f5f7f1",borderLeft:"3px solid #8ca58c",padding:"10px 13px",lineHeight:1.8,color:"#526458",margin:"14px 0 0"}}><strong>Study note: </strong>{lesson.cue}</p>}
            </article>
          ))}
          {filtered.length===0 && <p style={{textAlign:"center",padding:24,color:"#657568"}}>No matching topic found. Try another word.</p>}
        </div>


        <section style={{marginBottom:26}}>
          <h2 style={{fontFamily:"Georgia,serif",fontSize:25,margin:"0 0 8px"}}>The 61 verses: Arabic with English meaning</h2>
          <p style={{color:"#657568",lineHeight:1.8,margin:"0 0 16px"}}>Read the original Arabic alongside a plain-English meaning for study. These are explanatory renderings rather than a metrical or word-for-word translation. The Arabic text is preserved from the site's Arabic poem page.</p>
          <div style={{display:"grid",gap:12}}>
            {bilingualVerses.map((verse)=>(
              <article key={verse.n} style={{background:"#fff",border:"1px solid #e8e5dc",borderRadius:15,padding:"16px 18px",boxShadow:"0 2px 8px rgba(30,60,40,.035)"}}>
                <div style={{display:"flex",alignItems:"center",gap:9,marginBottom:10}}>
                  <span style={{width:30,height:30,borderRadius:"50%",background:"#edf2e9",color:"#47745a",display:"grid",placeItems:"center",fontWeight:800,fontSize:12,flex:"0 0 30px"}}>{verse.n}</span>
                  <strong style={{color:"#315b43"}}>Verse {verse.n}</strong>
                </div>
                <div dir="rtl" lang="ar" style={{fontFamily:"serif",fontSize:"clamp(19px,3vw,24px)",lineHeight:2.05,textAlign:"center",color:"#203b30"}}>
                  <div>{verse.a}</div><div>{verse.b}</div>
                </div>
                <div style={{borderTop:"1px solid #eeeae0",marginTop:12,paddingTop:10}}>
                  <div style={{fontSize:11,fontWeight:800,letterSpacing:".08em",color:"#98733b",marginBottom:5}}>ENGLISH MEANING</div>
                  <p style={{margin:0,lineHeight:1.85,color:"#526458"}}>{verse.meaning}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section style={{background:"#eef2e9",border:"1px solid #d8dfd1",borderRadius:18,padding:20,marginTop:26}}>
          <h2 style={{fontFamily:"Georgia,serif",fontSize:21,margin:"0 0 8px"}}>How to study effectively</h2>
          <ol style={{paddingLeft:22,margin:0,lineHeight:1.95,color:"#405b49"}}>
            <li>Read the relevant Arabic verses from the original poem.</li>
            <li>Study the English explanation and learn the Arabic rule names.</li>
            <li>Listen to a qualified reciter and notice how the rule sounds.</li>
            <li>Practise with Qur'anic examples under a teacher's guidance.</li>
          </ol>
        </section>

        <footer style={{textAlign:"center",borderTop:"1px solid #d9dfd4",paddingTop:20,marginTop:34,color:"#68776b",fontSize:13,lineHeight:2}}>
          <p>May Allah grant us beneficial knowledge and make our recitation sound and sincere.</p>
          <Link href="/tuhfat-al-atfal" style={{color:"#47745a",fontWeight:700,textDecoration:"none"}}>View the complete Arabic poem</Link>
        </footer>
      </div>
    </main>
  );
}
