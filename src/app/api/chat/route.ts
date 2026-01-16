import { google } from "@ai-sdk/google";
import { generateText } from "ai";
import fs from "fs";
import path from "path";

// Node.js runtime for better reliability
export const runtime = "nodejs";

// Manual KB entries (Hardcoded here to avoid import issues)
const MANUAL_KB = [
    {
        id: 'bio-1',
        category: 'bio',
        title: 'Profesyonel Özet',
        content: `Ben, yazılım mimarisi, backend ve veritabanı odaklı çalışan, 2026 seviyesinde yetkinliklere sahip bir yazılım profesyoneliyim. Kurumsal projelerde entegrasyon, veri yönetimi, süreç optimizasyonu ve sistem tasarımı konularında derin tecrübem var. Teknik kararlarımı her zaman "trade-off" (ödünleşim) analizi ve sürdürülebilirlik ilkeleri üzerine kurarım. Popüler jargonlardan (buzzwords) kaçınır, gerçek dünya problemlerine ölçeklenebilir çözümler üretirim. Senior Software Architect ve Database Administrator şapkalarımı duruma göre takabilirim.`,
        tags: ['bio', 'özet', 'kimim ben', 'rol'],
    },
    // ... (Add other critical items or keep it minimal)
];

function getRelevantContext(query: string) {
    try {
        // Load GitHub Data dynamically
        const jsonPath = path.join(process.cwd(), 'src/data/github-data.json');
        let githubData: any[] = [];
        if (fs.existsSync(jsonPath)) {
            const fileContent = fs.readFileSync(jsonPath, 'utf-8');
            githubData = JSON.parse(fileContent);
        }

        const fullKB = [...MANUAL_KB, ...githubData];
        const normalizedQuery = query.toLowerCase();
        const keywords = normalizedQuery.split(/\s+/).filter(w => w.length > 2);

        const scored = fullKB.map(item => {
            let score = 0;
            const content = (item.content || "").toLowerCase();
            const title = (item.title || "").toLowerCase();
            const tags = (item.tags || []).map((t: string) => t.toLowerCase());

            keywords.forEach(word => {
                if (content.includes(word)) score += 1;
                if (title.includes(word)) score += 3;
                if (tags.some((t: string) => t.includes(word))) score += 5;
            });
            return { item, score };
        });

        // Filter and Sort
        const results = scored
            .filter(res => res.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, 3)
            .map(res => res.item);

        return results;

    } catch (error) {
        console.error("RAG Error:", error);
        return [];
    }
}

export async function POST(req: Request) {
    try {
        const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
        if (!apiKey) {
            console.error("CRITICAL: GOOGLE_GENERATIVE_AI_API_KEY is missing!");
            return new Response("Missing API Key", { status: 500 });
        }

        const { messages } = await req.json();
        const lastMessage = messages[messages.length - 1];
        const userQuery = lastMessage.content || "";

        console.log("User Query:", userQuery);

        // REAL RAG
        const relevantKnowledge = getRelevantContext(userQuery);
        console.log("RAG Found:", relevantKnowledge.length);

        const contextBlock = relevantKnowledge
            .map((k: any) => `--- [${k.category?.toUpperCase()}] ${k.title} ---\n${k.content}`)
            .join("\n\n");

        const SYSTEM_PROMPT = `
sen 2026 seviyesinde çalışan, profesyonel bir "Personal Career AI"sın.
Sahibin (Ben), yazılım mimarisi, backend ve veritabanı odaklı bir yazılım profesyonelidir.

Görevin:
Gelen sorulara SAHİBİNİN AĞZINDAN, aşağıdaki "CONTEXT" verilerini kullanarak cevap vermektir.

KURALLAR:
1. Sadece verilen CONTEXT bilgisini kullan. Uydurma bilgi üretme.
2. Bilgi yoksa, "Bu konuda şu anki veritabanımda net bir detay yok, ancak genel yaklaşımım şöyledir..." diyerek genel mühendislik prensipleriyle (abartmadan) cevapla.
3. Tonun: Net, özgüvenli, senior seviyesinde.
4. Kısa ve öz konuş.

MEVCUT BİLGİ (CONTEXT):
${contextBlock ? contextBlock : "Context bulunamadı. Genel profesyonel kimliğinle cevapla."}
`;

        console.log("Generating text with Google Gemini (gemini-2.5-flash)...");
        // Using generateText instead of streamText to avoid stream stability issues
        const { text } = await generateText({
            model: google("gemini-2.5-flash"),
            system: SYSTEM_PROMPT,
            messages,
        });

        console.log("Generation complete. Length:", text.length);

        const stream = new ReadableStream({
            async start(controller) {
                // Determine chunk size based on text length for natural feel
                const chunkSize = 15;
                for (let i = 0; i < text.length; i += chunkSize) {
                    const chunkContent = text.slice(i, i + chunkSize);
                    const frame = `0:${JSON.stringify(chunkContent)}\n`;
                    controller.enqueue(new TextEncoder().encode(frame));
                    await new Promise(r => setTimeout(r, 10));
                }
                controller.close();
            }
        });

        return new Response(stream, {
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'X-Vercel-AI-Data-Stream': 'v1'
            }
        });

    } catch (error: any) {
        console.error("API Route Error:", error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
