import { PERSONAL_KB, KnowledgeItem } from "@/data/kb";

export async function matchContext(query: string, limit: number = 3): Promise<KnowledgeItem[]> {
    console.log(`[RAG] Searching for: "${query}" in KB size: ${PERSONAL_KB.length}`);
    try {
        // 1. Basit normalizasyon
        const normalizedQuery = query.toLowerCase();
        const keywords = normalizedQuery
            .split(/\s+/)
            .filter((word) => word.length > 2);

        // 2. Skorlama
        const scoredItems = PERSONAL_KB.map((item) => {
            let score = 0;
            // Safety Check
            if (!item.content || !item.title) return { item, score: 0 };

            const contentLower = item.content.toLowerCase();
            const titleLower = item.title.toLowerCase();
            const tagsLower = (item.tags || []).map(t => t.toLowerCase());

            keywords.forEach((word) => {
                if (contentLower.includes(word)) score += 1;
                if (titleLower.includes(word)) score += 3;
                if (tagsLower.some(t => t.includes(word))) score += 5;
            });

            return { item, score };
        });

        // 3. Sıralama ve Filtreleme
        const results = scoredItems
            .filter((res) => res.score > 0)
            .sort((a, b) => b.score - a.score)
            .slice(0, limit)
            .map((res) => res.item);

        console.log(`[RAG] Found ${results.length} matches.`);

        // Fallback for bio
        if (results.length === 0 && (normalizedQuery.includes("kim") || normalizedQuery.includes("bahset"))) {
            const bio = PERSONAL_KB.find(k => k.category === 'bio');
            if (bio) return [bio];
        }

        return results;
    } catch (e) {
        console.error("[RAG] Internal Error:", e);
        return [];
    }
}
