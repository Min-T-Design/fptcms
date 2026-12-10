[Chuẩn Layout Bảng CMS](#top) [1. Cách dùng tài liệu](#cach-dung) [2. Nguyên tắc cốt lõi](#nguyen-tac) [3. Khung trang và thông số ô](#khung) [4. Cách chia độ rộng cột](#chia-cot) [5. Cột dùng chung](#cot-chung) [6. Cột Thao tác](#thao-tac) [7. Dữ liệu cực đoan](#cuc-doan) [8. Tổng quan 20 bảng](#tong-quan) [9. Chi tiết từng bảng](#chi-tiet) [10. Nghiệm thu](#nghiem-thu) [11. Hiện trạng cần biết](#luu-y)

NỘI DUNG SẢN PHẨM

[T01 Nội dung sản phẩm](#t01) [T02 Thông tin checkout › Chương trình Banner & Popup](#t02) [T03 Phương thức Thanh toán](#t03) [T04 Quản lý Badge/Tag](#t04)

QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang

[T05 Quản lý URL](#t05) [T06 Quản lý Trang (Pages)](#t06) [T07 Quản lý Sections](#t07) [T08 Quản lý Blocks](#t08) [T09 Quản lý Menu](#t09) [T10 Landing Page (LDP)](#t10)

QUẢN LÝ NỘI DUNG (CMS) › Media & Quảng bá

[T11 Quản lý Banner](#t11) [T12 Quản lý Popup](#t12) [T13 Quản lý Quảng cáo › Danh sách quảng cáo](#t13) [T14 Quản lý Quảng cáo › Khung quảng cáo](#t14)

QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung

[T15 Quản lý Tin tức › Danh sách Bài viết](#t15) [T16 Quản lý Tin tức › Chuyên mục](#t16) [T17 Quản lý Tin tức › Quản lý Tags](#t17) [T18 Quản lý Tin tức › Cấu hình Thông tin hay](#t18) [T19 Quản lý FAQ › Danh sách Câu hỏi (FAQ)](#t19) [T20 Quản lý FAQ › Danh mục (Categories)](#t20)

# Chuẩn Layout Bảng CMS

Tài liệu bàn giao cho lập trình viên front-end: dựng các bảng của module Nội dung sản phẩm và Quản lý nội dung (CMS) giống hệt bản demo đang làm.

**Phạm vi** 15 module · 20 bảng **Đo ở** 1920px và 1440px (Menu thêm 1502px) **Ngày đo** 29/10/2026 **Cập nhật** 29/10: Quản lý Menu (mục 4, 11) · tooltip nhanh (mục 7, 10) **Nguồn chuẩn** bản demo chạy thật

## 1. Cách dùng tài liệu

1. **Mở bản demo** làm chuẩn: trong thư mục dự án chạy `python3 -m http.server 8765`, rồi mở `http://localhost:8765/FPT%20CMS%20Admin.dc.html#module=pages`. Đổi phần sau `#module=` theo cột "Mở demo" ở mục 8. Đặt cửa sổ trình duyệt 1920px (DevTools › Responsive) để khớp số đo.
2. **Dựng bảng theo quy tắc** ở mục 2 đến 7 (khung, cách chia cột, cột Thao tác, xử lý dữ liệu dài).
3. **Đối chiếu từng bảng** ở mục 9: ảnh có thước đo độ rộng cột + bảng thông số. Con số "Đo ở 1920" là đích nghiệm thu, con số "Khai báo" là đầu vào của code.
4. **Nghiệm thu** bằng danh sách ở mục 10. Toàn bộ số liệu cũng có ở dạng máy đọc được: [table-layout-spec.json](table-layout-spec.json).

**Tham chiếu mã nguồn của bản demo.** Component bảng: hàm `Table` trong `_ds/fpt-design-system-4069b42b-a7c3-46ff-acb7-dddf8f633b9e/_ds_bundle.js`. Bộ bảo vệ ô dữ liệu: hàm `__fptGuardTable` trong cùng file. Cột Thao tác chuẩn: hàm `stickyCols()` trong `FPT CMS Admin.dc.html`. Quy tắc viết tay: `CLAUDE.md` mục 9, 18, 19.

## 2. Nguyên tắc cốt lõi

- **Bản demo là chuẩn.** Mọi con số trong tài liệu được đo trực tiếp từ bản demo trên dữ liệu hiện có, không ước lượng.
- **Mỗi cột có "độ rộng khai báo".** Đó là mức ưu tiên cho bộ chia cột tự động của trình duyệt, không phải độ rộng cứng. Cột không khai báo (auto) nhận phần còn thừa. Chi tiết ở mục 4.
- **Bảng rộng hơn khung thì cuộn ngang bên trong khung bảng**, trang không cuộn ngang. Cột Thao tác luôn ghim phải. Đây là hành vi đã chốt, không "sửa" thành vừa khung: **7 bảng ở 1920px** (T01, T04, T05, T07, T11, T13, T16) cuộn ngang có chủ đích.
- **Dữ liệu dài không làm vỡ bảng:** chữ cắt 2 dòng, mã/URL 1 dòng, nhiều chip gom thành "+N" (mục 7).
- **Hai nhóm cột là chuẩn chung, không tùy biến theo module:** bộ 4 cột kiểm toán và cột Thao tác (mục 5, 6).

## 3. Khung trang và thông số ô

**Sidebar**

248px

**Lề nội dung (trái và phải)**

28px

**Khung chứa bảng ở 1920px**

1614px

**Khung chứa bảng ở 1440px**

1134px

Khung chứa bảng = chiều rộng màn hình − 248 (sidebar) − 2×28 (lề) − 2px (viền thẻ).

#### Ô bảng (chế độ dense, dùng cho mọi bảng)

| Bảng | width: 100%; table-layout: auto; border-collapse: collapse |
| --- | --- |
| Đầu cột (th) | padding 8px 12px; 12px / 700; chữ HOA; letter-spacing 0.36px; màu rgb(126,126,126); nền rgb(252,252,252); nowrap; viền dưới 1px rgb(226,226,226) |
| Ô dữ liệu (td) | padding 8px 12px; 14px / 400; màu rgb(13,13,13); canh giữa dọc; viền dưới 1px rgb(234,234,234) (hàng cuối không viền) |
| Chiều cao | đầu cột 32px · hàng tối thiểu 57px (nút icon 40px + padding 16px + viền 1px) |
| Hover hàng | nền rgb(252,252,252), con trỏ pointer, cả hàng bấm được (mở drawer chi tiết) |
| Phông | "Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif |
| Phông mã / slug | "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace |
| Màu nhấn | rgb(243,101,35) (cam FPT) |

Ghi chú: bảng Tin tức › Bài viết có đầu cột cao 37px, các bảng còn lại 32px (chưa điều tra nguyên nhân).

## 4. Cách chia độ rộng cột

**Quy tắc min-width của bảng:** min-width = Σ (độ rộng khai báo của mọi cột, nếu cột có `minWidth` thì lấy giá trị lớn hơn; cột không khai báo tính 150; cột Thao tác tính 56). Bảng rộng = max(khung chứa, min-width). Nếu min-width lớn hơn khung chứa, bảng tràn ra và khung cuộn ngang.

Bốn loại cột:

| Loại | Khai báo | Cách hiển thị |
| --- | --- | --- |
| **Có độ rộng** | `width: Npx` trên th | Là độ rộng ưu tiên. Bảng nhỏ hơn khung: cột được chia thêm phần thừa theo tỉ lệ. Cột chứa nội dung không co được (header nowrap, chip, badge) có thể rộng hơn khai báo. |
| **Có độ rộng + tối thiểu cứng** | `width: Npx` + `minWidth: Npx` (cùng giá trị) | Cột ưu tiên: không bị co dưới N dù bảng hẹp, các cột khác co thay (xem Quản lý Menu bên dưới). Chỉ dùng cho cột nội dung chính; hiện mới Quản lý Menu › Tên menu (280). |
| **Auto** | không khai báo | Chia phần còn thừa. Tính 150 vào min-width. Ví dụ Quản lý Trang: cột Trang và Tiêu đề chia đều (≈429px mỗi cột ở 1920). |
| **Fit** (chỉ Thao tác) | `width: 1%` + `min-width: 56px` + nowrap | Co đúng bằng nội dung, không nhận phần thừa (mục 6). |

Độ rộng khai báo không phải mức tối thiểu: khi một cột chứa nội dung không co được, các cột còn lại có thể bị co xuống dưới số khai báo (tổng vẫn bằng min-width). Ví dụ Quản lý Quảng cáo › Danh sách: Tiêu đề khai báo 320 nhưng đo 228.

#### Ví dụ cột ưu tiên: Quản lý Menu › Tên menu (cập nhật 29/10/2026)

Trước đây Tên menu không khai báo độ rộng nên là cột "auto". Ở màn MacBook 14 inch (≈1502px) bảng cần 1276px nhưng khung chỉ 1196px; các cột có độ rộng cố định (bộ 4 cột kiểm toán 576px, Loại, Vị trí, Target, Thao tác) không co, nên Tên menu và Link URL phải gánh hết phần thiếu: **Tên menu chỉ còn 121px**, nhiều tên bị cắt "…" (ví dụ "Combo Interne…"). Cách sửa: Tên menu khai báo `width: 280` + `minWidth: 280`, và thu gọn nhẹ Loại 110→100, Link URL (auto)→140, Vị trí 100→92, Target 90→84. Kết quả: Tên menu **280px** ở mọi khổ màn, với dữ liệu demo chỉ còn hàng cực đoan phải xuống 2 dòng; đổi lại bảng cuộn ngang nhiều hơn ở màn nhỏ (xem bảng).

| Cột | Khai báo | Đo ở 1920 | Đo ở 1502 (MacBook 14") | Đo ở 1440 |
| --- | --- | --- | --- | --- |
| **#** | 44 | 50.7 | 41.4 | 41.4 |
| **Tên menu** | 280 · cứng | 322.5 | 280 | 280 |
| **Loại** | 100 | 115.2 | 97.6 | 97.6 |
| **Link URL** | 140 | 161.3 | 134.8 | 134.8 |
| **Vị trí** | 92 | 106 | 88.1 | 88.1 |
| **Target** | 84 | 96.8 | 79.4 | 79.4 |
| **Người tạo** | 140 | 161.3 | 133.1 | 133.1 |
| **Ngày tạo** | 148 | 170.5 | 141.2 | 141.2 |
| **Người cập nhật** | 140 | 161.3 | 137 | 137 |
| **Ngày cập nhật** | 148 | 170.6 | 141.3 | 141.3 |
| **Thao tác** | fit · tối thiểu 56 | 98 | 98 | 98 |
| **Khung chứa / bảng** | min-width 1372 | 1614 / 1614 | 1196 / 1372 | 1134 / 1372 |
| **Phần cuộn ngang** |  | 0 | 176 | 238 |

Cột 1502 và 1440 giống nhau vì cả hai khung (1196 và 1134) đều nhỏ hơn min-width 1372 của bảng, nên bảng giữ đúng 1372. Ở hai khổ này, các cột khác Tên menu đo thấp hơn khai báo 3–7px vì min-width của bảng chỉ tính cột Thao tác là 56 trong khi cột này thực tế rộng 98 (switch + 1 icon). Đo ở ba khổ màn, không ô nào bị cắt chữ ngoài các ô đã được rút gọn "…" theo mục 7, mọi hàng cao 57px.

Vì kết quả cuối cùng phụ thuộc cả nội dung ô, hãy lấy bảng thông số ở mục 9 làm đích: cột ghi "+N" hoặc "−N" cạnh số đo là cột đo ra khác khai báo từ 2px trở lên (do chia phần thừa hoặc do nội dung không co được).

## 5. Cột dùng chung

| Cột | Rộng (px) | Quy tắc |
| --- | --- | --- |
| **#** hoặc **STT** | 44 hoặc 56 | Cột đầu, căn trái. Bảng dùng "#" rộng 44, bảng dùng "STT" rộng 56 (theo từng module, xem mục 9). Riêng Tin tức › Bài viết có cột chọn hàng rộng 40, đầu cột để trống, căn giữa. |
| **Người tạo** | 140 | Bộ 4 cột kiểm toán, đứng cuối bảng, ngay trước Thao tác, theo đúng thứ tự này. |
| **Ngày tạo** | 148 | Định dạng `dd/mm/yyyy hh:mm` (một số bảng dùng `dd/mm/yy`). |
| **Người cập nhật** | 140 |  |
| **Ngày cập nhật** | 148 |  |
| **Thao tác** | 56 (tối thiểu) | Ghim phải, tự co theo số thao tác (mục 6). |

Bộ 4 cột kiểm toán chiếm **576px** (140 + 148 + 140 + 148), tức hơn một phần ba khung bảng ở 1920px. Đây là lý do chính khiến nhiều bảng cuộn ngang.

## 6. Cột Thao tác (chuẩn chung)

- Một cột ghim phải duy nhất, **luôn nằm cuối bảng**. Header chữ "THAO TÁC" luôn hiện, **căn phải** cả header lẫn nội dung.
- Padding 8px mọi phía. Nút cuối cùng cách mép phải ô đúng **8px**.
- **Tự co theo số thao tác** (width 1% + nowrap + min-width 56px). Bảng không chia thêm chỗ trống cho cột này.
- Bảng có cột bật/tắt: Switch **không còn là cột riêng**, nằm trong ô Thao tác, bên trái icon: `[Switch 36][khoảng 6][icon…]`, cả cụm căn phải.
- Hàng không có switch hiển thị gạch "—" trong ô giữ chỗ 36px để icon vẫn thẳng cột với các hàng khác.
- Ghim bằng `position: sticky; right: 0`, nền đặc trùng nền hàng (kể cả khi hover). Vạch phân cách 1px màu `rgb(226,226,226)` ở mép trái, luôn hiện. **Không dùng box-shadow** (không vẽ được trên ô bảng có border-collapse).

| Nội dung ô | Rộng đo được (px) | Có trong bản demo |
| --- | --- | --- |
| 1 icon | 80.7 | Nội dung sản phẩm, Tin tức › Thông tin hay |
| 2 icon | 98 | Thông tin checkout, Thanh toán, Badge/Tag |
| Switch + 1 icon | 98 | URL, Pages, Sections, Blocks, Menu, LDP, Banner, Popup, Quảng cáo, Tin tức, FAQ |
| 3 icon hoặc Switch + 2 icon | ≈140 | Chưa có bảng thật (tính theo công thức: icon 40px + khoảng 2px + padding 16px) |

Bảng 1 icon rộng 80,7px (không phải 56px) vì chữ header "THAO TÁC" quyết định độ rộng tối thiểu, không phải icon.

## 7. Dữ liệu cực đoan

Mọi bảng đi qua một bộ bảo vệ dùng chung. Dev nên làm trong component bảng dùng chung, không xử lý từng module.

| Trường hợp | Hiển thị |
| --- | --- |
| Chữ dài | Tối đa **2 dòng** rồi "…". `max-width` 340px. Rê chuột vào chữ bị cắt thì hiện tooltip toàn văn (xem "Tooltip khi rê chuột" bên dưới). |
| Slug, URL, mã (monospace) | Tối đa **1 dòng** rồi "…", cũng có tooltip toàn văn. |
| Chuỗi liền không dấu cách | Ngắt ở bất kỳ ký tự nào (`overflow-wrap: anywhere`), không làm bảng nở ngang. |
| Nhiều chip trong một ô | Tối đa **3 chip + chip "+N"**. Chỉ gom khi dư từ 2 chip trở lên (dư đúng 1 thì hiện luôn). Tooltip của "+N" liệt kê đủ tất cả chip của ô. |
| Một chip có chữ > 28 ký tự | 1 dòng + "…", chữ vẫn căn giữa chip (đặt `--fpt-chip-h` bằng chiều cao gốc rồi dùng làm line-height). |
| Ô đã có chip "+N" tự vẽ | **Không gom lần hai**. Chip tự vẽ giữ tối đa 3 chip trước "+N". |
| Ô ghim phải (Thao tác) | Không bị tác động. |

Ghi đè theo cột: `lines` (số dòng), `maxWidth` (px), `chips` (số chip tối đa; 0 = không gom), `noClamp` (tắt bảo vệ).

#### Tooltip khi rê chuột vào chữ bị cắt (cập nhật 29/10/2026)

Không dùng thuộc tính `title` của trình duyệt: tooltip mặc định phải đợi khoảng 1 giây mới hiện và không chỉnh được. Bản demo dùng một tooltip tự vẽ, hiện sau **120ms**.

| Mục | Chuẩn |
| --- | --- |
| Khi nào hiện | Rê chuột vào chữ **đang bị cắt** ("…") hoặc chip "+N". Chữ còn vừa khít thì **không** hiện, để tooltip không lặp lại đúng chữ đang đọc. |
| Thời gian | Hiện sau **120ms**. Đang xem tooltip của ô này mà rê sang chỗ bị cắt khác thì hiện **ngay**, không đợi lại. Rời chuột, cuộn, bấm chuột hoặc bấm phím thì ẩn ngay. |
| Nội dung | Toàn văn của phần bị cắt (chip "+N": tất cả chip của ô, cách nhau bằng dấu phẩy). Xuống dòng theo khoảng trắng, chuỗi liền ngắt ở bất kỳ ký tự nào. |
| Kiểu | Nền `var(--gray-12)`, chữ `var(--gray-1)`, 13px, đậm 500, line-height 1.4, padding 8px 10px, bo góc `var(--radius-sm)`, đổ bóng `var(--shadow-md)`, rộng tối đa 360px. Cùng kiểu với `DS.Tooltip`. |
| Vị trí | Ngay dưới phần bị cắt, cách 6px, căn mép trái của nó, kẹp trong khung nhìn (cách mép ≥ 8px). Hết chỗ phía dưới thì lật lên trên. Vẽ bằng `position: fixed` ngay trong `document.body` nên không bị vùng cuộn của bảng cắt mất (cùng nguyên tắc với dropdown, CLAUDE.md §8). `pointer-events: none`, `z-index` 100000. |
| Không áp dụng | Nút, icon, link và cột Thao tác: giữ nguyên như hiện tại. |
| Truy cập | Chữ đầy đủ vẫn nằm trong DOM (chỉ bị cắt bằng CSS) nên trình đọc màn hình đọc đủ. Màn cảm ứng không có hover; xem đầy đủ ở drawer chi tiết. |

![Tooltip toàn văn hiện dưới tên trang bị cắt ở Quản lý Trang](shots/tooltip_demo.png)

Rê chuột vào tên trang bị cắt ở Quản lý Trang: tooltip toàn văn hiện ngay dưới ô

Cách làm trong demo: bộ bảo vệ ghi toàn văn vào thuộc tính `data-fpt-tip` của phần tử bị cắt; một bộ lắng nghe duy nhất ở `document` (ủy quyền sự kiện, không gắn từng ô) kiểm tra phần tử có thực sự bị cắt không (`scrollHeight > clientHeight` hoặc `scrollWidth > clientWidth`) rồi vẽ tooltip. Bản thật dùng component tooltip dùng chung của DS cũng được, miễn đúng bảng trên.

```
(function __fptRowTip() {
  if (typeof document === "undefined" || window.__fptRowTipOn) return;
  window.__fptRowTipOn = true;
  const DELAY = 120;
  let box = null, cur = null, timer = 0, shown = false, swapped = null;
  const isCut = el => el.classList.contains("fpt-chips-more") || el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1;
  const pick = t => {
    for (let el = t && t.nodeType === 1 ? t : t && t.parentElement; el && el !== document.body; el = el.parentElement) {
      if (el.hasAttribute("data-fpt-tip")) return el;
      if (el.hasAttribute("title") && el.closest("td") && !el.closest("button,[role=button],a,.fpt-table-sticky-col,.fpt-table-sticky-inner") && (el.getAttribute("title").trim() !== (el.textContent || "").trim() || isCut(el) || Array.from(el.querySelectorAll(".fpt-cl,.fpt-chips-more")).some(isCut))) return el;
      if (el.tagName === "TD" || el.tagName === "TH") return null;
    }
    return null;
  };
  const needed = el => {
    if (!el.hasAttribute("data-fpt-title")) return true;
    if (el.classList.contains("fpt-chips-more")) return true;
    return isCut(el);
  };
  const hide = () => {
    clearTimeout(timer); timer = 0;
    if (box) box.style.display = "none";
    if (swapped) { swapped.el.setAttribute("title", swapped.text); swapped = null; }
    shown = false; cur = null;
  };
  const show = el => {
    if (!el.isConnected || !needed(el)) return;
    const text = ((swapped && swapped.el === el ? swapped.text : el.getAttribute("data-fpt-tip")) || "").trim();
    if (!text) return;
    if (!box) {
      box = document.createElement("div");
      box.setAttribute("role", "tooltip");
      box.style.cssText = "position:fixed;z-index:100000;left:0;top:0;max-width:min(360px,calc(100vw - 16px));padding:8px 10px;border-radius:var(--radius-sm,6px);background:var(--gray-12,#1f2328);color:var(--gray-1,#fff);font:500 13px/1.4 var(--font-sans,Inter,system-ui,sans-serif);box-shadow:var(--shadow-md,0 4px 12px rgba(0,0,0,.2));white-space:pre-wrap;overflow-wrap:anywhere;pointer-events:none;display:none";
      document.body.appendChild(box);
    }
    box.textContent = text;
    box.style.display = "block";
    const r = el.getBoundingClientRect(), bw = box.offsetWidth, bh = box.offsetHeight, vw = document.documentElement.clientWidth, vh = document.documentElement.clientHeight;
    let top = r.bottom + 6;
    if (top + bh > vh - 8 && r.top - bh - 6 >= 8) top = r.top - bh - 6; // không đủ chỗ phía dưới → lật lên trên
    box.style.left = Math.max(8, Math.min(r.left, vw - bw - 8)) + "px";
    box.style.top = Math.max(8, top) + "px";
    shown = true;
  };
  document.addEventListener("mouseover", e => {
    const el = pick(e.target);
    if (el === cur) return;
    const wasShown = shown;
    hide();
    if (!el) return;
    cur = el;
    if (el.hasAttribute("title")) { swapped = { el, text: el.getAttribute("title") }; el.removeAttribute("title"); } // chặn tooltip mặc định; trả lại title khi rời ô
    if (wasShown) show(el); else timer = setTimeout(() => show(el), DELAY);
  });
  document.addEventListener("mouseout", e => { if (!e.relatedTarget) hide(); });
  window.addEventListener("scroll", hide, true);
  window.addEventListener("resize", hide);
  document.addEventListener("mousedown", hide, true);
  document.addEventListener("keydown", hide, true);
})();
```

#### CSS dùng trong bản demo

```
.fpt-table-sticky-col::before{content:'';position:absolute;top:0;bottom:0;left:0;width:1px;pointer-events:none;background:var(--color-border)}
.fpt-cl{display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;overflow-wrap:anywhere;word-break:break-word;white-space:normal;text-overflow:ellipsis;max-width:var(--fpt-cell-max,340px)}
.fpt-cl.fpt-cl-1{-webkit-line-clamp:1}
.fpt-cl.fpt-chip-long{display:inline-block;-webkit-line-clamp:unset;white-space:nowrap;text-overflow:ellipsis;vertical-align:middle;box-sizing:border-box;height:var(--fpt-chip-h,auto);padding-top:0;padding-bottom:0;line-height:calc(var(--fpt-chip-h,22px) - 2px);max-width:var(--fpt-cell-max,300px)}
.fpt-chip-hidden{display:none}
.fpt-chips-more{flex-wrap:wrap}
.fpt-chips-more::after{content:attr(data-more);display:inline-flex;align-items:center;flex:none;height:22px;padding:0 8px;border-radius:999px;background:var(--color-surface-alt);border:1px solid var(--color-border);font-size:12px;font-weight:600;line-height:1;color:var(--color-text-subtle);white-space:nowrap;cursor:help}
```

Phần logic tìm chip, gom "+N" và ghi nội dung tooltip nằm trong hàm `__fptGuardTable`, phần vẽ tooltip nằm trong hàm `__fptRowTip`, cả hai ở `_ds_bundle.js`. Bản demo chạy bằng MutationObserver vì là bản mẫu; ở bản thật nên cắt mảng chip ở 3 phần tử và vẽ "+N" ngay trong component chip-list, còn chữ dài dùng line-clamp bằng CSS.

**Hàng cực đoan.** Mỗi bảng có một hàng dữ liệu cực đoan đứng đầu danh sách (tên khoảng 150 ký tự, slug và URL liền, đủ chip, người tạo tên dài). Các ảnh ở mục 9 đều chụp cùng hàng này, bạn thấy ngay cách nó được cắt gọn.

## 8. Tổng quan 20 bảng

"Σ khai báo" là min-width theo quy tắc ở mục 4. Cột "Bảng ở 1920/1440" là chiều rộng bảng thực đo.

| ID | Bảng | Cột | Σ khai báo | Ở 1920 |  | Ở 1440 |  | Mở demo |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [T01](#t01) | **Nội dung sản phẩm**  NỘI DUNG SẢN PHẨM | 13 | 1948 | 1948 | cuộn ngang +334 | 1948 | cuộn ngang +814 | `#module=pdh-sku` |
| [T02](#t02) | **Thông tin checkout › Chương trình Banner & Popup**  NỘI DUNG SẢN PHẨM | 11 | 1532 | 1614 | vừa khung | 1532 | cuộn ngang +398 | `#module=cms-display` |
| [T03](#t03) | **Phương thức Thanh toán**  NỘI DUNG SẢN PHẨM | 8 | 1188 | 1614 | vừa khung | 1188 | cuộn ngang +54 | `#module=cms-payment` |
| [T04](#t04) | **Quản lý Badge/Tag**  NỘI DUNG SẢN PHẨM | 11 | 1642 | 1642 | cuộn ngang +28 | 1642 | cuộn ngang +508 | `#module=badge-tag` |
| [T05](#t05) | **Quản lý URL**  QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang | 11 | 1676 | 1676 | cuộn ngang +62 | 1676 | cuộn ngang +542 | `#module=urls` |
| [T06](#t06) | **Quản lý Trang (Pages)**  QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang | 8 | 976 | 1614 | vừa khung | 1134 | vừa khung | `#module=pages` |
| [T07](#t07) | **Quản lý Sections**  QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang | 10 | 1646 | 1646 | cuộn ngang +32 | 1646 | cuộn ngang +512 | `#module=sections` |
| [T08](#t08) | **Quản lý Blocks**  QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang | 9 | 1296 | 1614 | vừa khung | 1296 | cuộn ngang +162 | `#module=blocks` |
| [T09](#t09) | **Quản lý Menu**  QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang | 11 | 1372 | 1614 | vừa khung | 1372 | cuộn ngang +238 | `#module=cms-menu` |
| [T10](#t10) | **Landing Page (LDP)**  QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang | 11 | 1612 | 1614 | vừa khung | 1612 | cuộn ngang +478 | `#module=landing` |
| [T11](#t11) | **Quản lý Banner**  QUẢN LÝ NỘI DUNG (CMS) › Media & Quảng bá | 12 | 1640 | 1640 | cuộn ngang +26 | 1640 | cuộn ngang +506 | `#module=banner` |
| [T12](#t12) | **Quản lý Popup**  QUẢN LÝ NỘI DUNG (CMS) › Media & Quảng bá | 10 | 1356 | 1614 | vừa khung | 1356 | cuộn ngang +222 | `#module=cms-popup` |
| [T13](#t13) | **Quản lý Quảng cáo › Danh sách quảng cáo**  QUẢN LÝ NỘI DUNG (CMS) › Media & Quảng bá | 11 | 1686 | 1686 | cuộn ngang +72 | 1686 | cuộn ngang +552 | `#module=ads` |
| [T14](#t14) | **Quản lý Quảng cáo › Khung quảng cáo**  QUẢN LÝ NỘI DUNG (CMS) › Media & Quảng bá | 9 | 1292 | 1614 | vừa khung | 1292 | cuộn ngang +158 | `#module=ads` |
| [T15](#t15) | **Quản lý Tin tức › Danh sách Bài viết**  QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung | 14 | 1482 | 1614 | vừa khung | 1482 | cuộn ngang +348 | `#module=news` |
| [T16](#t16) | **Quản lý Tin tức › Chuyên mục**  QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung | 14 | 1650 | 1650 | cuộn ngang +36 | 1650 | cuộn ngang +516 | `#module=news` |
| [T17](#t17) | **Quản lý Tin tức › Quản lý Tags**  QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung | 9 | 1232 | 1614 | vừa khung | 1232 | cuộn ngang +98 | `#module=news` |
| [T18](#t18) | **Quản lý Tin tức › Cấu hình Thông tin hay**  QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung | 7 | 932 | 1614 | vừa khung | 1134 | vừa khung | `#module=news` |
| [T19](#t19) | **Quản lý FAQ › Danh sách Câu hỏi (FAQ)**  QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung | 8 | 1242 | 1614 | vừa khung | 1242 | cuộn ngang +108 | `#module=faq` |
| [T20](#t20) | **Quản lý FAQ › Danh mục (Categories)**  QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung | 9 | 1222 | 1614 | vừa khung | 1222 | cuộn ngang +88 | `#module=faq` |

Ở 1920px có **7/20** bảng cuộn ngang; ở 1440px có **18/20** bảng cuộn ngang. Thông tin checkout dùng chung một bảng cho các tab Gói Internet, Camera, Gói SA, Thiết bị khác, ECP, FCP (cùng cấu trúc, chỉ khác dữ liệu); tab "Cấu hình hiển thị" không có bảng.

## 9. Chi tiết từng bảng

Mỗi bảng có ảnh chụp ở 1920px với thước độ rộng đỏ phía trên mỗi cột (đơn vị px; dấu "›" nghĩa là cột đang bị cắt một phần do cuộn), và bảng thông số. Ảnh rộng 1614px: cuộn ngang trong khung ảnh để xem hết.

T01

### Nội dung sản phẩm

NỘI DUNG SẢN PHẨM · mở bản demo: `#module=pdh-sku`

Khung chứa

1614 / 1134

Bảng ở 1920

1948 +334

Bảng ở 1440

1948 +814

Hàng / cao

10 · 57–68px

![Nội dung sản phẩm: độ rộng từng cột ở 1920px, cuộn về đầu](shots/T01_a.png)

Cuộn về đầu bảng · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

![Nội dung sản phẩm: độ rộng từng cột ở 1920px, cuộn hết sang phải](shots/T01_b.png)

Cuộn hết sang phải (Thao tác vẫn ghim) · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **STT**  2 | giữa | 56 | 55.7 | 55.7 | chữ / số ngắn |
| 2 | **Tên hệ thống**  Internet Giga - Siêu tốc độ cho gia đìnhINT- | trái | 300 | 292 −8 | 292 | monospace · cắt 2 dòng · cắt 1 dòng |
| 3 | **Tên hiển thị**  Internet Giga - Siêu tốc độ cho gia đình | trái | 300 | 291.5 −8 | 291.5 | cắt 2 dòng |
| 4 | **Route name**  int-giga-fptvn | trái | 180 | 176.8 −3 | 176.8 | monospace · cắt 1 dòng |
| 5 | **Loại sản phẩm**  Gói Internet | trái | 140 | 139.3 | 139.3 | chip / badge |
| 6 | **Hệ thống**  ECP | trái | 100 | 99.6 | 99.6 | chip / badge |
| 7 | **Giá Min**  215.000đ | phải | 120 | 119.2 | 119.2 | chữ / số ngắn |
| 8 | **Giá Max**  315.000đ | phải | 120 | 119.3 | 119.3 | chữ / số ngắn |
| 9 | **Người tạo**  Admin User | trái | 140 | 139.3 | 139.3 | chữ / số ngắn |
| 10 | **Ngày tạo**  02/05/2026 09:10 | trái | 148 | 147.4 | 147.4 | chữ / số ngắn |
| 11 | **Người cập nhật**  Nguyễn Thị Thùy | trái | 140 | 139.7 | 139.7 | chữ / số ngắn |
| 12 | **Ngày cập nhật**  20/05/2026 13:40 | trái | 148 | 147.4 | 147.4 | chữ / số ngắn |
| 13 | **Thao tác** | phải | fit · tối thiểu 56 | 80.7 | 80.7 | ghim phải · nút |

T02

### Thông tin checkout › Chương trình Banner & Popup

NỘI DUNG SẢN PHẨM · mở bản demo: `#module=cms-display` › tab “Chương trình Banner & Popup”

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1532 +398

Hàng / cao

4 · 57–97px

![Thông tin checkout › Chương trình Banner & Popup: độ rộng từng cột ở 1920px](shots/T02_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Tên chương trình**  Ưu đãi Combo Thể thao Hè 2026 | trái | auto | 161.1 | 151.4 | cắt 2 dòng |
| 2 | **Gói bán áp dụng**  INT-SKYSA-SMAX | trái | auto | 144.6 | 137.9 | nhiều chip (≤3 + "+N") |
| 3 | **Trang đăng ký**  Banner Hero Hè 2026; Popup Flash Sale | trái | auto | 141.2 | 130.6 | cắt 2 dòng |
| 4 | **Trang thanh toán**  Banner Thanh toán An Tâm; Popup Ưu đãi Thanh | trái | auto | 166.4 | 157 | cắt 2 dòng |
| 5 | **Trang hoàn tất đơn hàng**  Banner Cảm ơn; Banner Tải App HiFPT; Popup T | trái | auto | 215.6 | 208.6 | cắt 2 dòng |
| 6 | **Trạng thái**  Hoạt động | giữa | auto | 111.1 | 111.1 | chip / badge |
| 7 | **Người tạo**  Trần Minh Khoa | trái | 140 | 140 | 129.8 | chữ / số ngắn |
| 8 | **Ngày tạo**  23/02/2026 10:43 | trái | 148 | 148 | 136 | chữ / số ngắn |
| 9 | **Người cập nhật**  Trần Minh Khoa | trái | 140 | 140 | 135.6 | chữ / số ngắn |
| 10 | **Ngày cập nhật**  23/02/2026 10:43 | trái | 148 | 148 | 136 | chữ / số ngắn |
| 11 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · nút |

T03

### Phương thức Thanh toán

NỘI DUNG SẢN PHẨM · mở bản demo: `#module=cms-payment`

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1188 +54

Hàng / cao

8 · 57–57px

![Phương thức Thanh toán: độ rộng từng cột ở 1920px](shots/T03_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **STT**  2 | giữa | 56 | 75 +19 | 55.1 | chữ / số ngắn |
| 2 | **Tên cấu hình**  Cấu hình 1 | trái | 220 | 294.6 +75 | 207.1 | cắt 2 dòng |
| 3 | **Gói bán**  INT-GIGAINT-SKYINT-META | trái | 280 | 375 +95 | 258 | nhiều chip (≤3 + "+N") |
| 4 | **Người tạo**  Đặng Xuân Phong | trái | 140 | 187.5 +48 | 138.8 | cắt 2 dòng |
| 5 | **Ngày tạo**  16/07/2026 16:07 | trái | 148 | 198.2 +50 | 145.8 | chữ / số ngắn |
| 6 | **Người cập nhật**  tannn40 | trái | 140 | 187.5 +48 | 139.2 | cắt 2 dòng |
| 7 | **Ngày cập nhật**  23/07/2026 11:14 | trái | 148 | 198.3 +50 | 145.9 | chữ / số ngắn |
| 8 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · nút |

T04

### Quản lý Badge/Tag

NỘI DUNG SẢN PHẨM · mở bản demo: `#module=badge-tag`

Khung chứa

1614 / 1134

Bảng ở 1920

1642 +28

Bảng ở 1440

1642 +508

Hàng / cao

6 · 57–97px

![Quản lý Badge/Tag: độ rộng từng cột ở 1920px, cuộn về đầu](shots/T04_a.png)

Cuộn về đầu bảng · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

![Quản lý Badge/Tag: độ rộng từng cột ở 1920px, cuộn hết sang phải](shots/T04_b.png)

Cuộn hết sang phải (Thao tác vẫn ghim) · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Xem trước**  HOT | trái | 130 | 284 +154 | 284 | chip / badge |
| 2 | **Tên Badge/Tag**  HOT | trái | 190 | 153.4 −37 | 153.4 | cắt 2 dòng |
| 3 | **Phân loại**  Card góiCheck outMenu | trái | 240 | 168.2 −72 | 168.2 | nhiều chip (≤3 + "+N") |
| 4 | **Màu nền**  #ef4444 | trái | 150 | 121.2 −29 | 121.2 | monospace |
| 5 | **Màu chữ**  #ffffff | trái | 150 | 121.2 −29 | 121.2 | monospace |
| 6 | **Trạng thái**  Hoạt động | trái | 150 | 151 | 151 | chip / badge |
| 7 | **Người tạo**  Admin User | trái | 140 | 129.3 −11 | 129.3 | cắt 2 dòng |
| 8 | **Ngày tạo**  02/05/2026 09:10 | trái | 148 | 139.6 −8 | 139.6 | chữ / số ngắn |
| 9 | **Người cập nhật**  24092 - Nguyễn | trái | 140 | 136.3 −4 | 136.3 | cắt 2 dòng |
| 10 | **Ngày cập nhật**  20/05/2026 13:40 | trái | 148 | 139.7 −8 | 139.7 | chữ / số ngắn |
| 11 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · nút |

T05

### Quản lý URL

QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang · mở bản demo: `#module=urls`

Khung chứa

1614 / 1134

Bảng ở 1920

1676 +62

Bảng ở 1440

1676 +542

Hàng / cao

10 · 57–57px

![Quản lý URL: độ rộng từng cột ở 1920px, cuộn về đầu](shots/T05_a.png)

Cuộn về đầu bảng · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

![Quản lý URL: độ rộng từng cột ở 1920px, cuộn hết sang phải](shots/T05_b.png)

Cuộn hết sang phải (Thao tác vẫn ghim) · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **#**  2 | trái | 44 | 43.4 | 43.4 | chữ / số ngắn |
| 2 | **Slug URL**  └─dang-ky-moi-goi-internet-toc-do-cao-kem-th | trái | 230 | 217.9 −12 | 217.9 | monospace · cắt 1 dòng |
| 3 | **Loại** | trái | 130 | 128.8 | 128.8 | chip / badge |
| 4 | **Đường dẫn**  fpt.vn/chuong-trinh-uu-dai-dac-biet-danh-cho | trái | 300 | 284.2 −16 | 284.2 | monospace · cắt 1 dòng |
| 5 | **URL con** | giữa | 90 | 88.9 | 88.9 | chip / badge |
| 6 | **Đang dùng bởi**  Trang · Chương trình ưu đãi đặc biệt dành ch | trái | 250 | 247.2 −3 | 247.2 | chip / badge |
| 7 | **Người tạo**  Nguyễn Thị Thùy Linh Phương Anh | trái | 140 | 135.1 −5 | 135.1 | cắt 2 dòng |
| 8 | **Ngày tạo**  27/10/2026 09:15 | trái | 148 | 146.5 | 146.5 | chữ / số ngắn |
| 9 | **Người cập nhật**  Nguyễn Thị Thùy Linh Phương Anh | trái | 140 | 139.3 | 139.3 | cắt 2 dòng |
| 10 | **Ngày cập nhật**  27/10/2026 09:15 | trái | 148 | 146.5 | 146.5 | chữ / số ngắn |
| 11 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T06

### Quản lý Trang (Pages)

QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang · mở bản demo: `#module=pages`

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1134 vừa

Hàng / cao

10 · 57–68px

![Quản lý Trang (Pages): độ rộng từng cột ở 1920px](shots/T06_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **#**  2 | giữa | 44 | 44 | 44 | chữ / số ngắn |
| 2 | **Trang**  FPT Play detailtruyen-hinh-fpt-play/detail | trái | auto | 448 | 225.5 | monospace · cắt 2 dòng · cắt 1 dòng |
| 3 | **Tiêu đề**  FPT Play detail | trái | auto | 448 | 190.5 | cắt 2 dòng |
| 4 | **Người tạo**  Nguyễn Văn An | trái | 140 | 140 | 140 | cắt 2 dòng |
| 5 | **Ngày tạo**  05/04/2026 23:19 | trái | 148 | 148 | 148 | chữ / số ngắn |
| 6 | **Người cập nhật**  Nguyễn Văn An | trái | 140 | 140 | 140 | cắt 2 dòng |
| 7 | **Ngày cập nhật**  05/04/2026 23:19 | trái | 148 | 148 | 148 | chữ / số ngắn |
| 8 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T07

### Quản lý Sections

QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang · mở bản demo: `#module=sections`

Khung chứa

1614 / 1134

Bảng ở 1920

1646 +32

Bảng ở 1440

1646 +512

Hàng / cao

10 · 57–69px

![Quản lý Sections: độ rộng từng cột ở 1920px, cuộn về đầu](shots/T07_a.png)

Cuộn về đầu bảng · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

![Quản lý Sections: độ rộng từng cột ở 1920px, cuộn hết sang phải](shots/T07_b.png)

Cuộn hết sang phải (Thao tác vẫn ghim) · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **#**  2 | giữa | 44 | 43.2 | 43.2 | chữ / số ngắn |
| 2 | **Section**  Khối ưu đãi chiến dịch mùa hèkhoi-uu-dai-chi | trái | 260 | 241.2 −19 | 241.2 | monospace · cắt 2 dòng · cắt 1 dòng |
| 3 | **Thuộc trang**  Landing page chiến dịch khuyến mãi Internet | trái | 320 | 309.9 −10 | 309.9 | nhiều chip (≤3 + "+N") |
| 4 | **Block**  Block gói cước Internet Giga kèm Combo truyề | trái | 280 | 274.1 −6 | 274.1 | nhiều chip (≤3 + "+N") |
| 5 | **Loại**  product_list | trái | 110 | 108.8 | 108.8 | chữ / số ngắn |
| 6 | **Người tạo**  Nguyễn Thị Thùy | trái | 140 | 138.5 | 138.5 | chữ / số ngắn |
| 7 | **Ngày tạo**  02/10/2026 08:45 | trái | 148 | 146.5 | 146.5 | chữ / số ngắn |
| 8 | **Người cập nhật**  Nguyễn Thị Thùy | trái | 140 | 139.3 | 139.3 | chữ / số ngắn |
| 9 | **Ngày cập nhật**  02/10/2026 08:45 | trái | 148 | 146.5 | 146.5 | chữ / số ngắn |
| 10 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T08

### Quản lý Blocks

QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang · mở bản demo: `#module=blocks`

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1296 +162

Hàng / cao

10 · 57–69px

![Quản lý Blocks: độ rộng từng cột ở 1920px](shots/T08_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **#**  2 | trái | 44 | 44 | 44 | chữ / số ngắn |
| 2 | **Block**  Internet cá nhân trang danh mụcinternet-ca-n | trái | auto | 419.8 | 162.2 | monospace · cắt 2 dòng · cắt 1 dòng |
| 3 | **Tên section**  Các gói nổi bật | trái | 320 | 320 | 320 | nhiều chip (≤3 + "+N") |
| 4 | **Loại**  Slider · Internet | trái | auto | 156.2 | 95.8 | chữ / số ngắn |
| 5 | **Người tạo**  Trần Minh Khoa | trái | 140 | 140 | 140 | chữ / số ngắn |
| 6 | **Ngày tạo**  23/04/2026 14:31 | trái | 148 | 148 | 148 | chữ / số ngắn |
| 7 | **Người cập nhật**  Trần Minh Khoa | trái | 140 | 140 | 140 | chữ / số ngắn |
| 8 | **Ngày cập nhật**  23/04/2026 14:31 | trái | 148 | 148 | 148 | chữ / số ngắn |
| 9 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T09

### Quản lý Menu

QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang · mở bản demo: `#module=cms-menu`

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1372 +238

Hàng / cao

10 · 57–57px

![Quản lý Menu: độ rộng từng cột ở 1920px](shots/T09_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **#**  2 | trái | 44 | 50.7 +7 | 41.4 | chữ / số ngắn |
| 2 | **Tên menu**  Sản phẩm dịch vụ | trái | 280 · tối thiểu cứng | 322.5 +43 | 280 | monospace · cắt 2 dòng |
| 3 | **Loại**  Category | trái | 100 | 115.2 +15 | 97.6 | chip / badge |
| 4 | **Link URL**  /san-pham | trái | 140 | 161.3 +21 | 134.8 | monospace · cắt 1 dòng |
| 5 | **Vị trí**  Header | trái | 92 | 106 +14 | 88.1 | chip / badge |
| 6 | **Target**  \_self | giữa | 84 | 96.8 +13 | 79.4 | chữ / số ngắn |
| 7 | **Người tạo**  Trần Minh Khoa | trái | 140 | 161.3 +21 | 133.1 | chữ / số ngắn |
| 8 | **Ngày tạo**  29/01/2026 09:40 | trái | 148 | 170.5 +23 | 141.2 | chữ / số ngắn |
| 9 | **Người cập nhật**  Trần Minh Khoa | trái | 140 | 161.3 +21 | 137 | chữ / số ngắn |
| 10 | **Ngày cập nhật**  29/01/2026 09:40 | trái | 148 | 170.6 +23 | 141.3 | chữ / số ngắn |
| 11 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T10

### Landing Page (LDP)

QUẢN LÝ NỘI DUNG (CMS) › Cấu trúc Trang · mở bản demo: `#module=landing`

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1612 +478

Hàng / cao

8 · 57–76px

![Landing Page (LDP): độ rộng từng cột ở 1920px](shots/T10_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Tên Trang (Campaign)**  Khuyến mãi Internet Tháng 5Lead Gen | trái | 220 | 211.4 −9 | 211.1 | cắt 2 dòng |
| 2 | **Template**  LDP Internet | trái | 150 | 173.3 +23 | 173.3 | chip / badge |
| 3 | **Loại LDP**  LDP thường | trái | 190 | 174 −16 | 173.5 | chip / badge · cắt 2 dòng |
| 4 | **URL**  /khuyen-mai/internet-thang-5 | trái | 160 | 136.2 −24 | 135.6 | monospace · cắt 1 dòng |
| 5 | **Thời gian hiệu lực**  01/05/26 – 31/05/26 | trái | 150 | 160.5 +11 | 160.5 | chữ / số ngắn |
| 6 | **Trạng thái**  Đang chạy | trái | 110 | 112.5 +3 | 112.5 | chip / badge |
| 7 | **Người tạo**  Hà Linh | trái | 140 | 130.3 −10 | 130 | cắt 2 dòng |
| 8 | **Ngày tạo**  28/04/26 | trái | 148 | 135.4 −13 | 135.1 | chữ / số ngắn |
| 9 | **Người cập nhật**  Hà Linh | trái | 140 | 138.6 | 138.6 | cắt 2 dòng |
| 10 | **Ngày cập nhật**  18/05/26 | trái | 148 | 143.8 −4 | 143.7 | chữ / số ngắn |
| 11 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T11

### Quản lý Banner

QUẢN LÝ NỘI DUNG (CMS) › Media & Quảng bá · mở bản demo: `#module=banner`

Khung chứa

1614 / 1134

Bảng ở 1920

1640 +26

Bảng ở 1440

1640 +506

Hàng / cao

8 · 66–66px

![Quản lý Banner: độ rộng từng cột ở 1920px, cuộn về đầu](shots/T11_a.png)

Cuộn về đầu bảng · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

![Quản lý Banner: độ rộng từng cột ở 1920px, cuộn hết sang phải](shots/T11_b.png)

Cuộn hết sang phải (Thao tác vẫn ghim) · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **STT**  2 | giữa | 56 | 55.2 | 55.2 | chữ / số ngắn |
| 2 | **Tên Banner**  Banner Hero Trang Chủ Q3Trang thường | trái | 240 | 228.7 −11 | 228.7 | cắt 2 dòng |
| 3 | **Trang áp dụng**  Trang chủ | trái | 170 | 165.5 −4 | 165.5 | chip / badge |
| 4 | **Link URL**  /khuyen-mai-quy-3 | trái | 190 | 183 −7 | 183 | monospace · cắt 1 dòng |
| 5 | **Thời gian**  01/08/2026 – 31/08/2026 | trái | 170 | 161 −9 | 161 | cắt 2 dòng |
| 6 | **Thứ tự**  1 | giữa | 72 | 71.9 | 71.9 | chữ / số ngắn |
| 7 | **Trạng thái**  Hoạt động | trái | 110 | 111.1 | 111.1 | chip / badge |
| 8 | **Người tạo**  Trần Minh Khoa | trái | 140 | 138.3 −2 | 138.3 | chữ / số ngắn |
| 9 | **Ngày tạo**  20/07/2026 | trái | 148 | 142.1 −6 | 142.1 | chữ / số ngắn |
| 10 | **Người cập nhật**  Trần Minh Khoa | trái | 140 | 139.3 | 139.3 | chữ / số ngắn |
| 11 | **Ngày cập nhật**  20/07/2026 | trái | 148 | 145.9 −2 | 145.9 | chữ / số ngắn |
| 12 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T12

### Quản lý Popup

QUẢN LÝ NỘI DUNG (CMS) › Media & Quảng bá · mở bản demo: `#module=cms-popup`

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1356 +222

Hàng / cao

9 · 57–71px

![Quản lý Popup: độ rộng từng cột ở 1920px](shots/T12_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **#**  2 | giữa | 44 | 51.3 +7 | 42.4 | chữ / số ngắn |
| 2 | **Tên Popup**  Flash Sale T5 | trái | 200 | 233.2 +33 | 185.8 | cắt 2 dòng |
| 3 | **Trang áp dụng**  Trang chủ | trái | 190 | 221.6 +32 | 182.6 | nhiều chip (≤3 + "+N") · cắt 2 dòng |
| 4 | **Thời gian**  15/05/2026 – 20/05/2026 | trái | 170 | 198.2 +28 | 159.1 | cắt 2 dòng |
| 5 | **Trạng thái**  Đang chạy | trái | 120 | 139.9 +20 | 119 | chip / badge |
| 6 | **Người tạo**  Trần Minh Khoa | trái | 140 | 163.3 +23 | 138 | chữ / số ngắn |
| 7 | **Ngày tạo**  23/02/2026 10:43 | trái | 148 | 172.6 +25 | 146 | chữ / số ngắn |
| 8 | **Người cập nhật**  Trần Minh Khoa | trái | 140 | 163.3 +23 | 139.1 | chữ / số ngắn |
| 9 | **Ngày cập nhật**  23/02/2026 10:43 | trái | 148 | 172.7 +25 | 146 | chữ / số ngắn |
| 10 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T13

### Quản lý Quảng cáo › Danh sách quảng cáo

QUẢN LÝ NỘI DUNG (CMS) › Media & Quảng bá · mở bản demo: `#module=ads` › tab “Danh sách quảng cáo”

Khung chứa

1614 / 1134

Bảng ở 1920

1686 +72

Bảng ở 1440

1686 +552

Hàng / cao

6 · 57–57px

![Quản lý Quảng cáo › Danh sách quảng cáo: độ rộng từng cột ở 1920px, cuộn về đầu](shots/T13_a.png)

Cuộn về đầu bảng · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

![Quản lý Quảng cáo › Danh sách quảng cáo: độ rộng từng cột ở 1920px, cuộn hết sang phải](shots/T13_b.png)

Cuộn hết sang phải (Thao tác vẫn ghim) · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **#**  2 | giữa | 44 | 39.3 −5 | 39.3 | chữ / số ngắn |
| 2 | **Tiêu đề**  Combo Internet V.VIP chỉ từ 220K: Xem Ngoại | trái | 320 | 227.7 −92 | 227.7 | cắt 2 dòng |
| 3 | **Khung quảng cáo**  Combo Internet Ngoại Hạng Anh | trái | 170 | 324 +154 | 324 | chip / badge |
| 4 | **URL**  https://fpt.vn/shop/internet/register/combo- | trái | 200 | 139.9 −60 | 139.9 | monospace · cắt 1 dòng |
| 5 | **Thời gian quảng cáo**  Từ11/08/2026 00:00Đến31/12/2026 23:59 | trái | 190 | 182.4 −8 | 182.4 | chữ / số ngắn |
| 6 | **Trạng thái**  Đang chạy | trái | 130 | 123 −7 | 123 | chip / badge |
| 7 | **Người tạo**  Admin User | trái | 140 | 130.9 −9 | 130.9 | cắt 2 dòng |
| 8 | **Ngày tạo**  11/08/2026 09:15 | trái | 148 | 142.1 −6 | 142.1 | chữ / số ngắn |
| 9 | **Người cập nhật**  Nguyễn Thị Thùy | trái | 140 | 137.5 −2 | 137.5 | cắt 2 dòng |
| 10 | **Ngày cập nhật**  25/08/2026 14:30 | trái | 148 | 141.2 −7 | 141.2 | chữ / số ngắn |
| 11 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T14

### Quản lý Quảng cáo › Khung quảng cáo

QUẢN LÝ NỘI DUNG (CMS) › Media & Quảng bá · mở bản demo: `#module=ads` › tab “Khung quảng cáo”

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1292 +158

Hàng / cao

5 · 57–57px

![Quản lý Quảng cáo › Khung quảng cáo: độ rộng từng cột ở 1920px](shots/T14_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Tên khung quảng cáo**  Combo Internet Ngoại Hạng Anh | trái | 220 | 267.2 +47 | 211.9 | cắt 2 dòng |
| 2 | **Vị trí**  Trên header | trái | 200 | 242.9 +43 | 174.5 | chip / badge |
| 3 | **Số quảng cáo**  2 | giữa | 110 | 148.6 +39 | 122.3 | chip / badge |
| 4 | **Trạng thái**  Hoạt động | trái | 130 | 157.9 +28 | 126.2 | chip / badge |
| 5 | **Người tạo**  Admin User | trái | 140 | 170 +30 | 130.8 | cắt 2 dòng |
| 6 | **Ngày tạo**  01/06/2026 09:00 | trái | 148 | 179.7 +32 | 144.6 | chữ / số ngắn |
| 7 | **Người cập nhật**  Nguyễn Thị Thùy | trái | 140 | 170 +30 | 138.7 | cắt 2 dòng |
| 8 | **Ngày cập nhật**  12/08/2026 15:20 | trái | 148 | 179.8 +32 | 144.9 | chữ / số ngắn |
| 9 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T15

### Quản lý Tin tức › Danh sách Bài viết

QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung · mở bản demo: `#module=news` › tab “Danh sách Bài viết”

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1482 +348

Hàng / cao

7 · 69–69px

![Quản lý Tin tức › Danh sách Bài viết: độ rộng từng cột ở 1920px](shots/T15_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **(không tiêu đề)** | giữa | 40 | 44 +4 | 44 | switch / checkbox |
| 2 | **Ảnh** | trái | 56 | 68 +12 | 68 | chữ / số ngắn |
| 3 | **Tiêu đề & Slug**  Lắp đặt mạng FPT khuyến mãi hè 2026 cực sốc/ | trái | 220 | 207 −13 | 126.5 | monospace · cắt 2 dòng · cắt 1 dòng |
| 4 | **Nổi bật** | giữa | 64 | 75 +11 | 75 | switch / checkbox |
| 5 | **Kênh**  FPT Telecom | trái | 96 | 115.8 +20 | 115.8 | chip / badge |
| 6 | **Chuyên mục**  Tin khuyến mãi | trái | 110 | 128.4 +18 | 128.4 | chip / badge |
| 7 | **Ngày đăng**  22/05/2026 | trái | 90 | 103.4 +13 | 103.4 | chữ / số ngắn |
| 8 | **Lượt xem**  342 | phải | 78 | 104 +26 | 104 | chữ / số ngắn |
| 9 | **Trạng thái**  Đã đăng | trái | 96 | 102.8 +7 | 102.8 | chip / badge |
| 10 | **Người tạo**  Admin | trái | 140 | 137 −3 | 118.2 | cắt 2 dòng |
| 11 | **Ngày tạo**  17/05/2026 00:00 | trái | 148 | 146.1 −2 | 134.6 | chữ / số ngắn |
| 12 | **Người cập nhật**  Nguyễn Thị Thùy | trái | 140 | 139.2 | 134 | chữ / số ngắn |
| 13 | **Ngày cập nhật**  22/05/2026 | trái | 148 | 145.4 −3 | 129.3 | chữ / số ngắn |
| 14 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T16

### Quản lý Tin tức › Chuyên mục

QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung · mở bản demo: `#module=news` › tab “Chuyên mục”

Khung chứa

1614 / 1134

Bảng ở 1920

1650 +36

Bảng ở 1440

1650 +516

Hàng / cao

10 · 57–57px

![Quản lý Tin tức › Chuyên mục: độ rộng từng cột ở 1920px, cuộn về đầu](shots/T16_a.png)

Cuộn về đầu bảng · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

![Quản lý Tin tức › Chuyên mục: độ rộng từng cột ở 1920px, cuộn hết sang phải](shots/T16_b.png)

Cuộn hết sang phải (Thao tác vẫn ghim) · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **#**  2 | trái | 44 | 42.8 | 42.8 | chữ / số ngắn |
| 2 | **Tên chuyên mục**  Tin khuyến mãi | trái | 220 | 202.8 −17 | 202.8 | cắt 2 dòng |
| 3 | **Slug**  tin-khuyen-mai | trái | 140 | 129.6 −10 | 129.6 | monospace · cắt 1 dòng |
| 4 | **Chuyên mục cha**  — | trái | 150 | 148.3 −2 | 148.3 | chữ / số ngắn |
| 5 | **Kiểu giao diện**  grid | trái | 120 | 121.3 | 121.3 | chip / badge |
| 6 | **Cấp**  1 | giữa | 64 | 61.1 −3 | 61.1 | chữ / số ngắn |
| 7 | **Thứ tự**  1 | giữa | 80 | 78.2 −2 | 78.2 | chữ / số ngắn |
| 8 | **Số bài**  8 | giữa | 80 | 84.7 +5 | 84.7 | chip / badge |
| 9 | **Tình trạng**  Hoạt động | trái | 120 | 118.1 −2 | 118.1 | chip / badge |
| 10 | **Người tạo**  Trần Minh Khoa | trái | 140 | 136.8 −3 | 136.8 | chữ / số ngắn |
| 11 | **Ngày tạo**  23/02/2026 10:43 | trái | 148 | 144.8 −3 | 144.8 | chữ / số ngắn |
| 12 | **Người cập nhật**  Trần Minh Khoa | trái | 140 | 138.6 | 138.6 | chữ / số ngắn |
| 13 | **Ngày cập nhật**  23/02/2026 10:43 | trái | 148 | 144.9 −3 | 144.9 | chữ / số ngắn |
| 14 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T17

### Quản lý Tin tức › Quản lý Tags

QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung · mở bản demo: `#module=news` › tab “Quản lý Tags”

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1232 +98

Hàng / cao

5 · 57–57px

![Quản lý Tin tức › Quản lý Tags: độ rộng từng cột ở 1920px](shots/T17_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Tên Tag**  #internet | trái | auto | 361.2 | 172 | cắt 2 dòng |
| 2 | **Slug**  internet | trái | auto | 361.1 | 168.2 | monospace · cắt 1 dòng |
| 3 | **Số bài dùng**  2 | giữa | auto | 106.6 | 106.6 | chip / badge |
| 4 | **Trạng thái**  Hoạt động | trái | auto | 111.1 | 111.1 | chip / badge |
| 5 | **Người tạo**  Trần Minh Khoa | trái | 140 | 140 | 140 | chữ / số ngắn |
| 6 | **Ngày tạo**  23/02/2026 10:43 | trái | 148 | 148 | 148 | chữ / số ngắn |
| 7 | **Người cập nhật**  Trần Minh Khoa | trái | 140 | 140 | 140 | chữ / số ngắn |
| 8 | **Ngày cập nhật**  23/02/2026 10:43 | trái | 148 | 148 | 148 | chữ / số ngắn |
| 9 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T18

### Quản lý Tin tức › Cấu hình Thông tin hay

QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung · mở bản demo: `#module=news` › tab “Cấu hình Thông tin hay”

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1134 vừa

Hàng / cao

3 · 57–57px

![Quản lý Tin tức › Cấu hình Thông tin hay: độ rộng từng cột ở 1920px](shots/T18_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Tag**  #camera | trái | auto | 246.6 | 122.9 | chữ / số ngắn |
| 2 | **SKUs liên kết**  CAM-IQ3CAM-IQ4S | trái | auto | 710.7 | 354.4 | nhiều chip (≤3 + "+N") |
| 3 | **Người tạo**  Nguyễn Thị Thùy | trái | 140 | 140 | 140 | chữ / số ngắn |
| 4 | **Ngày tạo**  21/02/2026 14:59 | trái | 148 | 148 | 148 | chữ / số ngắn |
| 5 | **Người cập nhật**  Nguyễn Thị Thùy | trái | 140 | 140 | 140 | chữ / số ngắn |
| 6 | **Ngày cập nhật**  21/02/2026 14:59 | trái | 148 | 148 | 148 | chữ / số ngắn |
| 7 | **Thao tác** | phải | fit · tối thiểu 56 | 80.7 | 80.7 | ghim phải · nút |

T19

### Quản lý FAQ › Danh sách Câu hỏi (FAQ)

QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung · mở bản demo: `#module=faq` › tab “Danh sách Câu hỏi (FAQ)”

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1242 +108

Hàng / cao

10 · 64–80px

![Quản lý FAQ › Danh sách Câu hỏi (FAQ): độ rộng từng cột ở 1920px](shots/T19_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Câu hỏi**  Làm thế nào để thanh toán cước trực tuyến?FP | trái | 340 | 417.7 +78 | 275.4 | cắt 2 dòng |
| 2 | **Danh mục**  Thanh toán cước | trái | 150 | 205.2 +55 | 167.1 | chip / badge |
| 3 | **Trạng thái**  Hoạt động | trái | 120 | 185.5 +66 | 151 | chip / badge |
| 4 | **Người tạo**  Nguyễn Văn An | trái | 140 | 172 +32 | 133.9 | cắt 2 dòng |
| 5 | **Ngày tạo**  14/01/2026 | trái | 148 | 181.8 +34 | 135 | chữ / số ngắn |
| 6 | **Người cập nhật**  Trần Thị Bích | trái | 140 | 172 +32 | 138.4 | cắt 2 dòng |
| 7 | **Ngày cập nhật**  20/03/2026 | trái | 148 | 181.9 +34 | 143.2 | chữ / số ngắn |
| 8 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

T20

### Quản lý FAQ › Danh mục (Categories)

QUẢN LÝ NỘI DUNG (CMS) › Bài viết & Nội dung · mở bản demo: `#module=faq` › tab “Danh mục (Categories)”

Khung chứa

1614 / 1134

Bảng ở 1920

1614 vừa

Bảng ở 1440

1222 +88

Hàng / cao

5 · 57–57px

![Quản lý FAQ › Danh mục (Categories): độ rộng từng cột ở 1920px](shots/T20_a.png)

Toàn bộ bảng, vừa khung · số đỏ = độ rộng cột đo ở 1920px · hàng đầu là hàng dữ liệu cực đoan

| # | Cột | Căn lề | Khai báo (px) | Đo ở 1920 | Đo ở 1440 | Nội dung ô trong bản demo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | **Tên danh mục**  Thanh toán cước | trái | 260 | 338 +78 | 238.9 | cắt 2 dòng |
| 2 | **Ngôn ngữ**  Tiếng Việt | trái | 110 | 143 +33 | 107.4 | chữ / số ngắn |
| 3 | **Số câu hỏi**  4 | giữa | 100 | 130 +30 | 99.7 | chip / badge |
| 4 | **Trạng thái**  Hoạt động | trái | 120 | 156 +36 | 118.6 | chip / badge |
| 5 | **Người tạo**  Admin User | trái | 140 | 182 +42 | 135.9 | cắt 2 dòng |
| 6 | **Ngày tạo**  01/01/2026 | trái | 148 | 192.4 +44 | 139.4 | chữ / số ngắn |
| 7 | **Người cập nhật**  Nguyễn Văn An | trái | 140 | 182 +42 | 139 | cắt 2 dòng |
| 8 | **Ngày cập nhật**  18/05/2026 | trái | 148 | 192.5 +45 | 145 | chữ / số ngắn |
| 9 | **Thao tác** | phải | fit · tối thiểu 56 | 98 | 98 | ghim phải · switch / checkbox · nút |

## 10. Nghiệm thu

- Khung bảng ở 1920px rộng 1614px, ở 1440px rộng 1134px.
- Độ rộng từng cột khớp cột "Đo ở 1920" ở mục 9. Cột có khai báo px: sai số ≤ 2px. Cột auto: sai số ≤ 8% (phụ thuộc dữ liệu). (Ngưỡng này là đề xuất.)
- Bảng nào ở mục 8 đánh dấu "cuộn ngang" thì phải cuộn ngang đúng như vậy; bảng "vừa khung" thì không xuất hiện thanh cuộn ngang.
- Khi cuộn ngang, cột Thao tác vẫn ghim sát mép phải của khung, vạch 1px luôn hiện.
- Header "THAO TÁC" căn phải; nút cuối cách mép phải ô 8px; hàng không có switch vẫn thẳng cột icon.
- Hàng cực đoan đầu bảng cao tối đa khoảng 3 dòng chữ (đo ở bản demo: ≤ 125px), bảng không rộng thêm.
- Rê chuột vào chỗ bị cắt chữ: tooltip toàn văn hiện sau ≤ 0,2 giây (không phải tooltip mặc định của trình duyệt, vốn đợi \~1 giây); chỗ không bị cắt thì không hiện tooltip.
- Không ô nào hiện hai chip "+N" cạnh nhau.
- Bấm switch trong Thao tác: đổi trạng thái + hiện thông báo, **không** mở drawer chi tiết. Bấm hàng: mở drawer. Bấm icon Sửa: mở trang chỉnh sửa.

#### In độ rộng cột ngay trong trình duyệt

```
[...document.querySelectorAll('table')].forEach((t, i) => console.table(
  [...t.querySelectorAll('thead th')].map(th => ({
    cot: th.textContent.trim(),
    rong: Math.round(th.getBoundingClientRect().width * 10) / 10
  }))
));
```

## 11. Hiện trạng cần biết

- **1440px:** 18/20 bảng cuộn ngang vì min-width bảng (Σ khai báo) lớn hơn khung 1134px. Chỉ Quản lý Trang và Tin tức › Thông tin hay vừa khung. Bản demo hiện chưa có quy tắc thu gọn riêng cho màn nhỏ; số đo ở 1440 là hành vi hiện tại, chưa phải quyết định thiết kế.
- **Màn MacBook 14 inch (≈1502px):** mới chỉ đo bảng Quản lý Menu ở khổ này (bảng 1372px, khung 1196px, cuộn ngang 176px, Tên menu 280px). Các bảng khác chưa đo ở 1502; vì khung hẹp hơn 1614px của 1920 nên nhiều khả năng cũng cuộn ngang, chưa kiểm chứng.
- **Hai bảng cuộn ngang có cột đo lệch nhiều so với khai báo** (từ 60px trở lên): Badge/Tag (Xem trước 130 → 284, Phân loại 240 → 168) và Quản lý Quảng cáo › Danh sách (Tiêu đề 320 → 228, Khung quảng cáo 170 → 324, URL 200 → 140). Khi dựng, lấy số đo làm chuẩn; nguyên nhân chưa được điều tra.
- **Bảng vừa khung nhận phần thừa:** khi Σ khai báo nhỏ hơn khung, mọi cột (kể cả bộ 4 cột kiểm toán) được giãn thêm, ví dụ Thanh toán ở 1920: Người tạo 140 → 187.5.
- **Dữ liệu demo cố định.** Số đo của cột auto thay đổi theo nội dung; hai cột nói trên là ví dụ rõ nhất.
- **Chưa có trong bản demo:** ca Thao tác 3 icon, bảng hand-roll ngoài `this.tbl()` phải tự áp chuẩn Thao tác (sticky, fit, width 56, căn phải, header "Thao tác").
- **Ngoài phạm vi đợt này:** Quản lý hệ thống (Người dùng, Phân quyền), Báo cáo bán hàng, Báo cáo đăng ký Online, Dashboards.
