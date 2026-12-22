import { MainLevel, MultipleChoiceQuestion } from "@/types/learning";

export interface PlacementQuestion extends MultipleChoiceQuestion {
  targetLevel: MainLevel;
  audioTextEn?: string; // If present, plays via TTS for Listening check
}

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  // Listening (3 questions across A1, A2, B1-B2)
  {
    id: "pl-l1",
    targetLevel: "A1",
    skillTested: "listening",
    audioTextEn: "Good morning! This walnut sourdough loaf is ninety-five thousand dong. It is freshly baked today.",
    prompt: "[Nghe] Ổ bánh mì hạt óc chó có giá bao nhiêu?",
    options: ["95.000 đồng", "59.000 đồng", "45.000 đồng"],
    correctIndex: 0,
    explanationVi: "Đoạn nghe đọc rõ 'ninety-five thousand dong'.",
  },
  {
    id: "pl-l2",
    targetLevel: "A2",
    skillTested: "listening",
    audioTextEn: "I'm sorry, our butter croissants just sold out. If you like something mild and not too sweet, you might enjoy our country loaf.",
    prompt: "[Nghe] Người bán gợi ý món thay thế nào khi hết croissant?",
    options: [
      "Ổ bánh mì country loaf vị dịu nhẹ, không quá ngọt",
      "Bánh kem sô-cô-la siêu ngọt",
      "Đợi đến tuần sau mới quay lại",
    ],
    correctIndex: 0,
    explanationVi: "Người nói gợi ý 'our country loaf' vì hợp gu vị dịu nhẹ.",
  },
  {
    id: "pl-l3",
    targetLevel: "B2",
    skillTested: "listening",
    audioTextEn: "Rather than cutting design quality to fit this month's budget, we could split the packaging deliverables into Phase 2.",
    prompt: "[Nghe] Đề xuất thương lượng của người nói là gì?",
    options: [
      "Giữ nguyên chất lượng và tách hạng mục bao bì sang Giai đoạn 2 để khớp ngân sách",
      "Giảm chất lượng thiết kế xuống một nửa",
      "Hủy hợp đồng ngay lập tức",
    ],
    correctIndex: 0,
    explanationVi: "Cấu trúc 'Rather than cutting quality..., we could split ... into Phase 2'.",
  },
  // Vocabulary (3 questions across A1, B1, B2)
  {
    id: "pl-v1",
    targetLevel: "A1",
    skillTested: "vocabulary",
    prompt: "Từ nào mô tả 'lớp vỏ ngoài giòn' của ổ bánh mì?",
    options: ["crust", "alley", "sketch"],
    correctIndex: 0,
    explanationVi: "'crust' là lớp vỏ bánh mì.",
  },
  {
    id: "pl-v2",
    targetLevel: "B1",
    skillTested: "vocabulary",
    prompt: "Trong thiết kế, từ 'rationale' có nghĩa là gì?",
    options: [
      "Lý do và lập luận đằng sau quyết định thiết kế",
      "Tỷ lệ khung hình 16:9",
      "Tên phần mềm chỉnh ảnh",
    ],
    correctIndex: 0,
    explanationVi: "'design rationale' là căn cứ giải thích vì sao chọn giải pháp thiết kế đó.",
  },
  {
    id: "pl-v3",
    targetLevel: "B2",
    skillTested: "vocabulary",
    prompt: "Chọn từ chuẩn nhất: 'The backend issues an ___ token that expires in 60 seconds.'",
    options: ["ephemeral", "tactile", "mild"],
    correctIndex: 0,
    explanationVi: "'ephemeral' nghĩa là tồn tại tạm thời trong thời gian rất ngắn.",
  },
  // Grammar (3 questions across A1, A2, B2)
  {
    id: "pl-g1",
    targetLevel: "A1",
    skillTested: "grammar",
    prompt: "Chọn câu giới thiệu đúng ngữ pháp:",
    options: [
      "I'm a freelance graphic designer and I enjoy sketching.",
      "I freelance designer and I enjoy sketch.",
      "I am enjoy sketching every morning.",
    ],
    correctIndex: 0,
    explanationVi: "Cần 'am + a' và sau 'enjoy' dùng V-ing ('sketching').",
  },
  {
    id: "pl-g2",
    targetLevel: "A2",
    skillTested: "grammar",
    prompt: "Chọn câu phủ định Quá khứ đơn đúng:",
    options: [
      "We didn't change the original logo.",
      "We didn't changed the original logo.",
      "We wasn't change the logo.",
    ],
    correctIndex: 0,
    explanationVi: "Sau 'didn't' dùng động từ nguyên mẫu ('change').",
  },
  {
    id: "pl-g3",
    targetLevel: "B2",
    skillTested: "grammar",
    prompt: "Chọn câu nhượng bộ đúng ngữ pháp 100%:",
    options: [
      "Although theory builds awareness, hands-on projects develop real capability.",
      "Although theory builds awareness, but hands-on projects develop capability.",
      "Despite theory builds awareness, projects develop capability.",
    ],
    correctIndex: 0,
    explanationVi: "Không dùng 'but' trong câu đã mở bằng 'Although'.",
  },
  // Reading (3 questions across A2, B1, B2)
  {
    id: "pl-r1",
    targetLevel: "A2",
    skillTested: "reading",
    context: "Packaging Spec: Size 120×120mm, CMYK, 3mm bleed. Please approve one physical proof before mass printing.",
    prompt: "[Đọc] Cần làm bước nào trước khi in hàng loạt?",
    options: [
      "Duyệt một bản in thử vật lý (physical proof)",
      "Chuyển toàn bộ màu sang RGB",
      "Xóa bỏ phần tràn lề 3mm",
    ],
    correctIndex: 0,
    explanationVi: "Ghi chú yêu cầu rõ: 'approve one physical proof before mass printing'.",
  },
  {
    id: "pl-r2",
    targetLevel: "B1",
    skillTested: "reading",
    context: "My role focused on product photography and social templates. Because the web checkout is still a prototype, I would run usability tests with 5 shoppers next.",
    prompt: "[Đọc] Phần website thanh toán hiện đang ở trạng thái nào?",
    options: [
      "Vẫn đang là bản mẫu thử nghiệm (prototype), chưa kiểm thử với 5 khách",
      "Đã bán được 5.000 đơn hàng thật",
      "Đã ngừng phát triển vĩnh viễn",
    ],
    correctIndex: 0,
    explanationVi: "Câu nêu rõ 'still a prototype' và dùng 'would run' cho bước dự kiến.",
  },
  {
    id: "pl-r3",
    targetLevel: "B2",
    skillTested: "reading",
    context: "Keeping deterministic tasks like spaced repetition in local code prevents redundant API calls, reserving AI strictly for open-ended critique and dialogue.",
    prompt: "[Đọc] Mục tiêu của việc tách tác vụ có quy luật cố định ra mã nguồn cục bộ là gì?",
    options: [
      "Tránh gọi API thừa tốn chi phí, chỉ dành AI cho phản biện mở và hội thoại",
      "Loại bỏ hoàn toàn mọi tính năng AI khỏi ứng dụng",
      "Ép người dùng phải có mạng mới mở được flashcard",
    ],
    correctIndex: 0,
    explanationVi: "'prevents redundant API calls, reserving AI strictly for open-ended critique and dialogue'.",
  },
];

