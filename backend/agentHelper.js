function detectAgentMode(question) {
    const q = question.toLowerCase();

    if (
        q.includes("change my course") ||
        q.includes("change courses") ||
        q.includes("course change") ||
        q.includes("change lesson") ||
        q.includes("change subject")
    ) {
        return "ACTION_PLAN";
    }

    if (
        q.includes("before mobility") ||
        q.includes("before erasmus") ||
        q.includes("before going") ||
        q.includes("before departure") ||
        q.includes("prepare")
    ) {
        return "CHECKLIST";
    }

    if (
        q.includes("after mobility") ||
        q.includes("after erasmus") ||
        q.includes("after returning") ||
        q.includes("when i finish")
    ) {
        return "CHECKLIST";
    }

    if (
        q.includes("problem") ||
        q.includes("issue") ||
        q.includes("what should i do") ||
        q.includes("help me")
    ) {
        return "GUIDANCE";
    }

    return "NORMAL";
}

function getAgentInstruction(mode) {
    if (mode === "ACTION_PLAN") {
        return `
Response style:
Provide a clear action plan.
Use numbered steps.
Focus on what the student should do next.
`;
    }

    if (mode === "CHECKLIST") {
        return `
Response style:
Provide a checklist.
Use check marks.
Keep it practical and easy to follow.
`;
    }

    if (mode === "GUIDANCE") {
        return `
Response style:
Give supportive guidance.
Explain the safest next steps.
Mention contacting the coordinator if needed.
`;
    }

    return `
Response style:
Give a clear and concise answer.
`;
}

module.exports = {
    detectAgentMode,
    getAgentInstruction
};