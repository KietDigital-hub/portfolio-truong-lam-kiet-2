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
    title: "Truong Lam Kiet · Digital Marketing & AI Video",
    description:
      "Truong Lam Kiet, Digital Marketing student at Van Lang University in Ho Chi Minh City. Strongest skill: video with AI - short films with consistent characters, product videos and short-form video - plus SEO and basic Facebook Ads.",
  },

  profile: {
    name: "Truong Lam Kiet",
    roleShort: "Digital Marketing · AI Video",
    heroTags: ["Digital Marketing", "AI Video", "Facebook Ads"],
    location: "Ho Chi Minh City",
    dobLabel: "Date of birth",
    dob: "16 March 2005",
    school: "Van Lang University",
    major: "Digital Marketing",
    education: "Digital Marketing, Van Lang University (program completed, diploma pending)",
    schoolYears: "2023-2026",
    tagline: "Digital marketing, with AI video as my strongest skill.",
    heroDescription:
      "I make AI films with consistent characters, product videos and short-form video with generative AI. I completed the Digital Marketing program at Van Lang and did an SEO internship at TIN Holdings.",
  },

  heroStats: [
    { value: "8", label: "AI tools in my workflow" },
    { value: "1K+", label: "TikTok followers, own channel" },
  ],

  metrics: [
    { value: "8", suffix: "", label: "AI tools in use" },
    { value: "1K+", suffix: "", label: "TikTok followers" },
    { value: "2026", suffix: "", label: "SEO internship · TIN Holdings" },
    { value: "2026", suffix: "", label: "Program completed · Van Lang" },
  ],

  hero: {
    headline: ["AI product film.", "Short-form video.", "Digital marketing."],
    caption: ["Digital marketing and AI video.", "Truong Lam Kiet."],
    ctaContact: "Get in touch",
    ctaSkills: "See my tools",
    badgeTools: "AI tools in my workflow",
    badgeAgents: "TikTok followers, own channel",
    traits: ["AI video", "Short-form video", "Facebook Ads", "Content", "SEO"],
  },

  about: {
    eyebrow: "Background",
    titleLines: ["Digital Marketing at Van Lang,", "SEO at TIN Holdings, now AI video."],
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
      title: "SEO Intern, TIN Holdings",
      blurb: "Internship completed in August 2026.",
      detail:
        "Executed on-page/off-page SEO workflows, keyword research, content optimization, and WordPress site management under weekly KPIs.",
    },
    {
      year: "Now",
      icon: "flag",
      title: "Personal projects: AI Video",
      blurb: "AI films, ad videos and short-form video.",
      detail:
        "Making AI animated and action films with consistent characters, product ad videos and short-form video with generative AI, while teaching myself to run Facebook Ads.",
    },
  ],

  interests: ["Reading on personal development", "A 15-30 minute walk every day", "Weekly sport"],

  skillsSection: {
    eyebrow: "Skills & tools",
    title: "What I do and what I use.",
    description:
      "Product and film video with generative AI, plus content, SEO and the paid ads side of marketing.",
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
      title: "AI Product Video",
      description:
        "Product videos made with generative AI: script and shot list, AI images and clips, upscaling, then editing in CapCut.",
      chips: ["Seedance", "Magnific", "ChatGPT", "Claude", "CapCut"],
    },
    {
      icon: "workflow",
      title: "Content & Social",
      description:
        "Short-form video ideas, filming and editing to trends, Canva design, fanpage management and content calendars. Grew my own TikTok channel past 1,000 followers.",
      chips: ["TikTok", "Reels", "Canva", "Content calendar"],
    },
    {
      icon: "search",
      title: "SEO",
      description:
        "Keyword research, outlines, SEO articles, on-page optimization and off-page backlinks on WordPress, done under weekly KPIs at TIN Holdings.",
      chips: ["SEO Content", "Keyword research", "Backlinks", "WordPress"],
    },
    {
      icon: "megaphone",
      title: "Paid Ads",
      description:
        "Facebook Ads at a basic level: messaging campaigns, audience targeting, budget and reading results in Ads Manager. Still learning, using AI video to make better ad creatives.",
      chips: ["Facebook Ads", "Ads Manager", "Budgeting"],
    },
  ],

  experience: {
    eyebrow: "Work experience",
    introTitle: ["SEO Intern", "at TIN Holdings,", "May to August 2026."],
    introLead: "Deliverables tracked against ",
    introHighlight1: "weekly KPIs",
    introMid: " and ",
    introHighlight2: "reviewed by the team",
    introTail: ".",
    scrollHint: "Scroll to see what I worked on",
    role: "SEO Intern",
    company: "TIN Holdings",
    companyUrl: "https://tinholdings.com/",
    period: "May 2026 - Aug 2026",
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

  /** Thẻ 2 phần Dự án: phim quảng cáo LE SECRET */
  aiProject: {
    eyebrow: "What I make",
    title: "LE SECRET - AI product film",
    description:
      "A personal project: a spy-heist short film for a mini clip fan sold on Shopee. The lead is my own face, kept consistent across the shots.",
    tags: ["AI product film", "Gemini", "Seedance", "Magnific"],
    points: [
      "Character sheets, sets and a 12-shot storyboard made first.",
      "Start and end frames for each shot, then clips generated with Seedance and upscaled with Magnific.",
      "Watch the full film in the player.",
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
    text: "I'm open to Digital Marketing roles and freelance AI video work (product videos, short-form video). Email or message me.",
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
    linkBioText: "One page with my social accounts, portfolio and contact.",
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
    statAgents: "TikTok followers",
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
    sections: ["About", "Background", "Experience", "Projects", "Contact"],
    prologue: {
      role: "Digital Marketing · AI Video",
      pourHint: "Drag the ink bottle to continue",
      pourButton: "Or tap here",
    },
    tools: {
      title: "Tools I use.",
      description:
        "Generative AI for film, product video and images, plus the ad and SEO tools from marketing work.",
      focus: ["AI film, consistent characters", "AI product video", "Short-form video", "Facebook Ads basics"],
      alsoLabel: "Also",
      hint: "Tap a tool to spin it",
    },
    experience: {
      openHint: "Click the swirl to see what I did",
      openButton: "See what I did",
      dialogLabel: "What I did at TIN Holdings",
      close: "Close",
      prev: "Previous",
      next: "Next",
      tabKpi: "KPIs",
      tabTakeaway: "Takeaway",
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
