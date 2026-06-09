const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");
const getRelevantDocument = require("./retriever");
const { detectAgentMode, getAgentInstruction } = require("./agentHelper");

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.get("/", (req, res) => {
    res.send("ErasmusAI Backend Running...");
});

app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;
        const history = req.body.history || [];
        const profile = req.body.profile || {};

        const relevantDocument = getRelevantDocument(userMessage);
        const agentMode = detectAgentMode(userMessage);
        const agentInstruction = getAgentInstruction(agentMode);

        const prompt = `
You are ErasmusAI, an AI-powered Erasmus Student Assistant.

Relevant Erasmus Document:
${relevantDocument}

Student Profile:
Country: ${profile.country || "Unknown"}
City: ${profile.city || "Unknown"}
Duration: ${profile.duration || "Unknown"}

Conversation History:
${history.map(item => `${item.sender}: ${item.message}`).join("\n")}

Agent Mode:
${agentMode}

${agentInstruction}

Rules:

PRIORITY ORDER:
1. Use the Erasmus Knowledge Base first.
2. Use Student Profile information when available.
3. Use Conversation History when relevant.
4. Use general Erasmus knowledge only if the answer is not available in the Knowledge Base.

BEHAVIOR:
- Behave like an experienced Erasmus Coordinator Assistant.
- Give practical and actionable answers.
- Personalize answers using the student's country, city and duration.
- Keep answers concise and easy to understand.
- Maximum 150 words.
- Use bullet points whenever possible.
- Explain Erasmus procedures step by step.

RESTRICTIONS:
- Do not invent official rules.
- If an official decision is required, advise contacting the Erasmus Coordinator or International Office.
- If the question is unrelated to Erasmus, politely refuse and explain your purpose.

ANSWER STYLE:
- Professional
- Friendly
- Student-focused
- Clear and structured

Student Question:
${userMessage}
`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash-lite",
            contents: prompt
        });

        res.json({ answer: response.text });

    } catch (error) {
        console.error(error);

        if (error.status === 429) {
            return res.status(429).json({
                answer: "ErasmusAI reached the free API limit. Please wait a little and try again."
            });
        }

        res.status(500).json({
            answer: "Sorry, ErasmusAI could not answer right now."
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});