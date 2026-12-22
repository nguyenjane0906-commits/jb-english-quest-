# JANE BÉ — ENGLISH QUEST (Phase 1 — Playable MVP)

Ứng dụng web học tiếng Anh thích ứng dạng phiêu lưu (A1 → B2) thiết kế riêng cho **Duyên Nguyễn** (Graphic Designer → Creative Technologist → Founder), thuộc hệ sinh thái **JANE BÉ Creative Library**.

## Trạng thái hiện tại: PHASE 1 — PLAYABLE MVP
- **Chạy thật cục bộ, KHÔNG cần API key**, không bật billing hay dịch vụ trả phí.
- **20 Quest nguyên bản (5 Quest/cấp A1, A2, B1, B2)** phủ đủ bối cảnh: Nhạt & Sourdough, JB Library, Đời sống/Du lịch/Small talk, Chụp ảnh & Bao bì/Xưởng in, Nhận phản biện Critique, Freelance/Khách khó tính, AI Systems & Prompting, Văn hóa Việt & Thủ công/Art Toy, IELTS Speaking & Writing, Portfolio Pitch & Phỏng vấn.
- **Đầy đủ 21 routes** đồng bộ về chung 1 `User Learning Profile` (lưu cục bộ + Autosave/Resume + Offline cho Từ vựng/Ngữ pháp/Bài đọc).
- **Minh bạch tuyệt đối:** Các tính năng sẽ kết nối Gemini ở Phase 2–3 (AI Speaking Room, Sales Lab, YouTube Video Understanding, AI Diary review) đều gắn nhãn **Chế độ Demo** rõ ràng; không giả vờ đã chấm phát âm thật hay đã xem video khi chưa truy cập được.
- **Quyền riêng tư:** Nhật ký mặc định **TẮT gửi AI**, có chế độ Không lưu, xóa từng bài và xuất JSON; Microphone tự động ngắt hoàn toàn (`track.stop()`) khi dừng phiên hoặc rời trang.

## Cách chạy trên máy (Local)
```bash
cd "c:\Users\PC\OneDrive\ドキュメント\Agent Boss\jb-english-quest"
npm install
npm run dev
```
Sau đó mở trình duyệt tại `http://localhost:3000`.

## Cách đưa lên mạng MIỄN PHÍ (Vercel Hobby 0đ) để cài trên Điện thoại & Máy tính
1. **Đưa thư mục dự án lên GitHub** (tạo 1 kho lưu trữ mới dạng Private trên GitHub của bạn rồi tải/push thư mục `jb-english-quest` lên).
2. **Nối vào Vercel miễn phí:** Vào `https://vercel.com` → đăng nhập bằng tài khoản GitHub → bấm **Add New → Project** → chọn `jb-english-quest` → bấm **Deploy** *(gói Hobby 0đ, không cần thẻ ngân hàng, chưa cần thêm API key cho Phase 1)*.
3. **Cài 1 chạm ra màn hình (PWA + Offline):**
   - **Máy tính (Chrome / Edge):** Mở link `.vercel.app` → bấm biểu tượng **Install (Cài đặt)** trên thanh địa chỉ → có ngay icon Đồng Xu Cổ ngoài Desktop.
   - **iPhone (Safari):** Mở link → bấm nút **Chia sẻ** → **Thêm vào Màn hình chính**.
   - **Android (Chrome):** Mở link → bấm **3 chấm** → **Cài đặt ứng dụng**.

## Lộ trình tiếp theo (chỉ triển khai khi bạn duyệt)
- **Phase 2 — AI Core:** Nối Supabase (24 bảng + RLS) & Server-side Gemini API (`/api/ai/*`, UsageLogs, quota).
- **Phase 3 — Multimodal:** Gemini Live API (qua Ephemeral Token) + Gemini Video Understanding (cache ground-truth units).
- **Phase 4 — Full Curriculum:** Mở rộng kho từ vựng hướng tới 3.000–5.000 từ & 750 cụm + đầy đủ tiểu cấp A1.1–B2.3.
- **Phase 5 — QA & Delivery:** Kiểm thử tự động 9 kịch bản lỗi bắt buộc và tài liệu bàn giao hoàn chỉnh.
