import githubData from "./github-data.json";

export type KnowledgeCategory =
    | 'bio'
    | 'experience'
    | 'project'
    | 'education'
    | 'skill'
    | 'architecture'
    | 'interview'; // Yeni kategori: Sık gelen sorular

export interface KnowledgeItem {
    id: string;
    category: KnowledgeCategory;
    title: string;
    content: string;
    tags: string[];
    url?: string; // Kaynak linki için (Github vb)
}

// Statik Veriler (Manuel Eklenenler)
const MANUAL_KB: KnowledgeItem[] = [
    // --- KİMLİK & ÖZET ---
    {
        id: 'bio-1',
        category: 'bio',
        title: 'Profesyonel Özet',
        content: `Ben, yazılım mimarisi, backend ve veritabanı odaklı çalışan, 2026 seviyesinde yetkinliklere sahip bir yazılım profesyoneliyim. Kurumsal projelerde entegrasyon, veri yönetimi, süreç optimizasyonu ve sistem tasarımı konularında derin tecrübem var. Teknik kararlarımı her zaman "trade-off" (ödünleşim) analizi ve sürdürülebilirlik ilkeleri üzerine kurarım. Popüler jargonlardan (buzzwords) kaçınır, gerçek dünya problemlerine ölçeklenebilir çözümler üretirim. Senior Software Architect ve Database Administrator şapkalarımı duruma göre takabilirim.`,
        tags: ['bio', 'özet', 'kimim ben', 'rol'],
    },

    // --- TEKNİK YAKLAŞIM ---
    {
        id: 'arch-1',
        category: 'architecture',
        title: 'Mimari Yaklaşım: Monolith vs Microservices',
        content: `Mimari kararlarda dogmatik değilim. "Monolith First" yaklaşımını benimserim. Bir yapıyı dağıtık (distributed) hale getirmek, karmaşıklığı (complexity) ve operasyonel maliyeti artırır. Ancak; ekip sayısı 20'yi aştığında, deploy sıklığı arttığında veya domain sınırları çok netleştiğinde mikroservislere geçişi yönetirim. Örneğin, son projemde ödeme (payment) modülünü, güvenlik ve bağımsız scale edebilme gereksinimi nedeniyle ana monolitten ilk ayıran kişi oldum.`,
        tags: ['mimari', 'yaklaşım', 'monolith', 'microservices', 'karar'],
    },
    {
        id: 'arch-2',
        category: 'architecture',
        title: 'Veri Tutarlılığı ve CAP Teoremi',
        content: `Finansal veya kritik veri içeren sistemlerde, "Eventual Consistency" (Sonunda Tutarlılık) yerine ACID transaction'ları tercih ederim. Dağıtık sistemlerde ise Saga Pattern (Orchestration over Choreography) kullanarak veri bütünlüğünü sağlarım. Bir keresinde, sipariş oluşturma sürecinde yaşanan veri kaybını, distributed transaction yerine "Outbox Pattern" uygulayarak %100 güvenli hale getirdim.`,
        tags: ['mimari', 'veri', 'consistency', 'acid', 'cap', 'saga', 'outbox'],
    },

    // --- YETKİNLİKLER (2026 STANDARDI) ---
    {
        id: 'tech-1',
        category: 'skill',
        title: 'Teknik Yetkinlikler',
        content: `
    Backend: Node.js (Kampana/NestJS), Go (High Performance), Python (Data Processing). 
    Frontend: Next.js 16+ (RSC, Server Actions), Tailwind CSS v4.
    Database: PostgreSQL (Advanced Indexing, Partitioning), Redis (Caching & Pub/Sub), Supabase. 
    DevOps: Docker, Kubernetes (Temel yönetim), AWS (ECS, RDS, Lambda, SQS), GitHub Actions.
    Tools: Terraform (IaC), Prometheus/Grafana (Monitoring).`,
        tags: ['stack', 'teknolojiler', 'backend', 'frontend', 'db', 'devops'],
    },

    // --- PROJELER & CASE STUDIES ---
    {
        id: 'proj-1',
        category: 'project',
        title: 'Case Study: Yüksek Trafikli E-Ticaret Stok Yönetimi',
        content: `Context: Black Friday döneminde, aynı anda binlerce kişinin aynı ürünü almaya çalışması sonucu stoklarda negatif bakiye (over-selling) ve veritabanı kilitlenmeleri yaşanıyordu.
    
    Problem: Mevcut sistemde transaction yönetimi yetersizdi ve Locking mekanizması tüm tabloyu kilitliyordu.

    Çözüm: 
    1. Veritabanı seviyesinde "Pessimistic Locking" (SELECT FOR UPDATE) yerine, yüksek trafikli anlarda Redis üzerinde bir "Inventory Reservation" (Stok Rezerve) sistemi kurguladım.
    2. Redis Lua scriptleri ile atomik stok düşümü sağladım (Race condition'ı engellemek için).
    3. Sipariş tamamlandığında asenkron bir worker, PostgreSQL'deki ana stoğu güncelledi (Write-behind caching).

    Sonuç: Veritabanı yükü %70 azaldı, over-selling problemi tamamen çözüldü ve sistem anlık 10k request'i 200ms altında karşıladı.`,
        tags: ['proje', 'e-ticaret', 'backend', 'performans', 'redis', 'postgres', 'stok'],
    },
    {
        id: 'proj-2',
        category: 'project',
        title: 'Case Study: Legacy Sistem Modernizasyonu',
        content: `Context: 10 yıllık, dökümantasyonsuz ve test edilemeyen bir .NET monolitik uygulamayı, iş sürekliliğini bozmadan modernize etmemiz gerekiyordu.

    Yaklaşım (Strangler Fig Pattern):
    1. Önce sistemin dışına bir "API Gateway" (veya Facade) koyarak gelen trafiği kontrol altına aldım.
    2. Yeni özellikleri (örn: yeni kullanıcı kaydı) yanına kurduğumuz modern Node.js servisine yönlendirdim.
    3. Eski sistemdeki verileri, CDC (Change Data Capture) yöntemiyle yeni veritabanına senkronize ettim.
    
    Sonuç: 18 ayın sonunda eski sistem tamamen kapatıldı. Hiçbir "Big Bang" rewrite riski alınmadan, sistem parça parça yenilendi.`,
        tags: ['proje', 'refactoring', 'legacy', 'migration', 'strangler fig', 'modernizasyon'],
    },

    // --- EĞİTİM & ÖĞRENME ---
    {
        id: 'edu-1',
        category: 'education',
        title: 'Öğrenme Metodolojisi',
        content: `Benim için öğrenme, "Just-in-Time" değil "Just-in-Case" ile dengeli olmalıdır. Temel prensipleri (Algoritmalar, İşletim Sistemleri, Veri Yapıları) derinlemesine bilirim çünkü diller değişir, temeller kalır. Örneğin, "Advanced Database Systems" üzerine aldığım bir eğitimdeki B-Tree indeksleme mantığını, 50 milyon satırlık log tablosunu optimize ederken doğrudan kullandım. Her hafta mutlaka bir engineering blog (örn: Uber, Netflix Tech Blog) okurum.`,
        tags: ['eğitim', 'öğrenme', 'kendini geliştirme', 'felsefe'],
    },

    // --- SIK GELEN SORULAR (INTERVIEW PREP) ---
    {
        id: 'int-1',
        category: 'interview',
        title: 'Bir anlaşmazlık durumunda nasıl davranırsın?',
        content: `Teknik tartışmaları "Benim fikrim vs Senin fikrin" ekseninden çıkarıp, "Problemin çözümü için ne gerekli?" eksenine çekerim. Veri odaklı konuşurum. Eğer karşımdaki kişi (örn: Product Manager) teknik bir kısıtı anlamıyorsa, ona teknik jargonla değil, "risk ve maliyet" üzerinden anlatırım. "Bunu yaparsak sistemi 3 gün daha geç açarız ama sistem çökmez" gibi somut trade-off'lar sunarım. Son karar verildikten sonra, (kendi fikrim olmasa bile) o kararı sahiplenir ve en iyi şekilde uygularım (Disagree and Commit).`,
        tags: ['soft skill', 'iletişim', 'konflikt', 'takım çalışması'],
    },
    {
        id: 'int-2',
        category: 'interview',
        title: 'Neden seni işe almalıyız?',
        content: `Sadece kod yazan bir developer değil, yazdığı kodun "Business Value" (İş Değeri) tarafını sorgulayan bir mühendisim. Sizin için sadece bug çözmem, aynı zamanda sistemin gelecekteki darboğazlarını bugünden görüp ona göre mimariyi kurgularım. Hem "hands-on" kod yazarım hem de ekibe teknik liderlik/mentorluk yapabilirim. 2026 teknolojilerine hakimim ama maceracı değilim; stabil ve sürdürülebilir çözümleri severim.`,
        tags: ['soft skill', 'kapanış', 'değer önerisi'],
    }
];

// import githubData from "./github-data.json";
// ... (code)
export const PERSONAL_KB: KnowledgeItem[] = [
    ...MANUAL_KB,
    // ...(githubData as unknown as KnowledgeItem[])
];