export interface GateMockPaper {
  paperVersion: 1 | 2;
  titleVi: string;
  listening: PlacementQuestion[];
  reading: PlacementQuestion[];
  grammar: PlacementQuestion[];
  vocabulary: PlacementQuestion[];
  speakingPromptEn: string;
  writingPromptVi: string;
}

export const LEVEL_GATE_MOCK_PAPERS: GateMockPaper[] = [
  {
    paperVersion: 1,
    titleVi: "Bộ đề tổng hợp số 1 (Đề mới — Rubric nội bộ 100 điểm)",
    listening: [
      {
        id: "g1-l1",
        targetLevel: "B1",
        skillTested: "listening",
        audioTextEn: "Before we print 300 gift boxes, could you check that all text stays five millimeters inside the fold line and send a physical color proof?",
        prompt: "Khách hàng yêu cầu kiểm tra khoảng cách chữ tới đường gấp tối thiểu bao nhiêu?",
        options: ["5 milimét", "15 milimét", "1 milimét"],
        correctIndex: 0,
        explanationVi: "'five millimeters inside the fold line'.",
      },
      {
        id: "g1-l2",
        targetLevel: "B2",
        skillTested: "listening",
        audioTextEn: "We appreciate your proposal, though our Q1 budget is tight. If we move the packaging system to Q2, can we start with the brand mini-guideline this month?",
        prompt: "Khách hàng đề xuất lộ trình triển khai như thế nào?",
        options: [
          "Làm Mini-Guideline trong tháng này và dời phần bao bì sang Quý 2",
          "Hủy cả hai hạng mục vì thiếu ngân sách",
          "Làm cả hai hạng mục ngay trong tuần này",
        ],
        correctIndex: 0,
        explanationVi: "Khách muốn bắt đầu với mini-guideline trước và chuyển bao bì sang Q2.",
      },
    ],
    reading: [
      {
        id: "g1-r1",
        targetLevel: "B1",
        skillTested: "reading",
        context: "In our usability test, three out of four shoppers hesitated when a bread item had no clear 'sold out' badge. Adding an explicit status tag resolved the confusion immediately.",
        prompt: "Thay đổi nào đã giải quyết sự bối rối của người mua thử?",
        options: [
          "Thêm nhãn trạng thái 'hết bánh' rõ ràng",
          "Ẩn toàn bộ giá tiền trên trang",
          "Tăng kích thước logo lên gấp đôi",
        ],
        correctIndex: 0,
        explanationVi: "'Adding an explicit status tag resolved the confusion immediately.'",
      },
      {
        id: "g1-r2",
        targetLevel: "B2",
        skillTested: "reading",
        context: "While XP points can encourage daily habits, true language competence can only be verified through unseen tasks across listening, speaking, reading, and writing.",
        prompt: "Ý chính của câu trên là gì?",
        options: [
          "Điểm XP chỉ giúp giữ thói quen; năng lực thật phải chứng minh qua bài thi mới đa kỹ năng",
          "Điểm XP cao đồng nghĩa với chứng chỉ B2 chính thức",
          "Chỉ cần luyện đọc hiểu là đủ đạt B2",
        ],
        correctIndex: 0,
        explanationVi: "Bài đọc phân biệt rạch ròi giữa điểm thưởng thói quen và bằng chứng năng lực.",
      },
    ],
    grammar: [
      {
        id: "g1-g1",
        targetLevel: "B1",
        skillTested: "grammar",
        prompt: "Chọn câu đúng: 'I adjusted the contrast ___ older guests can read the menu easily.'",
        options: ["so that", "in order to", "despite"],
        correctIndex: 0,
        explanationVi: "Theo sau là mệnh đề đầy đủ ('older guests can read') nên dùng 'so that'.",
      },
      {
        id: "g1-g2",
        targetLevel: "B2",
        skillTested: "grammar",
        prompt: "Chọn câu KHÔNG lỗi ngữ pháp:",
        options: [
          "Having tested three mockups, I finalized the lighting setup.",
          "Although the file was clean, but the printer needed bleed.",
          "Despite it rained heavily, we finished the shoot.",
        ],
        correctIndex: 0,
        explanationVi: "'Having tested..., I finalized...' chuẩn ngữ pháp và khớp chủ ngữ.",
      },
    ],
    vocabulary: [
      {
        id: "g1-v1",
        targetLevel: "B1",
        skillTested: "vocabulary",
        prompt: "Từ nào chỉ 'bản cập nhật cải tiến sau khi nhận góp ý'?",
        options: ["iteration", "provenance", "alley"],
        correctIndex: 0,
        explanationVi: "'iteration' là vòng cải tiến sản phẩm.",
      },
      {
        id: "g1-v2",
        targetLevel: "B2",
        skillTested: "vocabulary",
        prompt: "Từ nào chỉ 'nguồn gốc, lai lịch xác thực của một tư liệu văn hóa'?",
        options: ["provenance", "bleed", "loaf"],
        correctIndex: 0,
        explanationVi: "'provenance' dùng cho lưu trữ văn hóa và bản quyền tư liệu.",
      },
    ],
    speakingPromptEn: "A client says your quote feels high and asks for extra packaging designs for free. Explain your scope calmly and suggest a phased option in 3–4 sentences.",
    writingPromptVi: "Viết một đoạn ngắn (40–70 từ tiếng Anh) giải thích vì sao học qua dự án thật (hands-on projects) kết hợp phản biện lại hiệu quả hơn chỉ đọc lý thuyết.",
  },
  {
    paperVersion: 2,
    titleVi: "Bộ đề tổng hợp số 2 (Đề độc lập mới — Xác nhận qua 2 đề)",
    listening: [
      {
        id: "g2-l1",
        targetLevel: "B1",
        skillTested: "listening",
        audioTextEn: "Please remember that your personal diary stays private on your device by default. Only toggle AI review when you explicitly want grammar feedback.",
        prompt: "Trạng thái mặc định của Nhật ký cá nhân trong đoạn nghe là gì?",
        options: [
          "Riêng tư trên thiết bị, chỉ gửi AI khi bạn chủ động bật công tắc",
          "Tự động đăng công khai lên thư viện chung",
          "Luôn gửi thẳng sang AI không cần hỏi",
        ],
        correctIndex: 0,
        explanationVi: "'stays private on your device by default. Only toggle AI review when you explicitly want...'",
      },
      {
        id: "g2-l2",
        targetLevel: "B2",
        skillTested: "listening",
        audioTextEn: "When the YouTube video is private or lacks accessible media, our agent must inform the learner honestly instead of guessing answers from the video title.",
        prompt: "Ứng dụng phải làm gì khi không truy cập được nội dung video YouTube?",
        options: [
          "Thông báo trung thực cho người học và không đoán nội dung từ tiêu đề",
          "Tự bịa ra bản transcript từ hình thu nhỏ (thumbnail)",
          "Cho người học 100 điểm tự động",
        ],
        correctIndex: 0,
        explanationVi: "'inform the learner honestly instead of guessing answers from the video title.'",
      },
    ],
    reading: [
      {
        id: "g2-r1",
        targetLevel: "B1",
        skillTested: "reading",
        context: "What sets this craft packaging apart is its glue-free folding structure, which lowers assembly time and makes recycling straightforward.",
        prompt: "Hai lợi ích của cấu trúc gấp không dùng keo là gì?",
        options: [
          "Giảm thời gian lắp ráp và giúp tái chế dễ dàng",
          "Làm hộp nặng hơn và khó mở hơn",
          "Tăng gấp đôi chi phí keo dán",
        ],
        correctIndex: 0,
        explanationVi: "'lowers assembly time and makes recycling straightforward'.",
      },
      {
        id: "g2-r2",
        targetLevel: "B2",
        skillTested: "reading",
        context: "Because free-tier developer APIs enforce strict per-minute caps, caching verified lesson plans ensures learners stay productive even during peak sessions.",
        prompt: "Tại sao hệ thống cần lưu đệm (cache) các giáo án đã xác minh?",
        options: [
          "Để tránh chạm giới hạn lượt/phút của gói API miễn phí và giúp học mượt",
          "Để làm đầy bộ nhớ điện thoại nhanh hơn",
          "Để tắt chức năng tìm kiếm",
        ],
        correctIndex: 0,
        explanationVi: "Cache giảm số lượt gọi API trùng lặp dưới giới hạn RPM/TPM.",
      },
    ],
    grammar: [
      {
        id: "g2-g1",
        targetLevel: "B1",
        skillTested: "grammar",
        prompt: "Chọn câu đúng: 'Rather than ___ all nine subjects at once, let's connect them to one real product.'",
        options: ["studying", "study", "studied"],
        correctIndex: 0,
        explanationVi: "Cấu trúc 'Rather than + V-ing' đứng đầu câu.",
      },
      {
        id: "g2-g2",
        targetLevel: "B2",
        skillTested: "grammar",
        prompt: "Chọn câu bị động rút gọn đúng ngữ pháp:",
        options: [
          "Assets licensed for commercial use carry a clear README file.",
          "Assets licensing for commercial use carries README.",
          "Assets that licensed commercial use carrying README.",
        ],
        correctIndex: 0,
        explanationVi: "'Assets licensed for...' = 'Assets that are licensed for...'",
      },
    ],
    vocabulary: [
      {
        id: "g2-v1",
        targetLevel: "B1",
        skillTested: "vocabulary",
        prompt: "Cụm từ nào chỉ 'tình trạng yêu cầu công việc bị phình ra ngoài thỏa thuận ban đầu'?",
        options: ["scope creep", "print proof", "white balance"],
        correctIndex: 0,
        explanationVi: "'scope creep' là thuật ngữ kinh điển trong quản lý dự án & freelance.",
      },
      {
        id: "g2-v2",
        targetLevel: "B2",
        skillTested: "vocabulary",
        prompt: "Từ nào mô tả 'cảm giác xúc giác dễ chịu khi chạm vào giấy/vật liệu thật'?",
        options: ["tactile", "ephemeral", "mild"],
        correctIndex: 0,
        explanationVi: "'tactile' = giàu cảm giác chạm xúc giác.",
      },
    ],
    speakingPromptEn: "Describe one project from your portfolio (problem, your exact role, one feedback-driven improvement, and one honest limitation) in 4 sentences.",
    writingPromptVi: "Viết một đoạn báo cáo ngắn (40–70 từ tiếng Anh) giải thích cách bạn hướng dẫn 1 bạn thiết kế mới áp dụng bộ Brand Guideline mà không làm họ bị quá tải.",
  },
];
