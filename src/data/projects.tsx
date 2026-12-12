import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor).
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({
  live,
  repo,
  lang = "en",
}: {
  live?: string;
  repo?: string;
  lang?: "en" | "id";
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            {lang === "id" ? "Kunjungi Website" : "Visit Website"}
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const PROJECT_SKILLS = {
  html: brand("HTML5", "html5-mono.svg"),
  css: brand("CSS3", "css-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  react: brand("React", "react-mono.svg"),
  tailwind: brand("Tailwind CSS", "tailwind-css-mono.svg"),
  bootstrap: brand("Bootstrap", "bootstrap-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  php: brand("PHP", "php-mono.svg"),
  laravel: brand("Laravel", "laravel-mono.svg"),
  mysql: brand("MySQL", "mysql-mono.svg"),
  supabase: brand("Supabase", "supabase-mono.svg"),
  n8n: brand("n8n", "n8n-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  playwright: brand("Playwright", "playwright-mono.svg"),
  telegram: brand("Telegram Bot API", "telegram-mono.svg"),
  deepseek: brand("DeepSeek LLM", "deepseek-mono.svg"),
  groq: brand("Groq LLM", "groq-mono.svg"),
  gemini: brand("Google Gemini", "googlegemini-mono.svg"),
  figma: brand("Figma", "figma-mono.svg"),
  notion: brand("Notion", "notion-mono.svg"),
  gdrive: brand("Google Drive", "googledrive-mono.svg"),
  gsheets: brand("Google Sheets", "googlesheets-mono.svg"),
  gmail: brand("Gmail", "gmail-mono.svg"),
  hermes: {
    title: "Hermes Agent",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">HA</span>,
  },
};

export type Project = {
  id: string;
  category: string;
  categoryId: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode;
  contentId: React.ReactNode;
  github?: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "javier",
    category: "AI Agent Orchestration",
    categoryId: "Orkestrasi AI Agent",
    title: "Javier AI Agent",
    src: `${BASE_PATH}/javier/Hasil Scraper.png`,
    screenshots: [
      "Hasil Scraper.png",
      "Scraper Clarify.png",
      "Scraper Clarify 2.png",
      "Triger Design.png",
      "Hasil Design.png",
      "Hasil Design 2.png",
    ],
    skills: {
      frontend: [
        PROJECT_SKILLS.telegram,
        PROJECT_SKILLS.playwright,
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
      ],
      backend: [
        PROJECT_SKILLS.hermes,
        PROJECT_SKILLS.python,
        PROJECT_SKILLS.docker,
        PROJECT_SKILLS.deepseek,
      ],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Two-room AI Agent orchestration automating digital agency workflows
            from Google Maps lead scraping to QA-verified landing page mockups.
          </TypographyP>
          <TypographyP className="font-mono">
            Built as my Impactful Publication Thesis project (STT Terpadu Nurul
            Fikri, 2027) on top of Hermes Agent (Nous Research) and Telegram.
            Javier enforces strict Separation of Concerns across two dedicated
            rooms - <strong>Scraper</strong> and <strong>Designer</strong> -
            exchanging data purely via validated CSV files without any
            relational database. Evaluated across 30 real-world UMKM scenarios
            in 30 Indonesian cities/regencies, achieving{" "}
            <strong>96.7% End-to-End Task Success Rate (TSR)</strong>,{" "}
            <strong>96.9% QA Pass Rate (216/223 places)</strong>,{" "}
            <strong>100% CSV schema compliance</strong>, and{" "}
            <strong>Cohen&apos;s kappa 1.00</strong> inter-rater reliability.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Room 1: Scraper State-Machine &amp; Docker Pipeline
          </TypographyH3>
          <p className="font-mono mb-2">
            Powered by <code>javier-scraper</code>, a strict 5-phase slot-filling
            state machine driven via Telegram <code>clarify</code> prompts
            (business category, city/regency, center point, radius, and quality
            filter). It executes containerized Google Maps scraping via Docker (
            <code>gosom/google-maps-scraper</code>), parses raw NDJSON output,
            ranks top businesses by rating and review count, enriches each
            prospect with brand positioning angle, tagline, SEO metadata, schema
            markup, and Openverse API photo fallbacks, then exports a clean{" "}
            <code>utf-8-sig</code> CSV handoff file.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/javier/Scraper Clarify.png`,
              `${BASE_PATH}/javier/Scraper Clarify 2.png`,
              `${BASE_PATH}/javier/Hasil Scraper.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            Room 2: Hybrid Design Engine (javier.py) &amp; Deterministic QA Gate
          </TypographyH3>
          <p className="font-mono mb-2">
            Instead of letting LLMs write inconsistent raw HTML/CSS, the
            Designer room pairs a concise 75-line <code>SKILL.md</code> with a
            1,665-line Python engine (<code>javier.py</code>). The LLM focuses
            strictly on structured copywriting JSON while <code>javier.py</code>{" "}
            handles automatic CSV/XLSX column mapping, deterministic selection
            across 7 layout presets × 4 visual styles × 10 palettes, Playwright
            headless Chromium screenshots across 3 viewports (mobile 375px,
            tablet 768px, desktop 1440px), and a deterministic QA Gate checking
            WCAG contrast (7:1 / 4.5:1), copy rules, horizontal overflow across
            8 widths, and clipped text - delivering PNG mockups and an Excel
            manifest directly to Telegram.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/javier/Triger Design.png`,
              `${BASE_PATH}/javier/Hasil Design.png`,
              `${BASE_PATH}/javier/Hasil Design 2.png`,
            ]}
          />
        </div>
      );
    },
    get contentId() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Sistem orkestrasi AI Agent dua-ruang yang mengotomasi alur kerja
            agensi digital dari scraping prospek Google Maps hingga mockup
            landing page terverifikasi QA.
          </TypographyP>
          <TypographyP className="font-mono">
            Dibangun sebagai proyek Skripsi Jalur Publikasi Berdampak (STT
            Terpadu Nurul Fikri, 2027) di atas Hermes Agent (Nous Research) dan
            Telegram. Javier menerapkan prinsip Separation of Concerns pada dua
            ruang terpisah - <strong>Scraper</strong> dan{" "}
            <strong>Designer</strong> - dengan pertukaran data murni melalui
            berkas CSV tervalidasi tanpa database relasional. Diuji pada 30
            skenario UMKM nyata di 30 kota/kabupaten Indonesia dengan capaian{" "}
            <strong>96,7% End-to-End Task Success Rate (TSR)</strong>,{" "}
            <strong>96,9% QA Pass Rate (216/223 tempat)</strong>,{" "}
            <strong>100% kepatuhan skema CSV</strong>, dan reliabilitas{" "}
            <strong>Cohen&apos;s kappa 1,00</strong>.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Ruang 1: State-Machine Scraper &amp; Pipeline Docker
          </TypographyH3>
          <p className="font-mono mb-2">
            Ditenagai <code>javier-scraper</code>, state machine slot-filling 5
            fase melalui tombol <code>clarify</code> Telegram (kategori bisnis,
            kota/kabupaten, titik pusat, radius, dan filter kualitas). Menjalankan
            scraping Google Maps berbasis Docker (
            <code>gosom/google-maps-scraper</code>), parsing NDJSON, pemeringkatan
            berdasarkan rating &amp; jumlah ulasan, pengayaan profil usaha
            (positioning angle, tagline, SEO, schema markup, fallback foto
            Openverse API), lalu mengekspor berkas CSV <code>utf-8-sig</code>.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/javier/Scraper Clarify.png`,
              `${BASE_PATH}/javier/Scraper Clarify 2.png`,
              `${BASE_PATH}/javier/Hasil Scraper.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            Ruang 2: Mesin Desain Hibrida (javier.py) &amp; QA Gate Deterministik
          </TypographyH3>
          <p className="font-mono mb-2">
            Ruang Designer memadukan <code>SKILL.md</code> ringkas (75 baris)
            dengan mesin Python 1.665 baris (<code>javier.py</code>). LLM fokus
            menulis copy JSON terstruktur, sementara <code>javier.py</code>{" "}
            menangani pemetaan kolom CSV/XLSX otomatis, variasi 7 preset layout
            × 4 gaya visual × 10 palet warna, screenshot Playwright headless di
            3 viewport (375px, 768px, 1440px), serta QA Gate otomatis (kontras
            WCAG, aturan copy, audit DOM overflow di 8 lebar layar) dan mengirim
            PNG + manifest Excel langsung ke Telegram.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/javier/Triger Design.png`,
              `${BASE_PATH}/javier/Hasil Design.png`,
              `${BASE_PATH}/javier/Hasil Design 2.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "gizimon",
    category: "Fullstack Web & AI",
    categoryId: "Web Fullstack & AI",
    title: "Gizimon MBG",
    src: `${BASE_PATH}/gizimon/1 Landing page.png`,
    screenshots: [
      "1 Landing page.png",
      "12 Login.png",
      "13 Admin.png",
      "19 Admin Sekolah.png",
      "21 Admin Penyedia.png",
      "24 Admin Pengawas.png",
    ],
    skills: {
      frontend: [
        PROJECT_SKILLS.react,
        PROJECT_SKILLS.tailwind,
        PROJECT_SKILLS.js,
      ],
      backend: [
        PROJECT_SKILLS.laravel,
        PROJECT_SKILLS.php,
        PROJECT_SKILLS.mysql,
        PROJECT_SKILLS.n8n,
      ],
    },
    live: "https://gizimon-sibm3.karyakreasi.id/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Free Nutritious Food (MBG) Distribution System Simulation - Multi-Role
            Fullstack Platform with AI Customer Service.
          </TypographyP>
          <TypographyP className="font-mono">
            Built as the Final Project for Studi Independen Fullstack Web
            Developer at NF Academy, themed around Depok City&apos;s Makanan
            Bergizi Gratis (MBG) program. As{" "}
            <strong>Project Manager &amp; Frontend Developer</strong>, I led
            project planning, Agile sprint coordination, and built the
            responsive React + Tailwind CSS frontend integrated with Laravel
            REST APIs and an AI automation customer service chatbot.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} lang="en" />

          <TypographyH3 className="my-4 mt-8">
            Public Landing Page &amp; AI Customer Service
          </TypographyH3>
          <p className="font-mono mb-2">
            An informative 11-section public landing page explaining the MBG
            program, distribution flow, transparency metrics, and nutrition
            standards - paired with an integrated AI automation chatbot that
            answers user questions and guides navigation in real time.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/gizimon/1 Landing page.png`,
              `${BASE_PATH}/gizimon/2 Landing page.png`,
              `${BASE_PATH}/gizimon/4 Landing page.png`,
              `${BASE_PATH}/gizimon/8 Landing page.png`,
              `${BASE_PATH}/gizimon/12 Login.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            4-Role Access Control Dashboards
          </TypographyH3>
          <p className="font-mono mb-2">
            Dedicated operational dashboards for four distinct stakeholder
            roles: <strong>Administrator</strong> (system-wide oversight &amp;
            user management), <strong>Admin Sekolah</strong> (school meal
            reception &amp; verification), <strong>Admin Penyedia</strong>{" "}
            (catering supply &amp; delivery management), and{" "}
            <strong>Admin Pengawas</strong> (field monitoring, quality checks,
            and compliance reporting).
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/gizimon/13 Admin.png`,
              `${BASE_PATH}/gizimon/16 Admin.png`,
              `${BASE_PATH}/gizimon/19 Admin Sekolah.png`,
              `${BASE_PATH}/gizimon/21 Admin Penyedia.png`,
              `${BASE_PATH}/gizimon/24 Admin Pengawas.png`,
              `${BASE_PATH}/gizimon/27 Admin Pengawas.png`,
            ]}
          />
        </div>
      );
    },
    get contentId() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Simulasi Sistem Distribusi Makanan Bergizi Gratis (MBG) - Platform
            Web Fullstack Multi-Role dengan AI Customer Service.
          </TypographyP>
          <TypographyP className="font-mono">
            Dibangun sebagai Final Project Studi Independen Fullstack Web
            Developer di NF Academy bertema program Makanan Bergizi Gratis (MBG)
            Kota Depok. Sebagai{" "}
            <strong>Project Manager &amp; Frontend Developer</strong>, saya
            memimpin perencanaan proyek, koordinasi tim Agile, serta membangun
            antarmuka responsif React + Tailwind CSS yang terhubung dengan
            backend Laravel dan chatbot AI automation untuk layanan pengguna.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} lang="id" />

          <TypographyH3 className="my-4 mt-8">
            Landing Page Publik &amp; AI Customer Service
          </TypographyH3>
          <p className="font-mono mb-2">
            Landing page publik 11-section yang menjelaskan program MBG, alur
            distribusi, transparansi data, dan standar gizi - dilengkapi chatbot
            AI automation yang membantu menjawab pertanyaan dan navigasi sistem
            secara otomatis.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/gizimon/1 Landing page.png`,
              `${BASE_PATH}/gizimon/2 Landing page.png`,
              `${BASE_PATH}/gizimon/4 Landing page.png`,
              `${BASE_PATH}/gizimon/8 Landing page.png`,
              `${BASE_PATH}/gizimon/12 Login.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            Dashboard Multi-Role (4 Level Akses)
          </TypographyH3>
          <p className="font-mono mb-2">
            Dashboard operasional terpisah untuk 4 peran: <strong>Administrator</strong>{" "}
            (pengelolaan menyeluruh &amp; data pengguna),{" "}
            <strong>Admin Sekolah</strong> (penerimaan &amp; verifikasi distribusi),{" "}
            <strong>Admin Penyedia</strong> (pengelolaan pasokan katering), dan{" "}
            <strong>Admin Pengawas</strong> (monitoring lapangan, pengecekan
            mutu, dan pelaporan).
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/gizimon/13 Admin.png`,
              `${BASE_PATH}/gizimon/16 Admin.png`,
              `${BASE_PATH}/gizimon/19 Admin Sekolah.png`,
              `${BASE_PATH}/gizimon/21 Admin Penyedia.png`,
              `${BASE_PATH}/gizimon/24 Admin Pengawas.png`,
              `${BASE_PATH}/gizimon/27 Admin Pengawas.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "lkki-automation",
    category: "Live Internal System",
    categoryId: "Sistem Internal (Live)",
    title: "LKKI STT-NF MoA & IA Bot",
    src: `${BASE_PATH}/lkki/workflow.png`,
    screenshots: ["workflow.png"],
    skills: {
      frontend: [PROJECT_SKILLS.telegram],
      backend: [
        PROJECT_SKILLS.n8n,
        PROJECT_SKILLS.gdrive,
        PROJECT_SKILLS.gsheets,
        PROJECT_SKILLS.gmail,
      ],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Real-time Partnership Document Automation (MoA &amp; IA) for LKKI
            STT Terpadu Nurul Fikri.
          </TypographyP>
          <TypographyP className="font-mono">
            A live internal automation system built for Lembaga Kerja Sama &amp;
            Kemitraan Institusi (LKKI) at STT Terpadu Nurul Fikri. Replaces
            manual drafting, numbering, and emailing of academic partnership
            documents - Memorandum of Agreement (MoA) and Implementation
            Arrangement (IA) - with an end-to-end Telegram Bot and n8n
            orchestration pipeline.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            End-to-End Document Pipeline
          </TypographyH3>
          <p className="font-mono mb-2">
            Staff and partners interact through an interactive Telegram Bot to
            submit partnership details and check status in real time. The n8n
            workflow automatically validates partner data, archives institution
            logos to Google Drive, generates sequential official document
            numbers in Google Sheets, auto-generates formatted Word (
            <code>.docx</code>) MoA/IA files, distributes them via Gmail, and
            fires automated error-handling alerts to admins if any step fails.
          </p>
          <SlideShow images={[`${BASE_PATH}/lkki/workflow.png`]} />
        </div>
      );
    },
    get contentId() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Sistem Otomatisasi Dokumen Kerja Sama (MoA &amp; IA) Real-Time untuk
            LKKI STT Terpadu Nurul Fikri.
          </TypographyP>
          <TypographyP className="font-mono">
            Sistem internal live yang dibangun untuk administrasi kemitraan
            akademik LKKI STT Terpadu Nurul Fikri. Menggantikan penyusunan,
            penomoran, dan pengiriman manual dokumen Memorandum of Agreement
            (MoA) serta Implementation Arrangement (IA) dengan alur Telegram Bot
            interaktif dan orkestrasi n8n.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Alur Otomatisasi Dokumen End-to-End
          </TypographyH3>
          <p className="font-mono mb-2">
            Pengguna mengajukan dokumen kerja sama melalui Telegram Bot secara
            real-time. Workflow n8n memvalidasi data mitra otomatis, mengarsipkan
            aset logo ke Google Drive, membuat penomoran surat terstruktur di
            Google Sheets, men-generate dokumen Word (<code>.docx</code>) secara
            otomatis, mendistribusikannya via Gmail, serta mengirim notifikasi
            error handling otomatis jika terjadi kendala.
          </p>
          <SlideShow images={[`${BASE_PATH}/lkki/workflow.png`]} />
        </div>
      );
    },
  },
  {
    id: "n8n-workflows",
    category: "AI & Workflow Automation",
    categoryId: "Otomatisasi AI & Workflow",
    title: "n8n AI Automation Suite",
    src: `${BASE_PATH}/n8n/Final Project Workflow 1.jpeg`,
    screenshots: [
      "Final Project Workflow 1.jpeg",
      "Final Project Workflow 2.png",
      "Final Project Workflow 3.jpeg",
    ],
    skills: {
      frontend: [PROJECT_SKILLS.telegram, PROJECT_SKILLS.notion],
      backend: [
        PROJECT_SKILLS.n8n,
        PROJECT_SKILLS.groq,
        PROJECT_SKILLS.gemini,
        PROJECT_SKILLS.supabase,
        PROJECT_SKILLS.gdrive,
        PROJECT_SKILLS.gmail,
      ],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            18+ Production AI &amp; Business Automation Workflows - RAG
            Chatbots, Multi-Category Reimbursement, Stock Signals &amp; CV
            Screening.
          </TypographyP>
          <TypographyP className="font-mono">
            Developed across NF Academy&apos;s Studi Independen AI for Business
            and real-world client operations. Covers Retrieval-Augmented
            Generation (RAG) assistants, multi-branch approval pipelines,
            automated financial reporting, and AI-powered HR screening.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            3 Complex Final Project Workflows
          </TypographyH3>
          <p className="font-mono mb-2">
            <strong>1. Spending Policy RAG Assistant:</strong> Multi-branch
            Telegram AI Agent powered by Groq LLM, conversation memory, and
            Notion as the live SOP knowledge base.{" "}
            <strong>2. Multi-Category Reimbursement System:</strong> 5 parallel
            pipelines (Travel, Food, Software, Equipment, General) handling form
            uploads to Google Drive, Notion database logging, and Gmail alerts.{" "}
            <strong>3. Webhook Approval &amp; Notification Flow:</strong>{" "}
            One-click Approve/Reject conditional routing that updates Notion
            records and sends instant email decisions.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/n8n/Final Project Workflow 1.jpeg`,
              `${BASE_PATH}/n8n/Final Project Workflow 2.png`,
              `${BASE_PATH}/n8n/Final Project Workflow 3.jpeg`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            RAG Supabase, Stock Trading Signals &amp; Automated CV Scoring
          </TypographyH3>
          <p className="font-mono mb-2">
            Additional real-world workflows include a Google Drive-ingested{" "}
            <strong>Supabase Vector Store RAG Chatbot</strong> with Postgres
            Chat Memory &amp; Gemini Embeddings, a scheduled{" "}
            <strong>Stock &amp; Crypto Signal Assistant</strong> (AAPL, TSLA,
            MSFT, BTC/USD → Telegram), an{" "}
            <strong>Automated PDF CV Evaluator</strong> (n8n Form → PDF Extract
            → Gemini LLM Chain → JSON → Telegram), sentiment analysis, invoice
            logging, and Sheets/Trello sync.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/n8n/Chatbot rag database by Supabase serta memory.png`,
              `${BASE_PATH}/n8n/Asisten Jual Beli Saham.png`,
              `${BASE_PATH}/n8n/Pengajuan dan Penilaian CV.png`,
              `${BASE_PATH}/n8n/Penyedia Informasi Otomatis.png`,
            ]}
          />
        </div>
      );
    },
    get contentId() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            18+ Workflow Otomatisasi AI &amp; Bisnis - Chatbot RAG,
            Reimbursement Multi-Kategori, Sinyal Saham &amp; Penilaian CV
            Otomatis.
          </TypographyP>
          <TypographyP className="font-mono">
            Dikembangkan selama Studi Independen AI for Business di NF Academy
            dan kebutuhan operasional bisnis nyata. Mencakup asisten
            Retrieval-Augmented Generation (RAG), alur persetujuan multi-cabang,
            pelaporan keuangan otomatis, hingga screening CV berbasis AI.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            3 Final Project Workflow Kompleks
          </TypographyH3>
          <p className="font-mono mb-2">
            <strong>1. Asisten Kebijakan Pengeluaran (RAG):</strong> AI Agent
            Telegram multi-branch dengan Groq LLM, memory percakapan, dan Notion
            sebagai knowledge base SOP resmi.{" "}
            <strong>2. Sistem Reimbursement Multi-Kategori:</strong> 5 pipeline
            paralel (Travel, Makan, Software, Peralatan, Umum) terhubung ke
            Google Drive, Notion, dan Gmail.{" "}
            <strong>3. Approval &amp; Notifikasi Reimbursement:</strong>{" "}
            Routing kondisional Approve/Reject berbasis Webhook yang memperbarui
            Notion dan mengirim email keputusan otomatis.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/n8n/Final Project Workflow 1.jpeg`,
              `${BASE_PATH}/n8n/Final Project Workflow 2.png`,
              `${BASE_PATH}/n8n/Final Project Workflow 3.jpeg`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            RAG Supabase, Asisten Saham &amp; Penilai CV Otomatis
          </TypographyH3>
          <p className="font-mono mb-2">
            Workflow tambahan meliputi{" "}
            <strong>Chatbot RAG Supabase Vector Store + Postgres Memory</strong>{" "}
            berbasis Google Drive &amp; Gemini Embeddings,{" "}
            <strong>Asisten Jual Beli Saham &amp; Kripto</strong> (AAPL, TSLA,
            MSFT, BTC/USD → Telegram),{" "}
            <strong>Pengajuan &amp; Penilaian CV PDF Otomatis</strong> (Form →
            Extract PDF → Gemini LLM → JSON → Telegram), analisis sentimen,
            pencatat tagihan, dan sinkronisasi Sheets/Trello.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/n8n/Chatbot rag database by Supabase serta memory.png`,
              `${BASE_PATH}/n8n/Asisten Jual Beli Saham.png`,
              `${BASE_PATH}/n8n/Pengajuan dan Penilaian CV.png`,
              `${BASE_PATH}/n8n/Penyedia Informasi Otomatis.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "membuku",
    category: "Fullstack Web App",
    categoryId: "Aplikasi Web Fullstack",
    title: "Membuku",
    src: `${BASE_PATH}/membuku/1.png`,
    screenshots: ["1.png", "2.png", "4.png", "5.png", "10.png"],
    skills: {
      frontend: [
        PROJECT_SKILLS.html,
        PROJECT_SKILLS.css,
        PROJECT_SKILLS.bootstrap,
        PROJECT_SKILLS.js,
      ],
      backend: [
        PROJECT_SKILLS.laravel,
        PROJECT_SKILLS.php,
        PROJECT_SKILLS.mysql,
      ],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Digital Book Library &amp; Collection Management Platform built with
            Laravel.
          </TypographyP>
          <TypographyP className="font-mono">
            A fullstack web platform for discovering, reading, and managing
            digital book collections online. Built with Laravel MVC and MySQL,
            featuring a curated landing page, About Us, interactive Library
            catalog, user authentication, and full CRUD management for books and
            users.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Landing Page, Library Catalog &amp; Admin Management
          </TypographyH3>
          <p className="font-mono mb-2">
            Designed for smooth reading discovery with categorized book
            listings, detail views, role-protected authentication, and a clean
            administrative interface for adding, editing, and organizing library
            entries.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/membuku/1.png`,
              `${BASE_PATH}/membuku/2.png`,
              `${BASE_PATH}/membuku/4.png`,
              `${BASE_PATH}/membuku/5.png`,
              `${BASE_PATH}/membuku/8.png`,
              `${BASE_PATH}/membuku/12.png`,
            ]}
          />
        </div>
      );
    },
    get contentId() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Platform Perpustakaan &amp; Manajemen Buku Digital dibangun dengan
            Laravel.
          </TypographyP>
          <TypographyP className="font-mono">
            Platform web fullstack untuk membaca, menelusuri, dan mengelola
            koleksi buku secara online. Dibangun menggunakan Laravel MVC dan
            MySQL dengan fitur halaman Home, About Us, katalog Library, sistem
            autentikasi pengguna, serta CRUD buku dan manajemen akun.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Landing Page, Katalog Perpustakaan &amp; Panel Admin
          </TypographyH3>
          <p className="font-mono mb-2">
            Dirancang agar nyaman untuk eksplorasi koleksi bacaan dengan daftar
            buku terstruktur, halaman detail, login terproteksi, dan antarmuka
            admin yang rapi untuk menambah maupun memperbarui koleksi.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/membuku/1.png`,
              `${BASE_PATH}/membuku/2.png`,
              `${BASE_PATH}/membuku/4.png`,
              `${BASE_PATH}/membuku/5.png`,
              `${BASE_PATH}/membuku/8.png`,
              `${BASE_PATH}/membuku/12.png`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "payplan",
    category: "Frontend Web App",
    categoryId: "Aplikasi Web Frontend",
    title: "PayPlan",
    src: `${BASE_PATH}/payplan/1 Landing Page.jpeg`,
    screenshots: [
      "1 Landing Page.jpeg",
      "2 Landing Page.jpeg",
      "7 Admin.jpeg",
      "9 Admin.jpeg",
    ],
    skills: {
      frontend: [PROJECT_SKILLS.html, PROJECT_SKILLS.css, PROJECT_SKILLS.js],
      backend: [],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Personal Financial Management Web App - Pure HTML, CSS &amp;
            JavaScript.
          </TypographyP>
          <TypographyP className="font-mono">
            Built from scratch without external frameworks to demonstrate solid
            core web fundamentals. PayPlan pairs a vibrant 6-section responsive
            landing page with a functional admin dashboard for managing users
            and personal financial planning records.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Responsive Landing Page &amp; Admin Dashboard
          </TypographyH3>
          <p className="font-mono mb-2">
            Features a clean pink-purple visual identity, smooth section
            transitions, interactive financial planning views, and dedicated
            admin screens for monitoring user data and transactions.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/payplan/1 Landing Page.jpeg`,
              `${BASE_PATH}/payplan/2 Landing Page.jpeg`,
              `${BASE_PATH}/payplan/4 Landing Page.jpeg`,
              `${BASE_PATH}/payplan/7 Admin.jpeg`,
              `${BASE_PATH}/payplan/9 Admin.jpeg`,
              `${BASE_PATH}/payplan/10 Admin.jpeg`,
            ]}
          />
        </div>
      );
    },
    get contentId() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Aplikasi Web Manajemen Keuangan Pribadi - HTML, CSS &amp; JavaScript
            Murni.
          </TypographyP>
          <TypographyP className="font-mono">
            Dibangun dari nol tanpa framework eksternal untuk menunjukkan
            penguasaan fundamental web. PayPlan memadukan landing page responsif
            6-section bertema pink-ungu dengan dashboard admin fungsional untuk
            mengelola data pengguna dan perencanaan keuangan.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Landing Page Responsif &amp; Dashboard Admin
          </TypographyH3>
          <p className="font-mono mb-2">
            Menampilkan identitas visual yang modern, navigasi mulus, tampilan
            perencanaan keuangan interaktif, serta halaman admin untuk memantau
            data pengguna dan catatan transaksi.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/payplan/1 Landing Page.jpeg`,
              `${BASE_PATH}/payplan/2 Landing Page.jpeg`,
              `${BASE_PATH}/payplan/4 Landing Page.jpeg`,
              `${BASE_PATH}/payplan/7 Admin.jpeg`,
              `${BASE_PATH}/payplan/9 Admin.jpeg`,
              `${BASE_PATH}/payplan/10 Admin.jpeg`,
            ]}
          />
        </div>
      );
    },
  },
  {
    id: "mathverse",
    category: "UI/UX Design",
    categoryId: "Desain UI/UX",
    title: "MathVerse",
    src: `${BASE_PATH}/figma/hd-MathVerse.png`,
    screenshots: ["hd-MathVerse.png"],
    skills: {
      frontend: [PROJECT_SKILLS.figma],
      backend: [],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Interactive Mobile Math Education App - End-to-End UI/UX Design
            System in Figma.
          </TypographyP>
          <TypographyP className="font-mono">
            Designed to make mathematics engaging and approachable for
            elementary and junior-high students (Grades 1–7). Crafted in Figma
            with a structured component library, responsive auto-layout, and
            interactive developer-ready prototypes.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Complete Student Learning Journey
          </TypographyH3>
          <p className="font-mono mb-2">
            Covers dozens of cohesive blue-themed mobile screens: Welcome &amp;
            onboarding flow, grade-level selection (SD 1–7), topic discussion
            modules, student progress dashboard, step-by-step interactive
            tutorials, settings, and an in-app chat helper.
          </p>
          <SlideShow images={[`${BASE_PATH}/figma/hd-MathVerse.png`]} />
        </div>
      );
    },
    get contentId() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Aplikasi Mobile Edukasi Matematika - Desain Sistem UI/UX Lengkap di
            Figma.
          </TypographyP>
          <TypographyP className="font-mono">
            Dirancang agar pembelajaran matematika lebih interaktif dan
            menyenangkan bagi siswa jenjang SD hingga SMP (Kelas 1–7). Dibuat di
            Figma dengan component system terstruktur, auto-layout, dan
            prototype interaktif siap handoff ke developer.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Alur Belajar Siswa yang Komprehensif
          </TypographyH3>
          <p className="font-mono mb-2">
            Mencakup puluhan layar bertema biru yang konsisten: layar Welcome
            &amp; onboarding, pemilihan kelas (SD 1–7), modul pembahasan materi,
            dashboard progres siswa, tutorial interaktif bertahap, pengaturan,
            dan fitur chat bantuan.
          </p>
          <SlideShow images={[`${BASE_PATH}/figma/hd-MathVerse.png`]} />
        </div>
      );
    },
  },
  {
    id: "opus",
    category: "UI/UX Design",
    categoryId: "Desain UI/UX",
    title: "O-PUS",
    src: `${BASE_PATH}/figma/hd-O-PUS.png`,
    screenshots: ["hd-O-PUS.png"],
    skills: {
      frontend: [PROJECT_SKILLS.figma],
      backend: [],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Super-App Ride-Hailing &amp; Multi-Service Platform - Complete
            Figma UI/UX Design.
          </TypographyP>
          <TypographyP className="font-mono">
            A comprehensive mobile UI/UX design covering the entire user journey
            of a multi-service super-app - from authentication and ride booking
            to food delivery, digital payments, e-commerce mall, and healthcare
            services.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Multi-Vertical User Flows
          </TypographyH3>
          <p className="font-mono mb-2">
            Built with reusable Figma components, auto-layout, and consistent
            blue visual language spanning Login/OTP/Biometric auth, O-Ride map
            booking, real-time driver chat, O-Pay top-up &amp; QRIS checkout,
            O-Food, Mall, Health, and order history.
          </p>
          <SlideShow images={[`${BASE_PATH}/figma/hd-O-PUS.png`]} />
        </div>
      );
    },
    get contentId() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Super-App Layanan Ride-Hailing &amp; Multi-Fungsi - Desain UI/UX
            Lengkap di Figma.
          </TypographyP>
          <TypographyP className="font-mono">
            Desain antarmuka mobile komprehensif yang mencakup keseluruhan user
            journey aplikasi super-app - mulai dari autentikasi dan pemesanan
            transportasi hingga pesan-antar makanan, pembayaran digital, mall,
            dan layanan kesehatan.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Alur Layanan Multi-Vertikal
          </TypographyH3>
          <p className="font-mono mb-2">
            Dibangun dengan komponen reusable dan auto-layout di Figma dengan
            identitas visual biru yang konsisten: Login/OTP/Biometrik, pemesanan
            peta O-Ride, chat driver, top-up &amp; QRIS O-Pay, O-Food, Mall,
            Health, dan riwayat transaksi.
          </p>
          <SlideShow images={[`${BASE_PATH}/figma/hd-O-PUS.png`]} />
        </div>
      );
    },
  },
  {
    id: "pelayanan-rt",
    category: "UI/UX Design",
    categoryId: "Desain UI/UX",
    title: "Pelayanan RT (MyRT)",
    src: `${BASE_PATH}/figma/hd-Pelayanan RT.png`,
    screenshots: ["hd-Pelayanan RT.png"],
    skills: {
      frontend: [PROJECT_SKILLS.figma],
      backend: [],
    },
    live: "#",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Neighborhood Community Service Mobile App - Warm Sage-Green Figma
            Design System.
          </TypographyP>
          <TypographyP className="font-mono">
            Designed to modernize neighborhood (RT) administration by connecting
            residents and community leaders in one accessible mobile interface -
            simplifying resident records, official letter templates, complaints,
            and event schedules.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Community-First Features &amp; Flows
          </TypographyH3>
          <p className="font-mono mb-2">
            Includes OTP verification &amp; registration, Home dashboard,
            resident directory &amp; profile details, downloadable letter
            templates, suggestions &amp; complaint submission forms, monthly
            activity calendars, and real-time community notifications.
          </p>
          <SlideShow images={[`${BASE_PATH}/figma/hd-Pelayanan RT.png`]} />
        </div>
      );
    },
    get contentId() {
      return (
        <div>
          <TypographyP className="font-mono text-xl sm:text-2xl text-center">
            Aplikasi Mobile Pelayanan Komunitas RT - Desain Sistem UI/UX Hijau
            Hangat di Figma.
          </TypographyP>
          <TypographyP className="font-mono">
            Dirancang untuk memodernisasi administrasi lingkungan RT dengan
            menghubungkan warga dan pengurus dalam satu antarmuka mobile yang
            mudah diakses - mempermudah pendataan warga, template surat resmi,
            pengaduan, dan jadwal kegiatan.
          </TypographyP>

          <TypographyH3 className="my-4 mt-8">
            Fitur &amp; Alur Berfokus Komunitas
          </TypographyH3>
          <p className="font-mono mb-2">
            Mencakup verifikasi OTP &amp; registrasi, dashboard Home, direktori
            &amp; detail data warga, template surat pengantar, formulir saran
            &amp; pengaduan, kalender kegiatan bulanan, serta notifikasi warga.
          </p>
          <SlideShow images={[`${BASE_PATH}/figma/hd-Pelayanan RT.png`]} />
        </div>
      );
    },
  },
];

export default projects;
