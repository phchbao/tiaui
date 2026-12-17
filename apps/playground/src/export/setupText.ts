export type ExportKind = 'preview' | 'project';

const PREVIEW_EN = `tiaui preview
=============

1. Unzip this file into a folder.
2. Double-click index.html. It opens in your browser and needs no install and no internet.
3. Use the menu on the left to switch screens and the selector at the top right to switch language.

This preview is view-only. To change it, open the tiaui playground again in the browser you used.
tiaui.config.json holds every setting and text: send it to your developers.`;

const PREVIEW_VI = `Bản xem trước tiaui
===================

1. Giải nén file này vào một thư mục.
2. Bấm đúp index.html. Trang mở trong trình duyệt, không cần cài đặt và không cần internet.
3. Dùng menu bên trái để đổi màn hình, ô chọn góc trên bên phải để đổi ngôn ngữ.

Bản này chỉ để xem. Muốn sửa, hãy mở lại tiaui playground trên trình duyệt bạn đã dùng.
tiaui.config.json chứa toàn bộ thiết lập và văn bản: gửi file này cho đội phát triển.`;

const PROJECT_EN = `tiaui app
=========

index.html is a double-click preview (see above). To run and change the source code:

1. Check Node.js (version 22.12 or later):   node -v
   If it is missing or older, install the LTS version from https://nodejs.org
2. Check Yarn:                                yarn -v
   If the command is not found, install it:   npm i -g yarn
3. In this folder, install the packages:      yarn
4. Start the app:                             yarn dev
   Then open the address it prints (usually http://localhost:5173).

Where things are:
- tiaui.config.json   theme and component settings
- locales/<lang>.json texts, one file per language
- src/sample/         the sample screens; replace them with your own
- src/main.tsx        wiring: i18next, TiaProvider and the config`;

const PROJECT_VI = `Ứng dụng tiaui
==============

index.html là bản xem trước mở bằng bấm đúp (xem phía trên). Để chạy và sửa mã nguồn:

1. Kiểm tra Node.js (bản 22.12 trở lên):      node -v
   Nếu chưa có hoặc bản cũ, cài bản LTS tại https://nodejs.org
2. Kiểm tra Yarn:                             yarn -v
   Nếu báo không tìm thấy lệnh, cài Yarn:     npm i -g yarn
3. Trong thư mục này, cài các gói:            yarn
4. Chạy ứng dụng:                             yarn dev
   Rồi mở địa chỉ được in ra (thường là http://localhost:5173).

Vị trí các phần:
- tiaui.config.json   thiết lập theme và component
- locales/<lang>.json văn bản, mỗi ngôn ngữ một file
- src/sample/         các màn hình mẫu; thay bằng màn hình của bạn
- src/main.tsx        phần nối: i18next, TiaProvider và config`;

const RULE = '\n\n----------------------------------------\n\n';

/** SETUP.txt: plain text, English first, then Vietnamese. */
export function setupText(kind: ExportKind): string {
  const en = kind === 'project' ? `${PREVIEW_EN}${RULE}${PROJECT_EN}` : PREVIEW_EN;
  const vi = kind === 'project' ? `${PREVIEW_VI}${RULE}${PROJECT_VI}` : PREVIEW_VI;
  return `${en}${RULE}${vi}\n`;
}
