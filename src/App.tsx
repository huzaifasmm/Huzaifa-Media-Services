/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import {
  Flame,
  Laugh,
  Split,
  BookOpen,
  HelpCircle,
  Heart,
  Clapperboard,
  Music,
  BrainCircuit,
  Dices,
  Sparkles,
  User,
  ShieldAlert,
  Briefcase,
  Search,
  History,
  Bookmark,
  BookmarkCheck,
  Trash2,
  Copy,
  Share2,
  Download,
  Check,
  ChevronUp,
  X,
  Menu,
  Sparkle,
  ArrowRight,
  Info,
  RefreshCw,
  AlertCircle
} from "lucide-react";
import { FeatureItem, HistoryItem, ToastMessage } from "./types";
import { Language, LANGUAGES, UI_TRANSLATIONS, FEATURE_TRANSLATIONS } from "./translations";

// Icon lookup map to support dynamic Lucide React icons
const ICON_MAP: Record<string, any> = {
  Flame,
  Laugh,
  Split,
  BookOpen,
  HelpCircle,
  Heart,
  Clapperboard,
  Music,
  BrainCircuit,
  Dices,
  Sparkles,
  User,
  ShieldAlert,
  Briefcase
};

// Complete list of the 14 Gemini-powered entertainment features
const FEATURES: FeatureItem[] = [
  {
    id: "roast",
    title: "Roast Me",
    description: "Get a humorously sharp burn or a light-hearted roast based on your details.",
    category: "Roasts & Jokes",
    iconName: "Flame",
    badge: "Hot",
    fields: [
      { key: "target", label: "Who/What are we roasting?", type: "text", placeholder: "e.g., A developer who drinks 6 cups of coffee but writes buggy code...", defaultValue: "" },
      {
        key: "level",
        label: "Roast Savage Meter",
        type: "select",
        defaultValue: "soft",
        options: [
          { value: "soft", label: "Soft & Playful" },
          { value: "savage", label: "Savage Burn" },
          { value: "ultimate", label: "Ultimate Annihilation (Friendly)" }
        ]
      }
    ]
  },
  {
    id: "joke",
    title: "Joke Generator",
    description: "Generate instant funny jokes matching your chosen flavor.",
    category: "Roasts & Jokes",
    iconName: "Laugh",
    fields: [
      {
        key: "type",
        label: "Select Joke Genre",
        type: "select",
        defaultValue: "dad",
        options: [
          { value: "dad", label: "Classic Dad Jokes" },
          { value: "dark", label: "Safe & Light Dark Humor" },
          { value: "nerd", label: "Nerd & Tech Jokes" },
          { value: "pun", label: "Witty Pun Jokes" }
        ]
      }
    ]
  },
  {
    id: "wyr-gen",
    title: "Would You Rather",
    description: "Generate unique, absurd dilemmas and analyze what your choice says about you.",
    category: "Interactive Games",
    iconName: "Split",
    badge: "Popular",
    fields: []
  },
  {
    id: "story",
    title: "Story Generator",
    description: "Co-author an original story from a topic or 3 random words with customizable modes.",
    category: "Stories & Creative",
    iconName: "BookOpen",
    fields: [
      { key: "topicOrWords", label: "Story Topic or 3 Random Words", type: "text", placeholder: "e.g., astronaut, banana, time loop", defaultValue: "" },
      {
        key: "mode",
        label: "Story Vibe / Genre",
        type: "select",
        defaultValue: "funny",
        options: [
          { value: "funny", label: "Funny & Absurd" },
          { value: "adventure", label: "Thrilling Adventure" },
          { value: "sci-fi", label: "Futuristic Sci-Fi" },
          { value: "fantasy", label: "Mythical Fantasy" },
          { value: "horror", label: "Spooky Horror" },
          { value: "mystery", label: "Mind-bending Mystery" }
        ]
      },
      {
        key: "length",
        label: "Story Size",
        type: "select",
        defaultValue: "short",
        options: [
          { value: "short", label: "Short Snapshot (~150 words)" },
          { value: "medium", label: "Medium Journey (~300 words)" },
          { value: "long", label: "Epic Saga (~500 words)" }
        ]
      }
    ]
  },
  {
    id: "truth-or-dare",
    title: "Truth or Dare",
    description: "Generate exciting, safe Truth or Dare prompts for parties or solo fun.",
    category: "Interactive Games",
    iconName: "HelpCircle",
    fields: [
      {
        key: "type",
        label: "Select Action",
        type: "select",
        defaultValue: "random",
        options: [
          { value: "random", label: "Random (Surprise Me)" },
          { value: "truth", label: "Truth Question" },
          { value: "dare", label: "Dare Challenge" }
        ]
      },
      {
        key: "difficulty",
        label: "Vibe / Difficulty",
        type: "select",
        defaultValue: "medium",
        options: [
          { value: "easy", label: "Easy & Chill" },
          { value: "medium", label: "Medium & Playful" },
          { value: "hard", label: "Hard & Adventurous" },
          { value: "party", label: "Wild Party Vibe" }
        ]
      }
    ]
  },
  {
    id: "pickup",
    title: "Pickup Line Forge",
    description: "Generate absolute master-classes of pickup lines.",
    category: "Stories & Creative",
    iconName: "Heart",
    fields: [
      {
        key: "category",
        label: "Vibe Selector",
        type: "select",
        defaultValue: "funny",
        options: [
          { value: "funny", label: "Witty & Funny" },
          { value: "romantic", label: "Romantic & Sweet" },
          { value: "cheesy", label: "Ultra Cheesy" },
          { value: "cringe", label: "Unapologetically Cringe" },
          { value: "geeky", label: "Geeky & Science Lines" }
        ]
      }
    ]
  },
  {
    id: "movie",
    title: "Movie Matcher",
    description: "Describe your mood and get 5 perfect cinema recommendations.",
    category: "Entertainment Recommenders",
    iconName: "Clapperboard",
    fields: [
      { key: "mood", label: "What is your current mood/vibe?", type: "text", placeholder: "e.g., rainy day laziness, craving high-octane action, cozy nostalgic romance", defaultValue: "" }
    ]
  },
  {
    id: "song",
    title: "Vibe Tuner (Songs)",
    description: "Get 5 personalized tracks that match your exact emotional frequency.",
    category: "Entertainment Recommenders",
    iconName: "Music",
    fields: [
      { key: "mood", label: "What emotional state or rhythm are you craving?", type: "text", placeholder: "e.g., late night synthwave drive, high-energy gym motivation, cozy acoustic morning", defaultValue: "" }
    ]
  },
  {
    id: "quiz",
    title: "AI Quiz Master",
    description: "Generate custom interactive trivia on any topic with instant scores.",
    category: "Interactive Games",
    iconName: "BrainCircuit",
    badge: "Interactive",
    fields: [
      { key: "topic", label: "Quiz Topic or Franchise", type: "text", placeholder: "e.g., Marvel Cinematic Universe, 90s Retro Gaming, Weird Space Science", defaultValue: "General Trivia" }
    ]
  },
  {
    id: "challenge",
    title: "Boredom Buster",
    description: "Escape mundane reality with a safe, absurd mini-quest to complete right now.",
    category: "Interactive Games",
    iconName: "Dices",
    fields: [
      {
        key: "mode",
        label: "Challenge Location/Style",
        type: "select",
        defaultValue: "solo",
        options: [
          { value: "solo", label: "Solo & Stealthy" },
          { value: "friends", label: "With Friends (Group)" },
          { value: "indoor", label: "Comfy Indoors" },
          { value: "outdoor", label: "Fresh Air Outdoors" }
        ]
      }
    ]
  },
  {
    id: "caption",
    title: "Caption Generator",
    description: "Transform photo descriptions into highly copyable captions.",
    category: "Stories & Creative",
    iconName: "Sparkles",
    fields: [
      { key: "context", label: "What is happening in the photo or post?", type: "text", placeholder: "e.g., hiking summit sunrise with my cute puppy", defaultValue: "" },
      {
        key: "platform",
        label: "Target Platform",
        type: "select",
        defaultValue: "instagram",
        options: [
          { value: "instagram", label: "Instagram Aesthetics" },
          { value: "facebook", label: "Facebook Engaging" },
          { value: "whatsapp", label: "WhatsApp Status Accent" },
          { value: "twitter", label: "Twitter/X Sarcastic & Punchy" }
        ]
      }
    ]
  },
  {
    id: "nickname",
    title: "Nickname Forge",
    description: "Produce uniquely personal, hilarious, or legendary nicknames.",
    category: "Stories & Creative",
    iconName: "User",
    fields: [
      { key: "name", label: "Your Name", type: "text", placeholder: "e.g., Alex, Sarah", defaultValue: "" },
      { key: "hobby", label: "Your Core Hobby or Obsession", type: "text", placeholder: "e.g., gaming, eating spicy wings, oversleeping", defaultValue: "" },
      { key: "personality", label: "Your Personality in 3 Words", type: "text", placeholder: "e.g., chaotic, lazy, witty", defaultValue: "" }
    ]
  },
  {
    id: "superpower",
    title: "Superpower Origin",
    description: "Forge a completely original superpower with a hilarious drawback.",
    category: "Stories & Creative",
    iconName: "ShieldAlert",
    badge: "Epic",
    fields: [
      { key: "theme", label: "The core theme of your origin", type: "text", placeholder: "e.g., pizza, extreme procrastination, WiFi signals, nap times", defaultValue: "Procrastination" }
    ]
  },
  {
    id: "excuse",
    title: "Alibi & Excuse Smith",
    description: "Craft flawlessly creative excuses to survive any missed commitment.",
    category: "Stories & Creative",
    iconName: "Briefcase",
    fields: [
      { key: "situation", label: "What are you escaping or explaining?", type: "text", placeholder: "e.g., being late to work because you saved a squirrel", defaultValue: "" },
      {
        key: "category",
        label: "Context / Recipient",
        type: "select",
        defaultValue: "office",
        options: [
          { value: "office", label: "Office & Employers" },
          { value: "school", label: "School & Teachers" },
          { value: "friends", label: "Friends & Outings" },
          { value: "family", label: "Family & Spouses" }
        ]
      }
    ]
  }
];

