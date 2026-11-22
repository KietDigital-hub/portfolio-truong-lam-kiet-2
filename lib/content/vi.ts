import type { SiteContent } from "./en";

/**
 * Bản tiếng Việt. Cấu trúc phải khớp `SiteContent` (định nghĩa trong en.ts).
 * Không bịa số liệu/dự án, không viết câu sến, tự phong.
 * Không dùng em-dash; gạch ngắn "-" chỉ dùng cho khoảng (năm, ngày).
 */
export const vi: SiteContent = {
  langName: "Tiếng Việt",
  langShort: "VI",
  htmlLang: "vi",

  meta: {
    title: "Trương Lâm Kiệt · Sản xuất Video AI Thương mại",
    description:
      "Trương Lâm Kiệt, sản xuất video AI thương mại và làm digital marketing tại TP. Hồ Chí Minh. Phim AI đồng nhất nhân vật, video quảng bá sản phẩm và video UGC làm bằng AI tạo sinh, dựng cảnh 3D với Claude MCP + Blender. Digital Marketing, Trường Đại học Văn Lang.",
  },

  profile: {
    name: "Trương Lâm Kiệt",
    roleShort: "Chuyên viên Sản xuất Video AI Thương mại & Digital Marketing",
    heroTags: ["Video AI Quảng cáo & UGC", "Tự động hóa Claude MCP + Blender", "Digital Marketing"],
    location: "TP. Hồ Chí Minh",
    dobLabel: "Ngày sinh",
    dob: "16/03/2005",
    school: "Trường Đại học Văn Lang",
    major: "Digital Marketing",
    education: "Digital Marketing, Trường Đại học Văn Lang (đã hoàn thành chương trình, đang chờ nhận bằng)",
    schoolYears: "2023-2026",
    tagline: "Video AI quảng bá sản phẩm và UGC, do người biết chạy quảng cáo làm.",
    heroDescription:
      "Làm phim AI đồng nhất nhân vật, video quảng bá sản phẩm và video UGC bằng AI tạo sinh, dựng cảnh 3D với Claude MCP + Blender. Trước đó học Digital Marketing tại Văn Lang và thực tập SEO tại TinHolding.",
  },

  heroStats: [
    { value: "8", label: "công cụ AI đang dùng" },
    { value: "3", label: "nền tảng quảng cáo đã chạy" },
  ],

  metrics: [
    { value: "8", suffix: "", label: "Công cụ AI đang dùng" },
    { value: "3", suffix: "", label: "Nền tảng quảng cáo" },
    { value: "2026", suffix: "", label: "Thực tập SEO · TinHolding" },
    { value: "2026", suffix: "", label: "Hoàn thành chương trình · Văn Lang" },
  ],

  hero: {
    headline: ["Video AI sản phẩm.", "Quảng cáo UGC.", "Digital marketing."],
    caption: ["Sản xuất video AI và digital marketing.", "Trương Lâm Kiệt."],
    ctaContact: "Liên hệ",
    ctaSkills: "Xem công cụ",
    badgeTools: "công cụ AI đang dùng",
    badgeAgents: "nền tảng quảng cáo đã chạy",
    traits: ["Video AI", "Quảng cáo UGC", "Claude MCP", "Blender", "Chạy quảng cáo"],
  },

  about: {
    eyebrow: "Lộ trình",
    titleLines: ["Digital Marketing tại Văn Lang,", "SEO tại TinHolding, giờ làm video AI."],
    readMore: "Xem thêm",
    outsideWork: "Ngoài giờ làm",
    close: "Đóng",
  },

  timeline: [
    {
      year: "2023-2026",
      icon: "graduation",
      title: "Trường Đại học Văn Lang",
      blurb: "Digital Marketing. Đã hoàn thành chương trình, đang chờ nhận bằng.",
      detail:
        "Hoàn thành chương trình đào tạo chuyên ngành Digital Marketing, tập trung vào hành vi khách hàng, triển khai chiến dịch và chiến lược nội dung.",
    },
    {
      year: "2026",
      icon: "briefcase",
      title: "Thực tập sinh SEO, TinHolding",
      blurb: "Hoàn thành kỳ thực tập tháng 9/2026.",
      detail:
        "Thực hiện quy trình SEO On-page/Off-page, nghiên cứu từ khóa, tối ưu bài viết và quản trị nội dung website WordPress theo KPI hàng tuần.",
    },
    {
      year: "Hiện tại",
      icon: "flag",
      title: "Sản xuất Video AI & Performance Marketing",
      blurb: "Video quảng bá sản phẩm và video UGC.",
      detail:
        "Kết hợp AI tạo sinh, tự động hóa 3D (Claude MCP + Blender) và kinh nghiệm chạy quảng cáo thực tế để sản xuất video quảng bá sản phẩm và video UGC chuyển đổi cao.",
    },
  ],

  interests: [
    "Đọc sách phát triển bản thân",
    "Đi bộ 15-30 phút mỗi ngày",
    "Chơi thể thao hàng tuần",
  ],

  skillsSection: {
    eyebrow: "Kỹ năng & Công cụ",
    title: "Việc mình làm và công cụ mình dùng.",
    description:
      "Video thương mại bằng AI tạo sinh, cảnh 3D sản phẩm trong Blender do Claude điều khiển qua MCP, cùng mảng SEO và quảng cáo trả phí.",
  },

  skills: [
    {
      icon: "film",
      title: "Phim AI & Đồng nhất nhân vật",
      description:
        "Phim ngắn làm bằng AI với nhân vật giữ nguyên qua các cảnh: thiết kế nhân vật, bảng tham chiếu và storyboard, rồi tạo từng cảnh và dựng phim.",
      chips: ["Phim AI", "Đồng nhất nhân vật", "Storyboard", "Seedance", "CapCut"],
    },
    {
      icon: "palette",
      title: "Video AI Sản phẩm & UGC",
      description:
        "Video quảng bá sản phẩm và video quảng cáo dạng UGC làm bằng AI tạo sinh: kịch bản và shot list, hình và clip AI, upscale, rồi dựng nhiều bản quảng cáo trên CapCut.",
      chips: ["Seedance", "Magnific", "ChatGPT", "Claude", "CapCut"],
    },
    {
      icon: "sparkles",
      title: "3D với Claude MCP + Blender",
      description:
        "Claude kết nối với Blender qua MCP để dựng cảnh sản phẩm, ánh sáng và chuyển động camera từ câu lệnh. Bản render dùng làm ảnh sản phẩm hoặc khung hình đầu cho video AI.",
      chips: ["Claude MCP", "Blender", "Cảnh 3D sản phẩm"],
    },
    {
      icon: "workflow",
      title: "Agent AI & Tự động hóa",
      description:
        "Claude Code và OpenClaw cho các tác vụ agent. n8n để nối ứng dụng với mô hình AI, cho các việc lặp lại như pipeline nội dung và báo cáo tự chạy.",
      chips: ["Claude Code", "OpenClaw", "n8n", "Webhook"],
    },
    {
      icon: "search",
      title: "SEO",
      description:
        "Nghiên cứu từ khóa, lên outline, viết bài SEO, tối ưu on-page và làm backlink off-page trên WordPress theo KPI hàng tuần tại TinHolding.",
      chips: ["Content SEO", "Nghiên cứu từ khóa", "Backlink", "WordPress"],
    },
    {
      icon: "megaphone",
      title: "Quảng cáo trả phí",
      description:
        "Lên chiến dịch, nhắm đối tượng và quản lý ngân sách trên Facebook, Google và TikTok Ads, kèm thử nghiệm các phiên bản video quảng cáo với nhau.",
      chips: ["Facebook Ads", "Google Ads", "TikTok Ads", "Quản lý ngân sách"],
    },
  ],

  experience: {
    eyebrow: "Kinh nghiệm làm việc",
    introTitle: ["Thực tập sinh SEO", "tại TinHolding,", "tháng 5 đến tháng 9/2026."],
    introLead: "Kết quả được đo theo ",
    introHighlight1: "KPI hàng tuần",
    introMid: " và ",
    introHighlight2: "được nhóm duyệt",
    introTail: ".",
    scrollHint: "Cuộn để xem các đầu việc",
    role: "Thực tập sinh SEO",
    company: "TinHolding",
    companyUrl: "https://tinholdings.com/",
    period: "05/2026 - 09/2026",
    status: "Đã hoàn thành",
    kpiLabel: "KPI hàng tuần",
    kpis: ["7 bài mới / tuần", "10 bài tối ưu / tuần", "100 backlink / tuần"],
    takeaway:
      "Mỗi bài viết phải khớp với cấu trúc nội dung của cả site: nhắm từ khóa nào, hỗ trợ pillar nào, liên kết tới trang nào. Số liệu hàng tuần cho thấy việc gì đã thật sự xong.",
    takeawayLabel: "Điều rút ra",
    cta: "Liên hệ",
    groups: [
      {
        index: "01",
        title: "Website & Giao diện",
        image: "/images/deco-design.jpg",
        tags: ["WordPress", "Elementor", "UI/UX"],
        points: [
          "Thiết kế lại giao diện blog: trang chủ, trang giới thiệu và mẫu trang bài viết",
          "Sửa lỗi hiển thị ở sidebar và trang bài viết, kiểm tra bản mobile",
        ],
      },
      {
        index: "02",
        title: "Content SEO",
        image: "/images/deco-content.jpg",
        tags: ["Content SEO", "Research", "Outline"],
        points: [
          "Viết và đăng bài SEO 1.000-1.200 chữ, mỗi bài kèm 3-7 hình tự thiết kế theo bộ nhận diện",
          "Nghiên cứu từ khóa và lên outline, phân nội dung theo cấp 0/1/2 với từ khóa chính, pillar và URL",
        ],
      },
      {
        index: "03",
        title: "Tối ưu & Off-page",
        image: "/images/deco-analytics.jpg",
        tags: ["On-page", "Liên kết nội bộ", "Backlink"],
        points: [
          "Tối ưu bài cũ: bổ sung nội dung, viết lại meta title và description, sửa liên kết nội bộ",
          "Liệt kê các bài trùng từ khóa để gộp hoặc định vị lại",
          "Làm backlink off-page: profile chuẩn NAP, forum, blog 2.0 và Google Sites cho hệ thống website vệ tinh",
        ],
      },
    ],
  },

  aiProject: {
    eyebrow: "Sản phẩm làm ra",
    title: "Video AI sản phẩm & UGC",
    description:
      "Video thương mại ngắn cho sản phẩm: ảnh và clip sản phẩm tạo bằng AI, video quảng cáo dạng UGC, mỗi video có nhiều bản cắt để test quảng cáo.",
    tags: ["Video sản phẩm", "Quảng cáo UGC", "Seedance", "Magnific", "CapCut"],
    points: [
      "Kịch bản, hook và shot list viết cùng ChatGPT và Claude.",
      "Ảnh và clip sản phẩm tạo bằng Magnific và Seedance, sau đó upscale.",
      "Dựng trên CapCut thành nhiều bản khác hook và độ dài để test quảng cáo.",
    ],
  },

  aiFilm: {
    eyebrow: "Sản phẩm làm ra",
    title: "Phim AI đồng nhất nhân vật",
    description:
      "Phim ngắn làm bằng AI, nhân vật giữ nguyên khuôn mặt, tóc và trang phục qua từng cảnh quay và từng phân cảnh.",
    tags: ["Phim AI", "Đồng nhất nhân vật", "Storyboard", "CapCut"],
    points: [
      "Thiết kế nhân vật trước, làm bảng tham chiếu (chính diện, góc nghiêng, biểu cảm) dùng cho mọi cảnh.",
      "Mỗi cảnh được tạo từ bộ tham chiếu đó để nhân vật không bị lệch giữa các cảnh quay.",
      "Ghép các cảnh thành phim trên CapCut.",
    ],
  },

  workflow: {
    eyebrow: "Quy trình",
    badgeTop: "3D",
    badgeBottom: "Tự động hóa 3D",
    heading: "Cảnh 3D sản phẩm dựng từ câu lệnh.",
    title: "Claude MCP + Blender",
    points: [
      "Claude điều khiển Blender qua MCP và dựng cảnh từ câu lệnh: vật thể, chất liệu, ánh sáng và camera.",
      "Đổi góc máy, nền hoặc ánh sáng chỉ cần thêm một câu lệnh.",
      "Bản render dùng làm ảnh sản phẩm trong quảng cáo hoặc khung hình đầu cho video AI.",
    ],
  },

  cv: {
    eyebrow: "Hồ sơ",
    titleBefore: "CV ",
    titleAccent: "đầy đủ",
    titleAfter: " của mình",
    description: "Bản PDF mới nhất. Đọc tại đây hoặc tải về.",
    versionLabel: "Phiên bản CV",
    download: "Tải CV (PDF)",
    open: "Mở file PDF",
    alt: "CV Trương Lâm Kiệt - Digital Marketing",
  },

  cta: {
    eyebrow: "Liên hệ",
    title: "Cần video sản phẩm hoặc người làm digital marketing?",
    text: "Mình nhận vị trí Digital Marketing và việc freelance video AI (video sản phẩm, quảng cáo UGC). Gửi email hoặc nhắn tin cho mình.",
    email: "Gửi email",
  },

  connect: {
    eyebrow: "Kết nối",
    titleBefore: "Tìm mình ",
    titleAccent: "trên mạng",
    description: "Bấm vào logo để mở kênh đó.",
    pageDescription:
      "Toàn bộ tài khoản của mình ở một chỗ. Bấm vào logo để mở kênh tương ứng. Facebook hoặc email là cách liên hệ nhanh nhất.",
    home: "Trang chủ",
    linkBioBadge: "Link in bio",
    linkBioTitle: ["Tất cả link của mình", "ở một chỗ"],
    linkBioText: "Một trang chứa cả {count} kênh: mạng xã hội, portfolio, code và liên hệ.",
    outroTitle: "{count} kênh",
    outroText: "Mạng xã hội, portfolio và thông tin liên hệ. Facebook hoặc email là cách liên hệ nhanh nhất.",
    outroExperience: "Xem kinh nghiệm",
    outroContact: "Liên hệ",
  },

  nav: {
    links: [
      { href: "#home", label: "Trang chủ" },
      { href: "#about", label: "Lộ trình" },
      { href: "#skills", label: "Kỹ năng" },
      { href: "#experience", label: "Kinh nghiệm" },
      { href: "#ai-project", label: "Dự án" },
      { href: "#cv", label: "CV" },
      { href: "#connect", label: "Kết nối" },
    ],
    contact: "Liên hệ",
    openMenu: "Mở menu",
    switchLabel: "Ngôn ngữ",
  },

  sidebar: {
    statTools: "Công cụ AI",
    statAgents: "Nền tảng quảng cáo",
    cta: "Liên hệ",
  },

  footer: {
    allChannels: "Tất cả kênh",
    rights: "Portfolio cá nhân.",
  },

  story: {
    loader: "Đang tải",
    scroll: "Cuộn",
    sectionWord: "Phần",
    menuLabel: "Các phần",
    sections: ["Giới thiệu", "Lộ trình", "Công cụ", "Kinh nghiệm", "Dự án", "Liên hệ"],
    prologue: {
      role: "Chuyên viên Sản xuất Video AI Thương mại & Digital Marketing",
      pourHint: "Kéo lọ mực để đi tiếp",
      pourButton: "Hoặc bấm vào đây",
    },
    tools: {
      title: "Công cụ mình dùng.",
      description:
        "AI tạo sinh cho phim, video sản phẩm và hình ảnh, Blender với Claude MCP cho 3D, cùng các công cụ quảng cáo và SEO.",
      focus: ["Phim AI đồng nhất nhân vật", "Video AI sản phẩm", "Quảng cáo UGC", "Claude MCP + Blender"],
      alsoLabel: "Ngoài ra",
      hint: "Bấm vào công cụ để xoay",
    },
    experience: {
      openHint: "Bấm vào vòng xoáy để xem các đầu việc",
      openButton: "Xem các đầu việc",
      dialogLabel: "Việc mình đã làm tại TinHolding",
      close: "Đóng",
      prev: "Trước",
      next: "Tiếp",
      tabKpi: "KPI",
      tabTakeaway: "Điều rút ra",
    },
    project: {
      placeholderTitle: "Sắp có video mẫu",
      placeholderText: "Video mẫu sẽ được đặt ở đây.",
    },
    finale: {
      title: "Cùng làm việc",
      titleAccent: "với mình.",
      cvTitle: "Đọc CV đầy đủ",
      backToTop: "Về đầu trang",
    },
    noWebgl: {
      title: "Trang này cần WebGL",
      text: "Trình duyệt hoặc thiết bị của bạn chưa chạy được canvas 3D. Bạn vẫn có thể đọc CV hoặc liên hệ trực tiếp với mình.",
    },
  },
};
