import { GrammarRule } from "@/types/learning";

export const GRAMMAR_RULES: GrammarRule[] = [
  {
    id: "gr-a1-tobe",
    level: "A1",
    sublevel: "A1.1",
    title: "Giới thiệu bản thân & Mô tả sản phẩm với 'to be' & 'a/an'",
    formula: "I am (I'm) + a/an + [nghề nghiệp] · This is + [số ít] · These are + [số nhiều]",
    explanationVi:
      "Người Việt hay quên động từ 'to be' hoặc quên 'a/an' trước danh từ nghề nghiệp. Khi nói hãy dùng dạng rút gọn 'I'm / It's' để tự nhiên hơn.",
    examples: [
      { en: "I'm a freelance graphic designer based in Ho Chi Minh City.", vi: "Mình là thiết kế đồ họa tự do tại TP.HCM." },
      { en: "These loaves are freshly baked this morning.", vi: "Những ổ bánh mì này mới nướng sáng nay." },
    ],
    commonMistake: {
      wrong: "I graphic designer and this bread very soft.",
      right: "I'm a graphic designer and this bread is very soft.",
      whyVi: "Cần có 'am + a' trước nghề nghiệp và 'is' trước tính từ 'very soft'.",
    },
    sourceRef: "British Council Grammar A1–A2 (Mục tiêu gốc, biên soạn ví dụ mới)",
    drills: [
      {
        id: "gr-a1-tobe-d1",
        prompt: "Chọn câu đúng khi giới thiệu 2 mẫu hộp mới:",
        options: [
          "These two boxes are 1:1 prototypes.",
          "These two boxes is 1:1 prototypes.",
          "This two boxes are 1:1 prototype.",
        ],
        correctIndex: 0,
        explanationVi: "'These two boxes' (số nhiều) đi với 'are' và danh từ số nhiều 'prototypes'.",
        skillTested: "grammar",
      },
    ],
  },
  {
    id: "gr-a1-polite",
    level: "A1",
    sublevel: "A1.2",
    title: "Lời mời & Yêu cầu lịch sự (Would you like...? / Could you...?)",
    formula: "Would you like + [món / to V]? · Could you + V (nguyên mẫu), please?",
    explanationVi:
      "Dùng ngay cho bán hàng tại quầy Nhạt, gọi cà phê hoặc nhờ đồng nghiệp/khách nhắc lại câu nói.",
    examples: [
      { en: "Would you like to try a small slice of sourdough?", vi: "Anh/chị có muốn dùng thử một lát sourdough nhỏ không ạ?" },
      { en: "Could you repeat the delivery address, please?", vi: "Anh/chị có thể nhắc lại địa chỉ giao hàng giúp em không ạ?" },
    ],
    commonMistake: {
      wrong: "Do you want try this bread?",
      right: "Would you like to try this bread?",
      whyVi: "'Would you like to + V' mềm mại và lịch sự hơn nhiều so với 'Do you want'.",
    },
    sourceRef: "British Council Grammar A1–A2 (Mục tiêu gốc, biên soạn ví dụ mới)",
    drills: [
      {
        id: "gr-a1-polite-d1",
        prompt: "Chọn câu mời khách uống trà lịch sự nhất:",
        options: [
          "Would you like a cup of warm tea while you wait?",
          "You want drink warm tea now?",
          "Would you liking a warm tea?",
        ],
        correctIndex: 0,
        explanationVi: "'Would you like + danh từ' là mẫu câu lịch sự chuẩn mực.",
        skillTested: "grammar",
      },
    ],
  },
  {
    id: "gr-a2-past",
    level: "A2",
    sublevel: "A2.1",
    title: "Thì Quá khứ đơn (Past Simple) kể chuyện & viết Nhật ký / Case Study",
    formula: "S + V-ed / V2 (khẳng định) · S + didn't + V nguyên mẫu (phủ định)",
    explanationVi:
      "Cực kỳ quan trọng cho AI Diary và Portfolio (kể chính xác những gì bạn ĐÃ làm trong dự án).",
    examples: [
      { en: "Yesterday I photographed six pastries and edited two mockups.", vi: "Hôm qua mình chụp 6 món bánh và chỉnh 2 file mockup." },
      { en: "We didn't change the original logo; we standardized the layout.", vi: "Tụi mình không đổi logo gốc mà chuẩn hóa lại bố cục." },
    ],
    commonMistake: {
      wrong: "I didn't finished the layout yesterday.",
      right: "I didn't finish the layout yesterday.",
      whyVi: "Sau trợ động từ 'didn't', động từ luôn quay về dạng nguyên mẫu ('finish').",
    },
    sourceRef: "British Council Grammar A1–A2 (Mục tiêu gốc, biên soạn ví dụ mới)",
    drills: [
      {
        id: "gr-a2-past-d1",
        prompt: "Chọn câu phủ định quá khứ đúng:",
        options: [
          "The client didn't request a full rebrand.",
          "The client didn't requested a full rebrand.",
          "The client wasn't request a rebrand.",
        ],
        correctIndex: 0,
        explanationVi: "'didn't + V nguyên mẫu (request)' là cấu trúc chuẩn.",
        skillTested: "grammar",
      },
    ],
  },
  {
    id: "gr-a2-passive",
    level: "A2",
    sublevel: "A2.3",
    title: "Câu bị động cơ bản mô tả chất liệu & quy trình (is made of / is baked)",
    formula: "S (vật) + is/are + V3/ed (+ by/from/of ...)",
    explanationVi:
      "Giúp miêu tả món bánh, bao bì, sản phẩm thủ công và các bước trong IELTS Task 1 Process.",
    examples: [
      { en: "Our sourdough is fermented naturally for 18 hours.", vi: "Bánh sourdough của tụi em được lên men tự nhiên suốt 18 tiếng." },
      { en: "The box is made from recycled kraft board.", vi: "Chiếc hộp được làm từ giấy kraft tái chế." },
    ],
    commonMistake: {
      wrong: "This box makes from kraft paper.",
      right: "This box is made from kraft paper.",
      whyVi: "Chiếc hộp không tự làm ra chính nó — cần dạng bị động 'is made from'.",
    },
    sourceRef: "British Council Grammar A1–A2 (Mục tiêu gốc, biên soạn ví dụ mới)",
    drills: [
      {
        id: "gr-a2-passive-d1",
        prompt: "Hoàn thành câu: 'Every mockup preview ___ tested with both light and dark logos.'",
        options: ["is", "are", "does"],
        correctIndex: 0,
        explanationVi: "'Every + danh từ số ít' luôn chia động từ số ít ('is tested').",
        skillTested: "grammar",
      },
    ],
  },
  {
    id: "gr-b1-purpose",
    level: "B1",
    sublevel: "B1.1",
    title: "Mệnh đề chỉ mục đích cho Design Rationale (in order to / so that)",
    formula: "S + V + in order to + V nguyên mẫu  |  S + V + so that + S2 + can/will + V",
    explanationVi:
      "Chìa khóa để chuyển từ mô tả bề ngoài sang giải thích quyết định thiết kế thuyết phục.",
    examples: [
      { en: "I increased line height in order to prevent Vietnamese diacritics from colliding.", vi: "Mình tăng khoảng dòng để dấu tiếng Việt không chạm nhau." },
      { en: "We kept one primary CTA so that introverted learners don't feel overwhelmed.", vi: "Tụi mình giữ 1 nút hành động chính để người học hướng nội không bị choáng." },
    ],
    commonMistake: {
      wrong: "I changed the color so that make text readable.",
      right: "I changed the color to make the text readable. (hoặc: so that users can read the text.)",
      whyVi: "'so that' bắt buộc theo sau là một mệnh đề đầy đủ (chủ ngữ + động từ).",
    },
    sourceRef: "British Council Grammar B1–B2 (Mục tiêu gốc, biên soạn ví dụ mới)",
    drills: [
      {
        id: "gr-b1-purpose-d1",
        prompt: "Chọn câu đúng ngữ pháp:",
        options: [
          "We cache video summaries so that the app doesn't waste API quota.",
          "We cache video summaries in order to the app doesn't waste quota.",
          "We cache video summaries so that not waste quota.",
        ],
        correctIndex: 0,
        explanationVi: "Sau 'so that' có đủ chủ ngữ ('the app') + động từ ('doesn't waste').",
        skillTested: "grammar",
      },
    ],
  },
  {
    id: "gr-b1-conditional",
    level: "B1",
    sublevel: "B1.2",
    title: "Phân biệt 'Đã làm thật' (Past) vs 'Giả định/Kế hoạch' (Would + V)",
    formula: "Đã đo thật: 'Users completed...' · Giả định: 'Next, I would test...' / 'If we launched..., we would measure...'",
    explanationVi:
      "Cực kỳ cần trong Portfolio, thuyết trình dự án và phỏng vấn để giữ trung thực 100%.",
    examples: [
      { en: "If we rolled out the MVP store queue, we would measure order errors over two weeks.", vi: "Nếu triển khai hàng đợi đơn MVP, tụi mình sẽ đo tỷ lệ lỗi đơn trong 2 tuần." },
    ],
    commonMistake: {
      wrong: "This prototype will definitely increase sales by 50%.",
      right: "If adopted, this prototype would aim to reduce ordering friction, which we would measure after launch.",
      whyVi: "Dùng 'would' cho giả thuyết chưa có số liệu thực tế thể hiện tư duy chuyên nghiệp.",
    },
    sourceRef: "British Council Grammar B1–B2 (Mục tiêu gốc, biên soạn ví dụ mới)",
    drills: [
      {
        id: "gr-b1-cond-d1",
        prompt: "Câu nào diễn tả đúng kế hoạch kiểm thử giả định?",
        options: [
          "If I had five beta testers, I would observe how fast they find the license file.",
          "If I have five testers, I observed them yesterday.",
          "If I would have five testers, I observe them.",
        ],
        correctIndex: 0,
        explanationVi: "Điều kiện loại 2: 'If + S + V2 (had), S + would + V (observe)'.",
        skillTested: "grammar",
      },
    ],
  },
  {
    id: "gr-b2-concession",
    level: "B2",
    sublevel: "B2.1",
    title: "Lập luận nhượng bộ cân bằng cho IELTS & Thương lượng (Although / While / Rather than)",
    formula: "Although / While + [S + V], [S + V] · Despite + [Cụm danh từ / V-ing], [S + V]",
    explanationVi:
      "Nâng bài viết IELTS Task 2 và phản hồi thương lượng lên mức chín chắn, cân bằng hai chiều.",
    examples: [
      { en: "While free-tier AI is convenient for prototyping, paid privacy controls matter for personal journals.", vi: "Dù gói AI miễn phí tiện cho bản thử, kiểm soát riêng tư vẫn quan trọng với nhật ký cá nhân." },
      { en: "Rather than discounting our rate, we adjusted the Phase 1 deliverables.", vi: "Thay vì giảm giá, tụi mình điều chỉnh hạng mục Giai đoạn 1." },
    ],
    commonMistake: {
      wrong: "Although AI speeds up drafts, but humans must still verify accuracy.",
      right: "Although AI speeds up drafts, humans must still verify accuracy.",
      whyVi: "Tuyệt đối KHÔNG ghép cả 'Although' lẫn 'but' trong cùng 1 câu.",
    },
    sourceRef: "British Council Grammar B1–B2 (Mục tiêu gốc, biên soạn ví dụ mới)",
    drills: [
      {
        id: "gr-b2-conc-d1",
        prompt: "Chọn câu sử dụng đúng 'Despite':",
        options: [
          "Despite having only 15 minutes a day, she completed four projects in one quarter.",
          "Despite she only had 15 minutes a day, she completed four projects.",
          "Despite of having 15 minutes, she finished.",
        ],
        correctIndex: 0,
        explanationVi: "'Despite' đi trực tiếp với V-ing ('having') hoặc cụm danh từ (không có 'of', không đi với mệnh đề S+V).",
        skillTested: "grammar",
      },
    ],
  },
  {
    id: "gr-b2-participle",
    level: "B2",
    sublevel: "B2.3",
    title: "Phân từ hoàn thành & Câu chẻ nhấn mạnh (Having + V3 / What sets X apart is...)",
    formula: "Having + V3, S + V (hiện tại) · What sets [X] apart is [điểm nổi bật].",
    explanationVi:
      "Hai cấu trúc đắt giá giúp câu trả lời phỏng vấn Creative Technologist và Competition Statement sắc gọn chuẩn B2.",
    examples: [
      { en: "Having audited ten customer touchpoints, I prioritized signage before building a complex site.", vi: "Sau khi kiểm kê 10 điểm chạm khách hàng, mình ưu tiên biển chỉ dẫn trước khi dựng web phức tạp." },
      { en: "What sets JANE BÉ apart is its blend of tactile craft and calm digital systems.", vi: "Điều làm JANE BÉ khác biệt là sự hòa quyện giữa thủ công giàu xúc giác và hệ thống số tĩnh lặng." },
    ],
    commonMistake: {
      wrong: "Having built the prototype, the packaging looked cleaner.",
      right: "Having built the prototype, I noticed how to make the packaging cleaner.",
      whyVi: "Chủ ngữ ngay sau dấu phẩy phải chính là người thực hiện hành động 'Having built' ('I', không phải 'the packaging').",
    },
    sourceRef: "British Council Grammar B1–B2 (Mục tiêu gốc, biên soạn ví dụ mới)",
    drills: [
      {
        id: "gr-b2-part-d1",
        prompt: "Chọn câu KHÔNG bị lỗi lệch chủ ngữ (dangling participle):",
        options: [
          "Having received peer critique, I simplified the menu hierarchy.",
          "Having received peer critique, the menu became simpler.",
          "Having receiving critique, I simplified the menu.",
        ],
        correctIndex: 0,
        explanationVi: "Người nhận góp ý ('Having received') là 'I', nên 'I' phải đứng ngay đầu mệnh đề chính.",
        skillTested: "grammar",
      },
    ],
  },
];
