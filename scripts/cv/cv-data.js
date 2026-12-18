/**
 * Nội dung 2 bản CV (VI + EN). Nguồn: CV thật của Kiệt + các xác nhận của Kiệt.
 * KHÔNG bịa thêm số liệu, dự án hay kỹ năng mới - bản EN là dịch sát bản VI.
 * Chỉ dùng gạch ngắn "-".
 */

const vi = {
  lang: "vi",
  file: "CV-Truong-Lam-Kiet-VI",
  name: ["TRƯƠNG", "LÂM KIỆT"],
  role: ["DIGITAL MARKETING", "VIDEO AI"],
  contactTitle: "LIÊN HỆ",
  contact: [
    { label: "Mail", value: "kiettruong086@gmail.com" },
    { label: "Web", value: "portfolio-truong-lam-kiet-2.vercel.app" },
    { label: "Be", value: "behance.net/kietdigital" },
    { label: "In", value: "linkedin.com/in/kietdigital" },
    { label: "Ngày sinh", value: "16/03/2005" },
    { label: "Nơi ở", value: "TP. Hồ Chí Minh" },
  ],
  skillsTitle: "KỸ NĂNG",
  skills: [
    {
      title: "Video AI",
      text: "Phim ngắn giữ đồng nhất nhân vật, video sản phẩm, video ngắn cho mạng xã hội.",
    },
    {
      title: "Quảng cáo Facebook (cơ bản)",
      text: "Chiến dịch tin nhắn, nhắm đối tượng, quản lý ngân sách, đọc số liệu trên Ads Manager.",
    },
    {
      title: "Nội dung & mạng xã hội",
      text: "Lên ý tưởng, quay dựng video ngắn, thiết kế Canva, quản trị Fanpage.",
    },
    {
      title: "SEO & WordPress",
      text: "Viết bài chuẩn SEO, nghiên cứu từ khoá, tối ưu on-page, dựng trang bằng Elementor.",
    },
    {
      title: "Công cụ",
      text: "Gemini, Seedance, Magnific, CapCut, ChatGPT, Claude, Canva, Ads Manager, WordPress.",
    },
  ],
  langTitle: "NGÔN NGỮ",
  langText: "Tiếng Anh: giao tiếp cơ bản.",
  sections: {
    objective: "GIỚI THIỆU",
    experience: "KINH NGHIỆM LÀM VIỆC",
    projects: "DỰ ÁN",
    education: "HỌC VẤN",
    achievements: "HOẠT ĐỘNG KHÁC",
  },
  objective: [
    {
      lead: "Hoàn thành chương trình Digital Marketing, Đại học Văn Lang (2026),",
      text: " đã thực tập SEO 3 tháng tại TIN Holdings. Thế mạnh là sản xuất video bằng AI: phim ngắn giữ đồng nhất nhân vật, video sản phẩm và video ngắn cho mạng xã hội. Mong muốn làm Digital Marketing hoặc sản xuất nội dung quảng cáo, vừa làm creative vừa học tối ưu quảng cáo theo số liệu.",
    },
  ],
  experience: [
    {
      title: "Thực tập sinh SEO",
      date: "05/2026 - 08/2026",
      sub: "Công ty TIN Holdings, TP. Hồ Chí Minh",
      points: [
        "Viết và đăng bài chuẩn SEO 1.000-1.200 chữ, tự thiết kế 3-7 hình mỗi bài theo nhận diện thương hiệu.",
        "Tối ưu bài cũ: bổ sung nội dung, chỉnh thẻ meta, xây liên kết nội bộ, xử lý bài trùng từ khoá.",
        "Thiết kế lại giao diện website trên WordPress, sửa lỗi hiển thị và kiểm tra bản mobile.",
      ],
      kpi: "Đạt chỉ tiêu tuần: 7 bài mới, 10 bài tối ưu, 100 backlink",
    },
  ],
  projects: [
    {
      title: "LE SECRET - phim AI sản phẩm (cá nhân)",
      date: "2026",
      points: [
        "Phim ngắn cho chiếc quạt kẹp mini bán trên Shopee: làm bảng nhân vật, bối cảnh và storyboard 12 cảnh.",
        "Giữ nhân vật chính đồng nhất qua các cảnh; tạo khung đầu và cuối cho từng cảnh, sinh clip bằng Seedance, upscale bằng Magnific.",
        "Xem phim và quy trình tại behance.net/kietdigital.",
      ],
    },
    {
      title: "Đề án Marketing Kỹ thuật số (Trưởng nhóm)",
      date: "10/2025 - 03/2026",
      points: [
        "Lập kế hoạch, chia việc và theo dõi tiến độ nhóm.",
        "Làm landing page và viết nội dung đa kênh.",
        "Thiết lập chiến dịch Facebook Ads tin nhắn trong khuôn khổ đề án học phần.",
      ],
    },
    {
      title: "Website bán hàng WordPress (Trưởng nhóm)",
      date: "10/2025 - 04/2026",
      points: [
        "Cài đặt hosting, tên miền và WordPress; tích hợp giỏ hàng, thanh toán, chatbot.",
        "Viết bài chuẩn SEO và sửa lỗi kỹ thuật cho website.",
      ],
    },
  ],
  education: [
    {
      title: "Trường Đại học Văn Lang",
      date: "2023 - 2026",
      sub: "Ngành Marketing, chuyên ngành Digital Marketing",
    },
  ],
  achievements: [
    {
      lead: "Kênh TikTok cá nhân hơn 1.000 người theo dõi:",
      text: " tự lên ý tưởng, quay và dựng video.",
    },
  ],
};

