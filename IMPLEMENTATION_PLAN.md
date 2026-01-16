# 🏗️ PERSONAL CAREER AI - UYGULAMA PLANI (2026 STANDARDI)

Bu doküman, Senior Software Architect perspektifiyle hazırlanmış, "Personal Career AI" projesinin uçtan uca uygulama planını içerir.

**Hedef:** Production-ready, ölçeklenebilir, RAG tabanlı ve estetik açıdan kusursuz bir "Kariyer Temsilcisi" oluşturmak.

---

## 📅 FAZ 1: ALTYAPI VE TEMEL KURULUM (Infrastructure)
*Amaç: Sağlam, tip güvenli ve modern bir geliştirme ortamı oluşturmak.*

1.  **Framework Başlatma:**
    *   Next.js (App Router) ile proje kurulumu.
    *   `TypeScript`, `Tailwind CSS`, `ESLint` konfigürasyonu.
    *   Klasör yapısının domain-driven prensiplere göre düzenlenmesi (`/app`, `/lib`, `/components`, `/db`).
2.  **Bağımlılıkların Yüklenmesi:**
    *   AI SDK: `ai`, `openai`
    *   DB & Vector: `@supabase/supabase-js`
    *   UI/Styling: `clsx`, `tailwind-merge`, `lucide-react`, `framer-motion` (premium his için).
3.  **Çevre Değişkenleri (Environment Variables):**
    *   `.env.local` şablonunun oluşturulması (`OPENAI_API_KEY`, `SUPABASE_URL`, `SUPABASE_ANON_KEY`).

---

## 🗄️ FAZ 2: LOKAL VERİ VE MİMARİ SİMÜLASYONU (Local Data Adaptation)
*Amaç: Supabase devreye girene kadar, projenin "Logic" kısmını lokal veri ile (In-Memory) ayağa kaldırmak.*

1.  **Mock Knowledge Base (`src/data/kb.ts`):**
    *   Senin bilgilerini (Eğitim, Deneyim, Projeler) tutan tip güvenli (TypeScript) statik veri yapısı.
    *   Structured Data: JSON formatında, sanki veritabanından geliyormuş gibi organize edilmiş veri.
2.  **Abstract RAG Layer (`lib/rag.ts`):**
    *   **Adapter Pattern:** İleride gerçek Vector DB geldiğinde kodun bozulmaması için bir soyutlama katmanı.
    *   `retrieveContext(query: string)` fonksiyonu şimdilik lokal veriden basit kelime eşleşmesi (keyword matching) veya tüm özeti getirme mantığıyla çalışacak.
3.  **Hafif Sıklet Vektör (Opsiyonel):**
    *   Eğer gerekirse, tarayıcı tabanlı veya basit bir kosinüs benzerliği (cosine similarity) fonksiyonu ile lokalde "fake" bir semantik arama yapılabilir.

---

## 🧠 FAZ 3: RAG VE PROMPT MÜHENDİSLİĞİ (Logic Core)
*Amaç: LLM'in uydurmasını engellemek ve sadece senin verinle konuşmasını sağlamak.*

1.  **Vektör Arama Servisi (`lib/vector.ts`):**
    *   Kullanıcı sorusunu embed et.
    *   Supabase RPC çağrısı ile en alakalı chunk'ları getir.
2.  **Prompt İnşası (`lib/prompt.ts`):**
    *   **System Prompt:** Senin persona'nı (Senior Architect, 2026) tanımlayan değişmez kurallar.
    *   **Context Injection:** Bulunan alakalı verileri prompt'a enjekte etme mantığı.
3.  **Chat API Route (`app/api/chat/route.ts`):**
    *   Edge Runtime kullanımı (düşük latency).
    *   OpenAI stream yanıtının frontend'e iletilmesi.

---

## 🎨 FAZ 4: FRONTEND VE UX (Premium Interface)
*Amaç: "Wowed" etkisi yaratan, akıcı ve güven veren bir arayüz.*

1.  **Global Stil ve Tema:**
    *   2026 estetiğine uygun renk paleti (Derin uzay grileri, neon aksanlar, cam efektleri).
    *   Tipografi: Inter veya Geist Sans (Modern ve okunaklı).
2.  **Chat Bileşenleri:**
    *   `ChatInterface`: Ana kapsayıcı.
    *   `MessageBubble`: Kullanıcı ve AI mesajlarının ayrışmış, şık görünümü.
    *   `ThinkingIndicator`: Cevap üretilirken çıkan mikro-animasyon.
    *   `SuggestionChips`: Kullanıcıya sorabileceği örnek sorular sunan yapı.
3.  **Mikro Etkileşimler:**
    *   Mesaj gelirken stream efekti (yazı daktilo gibi aksın).
    *   Yumuşak scroll ve fade-in animasyonları.

---

## 🚀 FAZ 5: DEPLOYMENT VE OPTİMİZASYON
1.  **Production Ayarları:**
    *   Vercel Deployment.
    *   Edge Function optimizasyonları.
2.  **Test:**
    *   Persona doğrulama (Yalan söylüyor mu? Bilmediğine "bilmiyorum" diyor mu?).
    *   Hız testi.

---

Bu planı onaylıyorsan **Faz 1** ile, yani proje iskeletini kurarak başlayalım. Hazır mısın?
