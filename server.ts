import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // API endpoint for AI Tutor Chat
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, topic } = req.body;
      const apiKey = process.env.GEMINI_API_KEY;

      if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
        const ai = new GoogleGenAI({
          apiKey,
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build",
            },
          },
        });

        const response = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: message,
          config: {
            systemInstruction:
              "You are Jadebyte AI Tutor — an advanced, empathetic, and Socratic learning engine designed to help students learn 10x faster. Keep explanations concise, clear, and structured. Use emoji formatting, short analogies, key bullet points, and include a 1-question quick comprehension check at the end.",
          },
        });

        return res.json({
          text: response.text,
          success: true,
          source: "gemini",
        });
      }

      // Fallback AI Tutor response engine (if GEMINI_API_KEY is not set)
      const lower = (message || "").toLowerCase();
      let reply = "";
      let quiz = null;

      if (lower.includes("quantum") || lower.includes("physics")) {
        reply = `### ⚛️ Quantum Entanglement Explained Simply

Imagine you have two magical rolling dice in locked boxes. One box is in **New York** and the other is on **Mars**. 

When you open the box on Earth and see a **6**, the box on Mars instantly shows a **1** — no matter how far apart they are!

**3 Key Jadebyte Principles:**
1. **Superposition:** Particles don't have a fixed state until measured.
2. **Instant Correlation:** Measuring one particle fixes the state of its paired partner immediately.
3. **Information Limit:** You cannot use this to transmit faster-than-light messages, because the initial measurement outcome is strictly random.

💡 *Analogy:* Like a pair of left and right shoes placed into separate sealed boxes. Finding the left shoe on Earth automatically guarantees the shoe on Mars is the right shoe!`;
        quiz = {
          question: "Does quantum entanglement allow sending arbitrary data faster than light?",
          options: ["Yes, instantly", "No, random outcomes prevent FTL communication", "Only in vacuum"],
          correctIndex: 1
        };
      } else if (lower.includes("react") || lower.includes("hook")) {
        reply = `### ⚛️ React Hooks Core Concepts

React Hooks allow functional components to hook into React state and lifecycle features without writing class components.

**Essential Hooks Overview:**
- \`useState\`: Local component state preservation across renders.
- \`useEffect\`: Managing side-effects (API calls, subscriptions, DOM mutations).
- \`useMemo\` & \`useCallback\`: Performance optimization via reference caching.

\`\`\`tsx
// Quick Example: Counter Hook
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return <button onClick={() => setCount(count + 1)}>Count: {count}</button>;
}
\`\`\`

💡 *Jadebyte Tip:* Never call hooks inside loops, conditions, or nested functions to keep hook call order strictly deterministic!`;
        quiz = {
          question: "Why must React Hooks be called at the top level of a component?",
          options: ["To guarantee call order stays identical across renders", "To speed up compilation", "To enable CSS modules"],
          correctIndex: 0
        };
      } else if (lower.includes("machine learning") || lower.includes("study plan") || lower.includes("plan")) {
        reply = `### 🤖 5-Minute Crash Study Plan: Machine Learning Essentials

Here is your tailored **Jadebyte 10x Fast-Track Syllabus**:

1. **Step 1: Core Concepts (1 min)**
   - Supervised (Labeled data), Unsupervised (Clustering), Reinforcement Learning (Reward-based).
2. **Step 2: Key Math Foundations (1 min)**
   - Linear Algebra (Vectors, Matrices), Calculus (Gradients), Probability.
3. **Step 3: Classic Algorithms (1 min)**
   - Linear Regression, Decision Trees, Neural Networks.
4. **Step 4: Training Loop (1 min)**
   - Forward pass ➡️ Loss calculation ➡️ Backpropagation ➡️ Weight update.
5. **Step 5: Active Practice (1 min)**
   - Build a handwritten digit classifier using PyTorch or TensorFlow!`;
        quiz = {
          question: "Which learning paradigm uses labeled input-output pairs?",
          options: ["Supervised Learning", "Unsupervised Learning", "Reinforcement Learning"],
          correctIndex: 0
        };
      } else {
        reply = `### 🚀 Jadebyte AI Tutor Guidance: "${message}"

Great question! Let's break this down into digestible concepts using the **Jadebyte 10x Speed Learning Framework**:

1. **The Core Intuition:** Simplify the core mechanism into a single sentence.
2. **First-Principles Breakdown:** Deconstruct into 3 foundational pillars.
3. **Real-world Analogy:** Relate the concept to a everyday physical experience.
4. **Active Recall Check:** Test your retention with a quick conceptual check.

*Want to dive deeper into this topic? Ask me for a mindmap, a 3-question test, or a step-by-step code example!*`;
        quiz = {
          question: "What is the most effective technique for long-term retention according to learning science?",
          options: ["Active Recall & Spaced Repetition", "Passive Re-reading", "Highlighting Textbooks"],
          correctIndex: 0
        };
      }

      res.json({
        text: reply,
        quiz,
        success: true,
        source: "jadebyte_simulated",
      });
    } catch (err: any) {
      console.error("Chat error:", err);
      res.status(500).json({ error: "Failed to generate tutor response." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
