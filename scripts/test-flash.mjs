import fs from 'fs';
import path from 'path';
import { google } from '@ai-sdk/google';
import { generateText } from 'ai';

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

process.env.GOOGLE_GENERATIVE_AI_API_KEY = apiKey;

async function testModel() {
    const modelName = 'gemini-2.0-flash';
    console.log(`🚀 Testing ${modelName}...`);
    try {
        const { text } = await generateText({
            model: google(modelName),
            prompt: 'Respond with "WORKING"',
        });
        console.log(`✅ ${modelName} Response: "${text}"`);
    } catch (error) {
        console.error(`❌ ${modelName} Failed:`, error.message);
    }
}

testModel();
