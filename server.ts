import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

// Parse incoming JSON payloads
app.use(express.json());

// Lazy-initialized Gemini AI Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not configured in Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Check configuration status
app.get("/api/config-status", (req, res) => {
  res.json({
    configured: !!process.env.GEMINI_API_KEY,
  });
});

// Local Fallback Generator for when Gemini API Key is denied or blocked
function getLocalFallbackResponse(featureId: string, inputs: any): any {
  const randElement = (arr: any[]) => arr[Math.floor(Math.random() * arr.length)];

  switch (featureId) {
    case "roast": {
      const target = inputs?.target || "someone";
      const roasts = [
        `Ah, "${target}". You look like the type of person who carefully organizes their sock drawer by color but still ends up wearing mismatched crocs to a job interview.`,
        `Honestly, "${target}" is giving off major "I spent 4 hours choosing a Netflix movie only to fall asleep during the intro logo" energy.`,
        `Oh, "${target}"... I've seen more charisma in a wet slice of sourdough bread. You probably think adding salt to boiled rice is culinary adventure.`,
        `If procrastination was an Olympic sport, "${target}" would probably win a silver medal because actually getting up to collect the gold is too much physical labor.`,
        `You know "${target}", your vibe is basically a low-battery notification on an iPad. Necessary but incredibly draining.`
      ];
      return randElement(roasts);
    }

    case "joke": {
      const type = inputs?.type || "dad";
      if (type === "nerd" || type === "programming") {
        return "Why do programmers wear glasses? Because they can't C#!";
      }
      if (type === "pun") {
        return "I'm reading a book on anti-gravity. I just can't put it down!";
      }
      const jokes = [
        "Why was the computer cold? It left its Windows open!",
        "There are 10 types of people in the world: those who understand binary, and those who don't.",
        "How many programmers does it take to change a light bulb? None, that's a hardware problem!",
        "Why do Java developers wear glasses? Because they don't C#!"
      ];
      return randElement(jokes);
    }

    case "wyr-gen": {
      const questions = [
        {
          optionA: "Always speak in Shakespearean rhyme ('Thou art...', 'Methinks...')",
          optionB: "Always move by doing the moonwalk wherever you go",
          category: "Public Humiliation"
        },
        {
          optionA: "Only eat extremely spicy ghost pepper wings for every breakfast",
          optionB: "Only drink warm carbonated gravy as your coffee substitute",
          category: "Culinary Nightmare"
        },
        {
          optionA: "Your phone battery is permanently at 2%, but never dies",
          optionB: "Your Wi-Fi is blazing fast but disconnects for 10 seconds every 2 minutes",
          category: "Modern Anxiety"
        },
        {
          optionA: "Have a tiny, friendly squirrel permanently living on your shoulder",
          optionB: "Have a majestic but noisy parrot that screams your search history in public",
          category: "Animal Companions"
        }
      ];
      return randElement(questions);
    }

    case "wyr-explain": {
      const optA = inputs?.optionA || "Option A";
      const optB = inputs?.optionB || "Option B";
      const choice = inputs?.choice || "A";
      const selected = choice === "A" ? optA : optB;
      
      return `By choosing "${selected}", you have shown a profound level of self-preservation mixed with absolute inner chaos. This decision screams "I make choices based on chaotic-neutral energy." You probably enjoy pineapple on pizza and watching drama unfold in group chats.`;
    }

    case "story": {
      const topic = inputs?.topicOrWords || "coding all night";
      const mode = inputs?.mode || "funny";
      return `### The Extraordinary Chronicles of: *${topic}*

Once upon a time, in a world not so different from ours, there was a brave soul who embarked on a quest involving **${topic}**. 

The goal was simple, yet highly elusive. Every step forward seemed to invite some sort of hilarious cosmic intervention. In this ${mode} tale, our protagonist encountered obstacles ranging from a highly opinionated coffee machine to a sudden existential crisis caused by a typo in a text message.

In the end, victory was claimed, but at what cost? A cold cup of tea, three sleepless nights, and a newfound respect for the laws of physics. 

*Moral of the story: Never underestimate the power of sheer determination (and a lot of caffeine).*`;
    }

    case "truth-or-dare": {
      const prompts = [
        { type: "TRUTH", prompt: "What is the most embarrassing song you have secretly played on repeat for hours?" },
        { type: "TRUTH", prompt: "If you could trade lives with one cartoon character for a day, who would it be and why?" },
        { type: "DARE", prompt: "Text your best friend 'I know what you did' and don't reply to their response for 10 minutes." },
        { type: "DARE", prompt: "Do a dramatic reading of the ingredients on the nearest food item in an opera voice." }
      ];
      return randElement(prompts);
    }

    case "pickup": {
      const lines = [
        "Are you a keyboard? Because you're just my type.",
        "Are you Wi-Fi? Because I'm feeling a really strong connection here.",
        "Do you have a band-aid? Because I scraped my knee falling for you.",
        "Is your name Google? Because you have everything I've been searching for.",
        "Are you made of Copper and Tellurium? Because you are Cu-Te!"
      ];
      return randElement(lines);
    }

    case "movie": {
      return [
        { title: "The Ultimate Chillout", genre: "Comedy/Adventure", year: 2024, reason: "A spectacular feel-good journey perfect to distract you from your existential worries." },
        { title: "Vibe Shift", genre: "Sci-Fi/Thriller", year: 2023, reason: "An incredible mind-bending plot that matches your current energetic state." },
        { title: "Comfort Food Movie", genre: "Romance/Drama", year: 2022, reason: "Like a warm hug in cinematographic form, exactly what your soul is begging for." },
        { title: "Boredom Buster", genre: "Action/Comedy", year: 2024, reason: "High octane action meets ridiculous punchlines to instantly cure your boredom." },
        { title: "The Slow Burn", genre: "Mystery", year: 2021, reason: "For when you want to put on your detective hat and overthink everything." }
      ];
    }

    case "song": {
      return [
        { title: "Spirits High", artist: "The Solar Flares", genre: "Indie Pop", reason: "An upbeat, warm record that will immediately lift your mood." },
        { title: "Midnight Walk", artist: "Lofi Horizon", genre: "Chillhop", reason: "Perfect, smooth background texture to soothe your overactive mind." },
        { title: "Infinite Loop", artist: "Syntax Error", genre: "Synthwave", reason: "Retro-futuristic driving beats that will fuel your productivity or daydreaming." },
        { title: "Electric Pulse", artist: "Neon Youth", genre: "Electronic", reason: "High-energy drums and bass to get you moving around the room." },
        { title: "Whispering Trees", artist: "Acoustic Dreams", genre: "Folk", reason: "A pure, acoustic, and organic track to ground you after a long digital day." }
      ];
    }

    case "quiz": {
      return [
        {
          question: "Which of these is the actual official name of a real programming language?",
          options: ["Brainfuck", "Mindbreak", "C-Double-Minus", "Scripto-matic"],
          correctIndex: 0,
          explanation: "Yes, Brainfuck is an esoteric programming language created in 1993, famous for its extreme minimalism and near-unreadable syntax."
        },
        {
          question: "What was the first commercial webcam used for?",
          options: ["Monitoring a coffee pot", "Checking office weather", "Spying on a pet hamster", "Online gaming"],
          correctIndex: 0,
          explanation: "At Cambridge University, researchers set up a webcam to see if the Trojan Room coffee pot was empty without walking all the way there."
        },
        {
          question: "In internet culture, what does the acronym 'GOAT' stand for?",
          options: ["Greatest Of All Time", "Get Out And Talk", "Generic Online Adventure Tool", "Goats On A Train"],
          correctIndex: 0,
          explanation: "GOAT stands for Greatest Of All Time, used to honor legendary figures in sports, music, and art."
        },
        {
          question: "Which company originally developed the Java programming language?",
          options: ["Sun Microsystems", "Microsoft", "Apple", "IBM"],
          correctIndex: 0,
          explanation: "Java was originally developed by James Gosling at Sun Microsystems and released in 1995."
        },
        {
          question: "Which keyboard shortcut is universally used to copy text?",
          options: ["Ctrl + C", "Ctrl + V", "Ctrl + X", "Ctrl + Z"],
          correctIndex: 0,
          explanation: "Ctrl + C (or Cmd + C on Mac) copies selected item or text to clipboard."
        }
      ];
    }

    case "challenge": {
      return {
        title: "The Silent Mime Challenge",
        task: "Go to someone in your house (or send a video to a friend) and try to explain that you want a sandwich using only exaggerated hand gestures and facial expressions. No talking or typing allowed!",
        difficulty: "Medium",
        whyItIsFun: "It forces you to step out of your comfort zone and creates a highly amusing, confusing interaction."
      };
    }

    case "caption": {
      return [
        "Keeping it simple, keeping it real. ✨",
        "Proof that I actually exist outside of group chats.",
        "Sipping coffee and minding my own business.",
        "Not all who wander are lost, some of us are just looking for the snacks.",
        "Just a human doing human things."
      ];
    }

    case "nickname": {
      const name = inputs?.name || "Player";
      return [
        { nickname: `${name} the Zen Master`, explanation: "Earned for your legendary ability to stay calm and do absolutely nothing for hours." },
        { nickname: `Captain Sarcasm`, explanation: "Given because your voice is naturally 80% sarcastic comments and 20% carbon dioxide." },
        { nickname: `${name} Byte-Sized`, explanation: "A neat tech-savvy nickname for someone who always gets straight to the point." },
        { nickname: `The Midnight Snack Raider`, explanation: "For your highly synchronized kitchen expeditions at 2:00 AM." },
        { nickname: `Caffeine Engine`, explanation: "Because your circulatory system is basically 95% premium roasted coffee bean extract." }
      ];
    }

    case "superpower": {
      return {
        powerName: "Instant Nap Activation",
        description: "The ability to fall into a deep, restful sleep in any environment, on any surface, within 1.5 seconds flat.",
        signatureMove: "Vertical Snooze - sleeping standing up in a crowded subway without losing balance.",
        drawback: "You always wake up with the strong sensation that it is the year 2099.",
        utility: "Saves hours of tossing and turning, instantly skips boring long-distance flights, and recharges your battery at will."
      };
    }

    case "excuse": {
      return [
        { title: "The Time Rift Incident", excuse: "I accidentally entered a micro-time-dilation rift in the elevator lobby. To me, I was only gone for 2 seconds, but apparently, 2 hours passed in your dimension.", believability: "15% - Extremely high sci-fi risk, might get you referred to HR or a physicist." },
        { title: "The Neighbor's Escape Artist", excuse: "My neighbor's pet iguana escaped and was sitting directly on top of my car's windshield. I couldn't drive because it was sunbathing and looked extremely peaceful. I didn't want to disturb its zen.", believability: "88% - Too specific to be entirely made up, highly sympathetic animal-lover excuse." },
        { title: "The Rogue Software Update", excuse: "My smart door lock initiated an unskippable firmware update that locked me inside my apartment for exactly 45 minutes while playing elevator jazz. I was literally a hostage to modern home automation.", believability: "95% - Extremely believable in the IoT age." }
      ];
    }

    default:
      return "Something uniquely funny went wrong here.";
  }
}

