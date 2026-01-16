import fs from 'fs';
import path from 'path';

// Load env vars manually
const envPath = path.resolve(process.cwd(), '.env.local');
let apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;

if (!apiKey && fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    const match = envContent.match(/GOOGLE_GENERATIVE_AI_API_KEY=(.*)/);
    if (match) {
        apiKey = match[1].trim();
        if (apiKey.startsWith('"') && apiKey.endsWith('"')) apiKey = apiKey.slice(1, -1);
    }
}

if (!apiKey) {
    console.error("❌ API Key missing");
    process.exit(1);
}

console.log("✅ API Key loaded (starts with):", apiKey.substring(0, 8) + "...");

async function listModels() {
    console.log("🔍 Fetching available models...");
    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`);

        if (!response.ok) {
            console.error("❌ HTTP Error:", response.status, response.statusText);
            const text = await response.text();
            console.error("Response:", text);
            return;
        }

        const data = await response.json();

        if (data.models) {
            console.log("✅ Available Models:");
            data.models.forEach(m => {
                if (m.name.includes("gemini")) {
                    console.log(` - ${m.name} [${m.supportedGenerationMethods.join(', ')}]`);
                }
            });
        } else {
            console.error("❌ No models found in response:", data);
        }

    } catch (error) {
        console.error("❌ Fetch Error:", error);
    }
}

listModels();
