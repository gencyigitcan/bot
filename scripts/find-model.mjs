import { google } from '@ai-sdk/google';
import { generateText } from 'ai';
import fs from 'fs';
import path from 'path';

const envPath = path.resolve(process.cwd(), '.env.local');
let apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;

if (!apiKey && fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf-8');
    const match = envContent.match(/GOOGLE_GENERATIVE_AI_API_KEY=(.*)/);
    if (match) apiKey = match[1].trim().replace(/^"|"$/g, '');
}

if (!apiKey) { console.error("❌ API Key missing"); process.exit(1); }
process.env.GOOGLE_GENERATIVE_AI_API_KEY = apiKey;

const candidates = [
    'gemini-1.5-flash',
    'gemini-1.5-pro',
    'gemini-2.0-flash',
    'gemini-2.0-flash-lite-preview-02-05',
    'gemini-2.5-flash',
    'gemini-pro'
];

async function findWorkingModel() {
    console.log("🕵️ Searching for a working model...");

    for (const model of candidates) {
        process.stdout.write(`Testing ${model}... `);
        try {
            const { text } = await generateText({
                model: google(model),
                prompt: 'Hit me',
            });
            console.log(`✅ WORKS! Response: "${text}"`);
            console.log(`\n🎉 VICTORY! Use model: "${model}"`);
            return;
        } catch (error) {
            let msg = error.message;
            if (msg.includes("404")) msg = "Not Found";
            if (msg.includes("429")) msg = "Quota Exceeded";
            console.log(`❌ Fail: ${msg.slice(0, 50)}...`);
        }
    }
    console.error("\n😭 No working models found. Check your API Key billing/status.");
}

findWorkingModel();
