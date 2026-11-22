/**
 * Nội dung tiếng Anh - đây là bản GỐC định nghĩa kiểu `SiteContent`.
 * Bản tiếng Việt (`vi.ts`) phải khớp đúng cấu trúc này, TypeScript sẽ bắt lỗi nếu thiếu key.
 *
 * Nguyên tắc nội dung: KHÔNG bịa số liệu/dự án. Không viết câu sến, tự phong.
 * Không dùng em-dash; gạch ngắn "-" chỉ dùng cho khoảng (năm, ngày).
 */
export const en = {
  /** Nhãn hiển thị của chính ngôn ngữ này trên thanh chuyển ngữ */
  langName: "English",
  langShort: "EN",
  htmlLang: "en",

  meta: {
    title: "Truong Lam Kiet · AI Commercial Video Creator",
    description:
      "Truong Lam Kiet, AI commercial video creator and digital marketer in Ho Chi Minh City. AI films with consistent characters, AI product videos and UGC ads made with generative AI and a Claude MCP + Blender 3D workflow. Digital Marketing, Van Lang University.",
  },

  profile: {
    name: "Truong Lam Kiet",
    roleShort: "AI Commercial Video Creator & Digital Marketer",
    heroTags: ["AI Product & UGC Video", "Claude MCP + Blender Workflow", "Digital Marketing"],
    location: "Ho Chi Minh City",
    dobLabel: "Date of birth",
    dob: "16 March 2005",
    school: "Van Lang University",
    major: "Digital Marketing",
    education: "Digital Marketing, Van Lang University (program completed, diploma pending)",
    schoolYears: "2023-2026",
    tagline: "AI product videos and UGC ads, made by someone who also runs the ads.",
    heroDescription:
      "I make AI films with consistent characters, commercial product videos and UGC-style ads with generative AI and a Claude MCP + Blender 3D workflow. Before that: a Digital Marketing program at Van Lang and an SEO internship at TinHolding.",
  },

  heroStats: [
    { value: "8", label: "AI tools in my workflow" },
    { value: "3", label: "ad platforms I've run" },
  ],

  metrics: [
    { value: "8", suffix: "", label: "AI tools in use" },
    { value: "3", suffix: "", label: "Ad platforms" },
    { value: "2026", suffix: "", label: "SEO internship · TinHolding" },
    { value: "2026", suffix: "", label: "Program completed · Van Lang" },
  ],

  hero: {
    headline: ["AI product video.", "UGC ads.", "Digital marketing."],
    caption: ["AI video creator and digital marketer.", "Truong Lam Kiet."],
    ctaContact: "Get in touch",
    ctaSkills: "See my tools",
    badgeTools: "AI tools in my workflow",
    badgeAgents: "ad platforms I've run",
    traits: ["AI video", "UGC ads", "Claude MCP", "Blender", "Paid ads"],
  },

  about: {
    eyebrow: "Background",
    titleLines: ["Digital Marketing at Van Lang,", "SEO at TinHolding, now AI video."],
    readMore: "Read more",
    outsideWork: "Outside work",
    close: "Close",
  },

  timeline: [
    {
      year: "2023-2026",
      icon: "graduation",
      title: "Van Lang University",
      blurb: "Digital Marketing. Program completed, diploma pending.",
      detail:
        "Completed degree in Digital Marketing, focusing on consumer behavior, campaign execution, and content strategy.",
    },
    {
      year: "2026",
      icon: "briefcase",
      title: "SEO Intern, TinHolding",
      blurb: "Internship completed in September 2026.",
      detail:
        "Executed on-page/off-page SEO workflows, keyword research, content optimization, and WordPress site management under weekly KPIs.",
    },
    {
      year: "Now",
      icon: "flag",
      title: "AI Video & Performance Marketing",
      blurb: "Commercial product videos and UGC ads.",
      detail:
        "Combining generative AI, 3D automation (Claude MCP + Blender), and practical ad testing to produce commercial product videos and high-converting UGC content.",
    },
  ],

  interests: ["Reading on personal development", "A 15-30 minute walk every day", "Weekly sport"],

  skillsSection: {
    eyebrow: "Skills & tools",
    title: "What I do and what I use.",
    description:
      "Commercial video with generative AI, 3D product scenes in Blender driven by Claude through MCP, and the SEO and paid ads side of marketing.",
  },

  skills: [
    {
      icon: "film",
      title: "AI Film & Consistent Characters",
      description:
        "Short AI films where characters stay the same across shots: character design, reference sheets and storyboard, then shot-by-shot generation and editing.",
      chips: ["AI film", "Character consistency", "Storyboard", "Seedance", "CapCut"],
    },
    {
      icon: "palette",
      title: "AI Product & UGC Video",
      description:
        "Product videos and UGC-style ads made with generative AI: script and shot list, AI images and clips, upscaling, then several ad cuts edited in CapCut.",
      chips: ["Seedance", "Magnific", "ChatGPT", "Claude", "CapCut"],
    },
    {
      icon: "sparkles",
      title: "3D with Claude MCP + Blender",
      description:
        "Claude connected to Blender through MCP builds product scenes, lighting and camera moves from text instructions. The renders are used as product shots or as start frames for AI video.",
      chips: ["Claude MCP", "Blender", "3D product scenes"],
    },
    {
      icon: "workflow",
      title: "AI Agents & Automation",
      description:
        "Claude Code and OpenClaw for agent tasks. n8n to connect apps and AI models so repeat work like content pipelines and reports runs on its own.",
      chips: ["Claude Code", "OpenClaw", "n8n", "Webhooks"],
    },
    {
      icon: "search",
      title: "SEO",
      description:
        "Keyword research, outlines, SEO articles, on-page optimization and off-page backlinks on WordPress, done under weekly KPIs at TinHolding.",
      chips: ["SEO Content", "Keyword research", "Backlinks", "WordPress"],
    },
    {
      icon: "megaphone",
      title: "Paid Ads",
      description:
        "Campaign setup, audience targeting and budget management on Facebook, Google and TikTok Ads, plus testing video ad versions against each other.",
      chips: ["Facebook Ads", "Google Ads", "TikTok Ads", "Budgeting"],
    },
  ],

  experience: {
    eyebrow: "Work experience",
    introTitle: ["SEO Intern", "at TinHolding,", "May to September 2026."],
    introLead: "Deliverables tracked against ",
    introHighlight1: "weekly KPIs",
    introMid: " and ",
    introHighlight2: "reviewed by the team",
    introTail: ".",
    scrollHint: "Scroll to see what I worked on",
    role: "SEO Intern",
    company: "TinHolding",
    companyUrl: "https://tinholdings.com/",
    period: "May 2026 - Sep 2026",
    status: "Completed",
    kpiLabel: "Weekly KPIs",
    kpis: ["7 new articles / week", "10 optimized articles / week", "100 backlinks / week"],
    takeaway:
      "Every article has to fit the site's content structure: which keyword it targets, which pillar it supports, and which pages it links to. The weekly numbers showed what was actually finished.",
    takeawayLabel: "What I learned",
    cta: "Get in touch",
    groups: [
      {
        index: "01",
        title: "Website & Interface",
        image: "/images/deco-design.jpg",
        tags: ["WordPress", "Elementor", "UI/UX"],
        points: [
          "Redesigned the blog interface: homepage, about page and single-post template",
          "Fixed sidebar and post-page display bugs and tested the mobile version",
        ],
      },
      {
        index: "02",
        title: "SEO Content",
        image: "/images/deco-content.jpg",
        tags: ["Content SEO", "Research", "Outline"],
        points: [
          "Wrote and published SEO articles of 1,000-1,200 words, each with 3-7 on-brand images I designed",
          "Did keyword research and outlines, mapping content into tier 0/1/2 with a primary keyword, pillar and URL",
        ],
      },
      {
        index: "03",
        title: "Optimization & Off-page",
        image: "/images/deco-analytics.jpg",
        tags: ["On-page", "Internal links", "Backlinks"],
        points: [
          "Optimized older articles: expanded content, rewrote meta titles and descriptions, fixed internal links",
          "Listed articles competing for the same keyword so they could be merged or repositioned",
          "Built off-page backlinks: NAP-consistent profiles, forums, blog 2.0 and Google Sites for the satellite network",
        ],
      },
    ],
  },

  /** Thẻ 1 phần Dự án: dịch vụ video AI (chưa có video mẫu) */
  aiProject: {
    eyebrow: "What I make",
    title: "AI product & UGC video",
    description:
      "Short commercial videos for products: AI-generated product shots and clips, UGC-style ads, and several cuts of each for ad testing.",
    tags: ["Product video", "UGC ads", "Seedance", "Magnific", "CapCut"],
    points: [
      "Script, hooks and shot list written with ChatGPT and Claude.",
      "Product images and clips generated with Magnific and Seedance, then upscaled.",
      "Edited in CapCut into versions with different hooks and lengths, ready to test as ads.",
    ],
  },

  /** Thẻ 2 phần Dự án: phim AI đồng nhất nhân vật */
  aiFilm: {
    eyebrow: "What I make",
    title: "AI film with consistent characters",
    description:
      "Short AI films where the same character keeps the same face, hair and outfit from shot to shot and scene to scene.",
    tags: ["AI film", "Character consistency", "Storyboard", "CapCut"],
    points: [
      "Character design first, then a reference sheet (front, side, expressions) used for every shot.",
      "Each scene is generated from those references so the character doesn't drift between shots.",
      "Shots cut into a sequence in CapCut.",
    ],
  },

  /** Thẻ 3 phần Dự án: quy trình 3D Claude MCP + Blender */
  workflow: {
    eyebrow: "Workflow",
    badgeTop: "3D",
    badgeBottom: "3D automation",
    heading: "3D product scenes from text instructions.",
    title: "Claude MCP + Blender",
    points: [
      "Claude controls Blender through MCP and builds the scene from text: objects, materials, lighting and camera.",
      "A new angle, background or light setup takes one more instruction.",
      "Renders go into ads as product shots or become start frames for AI video.",
    ],
  },

  cv: {
    eyebrow: "Resume",
    titleBefore: "My ",
    titleAccent: "full",
    titleAfter: " CV",
    description: "The latest PDF. Read it here or download a copy.",
    /** Nhãn 2 phiên bản CV, hiện dưới dạng tab ngay trong section */
    versionLabel: "CV version",
    download: "Download CV (PDF)",
    open: "Open the PDF",
    alt: "Truong Lam Kiet CV - Digital Marketing",
  },

  cta: {
    eyebrow: "Contact",
    title: "Need product videos or a digital marketer?",
    text: "I'm open to Digital Marketing roles and freelance AI video work (product videos, UGC ads). Email or message me.",
    email: "Send an email",
  },

  connect: {
    eyebrow: "Connect",
    titleBefore: "Find me ",
    titleAccent: "online",
    description: "Tap a logo to open that channel.",
    pageDescription:
      "All my accounts in one place. Tap a logo to open that channel. Facebook or email gets the fastest reply.",
    home: "Home",
    linkBioBadge: "Link in bio",
    linkBioTitle: ["All my links", "in one place"],
    /** {count} sẽ được thay bằng số kênh */
    linkBioText: "One page with all {count} channels: social, portfolio, code and contact.",
    outroTitle: "{count} channels",
    outroText: "Social accounts, portfolio and contact details. Facebook or email gets the fastest reply.",
    outroExperience: "See my experience",
    outroContact: "Get in touch",
  },

  nav: {
    links: [
      { href: "#home", label: "Home" },
      { href: "#about", label: "Background" },
      { href: "#skills", label: "Skills" },
      { href: "#experience", label: "Experience" },
      { href: "#ai-project", label: "Projects" },
      { href: "#cv", label: "CV" },
      { href: "#connect", label: "Connect" },
    ],
    contact: "Contact",
    openMenu: "Open menu",
    switchLabel: "Language",
  },

  sidebar: {
    statTools: "AI Tools",
    statAgents: "Ad platforms",
    cta: "Get in touch",
  },

  footer: {
    allChannels: "All channels",
    rights: "Personal portfolio.",
  },

  /** Chữ riêng của trang chủ WebGL (portfolio cuộn) */
  story: {
    loader: "Loading",
    scroll: "Scroll",
    sectionWord: "Section",
    menuLabel: "Sections",
    sections: ["About", "Background", "Tools", "Experience", "Projects", "Contact"],
    prologue: {
      role: "AI Commercial Video Creator & Digital Marketer",
      pourHint: "Drag the ink bottle to continue",
      pourButton: "Or tap here",
    },
    tools: {
      title: "Tools I use.",
      description:
        "Generative AI for film, product video and images, Blender with Claude MCP for 3D, and the ad and SEO tools from marketing work.",
      focus: ["AI film, consistent characters", "AI product video", "UGC ads", "Claude MCP + Blender"],
      alsoLabel: "Also",
      hint: "Tap a tool to spin it",
    },
    experience: {
      openHint: "Click the swirl to see what I did",
      openButton: "See what I did",
      dialogLabel: "What I did at TinHolding",
      close: "Close",
      prev: "Previous",
      next: "Next",
      tabKpi: "KPIs",
      tabTakeaway: "Takeaway",
    },
    project: {
      placeholderTitle: "Samples coming soon",
      placeholderText: "Video samples will go here.",
    },
    finale: {
      title: "Let's work",
      titleAccent: "together.",
      cvTitle: "Read the full CV",
      backToTop: "Back to top",
    },
    noWebgl: {
      title: "This site needs WebGL",
      text: "Your browser or device can't run the 3D canvas. You can still read my CV or contact me directly.",
    },
  },
};

export type SiteContent = typeof en;
