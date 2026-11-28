import { Pollinations } from "@pollinations/sdk";

export async function generateChangelogEntry(commitMessage, apiKey) {
    const pollinations = new Pollinations({ apiKey });
    const text = await pollinations.text(
        `Rewrite this Git commit message as one concise, friendly release-note sentence. Return only the rewritten sentence.

${commitMessage}`,
        {
            model: "openai/gpt-5.4-nano",
            systemPrompt: "You are a professional changelog writer.",
        },
    );
    return text.trim() || commitMessage;
}
