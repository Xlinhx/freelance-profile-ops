/**
 * CV tháng 12/2026 — dữ liệu song ngữ, một nguồn cho cả bản web lẫn bản in.
 * Không dùng chuỗi chờ số liệu: mọi nội dung công khai đều là câu chữ hoàn chỉnh.
 */
window.cvData = {
  vi: {
    meta: {
      title: 'CV - Nguyễn Xuân Lĩnh | Full-Stack Developer',
      description: 'Nguyễn Xuân Lĩnh — Full-Stack Developer: ứng dụng web bán hàng và thanh toán, React, TypeScript, NestJS, Node.js, PostgreSQL, Docker.',
      updated: 'Cập nhật: Tháng 12/2026'
    },
    labels: {
      summary: 'Tóm tắt',
      experience: 'Kinh nghiệm',
      projects: 'Dự án tiêu biểu',
      skills: 'Kỹ năng',
      education: 'Học vấn',
      print: 'In',
      download: 'Tải PDF',
      versions: 'Các bản CV'
    },
    name: 'Nguyễn Xuân Lĩnh',
    headline: 'Full-Stack Developer',
    contact: [
      [
        { text: '0932 433 459', url: 'tel:+84932433459' },
        { text: 'linhnx.developer@gmail.com', url: 'mailto:linhnx.developer@gmail.com' },
        { text: 'Đà Nẵng, Việt Nam' }
      ],
      [
        { text: 'github.com/Xlinhx', url: 'https://github.com/Xlinhx' },
        { text: 'linkedin.com/in/linhnx-dev', url: 'https://www.linkedin.com/in/linhnx-dev/' },
        { text: 'xlinhx.pages.dev', url: 'https://xlinhx.pages.dev/' }
      ]
    ],
    summary:
      'Trực tiếp xây dựng, triển khai và vận hành phần mềm cho khách hàng, từ trợ lý bán hàng trên Zalo đến hệ thống đặt chỗ, thanh toán và đối soát đơn hàng sỉ.',
    experience: {
      role: 'Freelance Full-Stack Developer',
      org: 'Theo dự án · Làm việc từ xa',
      period: '10/2025 – nay',
      collaboration: 'Cộng tác với 5Fedu trong hai dự án (05/2026 – 07/2026).',
      entries: [
        {
          title: 'ZaloAI-Ecommerce | Trợ lý bán hàng trên Zalo',
          links: [{ text: 'zaloai.webinprogress.click', url: 'https://zaloai.webinprogress.click/' }],
          period: '05/2026 – nay',
          scope: 'Tích hợp trợ lý AI vào tài khoản Zalo cá nhân của cửa hàng mà không cần mở Zalo Official Account.',
          bullets: [
            'Kết nối AI với danh mục để tìm sản phẩm theo ảnh khách gửi, kiểm tra giá và lập đơn nháp.',
            'Kiểm tra lại hội thoại ngay trước khi gửi. Nếu khách vừa nhắn thêm hoặc nhân viên đã tiếp quản, hệ thống hủy câu trả lời AI đã soạn.',
            'Để tránh gửi trùng, hệ thống không tự gửi lại khi chưa xác định được trạng thái tin nhắn.'
          ]
        },
        {
          title: 'Cổ Nhơn | Đặt tịch và thanh toán trực tuyến',
          links: [{ text: 'conhonannhonbinhdinh.vn', url: 'https://conhonannhonbinhdinh.vn/' }],
          period: '01/2026 – nay',
          scope: 'Triển khai hệ thống đặt tịch cho trò chơi dân gian dịp Tết 2026 và trực tiếp xử lý sự cố lúc cao điểm.',
          bullets: [
            'Dùng khóa dòng trong PostgreSQL để tránh bán vượt số tịch khi nhiều người cùng đặt. Tịch chưa thanh toán được mở bán lại khi hết hạn giữ chỗ.',
            'Lọc thông báo trùng từ PayOS và chuyển giao dịch sai số tiền hoặc quá hạn giữ chỗ sang đối soát.',
            'Tích hợp hai trợ lý Hermes. Một trợ lý giải nghĩa câu Thai cho người chơi mà vẫn giữ kín đáp án chưa công bố. Trợ lý còn lại tổng hợp số liệu cho quản trị viên.'
          ]
        },
        {
          title: 'Hiền TQXK | Cổng đặt hàng sỉ cho đại lý',
          links: [{ text: 'hienchina.com', url: 'https://hienchina.com/' }],
          period: '02/2026 – 05/2026',
          scope: 'Xây dựng cổng B2B để đại lý tự đặt hàng, yêu cầu trả hàng và tra cứu công nợ thay vì trao đổi qua tin nhắn.',
          bullets: [
            'Tách trạng thái thanh toán, giao và nhận theo từng mã hàng để đại lý theo dõi đơn giao nhiều đợt.',
            'Tính lại tổng tiền theo lượng hàng thực nhận và giữ số lượng trên hóa đơn để đối soát khi giao thiếu.'
          ]
        }
      ]
    },
    projects: [
      {
        title: 'Creator Ops | Công cụ sản xuất video có AI hỗ trợ',
        meta: 'Dự án cá nhân',
        links: [],
        period: '11/2026 – nay',
        scope: 'Xây dựng công cụ viết kịch bản, tạo lời đọc tiếng Việt, dựng video trên máy cá nhân và đăng lên nhiều kênh.',
        bullets: [
          'Lưu từng đoạn video sau khi dựng. Nếu chỉ chỉnh màu một cảnh, hệ thống dựng lại đoạn đó, giữ nguyên lời đọc và bản phối âm thanh. Nếu dựng lỗi, hệ thống khôi phục cấu hình trước khi sửa.',
          'Tích hợp Hermes để tổng hợp góp ý và đề xuất sửa hướng dẫn biên tập của từng kênh. Chỉ những thay đổi đã được biên tập viên duyệt mới áp dụng cho video sau.'
        ]
      },
      {
        title: 'BlueSTEAM | Lớp học về đại dương',
        meta: 'Nghiên cứu khoa học 2026 · Đại học Sư phạm – Đại học Đà Nẵng',
        links: [{ text: 'bluesteam.webinprogress.click', url: 'https://bluesteam.webinprogress.click/' }],
        period: '09/2026 – 11/2026',
        scope: 'Phụ trách toàn bộ phần web của nhóm, từ giao diện bài học (React) đến API quản lý lớp học (NestJS).',
        bullets: [
          'Học sinh chụp tranh bằng điện thoại để xem con vật mình vẽ bơi trong đại dương 3D của lớp. Ứng dụng tự tách nền giấy và tạo chuyển động bằng Three.js.',
          'Cho phép giáo viên ẩn hoặc hiện lại từng hình vẽ trên màn hình chung ngay trong giờ học.'
        ]
      }
    ],
    skills: [
      { group: 'Frontend', items: 'React, TypeScript, Next.js' },
      { group: 'Backend và dữ liệu', items: 'Node.js, NestJS, REST APIs, PostgreSQL, Redis' },
      { group: 'Vận hành', items: 'Docker, Linux, GitHub Actions, CI/CD, kiểm thử, giám sát và xử lý sự cố' },
    ],
    education: {
      school: 'Trường Đại học Công nghệ Thông tin và Truyền thông Việt – Hàn (VKU), Đại học Đà Nẵng',
      major: 'Công nghệ thông tin',
      period: '2024 – 2028 (dự kiến)'
    }
  },

  en: {
    meta: {
      title: 'CV - Nguyen Xuan Linh | Full-Stack Developer',
      description: 'Nguyen Xuan Linh — Full-Stack Developer: production web applications, React, TypeScript, NestJS, Node.js, PostgreSQL and Docker.',
      updated: 'Updated: December 2026'
    },
    labels: {
      summary: 'Summary',
      experience: 'Experience',
      projects: 'Selected Projects',
      skills: 'Skills',
      education: 'Education',
      print: 'Print',
      download: 'Download PDF',
      versions: 'All CV versions'
    },
    name: 'Nguyen Xuan Linh',
    headline: 'Full-Stack Developer',
    contact: [
      [
        { text: '+84 932 433 459', url: 'tel:+84932433459' },
        { text: 'linhnx.developer@gmail.com', url: 'mailto:linhnx.developer@gmail.com' },
        { text: 'Da Nang, Vietnam' }
      ],
      [
        { text: 'github.com/Xlinhx', url: 'https://github.com/Xlinhx' },
        { text: 'linkedin.com/in/linhnx-dev', url: 'https://www.linkedin.com/in/linhnx-dev/' },
        { text: 'xlinhx.pages.dev', url: 'https://xlinhx.pages.dev/' }
      ]
    ],
    summary:
      'Full-stack developer building and operating sales and payment systems for clients. Recent work spans AI-assisted retail sales, wholesale fulfillment and online reservations during Tết.',
    experience: {
      role: 'Freelance Full-Stack Developer',
      org: 'Project-based · Remote',
      period: 'Oct 2025 – Present',
      collaboration: 'Collaborated with 5Fedu on two projects (May – Jul 2026).',
      entries: [
        {
          title: 'ZaloAI-Ecommerce | Zalo sales assistant',
          links: [{ text: 'zaloai.webinprogress.click', url: 'https://zaloai.webinprogress.click/' }],
          period: 'May 2026 – Present',
          scope: 'Deployed an AI assistant on a shop’s personal Zalo account without requiring a Zalo Official Account.',
          bullets: [
            'Linked the assistant to the catalog to match product photos, verify prices and draft orders in chat.',
            'Added a check just before dispatch to cancel queued AI replies when a customer sent another message or a staff member took over.',
            'Blocked automatic retries when delivery was uncertain to avoid sending the same reply twice.'
          ]
        },
        {
          title: 'Cổ Nhơn | Folk game reservations and payments',
          links: [{ text: 'conhonannhonbinhdinh.vn', url: 'https://conhonannhonbinhdinh.vn/' }],
          period: 'Jan 2026 – Present',
          scope: 'Launched online reservations for Tết 2026 and handled production incidents during peak demand.',
          bullets: [
            'Used PostgreSQL row locks to prevent simultaneous bookings from exceeding capacity. Automatically released unpaid reservations when the payment window closed.',
            'Filtered duplicate PayOS notifications and flagged late payments and amount discrepancies for review.',
            'Integrated two Hermes assistants. One explains riddles to players without revealing unpublished answers. The other summarizes game activity for administrators.'
          ]
        },
        {
          title: 'Hiền TQXK | B2B wholesale ordering portal',
          links: [{ text: 'hienchina.com', url: 'https://hienchina.com/' }],
          period: 'Feb 2026 – May 2026',
          scope: 'Replaced chat-based ordering with a dealer portal for orders, returns and outstanding balances.',
          bullets: [
            'Tracked payment, shipment and receipt by line item so dealers could follow split deliveries.',
            'Recalculated order totals from quantities received. Kept invoiced quantities separate so dealers could identify and reconcile shortages.'
          ]
        }
      ]
    },
    projects: [
      {
        title: 'Creator Ops | AI-assisted video production',
        meta: 'Personal project',
        links: [],
        period: 'Nov 2026 – Present',
        scope: 'Built a local workflow for scripting, Vietnamese narration, rendering and multichannel publishing.',
        bullets: [
          'Cached each video segment separately. Color corrections trigger a new render of just the edited segment, preserving the narration and audio mix. Failed renders automatically restore the previous editing plan.',
          'Configured Hermes to turn feedback into proposed changes to each channel’s editorial guidelines. Editors review and approve changes before they apply to future videos.'
        ]
      },
      {
        title: 'BlueSTEAM | Ocean science classroom',
        meta: 'Scientific Research Project 2026 · University of Science and Education, The University of Danang',
        links: [{ text: 'bluesteam.webinprogress.click', url: 'https://bluesteam.webinprogress.click/' }],
        period: 'Sep 2026 – Nov 2026',
        scope: 'Developed the entire web application, from interactive lessons in React to session management in NestJS.',
        bullets: [
          'Enabled students to photograph a drawing and watch it swim in a shared 3D ocean. Removed the paper background and animated each drawing with Three.js.',
          'Added controls for teachers to hide or restore individual drawings during a lesson.'
        ]
      }
    ],
    skills: [
      { group: 'Frontend', items: 'React, TypeScript, Next.js' },
      { group: 'Backend and data', items: 'Node.js, NestJS, REST APIs, PostgreSQL, Redis' },
      { group: 'Delivery', items: 'Docker, Linux, GitHub Actions, CI/CD, production support, monitoring, testing' },
    ],
    education: {
      school: 'Vietnam–Korea University of Information and Communication Technology (VKU), The University of Da Nang',
      major: 'Information Technology',
      period: '2024 – 2028 (expected)'
    }
  }
};