// Robust helper to handle fetches with abort timeout, exponential retries, and strict JSON validation
async function safeFetchJson(url: string, options: RequestInit, timeoutMs = 20000, maxRetries = 2): Promise<any> {
  let attempt = 0;
  while (true) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      const text = await response.text();
      let data: any;
      try {
        data = text ? JSON.parse(text) : {};
      } catch (e) {
        throw new Error(`The server did not return a valid JSON response. Status code: ${response.status}`);
      }

      if (!response.ok) {
        throw new Error(data.error || `Server responded with status ${response.status}`);
      }

      return data;
    } catch (err: any) {
      clearTimeout(timeoutId);
      
      const isTimeout = err.name === "AbortError";
      const errMsg = err.message || "An unknown network error occurred.";

      if (attempt < maxRetries) {
        attempt++;
        const backoff = attempt * 1000;
        console.warn(`Request failed (Attempt ${attempt}/${maxRetries}). Retrying in ${backoff}ms... Error: ${errMsg}`);
        await new Promise(resolve => setTimeout(resolve, backoff));
        continue;
      }

      if (isTimeout) {
        throw new Error("Request timed out. The AI service took too long to respond. Please try again.");
      }
      throw new Error(errMsg);
    }
  }
}

export default function App() {
  // Language Selection State
  const [lang, setLang] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem("timepass_lang");
      return (stored as Language) || "en";
    } catch {
      return "en";
    }
  });

  // Synchronize language selection to local storage
  useEffect(() => {
    localStorage.setItem("timepass_lang", lang);
  }, [lang]);

  // Translate helper function
  const t = (key: string): string => {
    return UI_TRANSLATIONS[lang]?.[key] || UI_TRANSLATIONS["en"]?.[key] || key;
  };

  // Localized features list based on the active language
  const getLocalizedFeatureList = (): FeatureItem[] => {
    return FEATURES.map(feat => {
      const trans = FEATURE_TRANSLATIONS[lang]?.[feat.id];
      if (!trans) return feat;
      return {
        ...feat,
        title: trans.title || feat.title,
        description: trans.description || feat.description,
        fields: feat.fields.map(f => {
          const fieldTrans = trans.fields?.[f.key];
          if (!fieldTrans) return f;
          return {
            ...f,
            label: fieldTrans.label || f.label,
            placeholder: fieldTrans.placeholder !== undefined ? fieldTrans.placeholder : f.placeholder,
            options: f.options?.map(opt => {
              const optLabelTrans = fieldTrans.options?.[opt.value];
              return {
                ...opt,
                label: optLabelTrans || opt.label
              };
            })
          };
        })
      };
    });
  };

  const localizedFeatures = getLocalizedFeatureList();

  // Navigation & Categorization States
  const [activeFeatureId, setActiveFeatureId] = useState<string>("roast");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);

  // Form State dictionary: featureId -> { fieldKey -> value }
  const [formInputs, setFormInputs] = useState<Record<string, Record<string, string>>>(() => {
    const initial: Record<string, Record<string, string>> = {};
    FEATURES.forEach(feat => {
      initial[feat.id] = {};
      feat.fields.forEach(field => {
        initial[feat.id][field.key] = field.defaultValue || "";
      });
    });
    return initial;
  });

  // Main results & history states
  const [currentResult, setCurrentResult] = useState<any>(null);
  const [isFavoriteFilter, setIsFavoriteFilter] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const stored = localStorage.getItem("timepass_ai_history");
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // API Config checking state
  const [apiConfigured, setApiConfigured] = useState<boolean>(true);
  const [fallbackActive, setFallbackActive] = useState<boolean>(false);

  // Interactivity specific sub-states
  // 1. Interactive Quiz state
  const [quizQuestions, setQuizQuestions] = useState<any[]>([]);
  const [quizCurrentIndex, setQuizCurrentIndex] = useState<number>(0);
  const [quizSelectedOption, setQuizSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState<number>(0);
  const [quizIsCompleted, setQuizIsCompleted] = useState<boolean>(false);
  const [quizShowFeedback, setQuizShowFeedback] = useState<boolean>(false);

  // 2. Interactive Would You Rather state
  const [wyrQuestion, setWyrQuestion] = useState<{ optionA: string; optionB: string; category: string } | null>(null);
  const [wyrChosenOption, setWyrChosenOption] = useState<"A" | "B" | null>(null);
  const [wyrAnalysis, setWyrAnalysis] = useState<string | null>(null);
  const [wyrLoadingAnalysis, setWyrLoadingAnalysis] = useState<boolean>(false);

  // App Utilities: loading, toasts, modals
  const [loading, setLoading] = useState<boolean>(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [showClearConfirm, setShowClearConfirm] = useState<boolean>(false);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  // Synchronize history changes to local storage
  useEffect(() => {
    localStorage.setItem("timepass_ai_history", JSON.stringify(history));
  }, [history]);

  // Check backend server setup on load
  useEffect(() => {
    const checkConfig = async () => {
      try {
        const res = await fetch("/api/config-status");
        const text = await res.text();
        let data: any = { configured: true };
        try {
          data = JSON.parse(text);
        } catch (err) {
          console.warn("Could not parse /api/config-status JSON response, defaulting to configured=true.", err);
        }
        setApiConfigured(data.configured);
      } catch (e) {
        console.error("Failed to fetch configuration status.", e);
      }
    };
    checkConfig();
  }, []);

  // Back to Top and keyboard shortcut listener
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      // Focus search: Cmd/Ctrl + K
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      // Escape: clear modals or selection
      if (e.key === "Escape") {
        setShowClearConfirm(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Triggers Would You Rather initial generation on feature activation
  useEffect(() => {
    if (activeFeatureId === "wyr-gen" && !wyrQuestion) {
      handleWyrGenerate();
    }
  }, [activeFeatureId]);

  // Toast notifier helper
  const addToast = (text: string, type: "success" | "error" | "info" = "success") => {
    // Translate common toast messages if possible
    let localizedText = text;
    if (text.includes("generated successfully!")) {
      const featObj = localizedFeatures.find(f => f.id === activeFeatureId);
      localizedText = `${featObj?.title || "Feature"} ${t("toastGenSuccess")}`;
    } else if (text === "Copied to clipboard!") {
      localizedText = t("toastCopied");
    } else if (text === "Could not share.") {
      localizedText = t("toastShareError");
    } else if (text === "All history cleared.") {
      localizedText = t("toastHistoryCleared");
    } else if (text === "Saved to Favorites!") {
      localizedText = t("toastFavAdded");
    } else if (text === "Removed from Favorites.") {
      localizedText = t("toastFavRemoved");
    } else if (text === "History item deleted.") {
      localizedText = t("toastDeleted");
    } else if (text === "Correct answer! +1 Score") {
      localizedText = lang === "en" ? "Correct answer! +1 Score" :
                      lang === "roman_urdu" ? "Sahi jawab! +1 Score" :
                      lang === "punjabi_shahmukhi" ? "سہی جواب! +1 سکور" :
                      "Sahi jawab! +1 Score";
    } else if (text === "Incorrect! Read the funny explanation.") {
      localizedText = lang === "en" ? "Incorrect! Read the funny explanation." :
                      lang === "roman_urdu" ? "Ghalt! Mazaqia wazahat parhein." :
                      lang === "punjabi_shahmukhi" ? "غلط! مضحکہ خیز وضاحت پڑھو۔" :
                      "Ghalt! Mazaqia wazahat padho.";
    } else if (text.includes("Quiz finished! Score:")) {
      const parts = text.split("Score:");
      const scorePart = parts[1] || "";
      localizedText = lang === "en" ? `Quiz finished! Score: ${scorePart}` :
                      lang === "roman_urdu" ? `Quiz khatam! Score: ${scorePart}` :
                      lang === "punjabi_shahmukhi" ? `کوئز ختم ہو گیا! سکور: ${scorePart}` :
                      `Quiz khatam! Score: ${scorePart}`;
    }

    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, text: localizedText, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  // Keyboard generator shortcut
  const handleFormChange = (featureId: string, key: string, value: string) => {
    setFormInputs(prev => ({
      ...prev,
      [featureId]: {
        ...prev[featureId],
        [key]: value
      }
    }));
  };

  const getActiveInputs = () => {
    return formInputs[activeFeatureId] || {};
  };

  // Main API query caller
  const handleGenerate = async (customInputs?: Record<string, string>) => {
    if (loading) return;
    setLoading(true);
    setCurrentResult(null);

    // Reset interactive features states
    if (activeFeatureId === "quiz") {
      setQuizQuestions([]);
      setQuizCurrentIndex(0);
      setQuizSelectedOption(null);
      setQuizScore(0);
      setQuizIsCompleted(false);
      setQuizShowFeedback(false);
    }

    const inputsToSend = customInputs || getActiveInputs();

    try {
      const data = await safeFetchJson("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          featureId: activeFeatureId,
          inputs: inputsToSend,
          language: lang
        })
      });

      if (data.fallbackMode) {
        setFallbackActive(true);
      }

      const activeFeature = FEATURES.find(f => f.id === activeFeatureId);
      const generatedResult = data.data;

      // Handle specific result processing
      if (activeFeatureId === "quiz") {
        if (Array.isArray(generatedResult)) {
          setQuizQuestions(generatedResult);
        } else {
          throw new Error("Invalid structure returned for quiz. Try again.");
        }
      }

      setCurrentResult(generatedResult);

      // Save to History
      const newHistoryItem: HistoryItem = {
        id: Date.now().toString(),
        featureId: activeFeatureId,
        featureName: activeFeature?.title || activeFeatureId,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        inputs: inputsToSend,
        result: generatedResult,
        isFavorite: false
      };

      setHistory(prev => [newHistoryItem, ...prev]);
      addToast(`${activeFeature?.title} generated successfully!`, "success");
    } catch (err: any) {
      console.error(err);
      addToast(err.message || "Connection timeout. Please retry.", "error");
    } finally {
      setLoading(false);
    }
  };

  // Would You Rather Specific Actions
  const handleWyrGenerate = async () => {
    if (loading) return;
    setLoading(true);
    setWyrChosenOption(null);
    setWyrAnalysis(null);
    setWyrQuestion(null);

    try {
      const data = await safeFetchJson("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          featureId: "wyr-gen",
          inputs: {},
          language: lang
        })
      });

      if (data.fallbackMode) {
        setFallbackActive(true);
      }

      setWyrQuestion(data.data);
    } catch (err: any) {
      addToast(err.message || "Failed to generate Dilemma.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleWyrChoose = async (option: "A" | "B") => {
    if (!wyrQuestion || wyrChosenOption) return;
    setWyrChosenOption(option);
    setWyrLoadingAnalysis(true);

    try {
      const data = await safeFetchJson("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          featureId: "wyr-explain",
          inputs: {
            optionA: wyrQuestion.optionA,
            optionB: wyrQuestion.optionB,
            choice: option
          },
          language: lang
        })
      });

      if (data.fallbackMode) {
        setFallbackActive(true);
      }

      setWyrAnalysis(data.data);

      // Record dilemma results in history
      const newHistoryItem: HistoryItem = {
        id: Date.now().toString(),
        featureId: "wyr-gen",
        featureName: "Would You Rather",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        inputs: {
          question: `Option A: ${wyrQuestion.optionA} | Option B: ${wyrQuestion.optionB}`,
          selection: `Chose: ${option === "A" ? wyrQuestion.optionA : wyrQuestion.optionB}`
        },
        result: {
          dilemma: wyrQuestion,
          choice: option,
          analysis: data.data
        },
        isFavorite: false
      };
      setHistory(prev => [newHistoryItem, ...prev]);

    } catch (err: any) {
      addToast(err.message || "Failed to explain choice.", "error");
    } finally {
      setWyrLoadingAnalysis(false);
    }
  };

  // Interactive Quiz option select handler
  const handleQuizSelectOption = (idx: number) => {
    if (quizShowFeedback) return;
    setQuizSelectedOption(idx);
    setQuizShowFeedback(true);

    const currentQuestion = quizQuestions[quizCurrentIndex];
    const isCorrect = idx === currentQuestion.correctIndex;

    if (isCorrect) {
      setQuizScore(prev => prev + 1);
      addToast("Correct answer! +1 Score", "success");
    } else {
      addToast("Incorrect! Read the funny explanation.", "info");
    }
  };

  const handleQuizNext = () => {
    setQuizSelectedOption(null);
    setQuizShowFeedback(false);

    if (quizCurrentIndex + 1 < quizQuestions.length) {
      setQuizCurrentIndex(prev => prev + 1);
    } else {
      setQuizIsCompleted(true);
      addToast(`Quiz finished! Score: ${quizScore}/5`, "success");
    }
  };

  // Clipboard operations
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    addToast("Copied to clipboard!", "success");
  };

  const shareText = (title: string, text: string) => {
    if (navigator.share) {
      navigator.share({
        title: title,
        text: text
      }).catch(() => {
        copyToClipboard(text);
      });
    } else {
      copyToClipboard(text);
    }
  };

  // Text download generator
  const downloadResultAsTxt = (featureTitle: string, content: any) => {
    let rawText = `=== TimePass AI Hub - ${featureTitle} ===\n\n`;
    
    if (typeof content === "string") {
      rawText += content;
    } else if (Array.isArray(content)) {
      content.forEach((item, index) => {
        if (typeof item === "string") {
          rawText += `${index + 1}. ${item}\n`;
        } else {
          rawText += `${index + 1}. ${JSON.stringify(item, null, 2)}\n`;
        }
      });
    } else {
      rawText += JSON.stringify(content, null, 2);
    }

    rawText += `\n\nGenerated on TimePass AI Hub at ${new Date().toLocaleString()}`;

    const blob = new Blob([rawText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${featureTitle.toLowerCase().replace(/\s+/g, "_")}_result.txt`;
    link.click();
    URL.revokeObjectURL(url);
    addToast("Result downloaded as TXT file!", "success");
  };

  // Favorite toggle helper
  const toggleFavorite = (itemId: string) => {
    setHistory(prev =>
      prev.map(item =>
        item.id === itemId ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
    const item = history.find(i => i.id === itemId);
    if (item) {
      addToast(
        !item.isFavorite ? "Saved to Favorites!" : "Removed from Favorites.",
        "success"
      );
    }
  };

  // Individual history item deletion
  const deleteHistoryItem = (itemId: string) => {
    setHistory(prev => prev.filter(item => item.id !== itemId));
    addToast("History item deleted.", "info");
  };

  // Bulk clean history
  const clearAllHistory = () => {
    setHistory([]);
    setShowClearConfirm(false);
    addToast("All history cleared.", "success");
  };

  // Search filter implementation
  const filteredFeatures = localizedFeatures.filter(feat => {
    const matchesSearch = feat.title.toLowerCase().includes(searchQuery) ||
                          feat.description.toLowerCase().includes(searchQuery);
    const matchesCategory = activeCategory === "all" || feat.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const activeFeature = localizedFeatures.find(f => f.id === activeFeatureId);

  // Micro Markdown text-rendering helper
  function parseSimpleMarkdown(text: string) {
    if (!text) return null;
    const paragraphs = text.split("\n\n");
    return paragraphs.map((para, pIdx) => {
      const trimmed = para.trim();
      if (trimmed.startsWith("### ")) {
        return <h4 key={pIdx} className="text-lg font-bold text-neon-blue mt-5 mb-2 font-display">{trimmed.replace("### ", "")}</h4>;
      }
      if (trimmed.startsWith("## ")) {
        return <h3 key={pIdx} className="text-xl font-bold text-neon-purple mt-6 mb-3 font-display">{trimmed.replace("## ", "")}</h3>;
      }
      if (trimmed.startsWith("# ")) {
        return <h2 key={pIdx} className="text-2xl font-bold text-neon-pink mt-6 mb-3 font-display">{trimmed.replace("# ", "")}</h2>;
      }
      if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
        const items = trimmed.split("\n");
        return (
          <ul key={pIdx} className="list-disc list-inside space-y-2 my-3 text-gray-300 ml-1">
            {items.map((item, iIdx) => {
              const cleanItem = item.replace(/^[-*]\s+/, "");
              return <li key={iIdx} className="leading-relaxed">{renderBoldText(cleanItem)}</li>;
            })}
          </ul>
        );
      }
      return <p key={pIdx} className="text-gray-300 leading-relaxed mb-4 text-[15px]">{renderBoldText(trimmed)}</p>;
    });
  }

  function renderBoldText(text: string) {
    const parts = text.split(/\*\*(.*?)\*\*/g);
    return parts.map((part, idx) => (idx % 2 === 1 ? <strong key={idx} className="text-white font-semibold glow-text-sm">{part}</strong> : part));
  }

  // Back to Top functionality
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#030308] text-gray-100 font-sans relative overflow-x-hidden selection:bg-neon-blue/30 selection:text-white pb-12">
      
      {/* GLOWING AMBIENT BACKGROUND PARTICLES (CSS ONLY / HARDWARE ACCELERATED) */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-1/10 right-1/10 w-[45vw] h-[45vw] rounded-full bg-gradient-to-br from-neon-blue/8 to-transparent blur-[120px] animate-float-slow animate-pulse-glow" />
        <div className="absolute top-1/2 left-[-10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-tr from-neon-purple/8 to-transparent blur-[140px] animate-float-medium" />
        <div className="absolute bottom-1/10 right-1/4 w-[40vw] h-[40vw] rounded-full bg-gradient-to-tr from-neon-pink/6 to-transparent blur-[110px] animate-float-slow animate-pulse-glow" />
      </div>

      {/* TOAST ALERTS CONTAINER */}
      <div className="fixed top-20 right-4 z-50 space-y-3 pointer-events-none max-w-sm w-full">
        {toasts.map(toast => (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-xl shadow-2xl glass-panel flex items-center gap-3 border-l-4 transition-all transform translate-x-0 ${
              toast.type === "error"
                ? "border-l-neon-pink text-pink-200"
                : toast.type === "info"
                ? "border-l-neon-purple text-purple-200"
                : "border-l-neon-blue text-cyan-200"
            }`}
          >
            {toast.type === "error" ? (
              <AlertCircle className="w-5 h-5 text-neon-pink shrink-0" />
            ) : (
              <Sparkle className="w-5 h-5 text-neon-blue shrink-0 animate-spin" />
            )}
            <p className="text-sm font-medium">{toast.text}</p>
          </div>
        ))}
      </div>

      {/* STICKY HEADER / NAVBAR */}
      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#05050e]/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-300"
              aria-label="Toggle Sidebar Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div className="flex items-center gap-2" onClick={() => { setActiveFeatureId("roast"); setCurrentResult(null); }}>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-neon-blue via-neon-purple to-neon-pink p-[1.5px] shadow-[0_0_15px_rgba(188,19,254,0.3)] cursor-pointer">
                <div className="w-full h-full bg-[#05050d] rounded-[10px] flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-neon-blue animate-pulse" />
                </div>
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight cursor-pointer bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                TimePass <span className="text-neon-blue">AI</span> Hub
              </span>
            </div>
          </div>

          {/* Language Selector & Quick status */}
          <div className="flex items-center gap-3">
            {/* Quick status information */}
            <div className="hidden md:flex items-center gap-3">
              {!apiConfigured && (
                <div className="text-[11px] font-mono px-3 py-1 rounded-full border border-neon-pink/30 bg-neon-pink/10 text-neon-pink animate-pulse flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {t("apiMissing")}
                </div>
              )}
              <div className="text-xs text-gray-400 font-mono flex items-center gap-1.5 bg-white/5 px-3 py-1.5 rounded-full border border-white/5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping inline-block"></span>
                {t("apiReady")}
              </div>
            </div>

            {/* Language Dropdown */}
            <div className="relative">
              <select
                id="language-selector"
                value={lang}
                onChange={(e) => setLang(e.target.value as Language)}
                className="px-3 py-1.5 bg-[#0d0d16] border border-white/10 rounded-xl text-xs text-gray-200 focus:outline-none focus:border-neon-blue/50 transition-all cursor-pointer font-medium"
              >
                {LANGUAGES.map(option => (
                  <option key={option.value} value={option.value} className="bg-[#05050b] text-gray-300">
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 relative z-10">
        
        {fallbackActive && (
          <div className="mb-6 p-4 rounded-2xl border border-amber-500/30 bg-amber-500/10 text-amber-200 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4 animate-pulse">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-amber-500/10 text-amber-400 shrink-0">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-semibold text-sm text-amber-100">{t("localMockTitle")}</h4>
                <p className="text-xs text-amber-300/80">
                  {t("localMockDesc")}
                </p>
              </div>
            </div>
            <div className="text-[11px] font-mono bg-black/40 px-3 py-1.5 rounded-lg border border-amber-500/20 text-amber-400 shrink-0">
              {t("apiErrorLabel")}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* SIDEBAR NAVIGATION / SEARCH MODULE */}
        <aside className={`lg:col-span-3 space-y-6 ${sidebarOpen ? "fixed inset-0 z-50 bg-[#030308]/95 p-6 overflow-y-auto block" : "hidden lg:block"}`}>
          
          {/* Close Sidebar button for Mobile devices */}
          {sidebarOpen && (
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
              <span className="font-display font-bold text-lg">{t("menuNavigation")}</span>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}

          {/* AI Search Engine Bar */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold tracking-wider text-gray-400 uppercase">{t("discoverModules")}</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value.toLowerCase())}
                placeholder={t("searchPlaceholder")}
                className="w-full pl-9 pr-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-blue/50 focus:ring-1 focus:ring-neon-blue/20 transition-all font-sans"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white text-xs"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Category Filters */}
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold tracking-wider text-gray-400 uppercase block">{t("categoryFilter")}</span>
            <div className="flex flex-wrap lg:flex-col gap-1.5">
              {[
                { id: "all", label: t("catAll") },
                { id: "Roasts & Jokes", label: t("catRoast") },
                { id: "Interactive Games", label: t("catGames") },
                { id: "Stories & Creative", label: t("catStories") },
                { id: "Entertainment Recommenders", label: t("catRecommenders") }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setSidebarOpen(false);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-medium text-left transition-all shrink-0 ${
                    activeCategory === cat.id
                      ? "bg-gradient-to-r from-neon-blue/20 to-neon-purple/15 text-neon-blue border border-neon-blue/30"
                      : "bg-white/3 hover:bg-white/8 text-gray-400 hover:text-gray-200 border border-transparent"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Unified AI Features Listing */}
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold tracking-wider text-gray-400 uppercase block">{t("featuresTitle")} ({filteredFeatures.length})</span>
            <div className="space-y-1.5 max-h-[50vh] lg:max-h-none overflow-y-auto pr-1">
              {filteredFeatures.map(feat => {
                const IconComponent = ICON_MAP[feat.iconName] || Sparkles;
                const isActive = feat.id === activeFeatureId;
                return (
                  <button
                    key={feat.id}
                    onClick={() => {
                      setActiveFeatureId(feat.id);
                      setCurrentResult(null);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-3 rounded-xl transition-all border ${
                      isActive
                        ? "bg-gradient-to-r from-white/5 to-white/1 text-white border-neon-blue/40 shadow-[0_0_12px_rgba(0,240,255,0.06)] font-semibold"
                        : "bg-white/1 hover:bg-white/4 text-gray-400 hover:text-gray-200 border-white/5"
                    }`}
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      <div className={`p-1.5 rounded-lg shrink-0 ${isActive ? "text-neon-blue bg-neon-blue/10" : "text-gray-500 bg-white/2"}`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="text-xs tracking-tight text-left truncate">{feat.title}</span>
                    </div>
                    {feat.badge && (
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full ${
                        feat.badge === "Hot" ? "bg-neon-pink/15 text-neon-pink border border-neon-pink/20" :
                        feat.badge === "Interactive" ? "bg-neon-purple/15 text-neon-purple border border-neon-purple/20" :
                        "bg-neon-blue/15 text-neon-blue border border-neon-blue/20"
                      }`}>
                        {feat.badge}
                      </span>
                    )}
                  </button>
                );
              })}

              {filteredFeatures.length === 0 && (
                <div className="p-4 text-center border border-dashed border-white/5 rounded-xl bg-white/2 text-gray-500 text-xs">
                  {t("noFeatures")}
                </div>
              )}
            </div>
          </div>

        </aside>

        {/* MAIN WORKSPACE / PLAYGROUND */}
        <section className="lg:col-span-6 space-y-6">
          
          {/* HERO GREETING / PROMPT BOX */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/3 to-white/1 border border-white/5 p-6 sm:p-8 shadow-xl">
            <div className="absolute top-0 right-0 p-3">
              <Sparkles className="w-8 h-8 text-neon-purple/20 animate-pulse" />
            </div>
            
            <div className="max-w-xl">
              <h1 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-white mb-2 leading-tight">
                {t("heroTitle")} <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink bg-clip-text text-transparent">{t("heroHighlight")}</span>
              </h1>
              <p className="text-sm text-gray-400 leading-relaxed">
                {t("heroDesc")}
              </p>
            </div>
          </div>

          {/* ACTIVE MODULE CONTAINER */}
          {activeFeature && (
            <div className="rounded-2xl bg-[#090912]/80 border border-white/5 shadow-2xl p-6 relative">
              
              {/* Feature Title Card */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/5 mb-6">
                <div>
                  <span className="text-[10px] font-mono tracking-wider font-bold text-neon-purple uppercase">{t("activeFeature")}</span>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="p-1.5 rounded-lg bg-neon-blue/10 text-neon-blue">
                      {React.createElement(ICON_MAP[activeFeature.iconName] || Sparkles, { className: "w-5 h-5" })}
                    </span>
                    <h2 className="font-display font-bold text-lg text-white">{activeFeature.title}</h2>
                  </div>
                </div>
                <div className="text-right text-xs text-gray-500 max-w-[200px]">
                  {activeFeature.description}
                </div>
              </div>

              {/* DYNAMIC FIELD CONFIGURATION INPUTS */}
              {activeFeature.fields.length > 0 ? (
                <div className="space-y-4 mb-6">
                  {activeFeature.fields.map(field => (
                    <div key={field.key} className="space-y-1.5">
                      <label className="text-xs font-semibold text-gray-400">{field.label}</label>
                      
                      {field.type === "text" ? (
                        <input
                          type="text"
                          value={getActiveInputs()[field.key] || ""}
                          onChange={(e) => handleFormChange(activeFeature.id, field.key, e.target.value)}
                          placeholder={field.placeholder}
                          className="w-full px-4 py-2.5 bg-white/5 border border-white/5 rounded-xl text-sm text-white focus:outline-none focus:border-neon-blue/50 focus:ring-1 focus:ring-neon-blue/10 transition-all"
                        />
                      ) : field.type === "select" ? (
                        <select
                          value={getActiveInputs()[field.key] || ""}
                          onChange={(e) => handleFormChange(activeFeature.id, field.key, e.target.value)}
                          className="w-full px-4 py-2.5 bg-[#0d0d16] border border-white/5 rounded-xl text-sm text-gray-300 focus:outline-none focus:border-neon-blue/50 focus:ring-1 focus:ring-neon-blue/10 transition-all cursor-pointer"
                        >
                          {field.options?.map(opt => (
                            <option key={opt.value} value={opt.value} className="bg-[#05050b] text-gray-300">
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      ) : null}
                    </div>
                  ))}
                </div>
              ) : (
                activeFeature.id !== "wyr-gen" && (
                  <p className="text-xs text-gray-500 italic mb-6">{t("noOptions")}</p>
                )
              )}

              {/* ACTION CALL-TO-ACTION BUTTONS */}
              {activeFeature.id === "wyr-gen" ? (
                <div className="space-y-4">
                  {/* Dilemma cards */}
                  {wyrQuestion ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                      {/* Option A Card */}
                      <button
                        onClick={() => handleWyrChoose("A")}
                        disabled={wyrChosenOption !== null}
                        className={`p-6 rounded-2xl text-left border transition-all ${
                          wyrChosenOption === "A"
                            ? "bg-neon-blue/10 border-neon-blue ring-1 ring-neon-blue/30 text-white"
                            : wyrChosenOption !== null
                            ? "bg-white/2 border-white/5 text-gray-500 cursor-not-allowed"
                            : "bg-[#0b0b18] hover:bg-[#121226] border-white/5 text-gray-200 hover:border-neon-blue/40"
                        }`}
                      >
                        <span className="text-xs font-mono font-bold tracking-wider text-neon-blue block mb-2">{t("optionA")}</span>
                        <p className="text-sm leading-relaxed">{wyrQuestion.optionA}</p>
                      </button>

                      {/* Option B Card */}
                      <button
                        onClick={() => handleWyrChoose("B")}
                        disabled={wyrChosenOption !== null}
                        className={`p-6 rounded-2xl text-left border transition-all ${
                          wyrChosenOption === "B"
                            ? "bg-neon-purple/10 border-neon-purple ring-1 ring-neon-purple/30 text-white"
                            : wyrChosenOption !== null
                            ? "bg-white/2 border-white/5 text-gray-500 cursor-not-allowed"
                            : "bg-[#0b0b18] hover:bg-[#121226] border-white/5 text-gray-200 hover:border-neon-purple/40"
                        }`}
                      >
                        <span className="text-xs font-mono font-bold tracking-wider text-neon-purple block mb-2">{t("optionB")}</span>
                        <p className="text-sm leading-relaxed">{wyrQuestion.optionB}</p>
                      </button>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center p-8 border border-dashed border-white/5 rounded-2xl bg-white/1">
                      <Split className="w-10 h-10 text-gray-600 animate-pulse mb-3" />
                      <p className="text-xs text-gray-400">{t("readyDilemma")}</p>
                    </div>
                  )}

                  {/* Would You Rather Control Button */}
                  <div className="flex justify-center pt-2">
                    <button
                      onClick={handleWyrGenerate}
                      disabled={loading}
                      className="px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-neon-blue to-neon-purple text-black hover:opacity-90 active:scale-95 transition-all flex items-center gap-2 shadow-[0_0_15px_rgba(0,240,255,0.25)]"
                    >
                      {loading ? (
                        <RefreshCw className="w-4 h-4 animate-spin" />
                      ) : (
                        <RefreshCw className="w-4 h-4" />
                      )}
                      {t("genNextDilemma")}
                    </button>
                  </div>

                  {/* Explanation Result */}
                  {wyrLoadingAnalysis && (
                    <div className="p-6 rounded-2xl bg-white/2 border border-white/5 mt-4 space-y-3">
                      <div className="h-4 bg-white/5 rounded-full animate-pulse w-3/4"></div>
                      <div className="h-4 bg-white/5 rounded-full animate-pulse w-1/2"></div>
                    </div>
                  )}

                  {wyrAnalysis && !wyrLoadingAnalysis && (
                    <div className="p-6 rounded-2xl bg-[#0b0b18] border border-neon-blue/30 mt-4 relative animate-fade-in">
                      <div className="absolute top-3 right-3 flex items-center gap-2">
                        <button
                          onClick={() => copyToClipboard(wyrAnalysis)}
                          className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
                          title="Copy Analysis"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <span className="text-[10px] font-mono font-bold tracking-wider text-neon-pink uppercase block mb-1">{t("aiAudit")}</span>
                      <p className="text-sm italic leading-relaxed text-gray-200">"{wyrAnalysis}"</p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-3 justify-end">
                  <button
                    onClick={() => handleGenerate()}
                    disabled={loading}
                    className="w-full sm:w-auto px-6 py-3 rounded-xl font-bold text-xs uppercase tracking-wider bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink text-white hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(188,19,254,0.2)]"
                  >
                    {loading ? (
                      <RefreshCw className="w-4 h-4 animate-spin" />
                    ) : (
                      <Sparkles className="w-4 h-4" />
                    )}
                    {t("launchGen")}
                  </button>
                </div>
              )}

              {/* LOADING SHIMMER PANEL */}
              {loading && activeFeature.id !== "wyr-gen" && (
                <div className="mt-8 p-6 rounded-2xl bg-white/2 border border-white/5 space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-white/5 animate-pulse"></div>
                    <div className="space-y-1.5 w-1/2">
                      <div className="h-4 bg-white/5 rounded-full animate-pulse"></div>
                      <div className="h-3 bg-white/5 rounded-full animate-pulse w-2/3"></div>
                    </div>
                  </div>
                  <div className="space-y-2 pt-2">
                    <div className="h-3 bg-white/5 rounded-full animate-pulse"></div>
                    <div className="h-3 bg-white/5 rounded-full animate-pulse w-[95%]"></div>
                    <div className="h-3 bg-white/5 rounded-full animate-pulse w-[80%]"></div>
                  </div>
                </div>
              )}

              {/* GENERATED CONTENT OUTPUT ENGINE */}
              {currentResult && !loading && (
                <div className="mt-8 border-t border-white/5 pt-6">
                  
                  {/* Results Header Control Bar */}
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-xs font-mono font-bold tracking-wider text-neon-blue uppercase">{t("genOutput")}</span>
                    
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => copyToClipboard(typeof currentResult === "string" ? currentResult : JSON.stringify(currentResult))}
                        className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
                        title={t("copyTooltip")}
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => shareText(activeFeature.title, typeof currentResult === "string" ? currentResult : JSON.stringify(currentResult))}
                        className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
                        title={t("shareTooltip")}
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => downloadResultAsTxt(activeFeature.title, currentResult)}
                        className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
                        title={t("downloadTooltip")}
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* DISPLAY RENDERERS BY FEATURE ID */}
                  <div className="p-6 rounded-2xl bg-[#05050d] border border-white/5 relative overflow-hidden">
                    <div className="absolute top-[-50px] right-[-50px] w-40 h-40 rounded-full bg-neon-purple/5 blur-[50px] pointer-events-none" />
                    
                    {/* 1. MOVIE OR SONG RECOMMENDER LISTS */}
                    {(activeFeatureId === "movie" || activeFeatureId === "song") && Array.isArray(currentResult) && (
                      <div className="space-y-4">
                        {currentResult.map((item: any, idx: number) => (
                          <div key={idx} className="p-4 rounded-xl bg-white/2 border border-white/5 hover:border-white/10 transition-all flex gap-3.5">
                            <span className="font-display font-extrabold text-xl text-neon-purple shrink-0 mt-0.5">
                              0{idx + 1}
                            </span>
                            <div className="space-y-1">
                              <h4 className="font-display font-bold text-sm text-white flex items-center gap-2 flex-wrap">
                                {item.title}
                                {item.artist && <span className="text-neon-blue text-xs font-normal font-sans">by {item.artist}</span>}
                                {item.year && <span className="text-[10px] bg-white/5 text-gray-400 px-2 py-0.5 rounded-full">{item.year}</span>}
                              </h4>
                              {item.genre && (
                                <span className="inline-block text-[9px] font-semibold uppercase tracking-wider text-neon-pink bg-neon-pink/10 px-2 py-0.5 rounded-md">
                                  {item.genre}
                                </span>
                              )}
                              <p className="text-xs text-gray-300 leading-relaxed pt-1">{item.reason}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 2. TRUTH OR DARE CARD */}
                    {activeFeatureId === "truth-or-dare" && typeof currentResult === "object" && currentResult.prompt && (
                      <div className="text-center py-6 space-y-4">
                        <span className={`inline-block text-xs font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full ${
                          currentResult.type === "TRUTH" ? "bg-neon-blue/15 text-neon-blue border border-neon-blue/30" : "bg-neon-pink/15 text-neon-pink border border-neon-pink/30"
                        }`}>
                          {currentResult.type}
                        </span>
                        <p className="text-lg font-display text-white max-w-lg mx-auto font-medium leading-relaxed">
                          "{currentResult.prompt}"
                        </p>
                      </div>
                    )}

                    {/* 3. INTERACTIVE QUIZ AREA */}
                    {activeFeatureId === "quiz" && quizQuestions.length > 0 && (
                      <div className="space-y-6">
                        {/* Progress Meter */}
                        {!quizIsCompleted ? (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
                              <span>{t("question")} {quizCurrentIndex + 1} {t("of").toUpperCase()} 5</span>
                              <span>{t("score")}: {quizScore}/5</span>
                            </div>
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-neon-blue to-neon-purple transition-all duration-300"
                                style={{ width: `${((quizCurrentIndex + 1) / 5) * 100}%` }}
                              ></div>
                            </div>

                            {/* Active Question Card */}
                            <div className="pt-4 space-y-4">
                              <h3 className="font-display font-bold text-base text-white">
                                {quizQuestions[quizCurrentIndex].question}
                              </h3>

                              {/* Options buttons */}
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {quizQuestions[quizCurrentIndex].options.map((opt: string, idx: number) => {
                                  const isSelected = quizSelectedOption === idx;
                                  const isCorrect = idx === quizQuestions[quizCurrentIndex].correctIndex;
                                  let btnStyle = "bg-white/3 hover:bg-white/8 border-white/5 text-gray-200 hover:border-white/10";
                                  
                                  if (quizShowFeedback) {
                                    if (isCorrect) {
                                      btnStyle = "bg-emerald-500/10 border-emerald-500/50 text-emerald-400";
                                    } else if (isSelected) {
                                      btnStyle = "bg-neon-pink/10 border-neon-pink/50 text-neon-pink";
                                    } else {
                                      btnStyle = "bg-white/1 border-white/5 text-gray-500 cursor-not-allowed";
                                    }
                                  }

                                  return (
                                    <button
                                      key={idx}
                                      onClick={() => handleQuizSelectOption(idx)}
                                      disabled={quizShowFeedback}
                                      className={`p-4 rounded-xl text-left border text-xs leading-relaxed transition-all ${btnStyle}`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>

                              {/* Explanation block feedback */}
                              {quizShowFeedback && (
                                <div className="p-4 rounded-xl bg-[#0b0b18] border border-neon-blue/20 space-y-1 animate-fade-in">
                                  <span className="text-[10px] font-mono font-bold tracking-wider text-neon-blue uppercase block">{t("explanation")}</span>
                                  <p className="text-xs text-gray-300 leading-relaxed">
                                    {quizQuestions[quizCurrentIndex].explanation}
                                  </p>
                                  
                                  <div className="pt-3 flex justify-end">
                                    <button
                                      onClick={handleQuizNext}
                                      className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-xs font-bold text-white flex items-center gap-1"
                                    >
                                      {quizCurrentIndex + 1 === 5 ? t("viewScore") : t("nextQuestion")}
                                      <ArrowRight className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        ) : (
                          // Final quiz result scoreboard
                          <div className="text-center py-6 space-y-5">
                            <BrainCircuit className="w-12 h-12 text-neon-purple mx-auto animate-bounce" />
                            <div className="space-y-1">
                              <h3 className="font-display font-extrabold text-xl text-white">{t("quizCompleted")}</h3>
                              <p className="text-xs text-gray-400">{t("quizRating")}</p>
                            </div>

                            <div className="inline-block p-4 rounded-2xl bg-white/2 border border-white/10">
                              <span className="text-4xl font-display font-extrabold bg-gradient-to-r from-neon-blue to-neon-pink bg-clip-text text-transparent">
                                {quizScore} / 5
                              </span>
                            </div>

                            <p className="text-sm italic text-gray-300 max-w-xs mx-auto">
                              {quizScore === 5 ? t("quizScore5") :
                               quizScore >= 3 ? t("quizScore3") :
                               t("quizScore0")}
                            </p>

                            <div className="pt-2">
                              <button
                                onClick={() => handleGenerate()}
                                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-xs font-bold uppercase text-black hover:opacity-90 active:scale-95 transition-all inline-flex items-center gap-2"
                              >
                                <RefreshCw className="w-3.5 h-3.5" />
                                {t("tryAnotherQuiz")}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* 4. RANDOM BOREDOM CHALLENGE RENDER */}
                    {activeFeatureId === "challenge" && typeof currentResult === "object" && currentResult.task && (
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-4">
                          <span className="inline-block text-[10px] font-mono tracking-wider font-bold text-neon-pink uppercase bg-neon-pink/10 border border-neon-pink/20 px-2.5 py-0.5 rounded-full">
                            {t("difficulty")}: {currentResult.difficulty}
                          </span>
                        </div>
                        <h4 className="font-display font-extrabold text-base text-white">{currentResult.title}</h4>
                        <div className="p-4 rounded-xl bg-white/2 border border-white/5 space-y-1">
                          <span className="text-[10px] font-mono font-bold text-gray-400 block">{t("theMission")}</span>
                          <p className="text-xs leading-relaxed text-gray-200">{currentResult.task}</p>
                        </div>
                        <p className="text-xs italic text-gray-400 leading-relaxed pl-1">
                          <strong className="text-neon-blue not-italic">{t("whyItIsFun")}:</strong> {currentResult.whyItIsFun}
                        </p>
                      </div>
                    )}

                    {/* 5. AI CAPTIONS OR EXCUSES CARDS LISTS */}
                    {activeFeatureId === "caption" && Array.isArray(currentResult) && (
                      <div className="space-y-3">
                        {currentResult.map((cap: string, idx: number) => (
                          <div key={idx} className="p-3.5 rounded-xl bg-white/2 border border-white/5 hover:border-white/10 transition-all flex items-center justify-between gap-3 group">
                            <p className="text-xs text-gray-200 leading-relaxed">{cap}</p>
                            <button
                              onClick={() => copyToClipboard(cap)}
                              className="p-1.5 rounded bg-white/5 hover:bg-white/10 text-gray-400 group-hover:text-white transition-all shrink-0"
                              title="Copy Option"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Excuse Generator specific lists */}
                    {activeFeatureId === "excuse" && Array.isArray(currentResult) && (
                      <div className="space-y-4">
                        {currentResult.map((exc: any, idx: number) => (
                          <div key={idx} className="p-4 rounded-xl bg-white/2 border border-white/5 space-y-2 relative">
                            <div className="flex items-center justify-between gap-4">
                              <h5 className="font-display font-bold text-sm text-neon-blue">{exc.title}</h5>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/5 border border-white/5 text-gray-400">
                                {t("believability")}: {exc.believability}
                              </span>
                            </div>
                            <p className="text-xs text-gray-300 leading-relaxed">{exc.excuse}</p>
                            <button
                              onClick={() => copyToClipboard(exc.excuse)}
                              className="absolute bottom-3.5 right-3.5 p-1.5 rounded bg-white/3 hover:bg-white/8 text-gray-400 hover:text-white"
                              title="Copy Excuse"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 6. NICKNAMES GRID */}
                    {activeFeatureId === "nickname" && Array.isArray(currentResult) && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {currentResult.map((item: any, idx: number) => (
                          <div key={idx} className="p-4 rounded-xl bg-white/2 border border-white/5 hover:border-white/10 transition-all space-y-1 relative group">
                            <h5 className="font-display font-extrabold text-sm text-neon-pink">{item.nickname}</h5>
                            <p className="text-xs text-gray-300 leading-relaxed pr-6">{item.explanation}</p>
                            <button
                              onClick={() => copyToClipboard(item.nickname)}
                              className="absolute top-4 right-4 p-1.5 rounded bg-white/3 hover:bg-white/8 text-gray-400 hover:text-white"
                              title="Copy Nickname"
                            >
                              <Copy className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* 7. SUPERPOWER FORGE DISPLAY */}
                    {activeFeatureId === "superpower" && typeof currentResult === "object" && currentResult.powerName && (
                      <div className="space-y-4">
                        <div className="border-b border-white/5 pb-2">
                          <span className="text-[10px] font-mono font-bold tracking-wider text-neon-purple uppercase block">{t("unleashedPower")}</span>
                          <h4 className="font-display font-extrabold text-lg text-white">{currentResult.powerName}</h4>
                        </div>
                        <p className="text-xs text-gray-200 leading-relaxed">{currentResult.description}</p>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
                          <div className="p-3.5 rounded-xl bg-white/2 border border-white/5 space-y-1">
                            <span className="text-[9px] font-mono tracking-wider font-bold text-neon-blue uppercase">{t("signatureMove")}</span>
                            <p className="text-xs leading-relaxed text-gray-300">{currentResult.signatureMove}</p>
                          </div>
                          <div className="p-3.5 rounded-xl bg-white/2 border border-white/5 space-y-1">
                            <span className="text-[9px] font-mono tracking-wider font-bold text-neon-pink uppercase">{t("criticalDrawback")}</span>
                            <p className="text-xs leading-relaxed text-gray-300">{currentResult.drawback}</p>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-[#0b0b18] border border-neon-blue/20 space-y-1">
                          <span className="text-[9px] font-mono tracking-wider font-bold text-neon-blue uppercase">{t("mundaneUtility")}</span>
                          <p className="text-xs leading-relaxed text-gray-300">{currentResult.utility}</p>
                        </div>
                      </div>
                    )}

                    {/* 8. GENERAL MARKDOWN TEXT RENDERER (Default, Roasts, Stories, Pickup lines, etc) */}
                    {typeof currentResult === "string" && (
                      <div className="prose prose-invert max-w-none text-sm text-gray-300">
                        {parseSimpleMarkdown(currentResult)}
                      </div>
                    )}

                  </div>
                </div>
              )}

            </div>
          )}

        </section>

        {/* RECENT HISTORIC ARCHIVE & FAVORITES SIDEBAR */}
        <aside className="lg:col-span-3 space-y-6">
          
          <div className="rounded-2xl bg-[#090912]/80 border border-white/5 shadow-2xl p-5 space-y-4">
            
            {/* Header Control panel */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                <History className="w-4 h-4 text-neon-blue" />
                <span className="text-xs font-mono font-bold tracking-wider text-white uppercase">{t("historyArchive")}</span>
              </div>
              
              <div className="flex items-center gap-1">
                {/* Toggle Favorites filter */}
                <button
                  onClick={() => setIsFavoriteFilter(!isFavoriteFilter)}
                  className={`p-1.5 rounded transition-all ${
                    isFavoriteFilter ? "bg-neon-pink/15 text-neon-pink" : "hover:bg-white/5 text-gray-500 hover:text-gray-300"
                  }`}
                  title={isFavoriteFilter ? "Showing Favorites Only" : "Show Favorites Only"}
                >
                  <Bookmark className="w-3.5 h-3.5" />
                </button>
                {/* Clear all archive button */}
                {history.length > 0 && (
                  <button
                    onClick={() => setShowClearConfirm(true)}
                    className="p-1.5 rounded hover:bg-white/5 text-gray-500 hover:text-neon-pink transition-all"
                    title="Clear Archive"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* List items block */}
            <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
              {history
                .filter(item => !isFavoriteFilter || item.isFavorite)
                .map(item => (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl bg-white/2 border border-white/5 hover:border-white/10 transition-all space-y-2 relative group"
                  >
                    <div className="space-y-0.5 pr-12">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-bold text-gray-200">{item.featureName}</span>
                        <span className="text-[8px] font-mono text-gray-500">{item.timestamp}</span>
                      </div>
                      
                      {/* Short summary of inputs used */}
                      {item.inputs && Object.keys(item.inputs).length > 0 && (
                        <p className="text-[9px] text-gray-400 font-mono truncate">
                          {Object.entries(item.inputs)
                            .map(([k, v]) => `${k}:${v}`)
                            .join(" | ")}
                        </p>
                      )}
                    </div>

                    {/* Quick copy, fav controls */}
                    <div className="absolute top-2.5 right-2.5 flex items-center gap-1 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => toggleFavorite(item.id)}
                        className={`p-1 rounded bg-white/5 hover:bg-white/10 transition-all ${
                          item.isFavorite ? "text-neon-pink" : "text-gray-500 hover:text-gray-300"
                        }`}
                        title="Favorite"
                      >
                        <Bookmark className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => deleteHistoryItem(item.id)}
                        className="p-1 rounded bg-white/5 hover:bg-white/10 text-gray-400 hover:text-neon-pink transition-all"
                        title="Delete"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Quick inspect view */}
                    <button
                      onClick={() => {
                        setActiveFeatureId(item.featureId);
                        setCurrentResult(item.result);
                        if (item.featureId === "quiz" && Array.isArray(item.result)) {
                          setQuizQuestions(item.result);
                          setQuizIsCompleted(false);
                          setQuizCurrentIndex(0);
                        }
                      }}
                      className="w-full text-left text-[11px] font-medium text-neon-blue hover:underline flex items-center gap-1 shrink-0"
                    >
                      {t("retrieveResult")}
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}

              {history.length === 0 && (
                <div className="p-6 text-center border border-dashed border-white/5 rounded-xl bg-white/1 text-gray-500 text-xs">
                  {t("noHistory")}
                </div>
              )}
            </div>

          </div>

        </aside>

        </div>
      </main>

      {/* CONFIRM BULK CLEAR MODAL */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fade-in">
          <div className="w-full max-w-sm rounded-2xl glass-panel border border-neon-pink/30 p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-neon-pink">
              <AlertCircle className="w-5 h-5 shrink-0" />
              <h3 className="font-display font-bold text-base text-white">{t("clearHistoryTitle")}</h3>
            </div>
            
            <p className="text-xs text-gray-300 leading-relaxed">
              {t("clearHistoryDesc")}
            </p>

            <div className="flex items-center justify-end gap-3.5 pt-1">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-400 bg-white/5 hover:bg-white/10 hover:text-white transition-all cursor-pointer"
              >
                {t("cancelBtn")}
              </button>
              <button
                onClick={clearAllHistory}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-neon-pink/20 hover:bg-neon-pink/40 border border-neon-pink/40 transition-all cursor-pointer"
              >
                {t("confirmErase")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BACK TO TOP FLOATING LAUNCHER */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple text-black font-extrabold shadow-[0_0_15px_rgba(0,240,255,0.4)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
          title={t("backToTop")}
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}

      {/* FOOTER */}
      <footer className="mt-16 border-t border-white/5 pt-8 text-center text-xs text-gray-500 space-y-2 relative z-10 max-w-7xl mx-auto px-4">
        <p className="font-display tracking-wide font-medium text-gray-400">{t("footerTitle")}</p>
        <p className="max-w-md mx-auto text-[11px] leading-relaxed">
          {t("footerDesc")}
        </p>
      </footer>

    </div>
  );
}
