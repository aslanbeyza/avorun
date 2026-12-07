<p align="center">
  <img src="public/brand/avorun-logo.svg" alt="Avorun" height="40" />
</p>

<h3 align="center">Frontend Developer Case: Avorun Web3 Infrastructure</h3>

<p align="center">
  Landing page · Developer dashboard & API key management · RPC usage analytics<br/>
  Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · TanStack Query · Zustand · Recharts
</p>

---

**Dil / Language:** [Türkçe](#-türkçe) · [English](#-english)

---

## 🇹🇷 Türkçe

### Kurulum ve çalıştırma

Gereksinim: **Node.js 18.18+** (20 veya 22 önerilir).

```bash
npm install
npm run dev        # http://localhost:3000
```

| Komut | Açıklama |
| --- | --- |
| `npm run dev` | Geliştirme sunucusu |
| `npm run build && npm start` | Production build ve çalıştırma |
| `npm test` | Vitest birim ve component testleri |
| `npm run typecheck` | TypeScript kontrolü (`tsc --noEmit`) |
| `npm run lint` | ESLint |

> Ortam değişkeni gerekmez. Tüm veri, tarayıcıda çalışan bir **mock API** üzerinden gelir ve `localStorage`'da saklanır.
> Demo verisine dönmek için tarayıcıda `localStorage.removeItem("avorun.mock-db")` çalıştırıp sayfayı yenileyin.

### Kullanılan teknolojiler

| Alan | Seçim | Neden |
| --- | --- | --- |
| Framework | **Next.js 15 (App Router)** + React 19 | Statik pazarlama sayfaları (SEO) ve istemci tarafı panel aynı uygulamada |
| Dil | **TypeScript** (strict) | Domain modelleri `src/lib/types.ts` içinde tek kaynakta |
| Stil | **Tailwind CSS v4** + kendi tasarım token'ları | Light theme; marka rengi `#2300F4` logo PDF'inden alındı |
| Sunucu verisi | **TanStack Query** | Loading / error / cache / refetch durumlarını standartlaştırır |
| İstemci state'i | **Zustand** (persist) | Sadece "aktif proje" bilgisi; sunucu verisinden ayrı |
| Formlar | **react-hook-form + zod** | Tip güvenli şema, erişilebilir hata mesajları |
| Grafik | **Recharts** | Responsive, özelleştirilebilir tooltip |
| Bildirim | **Sonner** | Başarılı / hatalı işlem toast'ları |
| İkonlar | **lucide-react** | |
| Test | **Vitest + Testing Library** | 21 test: mock API, doğrulama, filtreleme, form akışı |

### Tamamlanan görevler

**Görev 1: Web sitesi** (`/`)
- [x] Header: marka, Products / Pricing / Documentation, Sign In ve Get Started, mobil menü (Escape ile kapanır, `aria-expanded`)
- [x] Hero: başlık, açıklama, Get Started ve Explore Docs, HTML/CSS ile kurulmuş ürün kompozisyonu (görsel ağırlığı yok)
- [x] Services: RPC Nodes, Archive & Trace, Web3 Data APIs kartları
- [x] Supported Networks: Ethereum, Base, Arbitrum, Optimism, Polygon, BNB Chain
- [x] Footer: ürün, geliştirici, şirket ve yasal bağlantılar, CTA, telif
- [x] **Get Started → `/dashboard`**. Diğer bağlantılar demo sayfalara (`/pricing`, `/docs`, `/sign-in`, `/about`…) veya bölümlere gider.
- [x] SEO: metadata, Open Graph, JSON-LD, `robots.txt`, `sitemap.xml`. Erişilebilirlik: skip link, focus ring'ler, `prefers-reduced-motion`.
- [x] Handbook'a uyum: Avorun beta aşamasında olduğu için sahte SLA veya müşteri sayısı yok, *Streams & Webhooks* "Coming soon" olarak işaretli.

**Görev 2: Developer dashboard ve API key yönetimi** (`/dashboard`)
- [x] Sidebar (Overview, Projects, API Keys, Analytics), üst hesap alanı, mobilde drawer
- [x] Üst bardan **global proje seçimi**: tüm panel seçili projeye göre kapsamlanır
- [x] Proje listesi, yeni proje oluşturma (ad + ağ seçimi), proje detayları (chain ID, endpoint ve kopyalama, aktif anahtar sayısı)
- [x] API anahtarları listede **maskeli** (`avr_demo_••••••••••••tX2b`)
- [x] Yeni anahtar **yalnızca oluşturulduğu anda** tam gösterilir. Kalıcı depoda sadece prefix ve son 4 karakter tutulur; tam anahtar dialog kapanınca bellekten düşer (testle doğrulandı).
- [x] Anahtar iptali ve öncesinde **onay dialog'u**
- [x] Başarılı ve hatalı işlem toast'ları, boş liste, yüklenme (skeleton) ve hata + "Try again" ekranları, form doğrulama mesajları
- [x] İş kuralları: aynı proje adı engellenir (409), proje başına en fazla 5 aktif anahtar (403)

**Görev 3: RPC Usage & Analytics** (`/dashboard/analytics`)
- [x] 4 istatistik kartı: Total, Successful, Failed, Average Response Time
- [x] Son 7 gün grafiği: başarılı ve başarısız ayrımı, tooltip ve erişilebilirlik için **tablo görünümü**
- [x] Recent Requests tablosu: Timestamp, Network, Method, Status, Response Time
- [x] **Filtreleme:** durum grubu veya kod, metot ve serbest metin arama; sayfalama; "sonuç yok" durumu
- [x] **401 / 429 / 500** için özel mesaj ve aksiyon: 401 → API Keys'e yönlendirme, 429 → Retry-After geri sayımı, 500 → tekrar dene
- [x] Sağ üstteki **"Simulate API"** seçicisi ile her hata durumu anında denenebilir
- [x] Veriler **seçili projeye göre** değişir (proje id'sinden deterministik üretilir)

### Mimari ve veri akışı

```
src/
├─ app/
│  ├─ (marketing)/          # Görev 1: header+footer layout'lu statik sayfalar
│  └─ dashboard/            # Görev 2 & 3: sidebar layout'lu client sayfalar
├─ components/
│  ├─ ui/                   # Button, Card, Badge, Input, Dialog, Skeleton…
│  ├─ marketing/            # Hero, Services, Networks, Header, Footer
│  ├─ dashboard/            # Shell, ProjectSwitcher, dialog'lar
│  └─ analytics/            # StatCards, UsageChart, RequestsTable, ApiErrorState
├─ hooks/                   # TanStack Query hook'ları (useProjects, useApiKeys…)
├─ lib/                     # types, mock-api, analytics üretici, zod şemaları
└─ store/                   # Zustand: aktif proje
```

```
Component ──> hook (useQuery / useMutation) ──> lib/mock-api.ts (async + gecikme) ──> localStorage
    ▲                     │
    └──── cache ──────────┘   (mutation sonrası setQueryData ile anında güncellenir)

Zustand (activeProjectId) ──> useActiveProject() ──> tüm sayfalar aynı projeyi okur
```

- `mock-api.ts` gerçek bir backend gibi davranır: async, 450–700 ms gecikme, `ApiError(status)` fırlatır. Gerçek `fetch` çağrılarıyla değiştirilse de component'ler değişmez.
- **Sunucu verisi** (proje, anahtar, analitik) TanStack Query'de, **UI state'i** (aktif proje) Zustand'da durur. Böylece aynı veri iki yerde tutulmaz.

### Eksik kalan / kapsam dışı bölümler

- Gerçek kimlik doğrulama yok: `/sign-in` demo kullanıcıyla panele geçer.
- Gerçek RPC veya backend bağlantısı yok (brief gereği). Analitik verisi deterministik olarak üretiliyor.
- Proje silme veya yeniden adlandırma, anahtar adı düzenleme brief'te olmadığı için eklenmedi.
- Dark mode yok (brief gereği).
- E2E akışlar geliştirme sırasında Playwright ile doğrulandı, ancak repoya Playwright test paketi olarak eklenmedi; repoda Vitest testleri var.

### Kısa teknik açıklama

**1. En çok zorlandığınız bölüm?**
Analytics grafiği. Başarısız istekler trafiğin yalnızca yaklaşık %1–4'ü olduğu için yığılmış çubukta neredeyse görünmüyordu. İkinci bir y ekseni eklemek kolaydı ama iki ölçeği aynı grafikte okumak yanıltıcı olurdu. Başarısız istekleri kendi ölçeğinde ayrı küçük bir grafikte gösterdim ve paleti renk körlüğü açısından kontrol ettim. Diğer zorluk, API anahtarının yalnızca bir kez görünmesiydi. Tam anahtar dialog'un yerel state'inde duruyor, kalıcı depoya yazılmıyor; dialog kapanınca bellekten düşüyor. Bunu bir birim testle doğruladım.

**2. Hangi teknik kararları neden aldınız?**
- *TanStack Query + Zustand ayrımı:* sunucu verisi ile UI state'ini ayırmak; cache, loading ve error yönetimini elle yazmamak.
- *Mock API'yi gerçek bir servis gibi async ve hatalı tasarlamak:* UI'ın gerçek dünyadaki durumları (gecikme, 401/409/429/500) karşılamak zorunda kalması.
- *Native `<dialog>`:* focus trap, Escape ve arka planı devre dışı bırakma tarayıcıdan geliyor; ek kütüphane gerekmiyor.
- *Route group'lar:* pazarlama sayfaları statik üretiliyor (SEO), panel istemci tarafında çalışıyor.
- *Logo:* PDF'ten vektör olarak çıkarıldı; renk ve oranlar birebir korundu.

**3. Daha fazla zamanınız olsaydı?**
Gerçek auth (ör. NextAuth), MSW ile ağ seviyesinde mock, Playwright E2E testlerinin CI'a eklenmesi, tarih aralığı seçimi (24s / 7g / 30g), method bazında latency dağılımı, proje silme ve anahtar yetki kapsamları (scope), i18n.

**4. Hangi bölümlerde yapay zekâ araçlarından yararlandınız?**
Gereksinimleri brief ve handbook ile karşılaştırırken, iskeleti kurarken, component ve testleri yazarken ve ekranları kontrol ederken Claude ve Cursor kullandım. Veri katmanını UI state'inden ayırmak, anahtarı yalnızca bir kez göstermek ve henüz çıkmamış özellikleri "coming soon" diye işaretlemek benim kararlarım. Bu kararlar ayrı commit'lerde duruyor.

---

## 🇬🇧 English

### Setup

Requires **Node.js 18.18+** (20 or 22 recommended).

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # 21 Vitest unit/component tests
npm run build && npm start
```

No environment variables are needed. All data comes from an in-browser **mock API** persisted in `localStorage`. To reset to the demo data, run `localStorage.removeItem("avorun.mock-db")` and reload.

### Tech stack

Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · TanStack Query · Zustand · react-hook-form + zod · Recharts · Sonner · lucide-react · Vitest + Testing Library.

### What's done

- **Task 1: Website.** Responsive header with mobile menu, hero, services (RPC Nodes, Archive & Trace, Web3 Data APIs), supported networks, footer, demo pages, SEO (metadata, OG, JSON-LD, robots, sitemap) and a11y basics. **Get Started → `/dashboard`.** The copy follows the handbook: the product is in beta, so there are no invented SLAs or customer counts, and Streams & Webhooks is marked *coming soon*.
- **Task 2: Dashboard & API keys.** Sidebar layout, account area, global project switcher, project list, create (name + network, validated) and details. API keys are masked in the list, the full secret is shown **only once** at creation and never persisted, and revoking asks for confirmation first. Toasts, empty, loading and error states throughout.
- **Task 3: Analytics.** Four stat cards, a 7-day successful vs. failed chart with a table view, a recent requests table with status/method/search filters and pagination, and tailored **401 / 429 / 500** states (with a *Simulate API* control to trigger them). All data is scoped to the selected project.

### Architecture

Components call **TanStack Query hooks**, which call `lib/mock-api.ts`: async, with artificial latency, throwing typed `ApiError(status)`, and persisted in `localStorage`. **Zustand** only stores the active project id. Swapping the mock for real `fetch` calls would not touch any component.

### Not included

Real authentication, a real backend or RPC, project delete/rename and dark mode (out of scope per the brief). E2E flows were verified with Playwright during development but are not committed as a test suite.

### Technical notes

**Hardest part.** Failed requests are about 1–4% of traffic, so they disappeared on a shared bar scale. A second y-axis would have been misleading, so failures have their own small chart. The one-time API key was the other hard part: the full secret lives only in the dialog's local state, is never written to storage, and a unit test checks that.

**Decisions.** TanStack Query owns server data; Zustand stores only the active project id. The mock API is async and can fail (401, 409, 429, 500) so the UI handles the same states a real backend would. Dialogs use the native `<dialog>` element. Marketing routes stay static for SEO; the dashboard is a client app. The logo is the vector from the brand PDF.

**With more time.** Real auth, MSW at the network layer, Playwright in CI, a date-range control, per-method latency, project delete, key scopes, and i18n.

**AI tools.** Claude and Cursor helped compare the brief, scaffold the app, write components and tests, and check screens. Splitting server state from UI state, revealing a key only once, and marking unreleased features as coming soon were my calls. Those choices are in separate commits.
