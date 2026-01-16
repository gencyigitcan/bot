import { matchContext } from "../src/lib/rag";
import { PERSONAL_KB } from "../src/data/kb";

const testCases = [
    // --- TEMEL KİMLİK & ROL ---
    "Kendinden bahseder misin?",
    "Hangi pozisyonda çalışıyorsun?",
    "Yazılım mimarisi yaklaşımın nedir?",
    "Hangi programlama dillerine hakimsin?",
    "Database Administrator olarak tecrüben var mı?",

    // --- TEKNİK DETAY & MİMARİ ---
    "Monolith mi Microservices mi?",
    "ACID vs Eventual Consistency hakkında ne düşünüyorsun?",
    "Yüksek trafikli bir sistemde 'Race Condition' nasıl çözülür?",
    "Legacy bir sistemi nasıl modernize edersin?",
    "CAP teoremi nedir ve projelerinde nasıl kullanırsın?",
    "Strangler Fig pattern nedir?",

    // --- PROJELER & DENEYİM ---
    "Bana e-ticaret stok sorunuyla ilgili case study'ni anlat.",
    "Black Friday'de nasıl bir çözüm ürettin?",
    "En zorlu projen neydi?",
    "Outbox pattern'i nerede kullandın?",
    "Redis'i hangi amaçlarla kullanıyorsun?",

    // --- GITHUB & OPEN SOURCE ---
    // (Localde GitHub verisi çekildiyse buradan cevap dönmeli)
    "GitHub profilinde hangi projeler var?",
    "Açık kaynak katkıların neler?",

    // --- SOFT SKILLS & INTERVIEW ---
    "Bir Product Manager ile anlaşamazsan ne yaparsın?",
    "Neden seni işe almalıyız?",
    "Ekip içinde çatışma yönetimi yaklaşımın nedir?",
    "Sürekli öğrenmeyi nasıl sağlıyorsun?"
];

async function runTest() {
    console.log("🧪 BAŞLIYOR: Personal Career AI - RAG Doğruluk Testi\n");
    let passed = 0;

    for (const query of testCases) {
        // Mock RAG fonksiyonunu çağır
        const results = await matchContext(query, 3);

        const hasMatch = results.length > 0;
        const topMatch = results[0]; // En iyi eşleşme

        console.log(`soru: "${query}"`);
        if (hasMatch) {
            console.log(`✅ Eşleşme Bulundu: [${topMatch.category.toUpperCase()}] ${topMatch.title}`);
            console.log(`   Skor Bağlamı: ${topMatch.tags.join(", ")}`);
            passed++;
        } else {
            console.log(`⚠️ EŞLEŞME YOK! (Context bulunamadı)`);
        }
        console.log("-".repeat(40));
    }

    console.log(`\n📊 SONUÇ: ${testCases.length} sorudan ${passed} tanesi için context bulundu.`);

    if (passed < testCases.length) {
        console.log("💡 ÖNERİ: Eşleşmeyen sorular için 'kb.ts' dosyasına yeni veri veya tag eklemelisin.");
    } else {
        console.log("🚀 MÜKEMMEL: Tüm sorular için bilgi tabanında karşılık var.");
    }
}

// Dosya yolu import hatası almamak için dummy wrapper
// (Normalde jest vb. kullanılır ama hızlı script testi yapıyoruz)
runTest().catch(console.error);
