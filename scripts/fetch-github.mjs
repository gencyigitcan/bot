import fs from 'fs';
import path from 'path';

// Konfigürasyon
const GITHUB_USERNAME = 'gencyigitcan';
const OUTPUT_FILE = path.join(process.cwd(), 'src/data/github-data.json');

async function fetchGitHubRepos() {
    console.log(`🔍 Fetching repos for user: ${GITHUB_USERNAME}...`);

    try {
        const response = await fetch(
            `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=15`
        );

        if (!response.ok) {
            throw new Error(`GitHub API Error: ${response.statusText}`);
        }

        const repos = await response.json();

        // Bizim KnowledgeItem formatına dönüştür
        const knowledgeItems = repos
            .filter((repo) => !repo.fork) // Forkları filtrele (Opsiyonel)
            .map((repo) => ({
                id: `github-${repo.id}`,
                category: 'project',
                title: `GitHub Projesi: ${repo.name}`,
                content: `
        Proje Adı: ${repo.name}
        Açıklama: ${repo.description || 'Açıklama girilmemiş.'}
        Ana Dil: ${repo.language || 'Belirtilmemiş'}
        Yıldız Sayısı: ${repo.stargazers_count}
        Son Güncelleme: ${new Date(repo.updated_at).toLocaleDateString('tr-TR')}
        
        Bu proje, benim açık kaynak kodlu çalışmalarımdan biridir.
        `,
                tags: ['github', 'opensource', 'proje', repo.language?.toLowerCase() || 'code'].filter(Boolean),
                url: repo.html_url
            }));

        // Dosyaya yaz
        fs.writeFileSync(OUTPUT_FILE, JSON.stringify(knowledgeItems, null, 2));

        console.log(`✅ Başarıyla ${knowledgeItems.length} proje çekildi ve kaydedildi.`);
        console.log(`📂 Kayıt yeri: ${OUTPUT_FILE}`);

    } catch (error) {
        console.error('❌ Hata oluştu:', error);
    }
}

fetchGitHubRepos();
