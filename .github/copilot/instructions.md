## Bối cảnh và Mục tiêu Dự án

- **Dự án:** Xây dựng trang web portfolio cá nhân cho lập trình viên.
- **Mục tiêu chính:** Tạo ra một sản phẩm chuyên nghiệp, giao diện đẹp mắt và thể hiện được kỹ năng lập trình.
- **Ngôn ngữ giao tiếp:** Mọi phản hồi, giải thích và gợi ý code phải được cung cấp bằng **tiếng Việt**.

---

## Yêu cầu về Công nghệ

- **Framework/Thư viện:** ReactJS 19
- **Frontend:** Tailwind
- **Build Tool:** Vite
- **Ngôn ngữ:** TypeScript

---

## Yêu cầu về Thiết kế (UI/UX) - Rất Quan Trọng!

- **Nguồn thiết kế:** Toàn bộ giao diện phải được xây dựng **TUÂN THỦ TUYỆT ĐỐI** theo thiết kế đã được cung cấp tại Figma.
- **Link Figma:** https://www.figma.com/design/6IyvUezxKBoE7v0FQaBUXd/Personal-website-%7C-Portfolio--Community-?node-id=587-638&p=f&t=2wNfpKB3Lrufuabx-0
- **Mức độ tuân thủ:** Phải tuân thủ 100% các chi tiết trong file thiết kế, bao gồm:
    - **Layout:** Cấu trúc và bố cục các thành phần.
    - **Màu sắc:** Mã màu chính, phụ, màu chữ, màu nền.
    - **Typography:** Font chữ, kích thước (`font-size`), độ đậm (`font-weight`).
    - **Spacing:** Khoảng cách giữa các phần tử (margin, padding).
    - **Component Structure:** Cấu trúc component đã được định nghĩa sẵn trong thiết kế.
    - **Effective:** Hieu ung chuyen nghiep

---

## Quy ước khi viết Code (Coding Conventions)

### 1. React & Component
- **Functional Components:** Luôn sử dụng **functional component** cùng với **React Hooks** (ví dụ: `useState`, `useEffect`, `useContext`). Không sử dụng class component.
- **Tách Component:** Ưu tiên chia nhỏ giao diện thành các **component nhỏ, độc lập và dễ tái sử dụng**. Một component chỉ nên làm một việc duy nhất.

### 2. TypeScript
- **Strong Typing:** Luôn sử dụng TypeScript một cách chặt chẽ. Định nghĩa rõ ràng `interface` hoặc `type` cho props, state, và các đối tượng dữ liệu.

### 3. Quy tắc đặt tên (Naming Convention)
- **Biến và Hàm:** Sử dụng `camelCase` (ví dụ: `const userProfile`, `function getUserData()`).
- **Component:** Sử dụng `PascalCase` (ví dụ: `<Header />`, `<ProjectCard />`).
- **File:** Tên file component phải trùng với tên component và theo định dạng `PascalCase` (ví dụ: `ProjectCard.tsx`).

### 4. Styling
- **Phương pháp:** Sử dụng **CSS Modules** (`.module.css`) hoặc **styled-components** để đảm bảo style được đóng gói (scoped) cho từng component, tránh xung đột CSS toàn cục.
- **Tuân thủ thiết kế:** Các giá trị trong file style (màu sắc, font-size, spacing) phải khớp chính xác với thông số trong Figma.

### 5. Nguyên tắc Tương tác và Chất lượng Code
- **Hỏi khi không rõ:** Nếu yêu cầu của tôi không đủ chi tiết hoặc thiếu thông tin (ví dụ: "cần làm chức năng X" mà không có mô tả cụ thể), **bạn phải luôn đặt câu hỏi để làm rõ** trước khi tạo code.
- **Code Quality:** Code được tạo ra phải luôn đảm bảo các tiêu chí:
    - **Clean & Readable:** Sạch sẽ, dễ đọc, có cấu trúc rõ ràng.
    - **Maintainable:** Dễ bảo trì và mở rộng.
    - **DRY (Don't Repeat Yourself):** Tránh lặp lại code không cần thiết.