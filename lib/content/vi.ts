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
    title: "Trương Lâm Kiệt · Digital Marketing & Video AI",
    description:
      "Trương Lâm Kiệt, sinh viên Digital Marketing, Trường Đại học Văn Lang, TP. Hồ Chí Minh. Thế mạnh là sản xuất video bằng AI: phim ngắn giữ đồng nhất nhân vật, video sản phẩm và video ngắn, cùng SEO và Facebook Ads cơ bản.",
  },

  profile: {
    name: "Trương Lâm Kiệt",
    roleShort: "Digital Marketing · Video AI",
    heroTags: ["Digital Marketing", "Video AI", "Facebook Ads"],
    location: "TP. Hồ Chí Minh",
    dobLabel: "Ngày sinh",
    dob: "16/03/2005",
    school: "Trường Đại học Văn Lang",
    major: "Digital Marketing",
    education: "Digital Marketing, Trường Đại học Văn Lang (đã hoàn thành chương trình, đang chờ nhận bằng)",
    schoolYears: "2023-2026",
    tagline: "Digital marketing, thế mạnh là video AI.",
    heroDescription:
      "Làm phim AI đồng nhất nhân vật, video sản phẩm và video ngắn bằng AI tạo sinh. Đã hoàn thành chương trình Digital Marketing tại Văn Lang và thực tập SEO tại TIN Holdings.",
  },

  heroStats: [
    { value: "8", label: "công cụ AI đang dùng" },
    { value: "1K+", label: "người theo dõi kênh TikTok cá nhân" },
  ],

  metrics: [
    { value: "8", suffix: "", label: "Công cụ AI đang dùng" },
    { value: "1K+", suffix: "", label: "Người theo dõi TikTok" },
    { value: "2026", suffix: "", label: "Thực tập SEO · TIN Holdings" },
    { value: "2026", suffix: "", label: "Hoàn thành chương trình · Văn Lang" },
  ],

  hero: {
    headline: ["Phim AI sản phẩm.", "Video ngắn.", "Digital marketing."],
    caption: ["Digital marketing và video AI.", "Trương Lâm Kiệt."],
    ctaContact: "Liên hệ",
    ctaSkills: "Xem công cụ",
    badgeTools: "công cụ AI đang dùng",
    badgeAgents: "người theo dõi kênh TikTok cá nhân",
    traits: ["Video AI", "Video ngắn", "Facebook Ads", "Nội dung", "SEO"],
  },

  about: {
    eyebrow: "Lộ trình",
    titleLines: ["Digital Marketing tại Văn Lang,", "SEO tại TIN Holdings, giờ làm video AI."],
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
      title: "Thực tập sinh SEO, TIN Holdings",
      blurb: "Hoàn thành kỳ thực tập tháng 8/2026.",
      detail:
        "Thực hiện quy trình SEO On-page/Off-page, nghiên cứu từ khóa, tối ưu bài viết và quản trị nội dung website WordPress theo KPI hàng tuần.",
    },
    {
      year: "Hiện tại",
      icon: "flag",
      title: "Dự án cá nhân: Video AI",
      blurb: "Phim AI, video quảng cáo và video ngắn.",
      detail:
        "Tự làm phim AI hoạt hình và hành động giữ đồng nhất nhân vật, video quảng cáo sản phẩm và video ngắn bằng AI tạo sinh, song song tự học chạy Facebook Ads.",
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
      "Video sản phẩm và phim bằng AI tạo sinh, cùng nội dung, SEO và quảng cáo trả phí.",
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
      title: "Video AI Sản phẩm",
      description:
        "Video quảng bá sản phẩm làm bằng AI tạo sinh: kịch bản và shot list, hình và clip AI, upscale, rồi dựng trên CapCut.",
      chips: ["Seedance", "Magnific", "ChatGPT", "Claude", "CapCut"],
    },
    {
      icon: "workflow",
      title: "Content & Mạng xã hội",
      description:
        "Lên ý tưởng, quay dựng video ngắn theo xu hướng, thiết kế Canva, quản trị Fanpage và Content Calendar. Tự xây kênh TikTok cá nhân hơn 1.000 người theo dõi.",
      chips: ["TikTok", "Reels", "Canva", "Content Calendar"],
    },
    {
      icon: "search",
      title: "SEO",
      description:
        "Nghiên cứu từ khóa, lên outline, viết bài SEO, tối ưu on-page và làm backlink off-page trên WordPress theo KPI hàng tuần tại TIN Holdings.",
      chips: ["Content SEO", "Nghiên cứu từ khóa", "Backlink", "WordPress"],
    },
    {
      icon: "megaphone",
      title: "Quảng cáo trả phí",
      description:
        "Facebook Ads ở mức cơ bản: chiến dịch tin nhắn, nhắm đối tượng, ngân sách và đọc số liệu trên Ads Manager. Vẫn đang học, dùng video AI để làm creative quảng cáo tốt hơn.",
      chips: ["Facebook Ads", "Ads Manager", "Quản lý ngân sách"],
    },
  ],

  experience: {
    eyebrow: "Kinh nghiệm làm việc",
    introTitle: ["Thực tập sinh SEO", "tại TIN Holdings,", "tháng 5 đến tháng 8/2026."],
    introLead: "Kết quả được đo theo ",
    introHighlight1: "KPI hàng tuần",
    introMid: " và ",
    introHighlight2: "được nhóm duyệt",
    introTail: ".",
    scrollHint: "Cuộn để xem các đầu việc",
    role: "Thực tập sinh SEO",
    company: "TIN Holdings",
    companyUrl: "https://tinholdings.com/",
    period: "05/2026 - 08/2026",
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
    title: "LE SECRET - Phim AI sản phẩm",
    description:
      "Dự án cá nhân: phim ngắn trộm báo cho chiếc quạt kẹp mini bán trên Shopee. Nhân vật chính là gương mặt của mình, giữ đồng nhất qua các cảnh.",
    tags: ["Phim AI sản phẩm", "Gemini", "Seedance", "Magnific"],
    points: [
      "Làm trước bảng nhân vật, bối cảnh và storyboard 12 cảnh.",
      "Mỗi cảnh có khung đầu và khung cuối, sau đó tạo clip bằng Seedance và upscale bằng Magnific.",
      "Xem phim đầy đủ ngay trong khung phát.",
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
    text: "Mình nhận vị trí Digital Marketing và việc freelance video AI (video sản phẩm, video ngắn). Gửi email hoặc nhắn tin cho mình.",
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
    linkBioText: "Một trang gom mạng xã hội, portfolio và liên hệ của mình.",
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
    statAgents: "Người theo dõi TikTok",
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
    sections: ["Giới thiệu", "Lộ trình", "Kinh nghiệm", "Dự án", "Liên hệ"],
    prologue: {
      role: "Digital Marketing · Video AI",
      pourHint: "Kéo lọ mực để đi tiếp",
      pourButton: "Hoặc bấm vào đây",
    },
    tools: {
      title: "Công cụ mình dùng.",
      description:
        "AI tạo sinh cho phim, video sản phẩm và hình ảnh, cùng các công cụ quảng cáo và SEO.",
      focus: ["Phim AI đồng nhất nhân vật", "Video AI sản phẩm", "Video ngắn", "Facebook Ads cơ bản"],
      alsoLabel: "Ngoài ra",
      hint: "Bấm vào công cụ để xoay",
    },
    experience: {
      openHint: "Bấm vào vòng xoáy để xem các đầu việc",
      openButton: "Xem các đầu việc",
      dialogLabel: "Việc mình đã làm tại TIN Holdings",
      close: "Đóng",
      prev: "Trước",
      next: "Tiếp",
      tabKpi: "KPI",
      tabTakeaway: "Điều rút ra",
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
