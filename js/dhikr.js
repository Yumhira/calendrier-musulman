/*
 * Calendrier musulman — adhkar du matin, du soir, d'après la prière et du coucher.
 * Une sélection courte, chaque dhikr avec sa source (vérifiée avec Bayan : sources/hadiths.json).
 * Champs : id ; quand ("m" matin, "s" soir, "ms" les deux, "p" après la prière, "n" au coucher) ; n (répétitions) ;
 * etapes (facultatif) : phrases dites à la suite, [{n, ar, tr, fr, en}], dont la somme des n vaut n ;
 * ar, tr (translittération), fr, en (texte ou {m, s} quand le matin et le soir diffèrent) ; fadl (mérite, d'après le hadith) ; src.
 * Sourates 112 à 114 et verset du Trône (2:255) : texte « quran-simple » de api.alquran.cloud. Les traductions sont des traductions
 * du sens, rédigées pour le projet, à faire relire (docs/relecture-textes.md).
 * Licence MIT.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CM_DHIKR = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";
  return [
 {
  "id": "qul",
  "quand": "ms",
  "n": 3,
  "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ مِنْ شَرِّ مَا خَلَقَ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَٰهِ النَّاسِ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ مِنَ الْجِنَّةِ وَالنَّاسِ",
  "tr": "Bismi llâhi r-rahmâni r-rahîm. Qul huwa llâhu ahad. Allâhu s-samad. Lam yalid wa lam yûlad. Wa lam yakun lahû kufuwan ahad.\nBismi llâhi r-rahmâni r-rahîm. Qul a'ûdhu bi rabbi l-falaq. Min sharri mâ khalaq. Wa min sharri ghâsiqin idhâ waqab. Wa min sharri n-naffâthâti fi l-'uqad. Wa min sharri hâsidin idhâ hasad.\nBismi llâhi r-rahmâni r-rahîm. Qul a'ûdhu bi rabbi n-nâs. Maliki n-nâs. Ilâhi n-nâs. Min sharri l-waswâsi l-khannâs. Alladhî yuwaswisu fî sudûri n-nâs. Mina l-jinnati wa n-nâs.",
  "fr": "Sourates al-Ikhlas (Dis : Il est Allah, Unique…), al-Falaq (Dis : Je cherche protection auprès du Seigneur de l'aube…) et an-Nas (Dis : Je cherche protection auprès du Seigneur des hommes…).",
  "en": "Surahs al-Ikhlas (Say: He is Allah, the One…), al-Falaq (Say: I seek refuge in the Lord of daybreak…) and an-Nas (Say: I seek refuge in the Lord of mankind…).",
  "fadl": {
   "fr": "« Elles te suffiront contre toute chose. »",
   "en": "“They will suffice you against everything.”",
   "ar": "«تكفيك من كل شيء»"
  },
  "src": {
   "fr": "Abou Dawoud 5082, Tirmidhi 3575",
   "en": "Abu Dawud 5082, Tirmidhi 3575",
   "ar": "أبو داود 5082، الترمذي 3575"
  }
 },
 {
  "id": "mulk",
  "quand": "ms",
  "n": 1,
  "ar": {
   "m": "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",
   "s": "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ"
  },
  "tr": {
   "m": "Asbahnâ wa asbaha l-mulku lillâh, wa l-hamdu lillâh, lâ ilâha illa llâhu wahdahû lâ sharîka lah, lahu l-mulku wa lahu l-hamdu wa huwa 'alâ kulli shay'in qadîr. Rabbi as'aluka khayra mâ fî hâdha l-yawmi wa khayra mâ ba'dah, wa a'ûdhu bika min sharri mâ fî hâdha l-yawmi wa sharri mâ ba'dah. Rabbi a'ûdhu bika mina l-kasali wa sû'i l-kibar. Rabbi a'ûdhu bika min 'adhâbin fi n-nâri wa 'adhâbin fi l-qabr.",
   "s": "Amsaynâ wa amsa l-mulku lillâh, wa l-hamdu lillâh, lâ ilâha illa llâhu wahdahû lâ sharîka lah, lahu l-mulku wa lahu l-hamdu wa huwa 'alâ kulli shay'in qadîr. Rabbi as'aluka khayra mâ fî hâdhihi l-laylati wa khayra mâ ba'dahâ, wa a'ûdhu bika min sharri mâ fî hâdhihi l-laylati wa sharri mâ ba'dahâ. Rabbi a'ûdhu bika mina l-kasali wa sû'i l-kibar. Rabbi a'ûdhu bika min 'adhâbin fi n-nâri wa 'adhâbin fi l-qabr."
  },
  "fr": {
   "m": "Nous voici au matin, et au matin la royauté appartient à Allah. Louange à Allah. Il n'y a de divinité qu'Allah, Seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose. Seigneur, je Te demande le bien de ce jour et le bien de ce qui le suit, et je cherche Ta protection contre le mal de ce jour et le mal de ce qui le suit. Seigneur, je cherche Ta protection contre la paresse et les maux de la vieillesse. Seigneur, je cherche Ta protection contre un châtiment dans le Feu et un châtiment dans la tombe.",
   "s": "Nous voici au soir, et au soir la royauté appartient à Allah. Louange à Allah. Il n'y a de divinité qu'Allah, Seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose. Seigneur, je Te demande le bien de cette nuit et le bien de ce qui la suit, et je cherche Ta protection contre le mal de cette nuit et le mal de ce qui la suit. Seigneur, je cherche Ta protection contre la paresse et les maux de la vieillesse. Seigneur, je cherche Ta protection contre un châtiment dans le Feu et un châtiment dans la tombe."
  },
  "en": {
   "m": "We have reached the morning, and in the morning the dominion belongs to Allah. Praise be to Allah. There is no god but Allah, alone, without partner. His is the dominion and His is the praise, and He has power over all things. My Lord, I ask You for the good of this day and the good of what follows it, and I seek refuge in You from the evil of this day and the evil of what follows it. My Lord, I seek refuge in You from laziness and the hardships of old age. My Lord, I seek refuge in You from a punishment in the Fire and a punishment in the grave.",
   "s": "We have reached the evening, and in the evening the dominion belongs to Allah. Praise be to Allah. There is no god but Allah, alone, without partner. His is the dominion and His is the praise, and He has power over all things. My Lord, I ask You for the good of this night and the good of what follows it, and I seek refuge in You from the evil of this night and the evil of what follows it. My Lord, I seek refuge in You from laziness and the hardships of old age. My Lord, I seek refuge in You from a punishment in the Fire and a punishment in the grave."
  },
  "fadl": {
   "fr": "Le Prophète ﷺ le disait le soir, et le matin en disant « Nous voici au matin ».",
   "en": "The Prophet ﷺ said it in the evening, and in the morning saying “We have reached the morning”.",
   "ar": "كان النبي ﷺ يقوله إذا أمسى، وإذا أصبح قال: «أصبحنا وأصبح الملك لله»"
  },
  "src": {
   "fr": "Muslim 2723",
   "en": "Muslim 2723",
   "ar": "مسلم 2723"
  }
 },
 {
  "id": "bika",
  "quand": "ms",
  "n": 1,
  "ar": {
   "m": "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
   "s": "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ"
  },
  "tr": {
   "m": "Allâhumma bika asbahnâ, wa bika amsaynâ, wa bika nahyâ, wa bika namûtu, wa ilayka l-masîr.",
   "s": "Allâhumma bika amsaynâ, wa bika asbahnâ, wa bika nahyâ, wa bika namûtu, wa ilayka n-nushûr."
  },
  "fr": {
   "m": "Ô Allah, c'est par Toi que nous atteignons le matin et par Toi que nous atteignons le soir, par Toi nous vivons et par Toi nous mourons, et vers Toi est le retour.",
   "s": "Ô Allah, c'est par Toi que nous atteignons le soir et par Toi que nous atteignons le matin, par Toi nous vivons et par Toi nous mourons, et vers Toi est la résurrection."
  },
  "en": {
   "m": "O Allah, by You we reach the morning and by You we reach the evening, by You we live and by You we die, and to You is the return.",
   "s": "O Allah, by You we reach the evening and by You we reach the morning, by You we live and by You we die, and to You is the resurrection."
  },
  "fadl": {
   "fr": "Le Prophète ﷺ l'enseignait à ses Compagnons. Abou Dawoud (5068) rapporte une formulation proche.",
   "en": "The Prophet ﷺ taught it to his Companions. Abu Dawud (5068) reports a close wording.",
   "ar": "كان النبي ﷺ يعلّمه أصحابه، وعند أبي داود (5068) لفظ قريب منه."
  },
  "src": {
   "fr": "Tirmidhi 3391",
   "en": "Tirmidhi 3391",
   "ar": "الترمذي 3391"
  }
 },
 {
  "id": "sayyid",
  "quand": "ms",
  "n": 1,
  "ar": "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي، فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
  "tr": "Allâhumma anta rabbî lâ ilâha illâ ant, khalaqtanî wa ana 'abduk, wa ana 'alâ 'ahdika wa wa'dika mâ stata't, a'ûdhu bika min sharri mâ sana't, abû'u laka bi ni'matika 'alayya, wa abû'u laka bi dhanbî, faghfir lî, fa innahû lâ yaghfiru dh-dhunûba illâ ant.",
  "fr": "Ô Allah, Tu es mon Seigneur, il n'y a de divinité que Toi. Tu m'as créé et je suis Ton serviteur. Je reste fidèle à Ton pacte et à Ta promesse autant que je le peux. Je cherche Ta protection contre le mal de ce que j'ai fait. Je reconnais Tes bienfaits envers moi et je reconnais mon péché : pardonne-moi, car nul ne pardonne les péchés en dehors de Toi.",
  "en": "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant. I hold to Your covenant and Your promise as far as I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You.",
  "fadl": {
   "fr": "Le « maître de la demande de pardon » : qui le dit le jour avec certitude et meurt avant le soir est des gens du Paradis, et de même la nuit.",
   "en": "The “master of seeking forgiveness”: whoever says it by day with certainty and dies before evening is among the people of Paradise, and likewise at night.",
   "ar": "«سيد الاستغفار»: من قاله موقنًا به من النهار فمات قبل أن يمسي فهو من أهل الجنة، وكذلك من الليل."
  },
  "src": {
   "fr": "Boukhari 6306",
   "en": "Bukhari 6306",
   "ar": "البخاري 6306"
  }
 },
 {
  "id": "bismi",
  "quand": "ms",
  "n": 3,
  "ar": "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ",
  "tr": "Bismi llâhi lladhî lâ yadurru ma'a smihî shay'un fi l-ardi wa lâ fi s-samâ', wa huwa s-samî'u l-'alîm.",
  "fr": "Au nom d'Allah, avec le nom duquel rien ne peut nuire sur la terre ni dans le ciel, et Il est Celui qui entend tout, Celui qui sait tout.",
  "en": "In the name of Allah, with whose name nothing on earth or in the heavens can cause harm, and He is the All-Hearing, the All-Knowing.",
  "fadl": {
   "fr": "Trois fois : aucun malheur soudain ne l'atteint jusqu'au matin, ou jusqu'au soir.",
   "en": "Three times: no sudden affliction will strike him until the morning, or until the evening.",
   "ar": "ثلاث مرات: «لم تصبه فجأة بلاء» حتى يصبح، أو حتى يمسي."
  },
  "src": {
   "fr": "Abou Dawoud 5088, Tirmidhi 3388",
   "en": "Abu Dawud 5088, Tirmidhi 3388",
   "ar": "أبو داود 5088، الترمذي 3388"
  }
 },
 {
  "id": "kalimat",
  "quand": "s",
  "n": 1,
  "ar": "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
  "tr": "A'ûdhu bi kalimâti llâhi t-tâmmâti min sharri mâ khalaq.",
  "fr": "Je cherche protection par les paroles parfaites d'Allah contre le mal de ce qu'Il a créé.",
  "en": "I seek refuge in the perfect words of Allah from the evil of what He has created.",
  "fadl": {
   "fr": "À un homme piqué par un scorpion, le Prophète ﷺ a dit : « Si tu l'avais dit le soir, il ne t'aurait pas nui. »",
   "en": "To a man stung by a scorpion, the Prophet ﷺ said: “Had you said it in the evening, it would not have harmed you.”",
   "ar": "قال ﷺ لمن لدغته عقرب: «أما لو قلت حين أمسيت … لم تضرك»"
  },
  "src": {
   "fr": "Muslim 2709",
   "en": "Muslim 2709",
   "ar": "مسلم 2709"
  }
 },
 {
  "id": "subhan",
  "quand": "ms",
  "n": 100,
  "ar": "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
  "tr": "Subhâna llâhi wa bihamdih.",
  "fr": "Gloire et louange à Allah.",
  "en": "Glory and praise be to Allah.",
  "fadl": {
   "fr": "Cent fois matin et soir : personne n'apportera mieux le Jour de la Résurrection, sauf qui en a dit autant ou plus.",
   "en": "A hundred times morning and evening: no one will bring anything better on the Day of Resurrection, except one who said as much or more.",
   "ar": "مائة مرة حين يصبح وحين يمسي: «لم يأت أحد يوم القيامة بأفضل مما جاء به إلا أحد قال مثل ما قال أو زاد عليه»"
  },
  "src": {
   "fr": "Muslim 2692",
   "en": "Muslim 2692",
   "ar": "مسلم 2692"
  }
 },
 {
  "id": "tahlil",
  "quand": "m",
  "n": 100,
  "ar": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
  "tr": "Lâ ilâha illa llâhu wahdahû lâ sharîka lah, lahu l-mulku wa lahu l-hamd, wa huwa 'alâ kulli shay'in qadîr.",
  "fr": "Il n'y a de divinité qu'Allah, Seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose.",
  "en": "There is no god but Allah, alone, without partner. His is the dominion and His is the praise, and He has power over all things.",
  "fadl": {
   "fr": "Cent fois dans la journée : comme affranchir dix esclaves, cent bonnes actions inscrites, cent péchés effacés, et une protection contre le diable jusqu'au soir.",
   "en": "A hundred times in a day: like freeing ten slaves, a hundred good deeds written, a hundred sins erased, and protection from Satan until the evening.",
   "ar": "مائة مرة في يوم: «كانت له عدل عشر رقاب، وكتبت له مائة حسنة، ومحيت عنه مائة سيئة، وكانت له حرزًا من الشيطان يومه ذلك حتى يمسي»"
  },
  "src": {
   "fr": "Boukhari 6403, Muslim 2691",
   "en": "Bukhari 6403, Muslim 2691",
   "ar": "البخاري 6403، مسلم 2691"
  }
 },
 {
  "id": "salam",
  "quand": "p",
  "n": 4,
  "ar": "أَسْتَغْفِرُ اللَّهَ\nاللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ ذَا الْجَلَالِ وَالْإِكْرَامِ",
  "tr": "Astaghfiru llâh.\nAllâhumma anta s-salâmu wa minka s-salâm, tabârakta dha l-jalâli wa l-ikrâm.",
  "fr": "3 fois « Je demande pardon à Allah », puis une fois : « Ô Allah, Tu es la Paix et de Toi vient la paix. Béni sois-Tu, Toi qui possèdes la majesté et la générosité. »",
  "en": "3 times “I ask Allah for forgiveness”, then once: “O Allah, You are Peace and from You comes peace. Blessed are You, Possessor of majesty and generosity.”",
  "etapes": [
   {
    "n": 3,
    "ar": "أَسْتَغْفِرُ اللَّهَ",
    "tr": "Astaghfiru llâh.",
    "fr": "Je demande pardon à Allah.",
    "en": "I ask Allah for forgiveness."
   },
   {
    "n": 1,
    "ar": "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ ذَا الْجَلَالِ وَالْإِكْرَامِ",
    "tr": "Allâhumma anta s-salâmu wa minka s-salâm, tabârakta dha l-jalâli wa l-ikrâm.",
    "fr": "Ô Allah, Tu es la Paix et de Toi vient la paix. Béni sois-Tu, Toi qui possèdes la majesté et la générosité.",
    "en": "O Allah, You are Peace and from You comes peace. Blessed are You, Possessor of majesty and generosity."
   }
  ],
  "fadl": {
   "fr": "Le Prophète ﷺ commençait par ces paroles dès la fin de la prière.",
   "en": "The Prophet ﷺ began with these words as soon as the prayer ended.",
   "ar": "كان رسول الله ﷺ إذا انصرف من صلاته استغفر ثلاثًا وقال ذلك."
  },
  "src": {
   "fr": "Muslim 591",
   "en": "Muslim 591",
   "ar": "مسلم 591"
  }
 },
 {
  "id": "tasbih",
  "quand": "p",
  "n": 100,
  "ar": "سُبْحَانَ اللَّهِ\nالْحَمْدُ لِلَّهِ\nاللَّهُ أَكْبَرُ\nلَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
  "tr": "Subhâna llâh.\nAl-hamdu lillâh.\nAllâhu akbar.\nLâ ilâha illa llâhu wahdahû lâ sharîka lah, lahu l-mulku wa lahu l-hamd, wa huwa 'alâ kulli shay'in qadîr.",
  "fr": "33 fois « Gloire à Allah », 33 fois « Louange à Allah », 33 fois « Allah est le plus grand », puis une fois pour compléter la centaine : « Il n'y a de divinité qu'Allah, Seul, sans associé… »",
  "en": "33 times “Glory be to Allah”, 33 times “Praise be to Allah”, 33 times “Allah is the greatest”, then once to complete the hundred: “There is no god but Allah, alone, without partner…”",
  "etapes": [
   {
    "n": 33,
    "ar": "سُبْحَانَ اللَّهِ",
    "tr": "Subhâna llâh.",
    "fr": "Gloire à Allah.",
    "en": "Glory be to Allah."
   },
   {
    "n": 33,
    "ar": "الْحَمْدُ لِلَّهِ",
    "tr": "Al-hamdu lillâh.",
    "fr": "Louange à Allah.",
    "en": "Praise be to Allah."
   },
   {
    "n": 33,
    "ar": "اللَّهُ أَكْبَرُ",
    "tr": "Allâhu akbar.",
    "fr": "Allah est le plus grand.",
    "en": "Allah is the greatest."
   },
   {
    "n": 1,
    "ar": "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    "tr": "Lâ ilâha illa llâhu wahdahû lâ sharîka lah, lahu l-mulku wa lahu l-hamd, wa huwa 'alâ kulli shay'in qadîr.",
    "fr": "Il n'y a de divinité qu'Allah, Seul, sans associé. À Lui la royauté, à Lui la louange, et Il est capable de toute chose.",
    "en": "There is no god but Allah, alone, without partner. His is the dominion and His is the praise, and He has power over all things."
   }
  ],
  "fadl": {
   "fr": "Après chaque prière obligatoire : ses péchés sont pardonnés, même s'ils sont aussi nombreux que l'écume de la mer.",
   "en": "After every obligatory prayer: his sins are forgiven, even if they are as many as the foam of the sea.",
   "ar": "دبر كل صلاة: «غفرت خطاياه وإن كانت مثل زبد البحر»"
  },
  "src": {
   "fr": "Muslim 597",
   "en": "Muslim 597",
   "ar": "مسلم 597"
  }
 },
 {
  "id": "mains",
  "quand": "n",
  "n": 3,
  "ar": "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ مِنْ شَرِّ مَا خَلَقَ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ\nبِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ قُلْ أَعُوذُ بِرَبِّ النَّاسِ مَلِكِ النَّاسِ إِلَٰهِ النَّاسِ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ مِنَ الْجِنَّةِ وَالنَّاسِ",
  "tr": "Bismi llâhi r-rahmâni r-rahîm. Qul huwa llâhu ahad. Allâhu s-samad. Lam yalid wa lam yûlad. Wa lam yakun lahû kufuwan ahad.\nBismi llâhi r-rahmâni r-rahîm. Qul a'ûdhu bi rabbi l-falaq. Min sharri mâ khalaq. Wa min sharri ghâsiqin idhâ waqab. Wa min sharri n-naffâthâti fi l-'uqad. Wa min sharri hâsidin idhâ hasad.\nBismi llâhi r-rahmâni r-rahîm. Qul a'ûdhu bi rabbi n-nâs. Maliki n-nâs. Ilâhi n-nâs. Min sharri l-waswâsi l-khannâs. Alladhî yuwaswisu fî sudûri n-nâs. Mina l-jinnati wa n-nâs.",
  "fr": "Sourates al-Ikhlas (Dis : Il est Allah, Unique…), al-Falaq (Dis : Je cherche protection auprès du Seigneur de l'aube…) et an-Nas (Dis : Je cherche protection auprès du Seigneur des hommes…).",
  "en": "Surahs al-Ikhlas (Say: He is Allah, the One…), al-Falaq (Say: I seek refuge in the Lord of daybreak…) and an-Nas (Say: I seek refuge in the Lord of mankind…).",
  "fadl": {
   "fr": "Chaque nuit au lit, le Prophète ﷺ joignait les mains, y soufflait et y récitait ces trois sourates, puis les passait sur son corps en commençant par la tête et le visage. Il le faisait trois fois.",
   "en": "Every night in bed, the Prophet ﷺ cupped his hands, blew into them and recited these three surahs, then wiped them over his body, starting with the head and face. He did this three times.",
   "ar": "كان النبي ﷺ إذا أوى إلى فراشه كل ليلة جمع كفيه ثم نفث فيهما فقرأ فيهما هذه السور، ثم يمسح بهما ما استطاع من جسده، يبدأ برأسه ووجهه، يفعل ذلك ثلاث مرات."
  },
  "src": {
   "fr": "Boukhari 5017",
   "en": "Bukhari 5017",
   "ar": "البخاري 5017"
  }
 },
 {
  "id": "kursi",
  "quand": "n",
  "n": 1,
  "ar": "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ",
  "tr": "Allâhu lâ ilâha illâ huwa l-hayyu l-qayyûm. Lâ ta'khudhuhû sinatun wa lâ nawm. Lahû mâ fi s-samâwâti wa mâ fi l-ard. Man dha lladhî yashfa'u 'indahû illâ bi idhnih. Ya'lamu mâ bayna aydîhim wa mâ khalfahum, wa lâ yuhîtûna bi shay'in min 'ilmihî illâ bimâ shâ'. Wasi'a kursiyyuhu s-samâwâti wa l-ard, wa lâ ya'ûduhû hifzuhumâ, wa huwa l-'aliyyu l-'azîm.",
  "fr": "Le verset du Trône (al-Baqara, 255). Allah, il n'y a de divinité que Lui, le Vivant, Celui qui subsiste par Lui-même. Ni somnolence ni sommeil ne Le saisissent. À Lui ce qui est dans les cieux et sur la terre. Qui peut intercéder auprès de Lui sans Sa permission ? Il sait ce qui est devant eux et derrière eux, et ils n'embrassent de Sa science que ce qu'Il veut. Son Trône s'étend sur les cieux et la terre, et les garder ne Lui pèse pas. Il est le Très-Haut, l'Immense.",
  "en": "The Verse of the Throne (al-Baqarah, 255). Allah, there is no god but Him, the Living, the Sustainer of all. Neither drowsiness nor sleep overtakes Him. His is what is in the heavens and on the earth. Who can intercede with Him without His permission? He knows what is before them and behind them, and they grasp of His knowledge only what He wills. His Throne extends over the heavens and the earth, and preserving them does not weary Him. He is the Most High, the Immense.",
  "fadl": {
   "fr": "Qui la récite au coucher est gardé par Allah, et aucun diable ne l'approche jusqu'au matin.",
   "en": "Whoever recites it at bedtime is guarded by Allah, and no devil comes near until morning.",
   "ar": "«لن يزال عليك من الله حافظ، ولا يقربنك شيطان حتى تصبح»"
  },
  "src": {
   "fr": "Boukhari 2311",
   "en": "Bukhari 2311",
   "ar": "البخاري 2311"
  }
 },
 {
  "id": "fatima",
  "quand": "n",
  "n": 100,
  "ar": "سُبْحَانَ اللَّهِ\nالْحَمْدُ لِلَّهِ\nاللَّهُ أَكْبَرُ",
  "tr": "Subhâna llâh.\nAl-hamdu lillâh.\nAllâhu akbar.",
  "fr": "33 fois « Gloire à Allah », 33 fois « Louange à Allah », 34 fois « Allah est le plus grand ».",
  "en": "33 times “Glory be to Allah”, 33 times “Praise be to Allah”, 34 times “Allah is the greatest”.",
  "etapes": [
   {
    "n": 33,
    "ar": "سُبْحَانَ اللَّهِ",
    "tr": "Subhâna llâh.",
    "fr": "Gloire à Allah.",
    "en": "Glory be to Allah."
   },
   {
    "n": 33,
    "ar": "الْحَمْدُ لِلَّهِ",
    "tr": "Al-hamdu lillâh.",
    "fr": "Louange à Allah.",
    "en": "Praise be to Allah."
   },
   {
    "n": 34,
    "ar": "اللَّهُ أَكْبَرُ",
    "tr": "Allâhu akbar.",
    "fr": "Allah est le plus grand.",
    "en": "Allah is the greatest."
   }
  ],
  "fadl": {
   "fr": "Le Prophète ﷺ l'a enseigné à sa fille Fatima, qui demandait un serviteur, en lui disant que c'était mieux pour elle.",
   "en": "The Prophet ﷺ taught it to his daughter Fatimah, who was asking for a servant, and told her it was better for her.",
   "ar": "علّمه النبي ﷺ ابنته فاطمة لما سألته خادمًا: «ألا أخبرك ما هو خير لك منه؟»"
  },
  "src": {
   "fr": "Boukhari 5362, Muslim 2727",
   "en": "Bukhari 5362, Muslim 2727",
   "ar": "البخاري 5362، مسلم 2727"
  }
 },
 {
  "id": "bismika",
  "quand": "n",
  "n": 1,
  "ar": "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
  "tr": "Bismika llâhumma amûtu wa ahyâ.",
  "fr": "En Ton nom, ô Allah, je meurs et je vis.",
  "en": "In Your name, O Allah, I die and I live.",
  "fadl": {
   "fr": "Le Prophète ﷺ le disait quand il voulait dormir.",
   "en": "The Prophet ﷺ said it when he was going to sleep.",
   "ar": "كان النبي ﷺ يقوله إذا أراد أن ينام."
  },
  "src": {
   "fr": "Boukhari 6324",
   "en": "Bukhari 6324",
   "ar": "البخاري 6324"
  }
 },
 {
  "id": "aslamtu",
  "quand": "n",
  "n": 1,
  "ar": "اللَّهُمَّ إِنِّي أَسْلَمْتُ وَجْهِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ",
  "tr": "Allâhumma innî aslamtu wajhî ilayk, wa fawwadtu amrî ilayk, wa alja'tu zahrî ilayk, raghbatan wa rahbatan ilayk, lâ malja'a wa lâ manjâ minka illâ ilayk, âmantu bi kitâbika lladhî anzalt, wa bi nabiyyika lladhî arsalt.",
  "fr": "Ô Allah, je tourne mon visage vers Toi, je Te confie mes affaires et je m'appuie sur Toi, par espoir et par crainte de Toi. Il n'y a de refuge et de salut contre Toi qu'auprès de Toi. Je crois en Ton Livre que Tu as révélé et en Ton Prophète que Tu as envoyé.",
  "en": "O Allah, I turn my face to You, I entrust my affairs to You and I rely on You, in hope and in fear of You. There is no refuge and no escape from You except with You. I believe in Your Book which You revealed and in Your Prophet whom You sent.",
  "fadl": {
   "fr": "À dire en dernier, après les ablutions, couché sur le côté droit : qui meurt cette nuit-là meurt sur la foi naturelle (fitra).",
   "en": "To be said last, after wudu, lying on the right side: whoever dies that night dies upon the natural faith (fitrah).",
   "ar": "يُقال آخرًا بعد الوضوء، على الشق الأيمن: «فإن مت من ليلتك مت وأنت على الفطرة»"
  },
  "src": {
   "fr": "Muslim 2710, Boukhari 247",
   "en": "Muslim 2710, Bukhari 247",
   "ar": "مسلم 2710، البخاري 247"
  }
 }
];
});
