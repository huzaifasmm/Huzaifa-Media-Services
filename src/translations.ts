/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Language = "en" | "roman_urdu" | "punjabi_shahmukhi" | "roman_punjabi";

export interface LangOption {
  value: Language;
  label: string;
}

export const LANGUAGES: LangOption[] = [
  { value: "en", label: "English" },
  { value: "roman_urdu", label: "Roman Urdu (Urdu in English letters)" },
  { value: "punjabi_shahmukhi", label: "Punjabi (Shahmukhi / شاہ مکھی)" },
  { value: "roman_punjabi", label: "Roman Punjabi" }
];

export const UI_TRANSLATIONS: Record<Language, Record<string, string>> = {
  en: {
    logoTitle: "TimePass AI Hub",
    logoSub: "AI Hub",
    discoverModules: "Discover Modules",
    searchPlaceholder: "Search feature... (Ctrl+K)",
    categoryFilter: "Category Filter",
    catAll: "All Entertainment",
    catRoast: "Roasts & Jokes",
    catGames: "Interactive Games",
    catStories: "Stories & Creative",
    catRecommenders: "Recommenders",
    featuresTitle: "Features",
    noFeatures: "No features match search.",
    heroTitle: "Premium AI Entertainment",
    heroHighlight: "Cures Boredom",
    heroDesc: "Choose any module on the left, adjust inputs, and click generate to summon high-fidelity creative content curated instantly by Google Gemini AI.",
    activeFeature: "Active Feature",
    noOptions: "No options needed! Just trigger generation below.",
    optionA: "OPTION A",
    optionB: "OPTION B",
    readyDilemma: "Ready to present a dilemma",
    genNextDilemma: "Generate Next Dilemma",
    aiAudit: "AI PSYCHOLOGICAL AUDIT",
    launchGen: "Launch Generation",
    genOutput: "Generated Output",
    copyTooltip: "Copy to Clipboard",
    shareTooltip: "Share Results",
    downloadTooltip: "Download as TXT",
    question: "QUESTION",
    of: "OF",
    score: "SCORE",
    explanation: "EXPLANATION",
    nextQuestion: "Next Question",
    viewScore: "View Score",
    quizCompleted: "Quiz Completed!",
    quizRating: "Your AI Trivia Knowledge Rating",
    tryAnotherQuiz: "Try Another Quiz",
    difficulty: "DIFFICULTY",
    theMission: "THE MISSION",
    whyFun: "Why it is fun:",
    believability: "Believability:",
    unleashedPower: "UNLEASHED POWER",
    signatureMove: "SIGNATURE MOVE",
    criticalDrawback: "CRITICAL DRAWBACK",
    mundaneUtility: "MUNDANE WORLD UTILITY",
    historyArchive: "History Archive",
    showFavs: "Show Favorites Only",
    clearArchive: "Clear Archive",
    retrieveResult: "Retrieve Result",
    historyEmpty: "Your creative workspace matches, choices, and humor logs will be indexed here.",
    clearConfirmTitle: "Clear All History Archive?",
    clearConfirmDesc: "This action will permanently erase your curated generation logs, humor matching notes, and saved copies. This cannot be undone.",
    cancel: "Cancel",
    confirmErase: "Confirm Erase",
    backToTop: "Back to Top",
    apiMissing: "API Secret Missing (Add key to secrets panel)",
    apiReady: "Gemini v3.5 Ready",
    localMockTitle: "Running in Local Mock Mode",
    localMockDesc: "The live Gemini API returned 403 (Project Access Denied). We've activated local fallback content so you can still play with and test every single feature smoothly!",
    apiErrorLabel: "API Error: 403 Forbidden",
    toastGenSuccess: "Generated successfully!",
    toastCopied: "Copied to clipboard!",
    toastShareError: "Could not share.",
    toastHistoryCleared: "History erased successfully!",
    toastFavAdded: "Added to favorites",
    toastFavRemoved: "Removed from favorites",
    toastDeleted: "Item deleted from history"
  },
  roman_urdu: {
    logoTitle: "TimePass AI Hub",
    logoSub: "AI Hub",
    discoverModules: "Modules Dhundhein",
    searchPlaceholder: "Feature talaash karein... (Ctrl+K)",
    categoryFilter: "Category Filter",
    catAll: "Sab Kuch",
    catRoast: "Dugdugi aur Mazaq",
    catGames: "Dilchasp Khel",
    catStories: "Kahaniyan aur Takhleeq",
    catRecommenders: "Sifarishat",
    featuresTitle: "Features",
    noFeatures: "Koi feature nahi mila.",
    heroTitle: "Premium AI Entertainment Se",
    heroHighlight: "Boriyat Khatam",
    heroDesc: "Khandon ke liye makhsoos aur dilchasp AI features. Left side se koi bhi module chunain aur Gemini AI ka jadu dekhein!",
    activeFeature: "Active Feature",
    noOptions: "Kisi option ki zaroorat nahi! Bas niche button dabayein.",
    optionA: "OPTION A",
    optionB: "OPTION B",
    readyDilemma: "Mushkil faisla tayyar hai",
    genNextDilemma: "Agla Faisla Tayyar Karein",
    aiAudit: "AI Zehni Tajzia",
    launchGen: "Shuru Karein",
    genOutput: "AI ka Jawab",
    copyTooltip: "Copy Karein",
    shareTooltip: "Share Karein",
    downloadTooltip: "Download Karein",
    question: "SAWAL",
    of: "KA",
    score: "SCORE",
    explanation: "WAZAHAT",
    nextQuestion: "Agla Sawal",
    viewScore: "Score Dekhein",
    quizCompleted: "Quiz Khatam!",
    quizRating: "Aap ka AI Zehnat Level",
    tryAnotherQuiz: "Ek Aur Quiz Khelein",
    difficulty: "MUSHKIL LEVEL",
    theMission: "MISSION",
    whyFun: "Kyun Mazedaar Hai:",
    believability: "Yaqeen-Dehani:",
    unleashedPower: "AI Taqat",
    signatureMove: "Khaas Chal",
    criticalDrawback: "Bari Kamzori",
    mundaneUtility: "Aam Zindagi ka Istemaal",
    historyArchive: "Purana Record",
    showFavs: "Sirf Pasandida",
    clearArchive: "Record Saaf Karein",
    retrieveResult: "Result Wapas Layein",
    historyEmpty: "Aap ke saaray results aur mazaq yahan show honge.",
    clearConfirmTitle: "Kya saara record mita dein?",
    clearConfirmDesc: "Yeh saara purana record hamesha ke liye mita dega. Ise wapas nahi laya ja sakta.",
    cancel: "Wapas",
    confirmErase: "Haan, Mita Do",
    backToTop: "Upar Jayein",
    apiMissing: "API Key Missing Hai (Secrets mein add karein)",
    apiReady: "Gemini v3.5 Tayyar Hai",
    localMockTitle: "Local Mock Mode Chal Raha Hai",
    localMockDesc: "Gemini API ne 403 error diya hai. Humne local data active kar diya hai taake aap maza le sakein!",
    apiErrorLabel: "API Error: 403 Forbidden",
    toastGenSuccess: "Kamyabi se ban gaya!",
    toastCopied: "Clipboard pe copy ho gaya!",
    toastShareError: "Share nahi ho saka.",
    toastHistoryCleared: "History saaf ho gayi!",
    toastFavAdded: "Pasandida mein shamil ho gaya",
    toastFavRemoved: "Pasandida se nikal diya gaya",
    toastDeleted: "History se mita diya gaya"
  },
  punjabi_shahmukhi: {
    logoTitle: "ٹائم پاس AI ہب",
    logoSub: "AI ہب",
    discoverModules: "ماڈیولز دریافت کرو",
    searchPlaceholder: "فیچر لبھو... (Ctrl+K)",
    categoryFilter: "کیٹیگری فلٹر",
    catAll: "ساری تفریح",
    catRoast: "روسٹ تے لطیفے",
    catGames: "کھیڈاں",
    catStories: "کہانیاں تے تخلیق",
    catRecommenders: "سفارشاں",
    featuresTitle: "فیچرز",
    noFeatures: "کوئی فیچر نہیں لبھیا۔",
    heroTitle: "پریمیم AI تفریح نال ہن",
    heroHighlight: "بوریت ختم",
    heroDesc: "کھبے پاسے توں کوئی وی ماڈیول چنو، تھوڑا جیہا لکھو، تے گوگل جیمنی AI دا کمال ویکھو!",
    activeFeature: "چالو فیچر",
    noOptions: "کسے ہور آپشن دی لوڑ نہیں! بس تھلے والا بٹن دباؤ۔",
    optionA: "آپشن A",
    optionB: "آپشن B",
    readyDilemma: "اوکھی چون تیار اے",
    genNextDilemma: "اگلی چون بناؤ",
    aiAudit: "نفسیاتی تجزیہ",
    launchGen: "کمال شروع کرو",
    genOutput: "AI دا جواب",
    copyTooltip: "کاپی کرو",
    shareTooltip: "شیئر کرو",
    downloadTooltip: "ڈاؤن لوڈ کرو",
    question: "سوال",
    of: "دا",
    score: "سکور",
    explanation: "وضاحت",
    nextQuestion: "اگلا سوال",
    viewScore: "سکور ویکھو",
    quizCompleted: "کوئز ختم ہو گیا!",
    quizRating: "تواڈا AI عقل لیول",
    tryAnotherQuiz: "اک ہور کوئز کھیلو",
    difficulty: "اوکھا لیول",
    theMission: "مشن",
    whyFun: "مزا کیوں آئے گا:",
    believability: "سچائی:",
    unleashedPower: "طاقت",
    signatureMove: "خاص چال",
    criticalDrawback: "وڈی کمزوری",
    mundaneUtility: "عام زندگی وچ فایدہ",
    historyArchive: "پچھلا ریکارڈ",
    showFavs: "صرف پسندیدہ",
    clearArchive: "ریکارڈ صاف کرو",
    retrieveResult: "جواب واپس لاؤ",
    historyEmpty: "تواڈے سارے رزلٹ تے لطیفے ایتھے جمع ہون گے۔",
    clearConfirmTitle: "سارا پچھلا ریکارڈ مٹا دئیے؟",
    clearConfirmDesc: "ایہ تواڈا سارا پرانا ریکارڈ ہمیشہ لئی مٹا دیوے گا۔ ایہ واپس نہیں آ سکدا۔",
    cancel: "کینسل",
    confirmErase: "ہاں، مٹا دیو",
    backToTop: "اتاں جاؤ",
    apiMissing: "API کی غائب اے (Secrets پینل وچ پاؤ)",
    apiReady: "جیمنی 3.5 تیار اے",
    localMockTitle: "لوکل موک موڈ چالو اے",
    localMockDesc: "جیمنی API نے کم نہیں کیتا۔ اسیں لوکل تفریح چالو کر دتی اے تاں جے تسیں ملوک ملوک کھیڈ سکو!",
    apiErrorLabel: "API Error: 403 Forbidden",
    toastGenSuccess: "کامیابی نال تیار ہو گیا!",
    toastCopied: "کلپ بورڈ تے کاپی ہو گیا!",
    toastShareError: "شیئر نہیں ہو سکیا۔",
    toastHistoryCleared: "ہسٹری صاف ہو گئی!",
    toastFavAdded: "پسندیدہ وچ پا دتا",
    toastFavRemoved: "پسندیدہ توں کڈھ دتا",
    toastDeleted: "ہسٹری توں مٹا دتا"
  },
  roman_punjabi: {
    logoTitle: "TimePass AI Hub",
    logoSub: "AI Hub",
    discoverModules: "Module Labho",
    searchPlaceholder: "Feature labho... (Ctrl+K)",
    categoryFilter: "Category Filter",
    catAll: "Sari Masti",
    catRoast: "Roasts te Latife",
    catGames: "Khedan",
    catStories: "Kahaniyan te Takhleeq",
    catRecommenders: "Sifarishan",
    featuresTitle: "Features",
    noFeatures: "Koi feature nahi labhiya.",
    heroTitle: "Premium AI Masti naal hun",
    heroHighlight: "Boredom khatam",
    heroDesc: "Khabae paasay ton koi vi module chuno, madi jahi detail likho te Gemini AI da jadu vekho!",
    activeFeature: "Chalu Feature",
    noOptions: "Kise hor option di lod nahi! Bas thalle wala button dabao.",
    optionA: "OPTION A",
    optionB: "OPTION B",
    readyDilemma: "Okhi chon tayaar ae",
    genNextDilemma: "Agli Chon Tayaar Karo",
    aiAudit: "AI Zehni Tajziya",
    launchGen: "Masti Shuru Karo",
    genOutput: "AI da Jawab",
    copyTooltip: "Copy Karo",
    shareTooltip: "Share Karo",
    downloadTooltip: "Download Karo",
    question: "SAWAL",
    of: "DA",
    score: "SCORE",
    explanation: "WAZAHAT",
    nextQuestion: "Agla Sawal",
    viewScore: "Score Vekho",
    quizCompleted: "Quiz Khatam Ho Gaya!",
    quizRating: "Tuhada AI Zehnat Level",
    tryAnotherQuiz: "Ikk Hor Quiz Khedo",
    difficulty: "OKHA LEVEL",
    theMission: "MISSION",
    whyFun: "Maza kyu ayega:",
    believability: "Yaqeen-dehani:",
    unleashedPower: "AI Taqat",
    signatureMove: "Khaas Chal",
    criticalDrawback: "Waddi Kamzori",
    mundaneUtility: "Aam Zindagi da Istemaal",
    historyArchive: "Purana Record",
    showFavs: "Sirf Pasandida",
    clearArchive: "Record Saaf Karo",
    retrieveResult: "Result Wapas Liyaoo",
    historyEmpty: "Tuhada saara record te latifay aithe labhan ge.",
    clearConfirmTitle: "Kya saara record mita dain?",
    clearConfirmDesc: "Eh tuhada saara purana record hamesha layi mita devega. Eh wapas nahi aa sakda.",
    cancel: "Cancel",
    confirmErase: "Haan, Mita Deo",
    backToTop: "Utte Jao",
    apiMissing: "API Key Missing Ae (Secrets panel vich pao)",
    apiReady: "Gemini 3.5 Tayaar Ae",
    localMockTitle: "Local Mock Mode Chalu Ae",
    localMockDesc: "Gemini API ne 403 error ditta ae. Assi local data active kar ditta ae taake tusi maza lai sako!",
    apiErrorLabel: "API Error: 403 Forbidden",
    toastGenSuccess: "Kamyabi naal tayaar ho gaya!",
    toastCopied: "Clipboard te copy ho gaya!",
    toastShareError: "Share nahi ho sakya.",
    toastHistoryCleared: "History saaf ho gayi!",
    toastFavAdded: "Pasandida vich paa ditta",
    toastFavRemoved: "Pasandida ton kadd ditta",
    toastDeleted: "History ton mita ditta"
  }
};

