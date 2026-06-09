// lib/aiEngine.ts

type Message = {
  role: "user" | "bot";
  content: string;
};

type Intent = "greeting" | "lesson" | "code" | "question" | "unknown";

// 🔹 Tokenization
const tokenize = (text: string): string[] => {
  return text
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter(Boolean);
};

// 🔹 Similarity (Jaccard)
const similarity = (a: string[], b: string[]): number => {
  const setA = new Set(a);
  const setB = new Set(b);

  const intersection = new Set([...setA].filter(x => setB.has(x)));
  const union = new Set([...setA, ...setB]);

  return union.size === 0 ? 0 : intersection.size / union.size;
};

// 🔹 قاعدة بيانات صغيرة (intents)
const trainingData: { intent: Intent; patterns: string[] }[] = [
  {
    intent: "greeting",
    patterns: ["hi", "hello", "hey", "salam", "good morning"]
  },
  {
    intent: "lesson",
    patterns: ["teach me", "explain", "lesson", "learn programming"]
  },
  {
    intent: "code",
    patterns: ["give code", "example", "build", "create code", "fix bug"]
  },
  {
    intent: "question",
    patterns: ["what is", "how to", "why", "when"]
  }
];

// 🔹 detect intent بالـ scoring
const detectIntent = (input: string): Intent => {
  const tokens = tokenize(input);

  let bestIntent: Intent = "unknown";
  let bestScore = 0;

  for (const item of trainingData) {
    for (const pattern of item.patterns) {
      const score = similarity(tokens, tokenize(pattern));
      if (score > bestScore) {
        bestScore = score;
        bestIntent = item.intent;
      }
    }
  }

  return bestScore > 0.2 ? bestIntent : "unknown";
};

// 🔹 detect topic
const detectTopic = (input: string): string => {
  const topics = ["react", "next", "mongodb", "api", "css", "html", "javascript"];
  const tokens = tokenize(input);

  for (const topic of topics) {
    if (tokens.includes(topic)) return topic;
  }

  return "general";
};

// 🔹 memory
 const chatMemory: Message[] = [];

export const generateSmartResponse = (userInput: string): string => {
  const intent = detectIntent(userInput);
  const topic = detectTopic(userInput);

  chatMemory.push({ role: "user", content: userInput });

  let response = "";

  // 🎯 Greeting
  if (intent === "greeting") {
    response = "Hey 👋 I'm your AI assistant. What do you want to build today?";
  }

  // 📚 Lesson
  else if (intent === "lesson") {
    if (topic === "react") {
      response =` React Lesson:
Components are reusable UI parts.
Example:
function App() {
  return <h1>Hello</h1>;
}`;
    } else {
      response = "Tell me the topic you want to learn 📚";
    }
  }

  // 💻 Code
  else if (intent === "code") {
    if (topic === "css") {
      response = `Modern Button:
button {
  background: linear-gradient(to right, purple, pink);
  padding: 10px;
  border-radius: 12px;
}`;
    } else {
      response = "Tell me what you want to build 💻";
    }
  }

  // ❓ Question
  else if (intent === "question") {
    response =` Good question 🤔
"${userInput}"

Let’s break it step by step...`;
  }

  // 🎲 fallback ذكي
  else {
    response = `I'm sorry im still learning  but I think you're asking about "${topic}".
Can you give more details?`;
  }

  chatMemory.push({ role: "bot", content: response });

  return response;
};

// 🔹 get memory
export const getChatMemory = (): Message[] => chatMemory;