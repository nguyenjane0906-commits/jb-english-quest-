import { ReadingPassage } from "@/types/learning";

export const READING_PASSAGES: ReadingPassage[] = [
  {
    id: "read-a1-morning",
    title: "A Warm Morning at the Alley Bakery",
    level: "A1",
    sublevel: "A1.2",
    topic: "Nhạt & Sourdough · Everyday",
    licenseNote: "Bài đọc nguyên bản biên soạn riêng cho JANE BÉ English Quest.",
    sourceName: "JANE BÉ Original Graded Reader",
    paragraphs: [
      {
        id: "p1",
        en: "At seven in the morning, the quiet alley smells like warm bread and roasted coffee. Inside the small bakery, fresh loaves rest on wooden shelves.",
        vi: "Lúc bảy giờ sáng, con hẻm yên tĩnh thơm mùi bánh mì ấm và cà phê rang. Bên trong tiệm bánh nhỏ, những ổ bánh mới nằm nghỉ trên kệ gỗ.",
      },
      {
        id: "p2",
        en: "Each loaf has a golden crust and a gentle, mild flavor. A neat chalkboard near the counter shows which breads are ready today and which batches are sold out.",
        vi: "Mỗi ổ bánh có lớp vỏ vàng óng và vị dịu nhẹ. Một tấm bảng phấn gọn gàng gần quầy cho biết món bánh nào đang có hôm nay và mẻ nào đã bán hết.",
      },
      {
        id: "p3",
        en: "When a new guest walks in with a curious smile, the baker offers a small slice to taste before they choose.",
        vi: "Khi một vị khách mới bước vào với nụ cười tò mò, người thợ bánh mời một lát nhỏ dùng thử trước khi khách chọn mua.",
      },
    ],
    glossary: {
      alley: { ipa: "/ˈæli/", vi: "con hẻm nhỏ", en: "a narrow street between buildings" },
      loaves: { ipa: "/ləʊvz/", vi: "những ổ bánh mì", en: "plural of loaf" },
      crust: { ipa: "/krʌst/", vi: "lớp vỏ ngoài giòn của bánh", en: "outer crisp layer of bread" },
      mild: { ipa: "/maɪld/", vi: "dịu nhẹ, không gắt", en: "gentle in flavor" },
      batches: { ipa: "/ˈbætʃɪz/", vi: "các mẻ nướng", en: "groups of bread baked together" },
      curious: { ipa: "/ˈkjʊəriəs/", vi: "tò mò, hứng thú tìm hiểu", en: "eager to learn or know" },
    },
    discussionQuestionEn: "What small detail makes a local bakery feel welcoming to a first-time guest?",
    comprehensionQuestions: [
      {
        id: "read-a1-q1",
        prompt: "Khách nhìn vào đâu để biết món bánh nào còn hay đã hết?",
        options: [
          "Tấm bảng phấn gọn gàng gần quầy",
          "Một màn hình tivi lớn ngoài đường",
          "Tờ rơi phát ở bãi xe",
        ],
        correctIndex: 0,
        explanationVi: "Đoạn 2 ghi rõ: 'A neat chalkboard near the counter shows which breads are ready today and which batches are sold out.'",
        skillTested: "reading",
      },
      {
        id: "read-a1-q2",
        prompt: "Người thợ bánh làm gì khi có khách mới tò mò bước vào?",
        options: [
          "Mời khách dùng thử một lát bánh nhỏ",
          "Yêu cầu khách đặt trước 1 tuần",
          "Đóng cửa quầy ngay lập tức",
        ],
        correctIndex: 0,
        explanationVi: "Đoạn 3: 'the baker offers a small slice to taste before they choose.'",
        skillTested: "reading",
      },
    ],
  },
  {
    id: "read-a2-oz",
    title: "The Emerald Gate (Adapted Public Domain Excerpt)",
    level: "A2",
    sublevel: "A2.2",
    topic: "Classic Fantasy Storybook",
    licenseNote: "Cảm hứng chuyển thể trình độ A2 từ tác phẩm Public Domain 'The Wonderful Wizard of Oz' (Project Gutenberg #55).",
    sourceName: "Project Gutenberg #55 (Public Domain — A2 Adaptation)",
    paragraphs: [
      {
        id: "p1",
        en: "After walking along the golden road for many hours, the travelers finally reached a tall wall colored deep forest green. In the middle stood a shining gate decorated with antique gold frames.",
        vi: "Sau nhiều giờ bước đi dọc con đường vàng, những người lữ hành cuối cùng cũng tới bức tường cao mang sắc xanh rừng thẫm. Ở giữa là cánh cổng sáng lấp lánh viền khung vàng đồng cổ.",
      },
      {
        id: "p2",
        en: "A calm guardian opened a tiny window and asked gently, 'What brings you to this quiet city today?' They explained their goal simply and honestly, without rushing.",
        vi: "Người gác cổng điềm tĩnh mở ô cửa nhỏ và hỏi nhẹ nhàng: 'Điều gì đưa các bạn đến thành phố yên bình này hôm nay?' Họ trình bày mục tiêu của mình thật giản dị và chân thành, không hề vội vã.",
      },
      {
        id: "p3",
        en: "The guardian smiled and unlocked the gate. Inside lay a peaceful library filled with maps, tools, and stories waiting for patient learners.",
        vi: "Người gác cổng mỉm cười mở khóa cánh cổng. Bên trong là một thư viện yên ả đầy bản đồ, công cụ và những câu chuyện đang chờ người học kiên nhẫn.",
      },
    ],
    glossary: {
      travelers: { ipa: "/ˈtrævələz/", vi: "những người lữ hành", en: "people on a journey" },
      antique: { ipa: "/ænˈtiːk/", vi: "cổ xưa, mang nét thời gian", en: "old and valuable in craft" },
      guardian: { ipa: "/ˈɡɑːdiən/", vi: "người canh giữ, bảo vệ", en: "a keeper or protector" },
      patient: { ipa: "/ˈpeɪʃnt/", vi: "kiên nhẫn, bình tĩnh", en: "able to stay calm without rushing" },
    },
    discussionQuestionEn: "Why do you think the guardian appreciated a simple, honest explanation?",
    comprehensionQuestions: [
      {
        id: "read-a2-q1",
        prompt: "Cánh cổng của thành phố được trang trí bằng màu sắc gì?",
        options: [
          "Tường xanh rừng thẫm và khung viền vàng đồng cổ",
          "Đỏ tươi và xanh dương neon",
          "Đen trắng toàn bộ",
        ],
        correctIndex: 0,
        explanationVi: "Đoạn 1: 'deep forest green' và 'antique gold frames'.",
        skillTested: "reading",
      },
      {
        id: "read-a2-q2",
        prompt: "Bên trong cánh cổng là không gian như thế nào?",
        options: [
          "Một thư viện yên ả có bản đồ, công cụ và sách truyện",
          "Một nhà máy ồn ào đầy khói",
          "Một bãi biển trống không có ai",
        ],
        correctIndex: 0,
        explanationVi: "Đoạn 3 mô tả 'a peaceful library filled with maps, tools, and stories'.",
        skillTested: "reading",
      },
    ],
  },
  {
    id: "read-b1-critique",
    title: "Why Quiet Designers Thrive in Client Critiques",
    level: "B1",
    sublevel: "B1.2",
    topic: "Design Career & Introvert Strengths",
    licenseNote: "Bài đọc nguyên bản biên soạn riêng cho JANE BÉ English Quest.",
    sourceName: "JANE BÉ Original Professional Reader",
    paragraphs: [
      {
        id: "p1",
        en: "Many introverted designers worry that client presentations belong only to loud speakers. In reality, thoughtful listeners often lead the strongest design reviews.",
        vi: "Nhiều nhà thiết kế hướng nội lo rằng các buổi thuyết trình khách hàng chỉ dành cho người nói to. Thực tế, những người biết lắng nghe sâu sắc thường dẫn dắt các buổi duyệt thiết kế hiệu quả nhất.",
      },
      {
        id: "p2",
        en: "Instead of rushing to defend every color choice, a calm designer prepares a one-page rationale linked directly to the client's brief. When feedback arrives, they pause, ask one clarifying question, and log actionable updates for the next iteration.",
        vi: "Thay vì vội vã bảo vệ từng lựa chọn màu sắc, nhà thiết kế điềm tĩnh chuẩn bị 1 trang lý do thiết kế gắn thẳng vào brief của khách. Khi nhận góp ý, họ dừng lại một nhịp, hỏi 1 câu làm rõ và ghi lại điều chỉnh cụ thể cho phiên bản sau.",
      },
      {
        id: "p3",
        en: "Over time, clients remember clarity and reliability far longer than flashy sales talk.",
        vi: "Theo thời gian, khách hàng ghi nhớ sự rõ ràng và đáng tin cậy lâu hơn rất nhiều so với lời bán hàng bóng bẩy.",
      },
    ],
    glossary: {
      introverted: { ipa: "/ˈɪntrəvɜːtɪd/", vi: "hướng nội", en: "gaining energy from quiet focus" },
      thrive: { ipa: "/θraɪv/", vi: "phát triển mạnh mẽ", en: "to grow and succeed well" },
      rationale: { ipa: "/ˌræʃəˈnɑːl/", vi: "lý do, lập luận cốt lõi", en: "logical basis for a decision" },
      clarifying: { ipa: "/ˈklærəfaɪɪŋ/", vi: "làm rõ thêm", en: "making something easier to understand" },
      reliability: { ipa: "/rɪˌlaɪəˈbɪləti/", vi: "sự đáng tin cậy", en: "the quality of being dependable" },
    },
    discussionQuestionEn: "What one habit helps you stay calm when presenting your design work to a client?",
    comprehensionQuestions: [
      {
        id: "read-b1-q1",
        prompt: "Theo bài đọc, nhà thiết kế điềm tĩnh làm gì ngay khi nhận phản hồi từ khách?",
        options: [
          "Dừng lại một nhịp, hỏi 1 câu làm rõ và ghi lại chỉnh sửa cho bản tiếp theo",
          "Tranh cãi ngay lập tức để bảo vệ màu sắc mình thích",
          "Im lặng xóa file mà không hỏi lại",
        ],
        correctIndex: 0,
        explanationVi: "Đoạn 2: 'they pause, ask one clarifying question, and log actionable updates for the next iteration.'",
        skillTested: "reading",
      },
      {
        id: "read-b1-q2",
        prompt: "Ý chính của đoạn cuối bài đọc là gì?",
        options: [
          "Khách hàng nhớ sự rõ ràng và đáng tin cậy lâu hơn lời nói bóng bẩy",
          "Lời chào hàng hoa mỹ luôn thắng mọi hợp đồng",
          "Người hướng nội không nên gặp khách hàng",
        ],
        correctIndex: 0,
        explanationVi: "Đoạn 3 khẳng định 'clarity and reliability' bền vững hơn 'flashy sales talk'.",
        skillTested: "reading",
      },
    ],
  },
  {
    id: "read-b2-ethical-ai",
    title: "Human-in-the-Loop: Building Sustainable Creative Tools",
    level: "B2",
    sublevel: "B2.2",
    topic: "AI Systems & Creative Technology",
    licenseNote: "Bài đọc nguyên bản biên soạn riêng cho JANE BÉ English Quest.",
    sourceName: "JANE BÉ Original Tech & Design Essay",
    paragraphs: [
      {
        id: "p1",
        en: "As generative AI becomes widely accessible, solo creators face a subtle trap: automating everything without verifying whether the system actually improves craft or protects privacy.",
        vi: "Khi AI tạo sinh ngày càng dễ tiếp cận, các nhà sáng tạo độc lập đối mặt với một cái bẫy tinh vi: tự động hóa mọi thứ mà không kiểm chứng liệu hệ thống có thực sự nâng tay nghề hay bảo vệ quyền riêng tư hay không.",
      },
      {
        id: "p2",
        en: "A resilient creative workflow keeps deterministic tasks — such as spaced repetition, layout grids, and asset naming — in lightweight local code, reserving AI models strictly for open-ended reasoning, critique, and conversation.",
        vi: "Một quy trình sáng tạo bền vững giữ các tác vụ có quy luật cố định — như lặp lại ngắt quãng, lưới bố cục và đặt tên tài sản — trong mã nguồn cục bộ gọn nhẹ, chỉ dành mô hình AI cho phân tích mở, phản biện và hội thoại.",
      },
      {
        id: "p3",
        en: "Equally vital is transparent governance: caching verified outputs to control API costs, designing honest fallbacks when quotas run out, and preserving human accountability before anything reaches an audience.",
        vi: "Quan trọng không kém là sự quản trị minh bạch: lưu đệm kết quả đã xác minh để kiểm soát chi phí API, thiết kế phương án dự phòng trung thực khi hết hạn mức, và giữ trách nhiệm duyệt của con người trước khi bất kỳ sản phẩm nào ra mắt công chúng.",
      },
    ],
    glossary: {
      subtle: { ipa: "/ˈsʌtl/", vi: "tinh vi, khó nhận ra ngay", en: "not obvious at first glance" },
      resilient: { ipa: "/rɪˈzɪliənt/", vi: "bền bỉ, chịu lỗi tốt", en: "able to recover smoothly from issues" },
      deterministic: { ipa: "/dɪˌtɜːmɪˈnɪstɪk/", vi: "có quy luật cố định, dự đoán được", en: "producing predictable results from fixed rules" },
      governance: { ipa: "/ˈɡʌvənəns/", vi: "quản trị quy tắc hệ thống", en: "the rules and oversight managing a system" },
      accountability: { ipa: "/əˌkaʊntəˈbɪləti/", vi: "trách nhiệm giải trình rõ ràng", en: "clear human ownership of quality and outcomes" },
    },
    discussionQuestionEn: "Which parts of your own learning or design workflow should stay human-led, and where is AI genuinely helpful?",
    comprehensionQuestions: [
      {
        id: "read-b2-q1",
        prompt: "Theo bài viết, loại tác vụ nào nên chạy bằng mã nguồn logic cục bộ thay vì gọi AI?",
        options: [
          "Các tác vụ có quy luật cố định như Spaced Repetition, lưới bố cục và đặt tên file",
          "Hội thoại nói mở hai chiều",
          "Phản biện nghệ thuật cho một bản thiết kế mới",
        ],
        correctIndex: 0,
        explanationVi: "Đoạn 2 chỉ rõ 'deterministic tasks — such as spaced repetition, layout grids, and asset naming' nên chạy bằng local code.",
        skillTested: "reading",
      },
      {
        id: "read-b2-q2",
        prompt: "Ba yếu tố của 'transparent governance' (quản trị minh bạch) trong đoạn 3 gồm gì?",
        options: [
          "Cache kết quả kiểm chứng, thiết kế fallback trung thực khi hết quota và giữ trách nhiệm duyệt của con người",
          "Bật tự động nạp tiền, gọi AI liên tục và xóa nhật ký sử dụng",
          "Ẩn toàn bộ lỗi hệ thống khỏi người dùng",
        ],
        correctIndex: 0,
        explanationVi: "Đoạn 3 liệt kê chính xác 3 trụ cột này.",
        skillTested: "reading",
      },
    ],
  },
];