export const FEATURE_TRANSLATIONS: Record<Language, Record<string, { title: string; description: string; fields?: Record<string, { label: string; placeholder?: string; options?: Record<string, string> }> }>> = {
  en: {
    roast: {
      title: "Roast Me",
      description: "Get a humorously sharp burn or a light-hearted roast based on your details.",
      fields: {
        target: { label: "Who/What are we roasting?", placeholder: "e.g., A developer who drinks 6 cups of coffee but writes buggy code..." },
        level: {
          label: "Roast Savage Meter",
          options: {
            soft: "Soft & Playful",
            savage: "Savage Burn",
            ultimate: "Ultimate Annihilation (Friendly)"
          }
        }
      }
    },
    joke: {
      title: "Joke Generator",
      description: "Generate instant funny jokes matching your chosen flavor.",
      fields: {
        type: {
          label: "Select Joke Genre",
          options: {
            dad: "Classic Dad Jokes",
            dark: "Safe & Light Dark Humor",
            nerd: "Nerd & Tech Jokes",
            pun: "Witty Pun Jokes"
          }
        }
      }
    },
    "wyr-gen": {
      title: "Would You Rather",
      description: "Generate unique, absurd dilemmas and analyze what your choice says about you."
    },
    story: {
      title: "Story Generator",
      description: "Co-author an original story from a topic or 3 random words with customizable modes.",
      fields: {
        topicOrWords: { label: "Story Topic or 3 Random Words", placeholder: "e.g., astronaut, banana, time loop" },
        mode: {
          label: "Story Vibe / Genre",
          options: {
            funny: "Funny & Absurd",
            adventure: "Thrilling Adventure",
            "sci-fi": "Futuristic Sci-Fi",
            fantasy: "Mythical Fantasy",
            horror: "Spooky Horror",
            mystery: "Mind-bending Mystery"
          }
        },
        length: {
          label: "Story Size",
          options: {
            short: "Short Snapshot (~150 words)",
            medium: "Medium Journey (~300 words)",
            long: "Epic Saga (~500 words)"
          }
        }
      }
    },
    "truth-or-dare": {
      title: "Truth or Dare",
      description: "Generate exciting, safe Truth or Dare prompts for parties or solo fun.",
      fields: {
        type: {
          label: "Select Action",
          options: {
            random: "Random (Surprise Me)",
            truth: "Truth Question",
            dare: "Dare Challenge"
          }
        },
        difficulty: {
          label: "Vibe / Difficulty",
          options: {
            easy: "Easy & Chill",
            medium: "Medium & Playful",
            hard: "Hard & Adventurous",
            party: "Wild Party Vibe"
          }
        }
      }
    },
    pickup: {
      title: "Pickup Line Forge",
      description: "Generate absolute master-classes of pickup lines.",
      fields: {
        category: {
          label: "Vibe Selector",
          options: {
            funny: "Witty & Funny",
            romantic: "Romantic & Sweet",
            cheesy: "Ultra Cheesy",
            cringe: "Unapologetically Cringe",
            geeky: "Geeky & Science Lines"
          }
        }
      }
    },
    movie: {
      title: "Movie Matcher",
      description: "Describe your mood and get 5 perfect cinema recommendations.",
      fields: {
        mood: { label: "What is your current mood/vibe?", placeholder: "e.g., rainy day laziness, craving high-octane action, cozy romance" }
      }
    },
    song: {
      title: "Vibe Tuner (Songs)",
      description: "Get 5 personalized tracks that match your exact emotional frequency.",
      fields: {
        mood: { label: "What emotional state or rhythm are you craving?", placeholder: "e.g., late night synthwave drive, high-energy gym, cozy morning" }
      }
    },
    quiz: {
      title: "AI Quiz Master",
      description: "Generate custom interactive trivia on any topic with instant scores.",
      fields: {
        topic: { label: "Quiz Topic or Franchise", placeholder: "e.g., Marvel, 90s Gaming, Weird Space Science" }
      }
    },
    challenge: {
      title: "Boredom Buster",
      description: "Escape mundane reality with a safe, absurd mini-quest to complete right now.",
      fields: {
        mode: {
          label: "Challenge Location/Style",
          options: {
            solo: "Solo & Stealthy",
            friends: "With Friends (Group)",
            indoor: "Comfy Indoors",
            outdoor: "Fresh Air Outdoors"
          }
        }
      }
    },
    caption: {
      title: "Caption Generator",
      description: "Transform photo descriptions into highly copyable captions.",
      fields: {
        context: { label: "What is happening in the photo or post?", placeholder: "e.g., hiking summit sunrise with my cute puppy" },
        platform: {
          label: "Target Platform",
          options: {
            instagram: "Instagram Aesthetics",
            facebook: "Facebook Engaging",
            whatsapp: "WhatsApp Status Accent",
            twitter: "Twitter/X Sarcastic & Punchy"
          }
        }
      }
    },
    nickname: {
      title: "Nickname Forge",
      description: "Produce uniquely personal, hilarious, or legendary nicknames.",
      fields: {
        name: { label: "Your Name", placeholder: "e.g., Alex, Sarah" },
        hobby: { label: "Your Core Hobby or Obsession", placeholder: "e.g., gaming, eating spicy wings, oversleeping" },
        personality: { label: "Your Personality in 3 Words", placeholder: "e.g., chaotic, lazy, witty" }
      }
    },
    superpower: {
      title: "Superpower Origin",
      description: "Forge a completely original superpower with a hilarious drawback.",
      fields: {
        theme: { label: "The core theme of your origin", placeholder: "e.g., pizza, procrastination, WiFi signals" }
      }
    },
    excuse: {
      title: "Alibi & Excuse Smith",
      description: "Craft flawlessly creative excuses to survive any missed commitment.",
      fields: {
        situation: { label: "What are you escaping or explaining?", placeholder: "e.g., being late to work because you saved a squirrel" },
        category: {
          label: "Context / Recipient",
          options: {
            office: "Office & Employers",
            school: "School & Teachers",
            friends: "Friends & Outings",
            family: "Family & Spouses"
          }
        }
      }
    }
  },
  roman_urdu: {
    roast: {
      title: "Roast Karein",
      description: "Apne dosto ya khud ko mazedaar aur teekhi batein sunayein.",
      fields: {
        target: { label: "Kise roast karna hai?", placeholder: "Maslan, wo dost jo subah dair se uthta hai par khud ko jaldi ka kehta hai..." },
        level: {
          label: "Roast Savage Meter",
          options: {
            soft: "Halka aur Mazaqia",
            savage: "Khaas Teekha",
            ultimate: "Khana Kharab (Dostana)"
          }
        }
      }
    },
    joke: {
      title: "Latifa Generator",
      description: "Fori mazaq aur latifay suniye jo dil khush kardein.",
      fields: {
        type: {
          label: "Latifay ki Type chunain",
          options: {
            dad: "Khandani Dad Jokes",
            dark: "Halka Phulka Dark Humor",
            nerd: "Tech aur Nerd Jokes",
            pun: "Lafzon ki Jugat"
          }
        }
      }
    },
    "wyr-gen": {
      title: "Would You Rather (Mushkil Chon)",
      description: "Aise ajeeb o ghareeb options jin mein se chunna namumkin ho jaye!"
    },
    story: {
      title: "Kahani Smith",
      description: "Topic ya 3 lafzo se dhasu aur dilchasp kahani tayyar karein.",
      fields: {
        topicOrWords: { label: "Topic ya 3 ajeeb lafz", placeholder: "Maslan, astronaut, kela, time loop" },
        mode: {
          label: "Kahani ka Mizaj",
          options: {
            funny: "Mazaqia aur Shokh",
            adventure: "Dhamakedar Adventure",
            "sci-fi": "Sainsi Afsana (Sci-Fi)",
            fantasy: "Khayali Jadugari",
            horror: "Draoni / Bhoot Bangla",
            mystery: "Suraqi / Raaz-bhari"
          }
        },
        length: {
          label: "Kahani ka Size",
          options: {
            short: "Choti Kahani (~150 lafz)",
            medium: "Darmiyani Kahani (~300 lafz)",
            long: "Bari Daastan (~500 lafz)"
          }
        }
      }
    },
    "truth-or-dare": {
      title: "Sach ya Himmat",
      description: "Dosto ki mehfil ke liye mazedaar Truth or Dare sawalat.",
      fields: {
        type: {
          label: "Action chunain",
          options: {
            random: "Kuch bhi (Surprise Me)",
            truth: "Sacha Sawal (Truth)",
            dare: "Khaufnak Himmat (Dare)"
          }
        },
        difficulty: {
          label: "Mizaj / Level",
          options: {
            easy: "Aasan aur Halka",
            medium: "Darmiyana aur Shokh",
            hard: "Mushkil aur Adventurous",
            party: "Mehfil ka Toofan"
          }
        }
      }
    },
    pickup: {
      title: "Pickup Lines Maker",
      description: "Aise lajawab tareeqe jo baat shuru karne mein madad karein.",
      fields: {
        category: {
          label: "Line ki Type",
          options: {
            funny: "Witty aur Mazaqia",
            romantic: "Pyar Bhari aur Meethi",
            cheesy: "Ultra Cheesy / Makhkhan",
            cringe: "Cringe se Bharpoor",
            geeky: "Science aur Geeky"
          }
        }
      }
    },
    movie: {
      title: "Movie Matcher",
      description: "Apne mood ke mutabiq 5 behtareen movies ki recommendations lein.",
      fields: {
        mood: { label: "Aap ka mood ya vibe kaisi hai?", placeholder: "Maslan, sardi ki dopahar ki susti, action movie ka shauq, purani yadein" }
      }
    },
    song: {
      title: "Song Tuner",
      description: "Apni zehni halat ke mutabiq 5 fit gaane sifarish karwaye.",
      fields: {
        mood: { label: "Aap ko is waqt kis qism ka music pasand hai?", placeholder: "Maslan, late night drive ke gaane, gym ka josh, suhana savera" }
      }
    },
    quiz: {
      title: "Zehni Azmaish Quiz",
      description: "Kisi bhi topic par 5 sawal ka dilchasp quiz khelein.",
      fields: {
        topic: { label: "Quiz ka Topic", placeholder: "Maslan, Marvel Movies, Retro Gaming, Space Science" }
      }
    },
    challenge: {
      title: "Boriyat Buster",
      description: "Zindagi ki aam susti door karne ke liye ek ajeeb o ghareeb chota challenge.",
      fields: {
        mode: {
          label: "Challenge Kahan Karna Hai?",
          options: {
            solo: "Akele aur Chupke Se",
            friends: "Doston Ke Saath",
            indoor: "Ghar Ke Andar",
            outdoor: "Ghar Se Bahar"
          }
        }
      }
    },
    caption: {
      title: "Dhasu Captions",
      description: "Apni tasveer ya post ke liye copyable aur zabardast captions banayein.",
      fields: {
        context: { label: "Tasveer mein kya chal raha hai?", placeholder: "Maslan, pahar ke upar puppy ke sath sunrise..." },
        platform: {
          label: "Kaunsa Platform?",
          options: {
            instagram: "Instagram Aesthetics",
            facebook: "Facebook Engaging",
            whatsapp: "WhatsApp Status Accent",
            twitter: "Twitter/X Sarcastic & Punchy"
          }
        }
      }
    },
    nickname: {
      title: "Nickname Factory",
      description: "Apne liye ya dosto ke liye mazaqia aur legend nicknames banayein.",
      fields: {
        name: { label: "Aap ka Naam", placeholder: "e.g., Bilal, Zainab" },
        hobby: { label: "Aap ka Shoq", placeholder: "e.g., mobile chalana, spicy wings khana, soye rehna" },
        personality: { label: "Aap ki Shakhsiyat 3 lafzo mein", placeholder: "e.g., sust, hoshiyar, dildar" }
      }
    },
    superpower: {
      title: "Anokhi Superpower",
      description: "Apni aik ajeeb o ghareeb superpower banayein jis ka nalaeq side effect ho.",
      fields: {
        theme: { label: "Superpower ka Theme kya ho?", placeholder: "e.g., pizza, kamchori, WiFi signals, neend" }
      }
    },
    excuse: {
      title: "Bahana Smith",
      description: "Kisi bhi kaam ya ghalti se bachne ke liye lajawab mazaqia bahana.",
      fields: {
        situation: { label: "Kis baat se bachna hai?", placeholder: "e.g., daftar dair se aana kyunke raaste mein billi mil gayi thi" },
        category: {
          label: "Kise bahana lagana hai?",
          options: {
            office: "Boss aur Daftar",
            school: "School aur Teacher",
            friends: "Dost aur Hangout",
            family: "Ghar wale aur Biwi"
          }
        }
      }
    }
  },
  punjabi_shahmukhi: {
    roast: {
      title: "روسٹ می (تیز بھنڈ)",
      description: "اپنے بارے وچ یا کسے دوست لئی اک تیز تے چٹخارے دار مضحکہ خیز جھاڑ پاؤ۔",
      fields: {
        target: { label: "کس دی مت مارنی اے؟", placeholder: "جیویں: اوہ پروگرامر جیہڑا چائے پی کے وی کوڈ وچ بگز چھڈدا اے..." },
        level: {
          label: "روسٹ دا لیول",
          options: {
            soft: "ہلکی پھلکی جگت",
            savage: "سخت بے عزتی",
            ultimate: "ککھ نہ چھڈو (دستانہ)"
          }
        }
      }
    },
    joke: {
      title: "لطیفہ مشین",
      description: "فوری تے ہلا دینے والے ہنس مکھ لطیفے سنو۔",
      fields: {
        type: {
          label: "لطیفے دا رنگ چنو",
          options: {
            dad: "کلاسک ابے والے لطیفے",
            dark: "ہلکا پھلکا ڈارک مزاح",
            nerd: "ٹیک تے کمپیوٹر لطیفے",
            pun: "لفظی جگتاں"
          }
        }
      }
    },
    "wyr-gen": {
      title: "would you rather (کھیڈ)",
      description: "دو اوکھے تے مضحکہ خیز فیصلے جنہاں وچوں چون کرنا مت مار دیندا اے!"
    },
    story: {
      title: "کہانی کار",
      description: "اک دلچسپ تے انوکھی کہانی بناؤ کسے وی موضوع یا ۳ لفظاں توں۔",
      fields: {
        topicOrWords: { label: "کہانی دا موضوع یا ۳ لفظ", placeholder: "جیویں: خلائی مخلوق، کیلا، ٹائم لوپ" },
        mode: {
          label: "کہانی دا رنگ",
          options: {
            funny: "ہنس مکھ تے شریر",
            adventure: "خطرناک مہم جوئی",
            "sci-fi": "خلائی سائنس فکشن",
            fantasy: "جادوئی کہانی",
            horror: "ڈرونی کہانی",
            mystery: "پراسرار کہانی"
          }
        },
        length: {
          label: "کہانی دا ناپ",
          options: {
            short: "نکی کہانی (~150 لفظ)",
            medium: "درمیانی کہانی (~300 لفظ)",
            long: "وڈی کہانی (~500 لفظ)"
          }
        }
      }
    },
    "truth-or-dare": {
      title: "سچ کہ ہمت (کھیڈ)",
      description: "بیٹھکاں تے محفلاں لئی مزیدار سچ تے ہمت والے ٹاسک۔",
      fields: {
        type: {
          label: "ایکشن چنو",
          options: {
            random: "جو مرضی (Surprise Me)",
            truth: "سچائی دا سوال (Truth)",
            dare: "ہمت دا چیلنج (Dare)"
          }
        },
        difficulty: {
          label: "اوکھا لیول",
          options: {
            easy: "سوکھا تے ٹھنڈا",
            medium: "درمیانا تے شریر",
            hard: "اوکھا تے مہم جوئی والا",
            party: "میلے دی جان"
          }
        }
      }
    },
    pickup: {
      title: "پک اپ لائناں",
      description: "گل بات شروع کرن لئی مزیدار تے چٹخارے دار فقرے۔",
      fields: {
        category: {
          label: "گل بات دا رنگ",
          options: {
            funny: "ہشیار تے مضحکہ خیز",
            romantic: "پیار بھری تے مٹھی",
            cheesy: "مکھن ملائی",
            cringe: "سخت کرنج",
            geeky: "سائنس تے کمپیوٹر"
          }
        }
      }
    },
    movie: {
      title: "فلم میچر",
      description: "اپنے مزاج دے مطابق ۵ بہترین فلماں دیاں سفارشاں پاؤ۔",
      fields: {
        mood: { label: "تواڈا ہن کیسا موڈ اے؟", placeholder: "جیویں: بارش دا دن تے سستی، زبردست ایکشن فلم، پرانی یاداں" }
      }
    },
    song: {
      title: "گیت ٹیونر",
      description: "تواڈے دل دی حالت لئی ۵ جادوئی گانے لبھو۔",
      fields: {
        mood: { label: "تواڈا دل کیہڑا میوزک سننا چاہندا اے؟", placeholder: "جیویں: رات دی ڈرائیو لئی گانے، جم دا جوش، مٹھی صبح" }
      }
    },
    quiz: {
      title: "عقل دا امتحان (کوئز)",
      description: "کسے وی ٹاپک تے ۵ سوالاں دا دلچسپ کوئز کھیلو۔",
      fields: {
        topic: { label: "کوئز دا موضوع", placeholder: "جیویں: مارول فلماں، پرانیاں ویڈیو گیمز، خلائی سائنس" }
      }
    },
    challenge: {
      title: "بیزاری دور کرو",
      description: "سستی دور کرن لئی اک مزیدار تے انوکھا مضحکہ خیز مشن۔",
      fields: {
        mode: {
          label: "مشن کتھے کرنا اے؟",
          options: {
            solo: "اکیلے تے چوری چوری",
            friends: "سجناں دے نال",
            indoor: "گھر دے اندر",
            outdoor: "باہر کھلی ہوا وچ"
          }
        }
      }
    },
    caption: {
      title: "کیپشن میکر",
      description: "تصویراں لئی سوشل میڈیا تے پاؤن والے مزیدار کیپشن لکھو۔",
      fields: {
        context: { label: "تصویر وچ کیہ ہو رہا اے؟", placeholder: "جیویں: پہاڑ تے کتے نال صبح دا چُڑھدا سورج..." },
        platform: {
          label: "کہڑے سوشل میڈیا لئی؟",
          options: {
            instagram: "Instagram Aesthetics",
            facebook: "Facebook Engaging",
            whatsapp: "WhatsApp Status Accent",
            twitter: "Twitter/X Sarcastic & Punchy"
          }
        }
      }
    },
    nickname: {
      title: "لقب (نک نیم) فیکٹری",
      description: "اپنے یا یاراں لئی مضحکہ خیز لقب تیار کرو۔",
      fields: {
        name: { label: "تواڈا ناں", placeholder: "جیویں: بلال، زینب" },
        hobby: { label: "تواڈا خاص شوق", placeholder: "جیویں: گیم کھیڈنا، تکھے ونگز کھانا، ستے رہنا" },
        personality: { label: "شخصیت ۳ لفظاں وچ", placeholder: "جیویں: سست، چالاک، شوخ" }
      }
    },
    superpower: {
      title: "عجیب سپر پاور",
      description: "اک نویں سپر پاور تے نال ہی اوہدا مضحکہ خیز نقصان تیار کرو۔",
      fields: {
        theme: { label: "سپر پاور دا موضوع", placeholder: "جیویں: پیزا، سخت سستی، وائی فائی سگنل" }
      }
    },
    excuse: {
      title: "بہانہ میکر",
      description: "کسے اوکھے کام توں بھجن لئی نہایت ہی شاندار تے مضحکہ خیز بہانے۔",
      fields: {
        situation: { label: "کیہڑی گل توں کھسکنا اے؟", placeholder: "جیویں: دفتر دیر نال آنا کیونکہ راہ وچ نیولا مل گیا سی" },
        category: {
          label: "بہانہ کنوں لانا اے؟",
          options: {
            office: "آفس تے باس",
            school: "سکول تے ٹیچر",
            friends: "سجن بیلی",
            family: "گھر والے تے بیگم"
          }
        }
      }
    }
  },
  roman_punjabi: {
    roast: {
      title: "Roast Me",
      description: "Apne baaray vich ya kise dost layi ikk tez te mazaqia jhadd pao.",
      fields: {
        target: { label: "Kis di matt marni ae?", placeholder: "Jivein: Oh programmer jehda 6 cup chah pee k vi baddan wala code likhda ae..." },
        level: {
          label: "Roast da Level",
          options: {
            soft: "Halki Phulki Jugat",
            savage: "Sakhth Be-izzati",
            ultimate: "Kakh na Chaddo (Dostana)"
          }
        }
      }
    },
    joke: {
      title: "Latifa Machine",
      description: "Fauri te hassa den wale hassmukh latifay suno.",
      fields: {
        type: {
          label: "Latifay da Rang Chuno",
          options: {
            dad: "Classic Abba de Latifay",
            dark: "Halka Phulka Dark Mazah",
            nerd: "Tech te Computer Latifay",
            pun: "Lafzi Jugtan"
          }
        }
      }
    },
    "wyr-gen": {
      title: "Would You Rather (Okhi Chon)",
      description: "Do okhae te mazaqia faislay jina vicho chon karna matt maar dinda ae!"
    },
    story: {
      title: "Kahani Smith",
      description: "Ikk dilchasp te anokhi kahani banao kise vi topic ya 3 lafzan ton.",
      fields: {
        topicOrWords: { label: "Kahani da Topic ya 3 Lafz", placeholder: "Jivein: astronaut, kela, time loop" },
        mode: {
          label: "Kahani da Rang",
          options: {
            funny: "Hassmukh te Shokh",
            adventure: "Khatarnak Adventure",
            "sci-fi": "Sci-Fi Kahani",
            fantasy: "Khayali Jadugari",
            horror: "Draoni / Bhoot Bangla",
            mystery: "Raaz-bhari Kahani"
          }
        },
        length: {
          label: "Kahani da Size",
          options: {
            short: "Niki Kahani (~150 lafz)",
            medium: "Darmiyani Kahani (~300 lafz)",
            long: "Waddi Kahani (~500 lafz)"
          }
        }
      }
    },
    "truth-or-dare": {
      title: "Sach Ya Himmat",
      description: "Baithkan te mehfilan layi mazedaar sach te himmat wale tasks.",
      fields: {
        type: {
          label: "Action Chuno",
          options: {
            random: "Jo Marzi (Surprise Me)",
            truth: "Sachai Da Sawal (Truth)",
            dare: "Himmat Da Challenge (Dare)"
          }
        },
        difficulty: {
          label: "Okha Level",
          options: {
            easy: "Sokha te Thanda",
            medium: "Darmiyana te Shokh",
            hard: "Okha te Adventurous",
            party: "Mele di Jaan"
          }
        }
      }
    },
    pickup: {
      title: "Pickup Lines Maker",
      description: "Gal baat shuru karan layi mazedaar te mithiye fikre.",
      fields: {
        category: {
          label: "Gal baat da Rang",
          options: {
            funny: "Witty te Hassmukh",
            romantic: "Pyar Bhari te Mithi",
            cheesy: "Makhan Malai",
            cringe: "Sakhth Cringe",
            geeky: "Science te Computer"
          }
        }
      }
    },
    movie: {
      title: "Movie Matcher",
      description: "Apne mood de mutabiq 5 behtareen filman diyan sifarishan pao.",
      fields: {
        mood: { label: "Tuhada hun kaisa mood ae?", placeholder: "Jivein: baarish da din te sasti, zabardast action film, puraniyan yaadan" }
      }
    },
    song: {
      title: "Geet Tuner",
      description: "Tuhade dil di halat layi 5 jaduai gaane labho.",
      fields: {
        mood: { label: "Tuhada dil kehda music sunna chaunda ae?", placeholder: "Jivein: raat di drive de gaane, gym da josh, mithi saver" }
      }
    },
    quiz: {
      title: "Aqal da Imtihan (Quiz)",
      description: "Kise vi topic te 5 sawalan da dilchasp quiz khedo.",
      fields: {
        topic: { label: "Quiz da Topic", placeholder: "Jivein: Marvel Cinematic, Puraniyan Video Games, Space Science" }
      }
    },
    challenge: {
      title: "Boredom Buster",
      description: "Sasti door karan layi ikk mazedaar te anokha mazaqia mission.",
      fields: {
        mode: {
          label: "Mission kithe karna ae?",
          options: {
            solo: "Akele te Chori Chori",
            friends: "Sajjan Beli de Naal",
            indoor: "Ghar de Andar",
            outdoor: "Bahar Khulli Hawa Vich"
          }
        }
      }
    },
    caption: {
      title: "Caption Generator",
      description: "Tasveeran layi social media te paon wale mazedaar caption likho.",
      fields: {
        context: { label: "Tasveer vich ki ho reha ae?", placeholder: "Jivein: pahad te kutte naal saver da chadhda suraj..." },
        platform: {
          label: "Kehde Social Media Layi?",
          options: {
            instagram: "Instagram Aesthetics",
            facebook: "Facebook Engaging",
            whatsapp: "WhatsApp Status Accent",
            twitter: "Twitter/X Sarcastic & Punchy"
          }
        }
      }
    },
    nickname: {
      title: "Nickname Forge",
      description: "Apne ya yaaran layi mazaqia laqab tayaar karo.",
      fields: {
        name: { label: "Tuhada Naam", placeholder: "Jivein: Bilal, Zainab" },
        hobby: { label: "Tuhada Khaas Shauq", placeholder: "Jivein: game khedna, spicy wings khana, sutte rehna" },
        personality: { label: "Shakhsiyat 3 lafzan vich", placeholder: "Jivein: sust, chalaak, shokh" }
      }
    },
    superpower: {
      title: "Anokhi Superpower",
      description: "Ikk navi superpower te naal hi ohda mazaqia nuksaan tayaar karo.",
      fields: {
        theme: { label: "Superpower da Topic", placeholder: "Jivein: pizza, kamchori, WiFi signals, neend" }
      }
    },
    excuse: {
      title: "Bahana Smith",
      description: "Kise okhe kaam ton bhajan layi nihayat hi shandaar te mazaqia bahane.",
      fields: {
        situation: { label: "Kehdi gal ton khaskna ae?", placeholder: "Jivein: daftar dair naal aana kyunki raah vich billi mil gayi si" },
        category: {
          label: "Bahana kinu laana ae?",
          options: {
            office: "Office te Boss",
            school: "School te Teacher",
            friends: "Sajjan Beli",
            family: "Ghar wale te Beegum"
          }
        }
      }
    }
  }
};
