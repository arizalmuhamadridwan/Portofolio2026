export type Certificate = {
  id: string;
  title: string;
  titleId: string;
  issuer: string;
  year: string;
  category: string;
  categoryId: string;
  preview: string;
  file: string;
  bg: string;
  /** Bento grid span on md+ (12-column grid): mirrors the 2/3 + 1/3, 1/3 + 2/3 collage */
  spanClass: string;
  heightClass: string;
  description: string;
  descriptionId: string;
};

export const CERTIFICATES: Certificate[] = [
  // Bento Block 1 - Row 1: 8 cols + 4 cols (tall)
  {
    id: "nf-ai",
    title: "Independent Study - AI for Business",
    titleId: "Studi Independen - AI for Business",
    issuer: "Nurul Fikri Academy",
    year: "2026",
    category: "AI & Automation",
    categoryId: "AI & Otomatisasi",
    preview: "/assets/certificates-previews/nf-ai.png",
    file: "/experience/Sertifikat Arizal Muhamad Ridwan - Studi Independen  AI for Business - NF Academy.pdf",
    bg: "/assets/backgrounds/storekit.jpg",
    spanClass: "md:col-span-8",
    heightClass: "aspect-[3/2] md:aspect-auto md:h-[340px]",
    description:
      "Intensive Independent Study program focused on GenAI, LLM orchestration, RAG chatbots, and Agentic AI workflow automation for real business operations.",
    descriptionId:
      "Program Studi Independen intensif berfokus pada GenAI, orkestrasi LLM, chatbot RAG, dan otomatisasi workflow Agentic AI untuk operasional bisnis nyata.",
  },
  {
    id: "bnsp-web-dev",
    title: "BNSP - Junior Web Developer",
    titleId: "BNSP - Junior Web Developer",
    issuer: "BNSP · LSP Teknologi Digital",
    year: "2026",
    category: "National Certification",
    categoryId: "Sertifikasi Nasional",
    preview: "/assets/certificates-previews/bnsp-web-dev.png",
    file: "/certificates/bnsp_Arizal Muhamad Ridwan.pdf",
    bg: "/assets/backgrounds/codingducks.jpg",
    spanClass: "md:col-span-4",
    heightClass: "aspect-[3/2] md:aspect-auto md:h-[340px]",
    description:
      "Indonesian National Professional Certification (BNSP) validating competency in fullstack web development, structured programming, and software implementation.",
    descriptionId:
      "Sertifikasi kompetensi nasional BNSP yang memvalidasi keahlian pengembangan web, pemrograman terstruktur, dan implementasi aplikasi perangkat lunak.",
  },
  // Bento Block 1 - Row 2: 4 cols + 8 cols
  {
    id: "asean-ai",
    title: "AI Ready ASEAN (12-Hour Modules)",
    titleId: "AI Ready ASEAN (Modul 12 Jam)",
    issuer: "ASEAN Foundation & Google.org",
    year: "2026",
    category: "AI Literacy",
    categoryId: "Literasi AI",
    preview: "/assets/certificates-previews/asean-ai.png",
    file: "/certificates/ASEAN FOUNDATION.pdf",
    bg: "/assets/backgrounds/unottr.jpg",
    spanClass: "md:col-span-4",
    heightClass: "aspect-[3/2] md:aspect-auto md:h-[290px]",
    description:
      "Regional AI readiness certification supported by ASEAN Foundation and Google.org covering responsible AI adoption, prompting, and applied business use cases.",
    descriptionId:
      "Sertifikasi kesiapan AI tingkat regional dari ASEAN Foundation & Google.org yang mencakup penerapan AI bertanggung jawab dan pemanfaatan praktis di bisnis.",
  },
  {
    id: "nf-fullstack",
    title: "Independent Study - Fullstack Web Developer",
    titleId: "Studi Independen - Fullstack Web Developer",
    issuer: "Nurul Fikri Academy",
    year: "2025",
    category: "Fullstack Web",
    categoryId: "Web Fullstack",
    preview: "/assets/certificates-previews/nf-fullstack.png",
    file: "/experience/Sertifikat Arizal Muhamad Ridwan - SIB  Fullstack Web Developer - NF Academy.pdf",
    bg: "/assets/backgrounds/peakposts.jpg",
    spanClass: "md:col-span-8",
    heightClass: "aspect-[3/2] md:aspect-auto md:h-[290px]",
    description:
      "End-to-end Fullstack Web Developer program with React, Laravel, MySQL, and Agile collaboration - culminating in the Gizimon MBG capstone project.",
    descriptionId:
      "Program Fullstack Web Developer end-to-end menggunakan React, Laravel, MySQL, dan kolaborasi Agile dengan proyek akhir Gizimon MBG.",
  },
  // Bento Block 2 - Row 3: 8 cols + 4 cols
  {
    id: "fcc-python",
    title: "Scientific Computing with Python (300h)",
    titleId: "Python Developer Certification (300 Jam)",
    issuer: "freeCodeCamp",
    year: "2026",
    category: "Python",
    categoryId: "Python",
    preview: "/certificates/Freecodecamp Sertifikat Phyton.png",
    file: "/certificates/Freecodecamp Sertifikat Phyton.png",
    bg: "/assets/backgrounds/kanbi.jpg",
    spanClass: "md:col-span-8",
    heightClass: "aspect-[3/2] md:aspect-auto md:h-[320px]",
    description:
      "300-hour developer certification covering Python fundamentals, data structures, algorithmic problem solving, object-oriented design, and automation scripting.",
    descriptionId:
      "Sertifikasi developer 300 jam yang mencakup fundamental Python, struktur data, pemecahan masalah algoritmik, OOP, dan skrip otomatisasi.",
  },
  {
    id: "n8n-102",
    title: "Integration: APIs & Connected Workflows (N8N102)",
    titleId: "Integrasi: API & Alur Kerja Terhubung (N8N102)",
    issuer: "n8n Academy",
    year: "2026",
    category: "Workflow Automation",
    categoryId: "Otomatisasi Workflow",
    preview: "/assets/certificates-previews/n8n-102.png",
    file: "/certificates/Sertifikat n8n N8N102 _ n8n.pdf",
    bg: "/assets/backgrounds/gumbalup.jpg",
    spanClass: "md:col-span-4",
    heightClass: "aspect-[3/2] md:aspect-auto md:h-[320px]",
    description:
      "Advanced n8n Academy credential validating REST API integration, webhooks, error handling, and multi-system business workflow orchestration.",
    descriptionId:
      "Kredensial lanjutan n8n Academy yang memvalidasi integrasi REST API, webhook, error handling, dan orkestrasi workflow lintas sistem bisnis.",
  },
  // Bento Block 2 - Row 4: 4 cols + 8 cols
  {
    id: "n8n-101",
    title: "Essentials: Your First Workflows (N8N101)",
    titleId: "Essentials: Workflow Pertama Anda (N8N101)",
    issuer: "n8n Academy",
    year: "2026",
    category: "Workflow Automation",
    categoryId: "Otomatisasi Workflow",
    preview: "/assets/certificates-previews/n8n-101.png",
    file: "/certificates/n8n N8N101 Certificate _ n8n.pdf",
    bg: "/assets/backgrounds/portfolio.jpg",
    spanClass: "md:col-span-4",
    heightClass: "aspect-[3/2] md:aspect-auto md:h-[290px]",
    description:
      "Foundational n8n Academy certification covering triggers, conditional routing, data transformation, and automated business pipelines.",
    descriptionId:
      "Sertifikasi dasar n8n Academy yang mencakup trigger, routing kondisional, transformasi data, dan pipeline otomatisasi bisnis.",
  },
  {
    id: "fcc-rwd",
    title: "Responsive Web Design (300h)",
    titleId: "Responsive Web Design (300 Jam)",
    issuer: "freeCodeCamp",
    year: "2026",
    category: "Frontend Web",
    categoryId: "Frontend Web",
    preview: "/certificates/Freecodecamp Sertifikat RWD.png",
    file: "/certificates/Freecodecamp Sertifikat RWD.png",
    bg: "/assets/backgrounds/storekit.jpg",
    spanClass: "md:col-span-8",
    heightClass: "aspect-[3/2] md:aspect-auto md:h-[290px]",
    description:
      "300-hour frontend certification covering semantic HTML5, modern CSS3 Flexbox & Grid, accessibility standards, and responsive multi-device layouts.",
    descriptionId:
      "Sertifikasi frontend 300 jam yang mencakup HTML5 semantik, CSS3 Flexbox & Grid modern, standar aksesibilitas, serta layout responsif lintas perangkat.",
  },
  // Full-width featured row (card #9 - spans all 12 columns on md+)
  {
    id: "bnsp-ai-management",
    title: "BNSP - Artificial Intelligence Management",
    titleId: "BNSP - Pengelolaan Kecerdasan Artifisial",
    issuer: "BNSP · LSP Teknologi Informatika Bisnis Digital",
    year: "2026",
    category: "National Certification",
    categoryId: "Sertifikasi Nasional",
    preview: "/assets/certificates-previews/bnsp-ai-management.png",
    file: "/certificates/Sertifikat_BNSP_n8n.pdf",
    bg: "/assets/backgrounds/codingducks.jpg",
    spanClass: "md:col-span-12",
    heightClass: "aspect-[3/2] md:aspect-auto md:h-[360px]",
    description:
      "Indonesian National Professional Certification (BNSP, Reg. AIM.2639 0000134 2026) validating competency in Artificial Intelligence Management, AI workflow governance, and applied automation systems.",
    descriptionId:
      "Sertifikasi kompetensi nasional BNSP (No. Reg. AIM.2639 0000134 2026) yang memvalidasi keahlian di bidang Pengelolaan Kecerdasan Artifisial (Artificial Intelligence Management) dan sistem otomatisasi AI.",
  },
];
