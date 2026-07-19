const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_KEY,
});

async function reviewCode(code) {
  const prompt = `
You are an expert Senior Software Engineer with 15+ years of experience.

Your task is to review the following code like a real senior developer during a pull request.

Provide your review in Markdown using the following sections:

# Overall Rating
Give a score out of 10.

# Summary
Briefly explain what the code does.

# Bugs
List any logical, syntax, or runtime bugs.

# Performance
Suggest performance improvements.

# Readability
Suggest improvements in naming, formatting, and structure.

# Best Practices
Mention industry standards that should be followed.

# Security
Point out any vulnerabilities.

# Scalability
Explain whether this code will scale well.

# Clean Code Suggestions
Recommend cleaner approaches.

# Improved Code
Rewrite the code following best practices.

Only provide constructive feedback.

Here is the code:

\`\`\`javascript
${code}
\`\`\`
`;

  const response = await ai.models.generateContent({
   model: "gemini-3.5-flash",
    contents: prompt,
  });

  return response.text;
}

module.exports = reviewCode;