const en = {
  lang: "en",
  file: "CV-Truong-Lam-Kiet-EN",
  name: ["TRUONG", "LAM KIET"],
  role: ["DIGITAL MARKETING", "AI VIDEO"],
  contactTitle: "CONTACT",
  contact: [
    { label: "Mail", value: "kiettruong086@gmail.com" },
    { label: "Web", value: "portfolio-truong-lam-kiet-2.vercel.app" },
    { label: "Be", value: "behance.net/kietdigital" },
    { label: "In", value: "linkedin.com/in/kietdigital" },
    { label: "Born", value: "16 March 2005" },
    { label: "Based in", value: "Ho Chi Minh City" },
  ],
  skillsTitle: "SKILLS",
  skills: [
    {
      title: "AI Video",
      text: "Short films with consistent characters, product videos, short-form video for social media.",
    },
    {
      title: "Facebook Ads (basic)",
      text: "Messaging campaigns, audience targeting, budget management, reading results in Ads Manager.",
    },
    {
      title: "Content & Social",
      text: "Short-form video ideas, filming and editing, Canva design, fanpage management.",
    },
    {
      title: "SEO & WordPress",
      text: "SEO copywriting, keyword research, on-page optimisation, page building with Elementor.",
    },
    {
      title: "Tools",
      text: "Gemini, Seedance, Magnific, CapCut, ChatGPT, Claude, Canva, Ads Manager, WordPress.",
    },
  ],
  langTitle: "LANGUAGES",
  langText: "Vietnamese: native. English: basic communication.",
  sections: {
    objective: "PROFILE",
    experience: "WORK EXPERIENCE",
    projects: "PROJECTS",
    education: "EDUCATION",
    achievements: "OTHER ACTIVITIES",
  },
  objective: [
    {
      lead: "Completed the Digital Marketing program at Van Lang University (2026),",
      text: " with a 3-month SEO internship at TIN Holdings. My strongest skill is producing video with AI: short films with consistent characters, product videos and short-form video for social media. Looking for a Digital Marketing or ad content role where I make the creative and learn to optimise ads from the data.",
    },
  ],
  experience: [
    {
      title: "SEO Intern",
      date: "05/2026 - 08/2026",
      sub: "TIN Holdings, Ho Chi Minh City",
      points: [
        "Wrote and published SEO articles of 1,000-1,200 words, designing 3-7 images per article to brand guidelines.",
        "Optimised older articles: expanded content, rewrote meta tags, built internal links, resolved keyword cannibalisation.",
        "Redesigned the website interface on WordPress, fixed display bugs and tested the mobile version.",
      ],
      kpi: "Met weekly targets: 7 new articles, 10 optimised articles, 100 backlinks",
    },
  ],
  projects: [
    {
      title: "LE SECRET - AI product film (personal)",
      date: "2026",
      points: [
        "Short film for a mini clip fan sold on Shopee: built character sheets, sets and a 12-shot storyboard.",
        "Kept the lead character consistent across shots; made start and end frames per shot, generated clips with Seedance and upscaled with Magnific.",
        "Watch the film and process at behance.net/kietdigital.",
      ],
    },
    {
      title: "Digital Marketing Project (Team Leader)",
      date: "10/2025 - 03/2026",
      points: [
        "Planned the project, split the work and tracked the team's progress.",
        "Built a landing page and wrote multi-channel content.",
        "Set up a Facebook Ads messaging campaign as part of the course project.",
      ],
    },
    {
      title: "WordPress E-commerce Website (Team Leader)",
      date: "10/2025 - 04/2026",
      points: [
        "Set up hosting, domain and WordPress; integrated cart, checkout and a chatbot.",
        "Wrote SEO articles and fixed technical issues on the site.",
      ],
    },
  ],
  education: [
    {
      title: "Van Lang University",
      date: "2023 - 2026",
      sub: "Marketing, Digital Marketing major",
    },
  ],
  achievements: [
    {
      lead: "Personal TikTok channel with 1,000+ followers:",
      text: " came up with the ideas, filmed and edited the videos.",
    },
  ],
};

module.exports = { vi, en };