// Primary Endpoint for all AI Features
app.post("/api/generate", async (req, res) => {
  try {
    const { featureId, inputs } = req.body;
    if (!featureId) {
      return res.status(400).json({ error: "Missing featureId parameter." });
    }

    const ai = getGeminiClient();
    let prompt = "";
    let systemInstruction = "You are the witty, highly engaging, and funny AI host of TimePass AI Hub. Your goal is to entertain the user with hilarious, clean, respectful, yet extremely creative and witty responses.";
    let responseMimeType: "application/json" | "text/plain" = "text/plain";

    switch (featureId) {
      case "roast": {
        const { target, level } = inputs || {};
        const cleanTarget = target ? target.substring(0, 150) : "someone who forgot to provide a description";
        const roastLevel = level || "soft";
        
        prompt = `Generate a highly entertaining, witty, and extremely funny roast of a person based on their description: "${cleanTarget}". 
Roast severity: ${roastLevel.toUpperCase()}. 
IMPORTANT rules:
1. It must be hilarious, sharp, and witty.
2. It must NEVER be truly hateful, abusive, toxic, or cross the line into bullying. Keep it friendly but biting.
3. No bad language or slurs.
Make it sound conversational and clever.`;
        break;
      }

      case "joke": {
        const { type } = inputs || {};
        const jokeType = type || "dad";
        prompt = `Generate a super funny joke. Category: ${jokeType.toUpperCase()} Joke.
Ensure the joke is complete, punchy, in standard English, and actually funny.`;
        break;
      }

      case "wyr-gen": {
        prompt = `Generate one highly unique, funny, and absurd 'Would You Rather' question. 
It should present two challenging, funny, or bizarre options that are both tough to choose between.
Return the output as a valid JSON object with exactly the following structure:
{
  "optionA": "Detailed first funny/absurd option",
  "optionB": "Detailed second funny/absurd option",
  "category": "A funny category name"
}`;
        responseMimeType = "application/json";
        break;
      }

      case "wyr-explain": {
        const { optionA, optionB, choice } = inputs || {};
        prompt = `The user faced this 'Would You Rather' question:
Option A: "${optionA}"
Option B: "${optionB}"
The user chose: "${choice === 'A' ? optionA : optionB}" (Choice ${choice}).

Analyze their choice and write a hilarious, lighthearted, and playful pseudo-psychological analysis of what this says about their personality. 
Keep it short (2 to 3 sentences), highly sarcastic or incredibly witty, and absolutely playful.`;
        break;
      }

      case "story": {
        const { topicOrWords, mode, length } = inputs || {};
        const storyTopic = topicOrWords ? topicOrWords.substring(0, 200) : "A programmer trying to talk to humans";
        const storyMode = mode || "funny";
        const storyLength = length || "short";
        
        prompt = `Write a highly engaging, creative, and entertaining story.
Topic or 3 words: "${storyTopic}"
Story Genre/Mode: ${storyMode.toUpperCase()}
Desired Length: ${storyLength.toUpperCase()} (Short: ~150 words, Medium: ~300 words, Long: ~500 words)

Rules:
- Make sure it fits the chosen genre perfectly (funny, adventure, sci-fi, fantasy, horror, mystery).
- Use rich formatting, descriptive paragraphs, and clean prose.
- Output the story using clean Markdown.`;
        break;
      }

      case "truth-or-dare": {
        const { type, difficulty } = inputs || {};
        const playType = type || "random"; // truth, dare, random
        const diff = difficulty || "medium";
        
        prompt = `Generate a highly engaging task/prompt for a game of Truth or Dare.
Requested type: ${playType.toUpperCase()} (If "RANDOM", choose either TRUTH or DARE yourself).
Difficulty/Context: ${diff.toUpperCase()} (EASY, MEDIUM, HARD, PARTY).

Format your response as a valid JSON object:
{
  "type": "TRUTH" or "DARE",
  "prompt": "The actual question to answer or action to perform"
}`;
        responseMimeType = "application/json";
        break;
      }

      case "pickup": {
        const { category } = inputs || {};
        const cat = category || "cheesy";
        prompt = `Generate a single master-class pickup line in the following category: "${cat.toUpperCase()}".
Make it incredibly witty, charming, cheesy, cringe, or intelligent. Ensure it is extremely punchy, written in English, and fun to read.`;
        break;
      }

      case "movie": {
        const { mood } = inputs || {};
        const currentMood = mood ? mood.substring(0, 100) : "bored and looking for an adventure";
        
        prompt = `The user's current mood/vibe is: "${currentMood}".
Recommend exactly 5 movies that perfectly match this mood or help them elevate/complement it.
Return the output as a valid JSON array of objects, where each object has exactly these keys:
- "title": Title of the movie
- "genre": Genre of the movie
- "year": Year of release (as string or number)
- "reason": A short, witty, and highly persuasive reason why this fits their current mood.

Ensure the recommendations are authentic, diverse, and fun.`;
        responseMimeType = "application/json";
        break;
      }

      case "song": {
        const { mood } = inputs || {};
        const currentMood = mood ? mood.substring(0, 100) : "energetic and ready to conquer the world";
        
        prompt = `The user's current mood/vibe is: "${currentMood}".
Recommend exactly 5 tracks/songs with artist names that fit this vibe.
Return the output as a valid JSON array of objects, where each object has exactly these keys:
- "title": Song title
- "artist": Artist name
- "genre": Genre of the song
- "reason": A short, charming 1-sentence reason why it is perfect for this mood.`;
        responseMimeType = "application/json";
        break;
      }

      case "quiz": {
        const { topic } = inputs || {};
        const quizTopic = topic ? topic.substring(0, 100) : "General Trivia";
        
        prompt = `Generate an interactive AI Quiz on the topic: "${quizTopic}".
Generate exactly 5 multiple-choice questions (MCQs).
Each question must have exactly 4 options.
Return the output as a valid JSON array of objects with this precise structure:
[
  {
    "question": "The question text",
    "options": ["Option 1", "Option 2", "Option 3", "Option 4"],
    "correctIndex": 0, // index of correct option (0-3)
    "explanation": "A fun, educational, and witty explanation of why this option is correct."
  }
]`;
        responseMimeType = "application/json";
        break;
      }

      case "challenge": {
        const { mode } = inputs || {};
        const challengeMode = mode || "solo"; // solo, friends, outdoor, indoor
        
        prompt = `Generate a completely unique, safe, slightly absurd, and highly entertaining challenge that the user can perform.
Challenge Category: ${challengeMode.toUpperCase()} (SOLO, FRIENDS, OUTDOOR, INDOOR).

Format your response as a valid JSON object:
{
  "title": "A catchy, fun title for the challenge",
  "task": "A clear, funny step-by-step instruction of what they must do",
  "difficulty": "Easy", "Medium", "Hard", or "Legendary",
  "whyItIsFun": "A witty explanation of why this challenge will cure their boredom"
}`;
        responseMimeType = "application/json";
        break;
      }

      case "caption": {
        const { context, platform } = inputs || {};
        const cleanContext = context ? context.substring(0, 200) : "A cozy coffee morning";
        const plat = platform || "instagram";
        
        prompt = `Generate exactly 5 highly engaging, extremely creative social media captions tailored specifically for "${plat.toUpperCase()}" based on this vibe/photo description: "${cleanContext}".
Make them modern, distinct, and appropriate for the platform (e.g. hashtags and witty brevity for X/Twitter, elegant aesthetics with emojis for Instagram, engaging and relatable for Facebook).
Return the response as a valid JSON array of strings:
[
  "Caption option 1",
  "Caption option 2",
  "Caption option 3",
  "Caption option 4",
  "Caption option 5"
]`;
        responseMimeType = "application/json";
        break;
      }

      case "nickname": {
        const { name, hobby, personality } = inputs || {};
        const uName = name ? name.substring(0, 50) : "Anonymous User";
        const uHobby = hobby ? hobby.substring(0, 100) : "sleeping";
        const uPersonality = personality ? personality.substring(0, 100) : "sarcastic but friendly";
        
        prompt = `Generate exactly 5 unique, extremely cool, or hilariously fitting nicknames for a person.
User details:
- Name: "${uName}"
- Hobby: "${uHobby}"
- Personality/Traits: "${uPersonality}"

Return the response as a valid JSON array of objects, each with:
{
  "nickname": "The suggested nickname",
  "explanation": "A hilarious, witty 1-sentence explanation of why they earned this name."
}`;
        responseMimeType = "application/json";
        break;
      }

      case "superpower": {
        const { theme } = inputs || {};
        const superpowerTheme = theme || "laziness";
        
        prompt = `Generate a completely unique, imaginary, and highly creative superpower based on the theme: "${superpowerTheme.toUpperCase()}".
Ensure it is funny, highly original, and descriptive.
Return the response as a valid JSON object:
{
  "powerName": "Catchy and majestic/funny name of the power",
  "description": "What this power actually lets the user do in details",
  "signatureMove": "Name and description of their epic ultimate attack/ability",
  "drawback": "A hilarious side-effect or severe drawback when using this power",
  "utility": "How this power can be useful in everyday mundane life"
}`;
        responseMimeType = "application/json";
        break;
      }

      case "excuse": {
        const { situation, category } = inputs || {};
        const cleanSituation = situation ? situation.substring(0, 150) : "being late to an appointment";
        const cat = category || "office";
        
        prompt = `Generate exactly 3 highly creative, hilarious, and bizarrely detailed excuses for this scenario:
Situation: "${cleanSituation}"
Context: "${cat.toUpperCase()}" (School, Office, Friends, Family).

Return the response as a valid JSON array of objects, each with:
{
  "title": "A witty title for the excuse",
  "excuse": "The actual full excuse explanation to give",
  "believability": "A percentage (e.g. '12%' or '98%') with a funny explanation of why it works or fails"
}`;
        responseMimeType = "application/json";
        break;
      }

      default:
        return res.status(400).json({ error: `Unknown featureId: ${featureId}` });
    }

    // Call Gemini API using gemini-3.5-flash
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType,
        temperature: 1.0, // High temperature for creative and funny tasks
      },
    });

    const resultText = response.text || "";

    if (responseMimeType === "application/json") {
      try {
        // Try parsing the response to ensure it's valid JSON
        const parsedJson = JSON.parse(resultText.trim());
        return res.json({ data: parsedJson });
      } catch (parseError) {
        console.error("JSON parsing failed, retrying once or cleaning response", resultText);
        // Sometimes the model wraps the output with markdown backticks even with JSON mimeType
        const cleanText = resultText
          .replace(/```json/gi, "")
          .replace(/```/g, "")
          .trim();
        try {
          const secondParse = JSON.parse(cleanText);
          return res.json({ data: secondParse });
        } catch (e) {
          return res.status(500).json({
            error: "Failed to parse AI structured response as JSON.",
            raw: resultText,
          });
        }
      }
    }

    return res.json({ data: resultText });

  } catch (error: any) {
    console.error("Error generating content via Gemini:", error);
    
    // Check if the error is due to permission denied or project blocked
    const errorStr = String(error.message || JSON.stringify(error) || error);
    const isDenied = errorStr.includes("PERMISSION_DENIED") || 
                     errorStr.includes("denied access") || 
                     errorStr.includes("403") ||
                     errorStr.includes("denied");

    if (isDenied) {
      console.log(`[API Fallback] Live Gemini API call failed with PERMISSION_DENIED. Serving premium mock fallback for ${req.body.featureId}.`);
      try {
        const fallbackData = getLocalFallbackResponse(req.body.featureId, req.body.inputs);
        return res.json({
          data: fallbackData,
          fallbackMode: true,
          notice: "TimePass AI is running in offline/fallback mode because the project's Gemini API key has been denied access."
        });
      } catch (fallbackErr) {
        console.error("Fallback generator failed:", fallbackErr);
      }
    }

    res.status(500).json({
      error: error.message || "An unexpected error occurred while communicating with the AI backend.",
    });
  }
});

// Serve static assets in production or boot Vite in development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Vite dev mode active. Integrating Vite middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Production mode active. Serving static files from 'dist'...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`TimePass AI Hub server running on http://localhost:${PORT}`);
  });
}

startServer();
