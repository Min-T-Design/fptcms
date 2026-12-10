CMS Admin · Bảng dữ liệu · §9

# Chuẩn cột Thao tác

Mọi bảng trong CMS giờ dùng cùng một cột ghim phải: tiêu đề "Thao tác" luôn hiện, căn phải, nút Bật/Tắt gộp ngay trong cột, và độ rộng tự co theo số thao tác. Trang này ghi lại từng thay đổi theo dạng trước và sau, kèm các quy tắc dev phải giữ khi thêm hoặc sửa bảng.

**Ngày chốt:** 28/10/2026 **Phạm vi:** 16 module, 27 bảng và tab đã đo **Nguồn quy tắc:** `CLAUDE.md` §9

[Tóm tắt](#tom-tat) [Trước và sau](#truoc-sau) [Theo module](#theo-module) [Quy tắc](#quy-tac) [Checklist QA](#qa)

## Tóm tắt

### Bật/Tắt gộp vào Thao tác

Bảng có switch và icon trước đây tốn hai cột ghim. Nay là một cột: 136px → 98px (giảm 28%).

### Cùng tên, cùng căn lề

Tiêu đề "Thao tác" luôn hiện và căn phải ở cả 16 module. Trước đây cột này không có chữ tiêu đề ở bảng nào.

### Độ rộng theo số thao tác

1 icon 81px, 2 icon 98px, 3 icon 140px. Không còn bảng nào tự phình cột ra 110–114px.

### Chức năng giữ nguyên

Switch, icon Sửa/Xóa/Nhân bản, khóa quyền, tooltip và click hàng mở drawer đều chạy như cũ.

## Trước và sau

Ba trường hợp đại diện cho ba kiểu bảng. Ảnh chụp cùng màn hình rộng 1680px, cùng dữ liệu, căn theo mép phải của bảng. Ảnh "Trước" được dựng lại từ mã cũ của `stickyCols` và `DS.Table`.

### Bảng có switch và 1 icon (Banner, Popup, Pages, FAQ…)

Trước: hai cột ghim, "Bật/Tắt" 76px và một cột Thao tác 60px không có tiêu đề. Sau: một cột 98px, switch đứng trái icon, tiêu đề căn phải.

![Quản lý Banner trước khi sửa: cột Bật/Tắt riêng và cột Thao tác không có tiêu đề bên phải](shots/actions-1-before.png)

Trước 136px gồm 2 cột: Bật/Tắt 76 + Thao tác 60. Cột Thao tác không có chữ tiêu đề.

![Quản lý Banner sau khi sửa: một cột Thao tác chứa switch và icon Sửa](shots/actions-1-after.png)

Sau 98px một cột. Hàng không có switch hiện "—" nhưng icon Sửa vẫn thẳng cột với các hàng khác.

### Bảng có 2 icon (Thanh toán, Checkout, Badge/Tag)

Trước: độ rộng mỗi bảng một kiểu, riêng Thanh toán bị trình duyệt chia thêm chỗ trống nên phình tới 114px. Sau: đúng 98px ở mọi bảng.

![Phương thức thanh toán trước khi sửa: cột Thao tác rộng, không có tiêu đề](shots/actions-2-before.png)

Trước 114px, không có tiêu đề. Checkout, Badge/Tag và Người dùng là 102px.

![Phương thức thanh toán sau khi sửa: cột Thao tác gọn, có tiêu đề căn phải](shots/actions-2-after.png)

Sau 98px, tiêu đề "THAO TÁC" và icon Xóa cùng cách mép phải 8px.

### Bảng chỉ có 1 icon (Nội dung sản phẩm, Tag mapping)

Đây là trường hợp duy nhất rộng hơn trước, vì tiêu đề "Thao tác" nay luôn hiện. Chữ tiêu đề dài khoảng 65px nên cột không thể hẹp hơn 81px.

![Nội dung sản phẩm trước khi sửa: cột Thao tác hẹp, không có tiêu đề](shots/actions-3-before.png)

Trước 60px, không có tiêu đề.

![Nội dung sản phẩm sau khi sửa: cột Thao tác có tiêu đề, icon căn phải](shots/actions-3-after.png)

Sau 81px, có tiêu đề căn phải, icon thẳng mép phải với tiêu đề.

## Đối chiếu theo module

Độ rộng đo bằng trình duyệt thật ở màn hình 1680px: tổng bề rộng các cột ghim phải. Thanh màu cam là sau, thanh nhạt là trước.

| Module | Thao tác | Cột ghim trước | Cột ghim sau |
| --- | --- | --- | --- |
| Nội dung sản phẩm Danh sách sản phẩm | 1 icon | 60px · không tiêu đề | 81px · có tiêu đề |
| Thông tin checkout 7 tab chương trình | 2 icon · Sửa, Xóa | 102px | 98px |
| Phương thức thanh toán | 2 icon · Sửa, Xóa | 114px · bị chia chỗ trống | 98px |
| Quản lý Badge/Tag | 2 icon · Sửa, Xóa | 102px | 98px |
| Người dùng Module hệ thống, cùng chuẩn | 2 icon · Khóa, Sửa | 102px | 98px |
| Quản lý URL, Pages, Sections, Blocks, Menu, Landing Page 6 module | Switch + 1 icon | 136px · 2 cột | 98px · 1 cột |
| Quản lý Banner, Popup, Quảng cáo Quảng cáo gồm 2 tab | Switch + 1 icon | 136px · 2 cột | 98px · 1 cột |
| Quản lý Tin tức 3 tab có switch: Bài viết, Chuyên mục, Tags | Switch + 1 icon | 136px · 2 cột | 98px · 1 cột |
| Quản lý Tin tức Tab cấu hình Tag mapping, không có switch | 1 icon | 60px · không tiêu đề | 81px · có tiêu đề |
| Quản lý FAQ Câu hỏi và Danh mục FAQ | Switch + 1 icon | 136–144px · 2 cột | 98px · 1 cột |

Ca 3 icon (140px) và switch + 2 icon (140px) chưa có module thật, đã kiểm bằng một bản copy tạm có thêm icon giả. Module Duyệt LDP (đang ẩn khỏi menu) có nút chữ "Duyệt" nên cột nở tới khoảng 113px để không cắt chữ.

## Quy tắc bắt buộc

Mã quy tắc (R1, R2…) dùng để nhắc trong code review và checklist bên dưới. Các quy tắc này đã được ghi vào `CLAUDE.md` §9, nên trợ lý AI và dev cùng đọc một nguồn.

R1

### Dựng bảng qua `this.tbl()` hoặc `this.zoomableTbl()`

Chuẩn cột Thao tác được áp tập trung trong `this.stickyCols()`, và hai hàm này gọi nó. Bảng đi đường khác sẽ không có chuẩn.

**Làm** Khai báo `columns` rồi gọi `this.tbl(columns, data, 'id', onRowClick)`.

**Không** Gọi thẳng `DS.Table` hoặc tự vẽ cột "frozen" riêng cho từng module.

R2

### Cột hành động luôn là `key: 'act'` và nằm cuối mảng

Chỉ khai báo `key` và `render`. `stickyCols` ghi đè **mọi** `width`, `align`, `header` khai báo trên cột này, nên có viết cũng không có tác dụng.

**Làm** `{ key: 'act', render: (_, r) => this.rowActions([...]) }`

**Không** Đặt tên khóa khác (`actions`, `op`…) hoặc đặt `act` giữa bảng.

R3

### Bật/Tắt khai báo là cột riêng, để hệ thống tự gộp vào Thao tác

Dùng `key: 'active'` hoặc `key: 'visible'` với `DS.Switch` như cũ. Khi bảng có cả cột này lẫn `act`, `stickyCols` bỏ cột toggle ra khỏi mảng và gọi cả hai hàm `render` bên trong một ô. Vị trí khai báo cột toggle tuỳ ý.

**Làm** Giữ nguyên logic switch (controlled, `disabled`, khóa quyền, toast) trong `render` của cột `active`.

**Không** Nhét Switch vào `render` của `act`, hoặc tạo lại cột "Bật/Tắt" ghim riêng.

R4

### Căn phải cả tiêu đề lẫn nội dung, padding 8px

Chữ "THAO TÁC" và nút cuối cùng cùng cách mép phải ô đúng 8px, kể cả bảng chỉ có 1 icon. Cụm `[Switch][icon…]` cũng căn phải.

**Làm** Mọi ô tự vẽ trong `act` (icon khóa, nút chữ) dùng `justifyContent: 'flex-end'`.

**Không** Dùng `flex-start` hay `center` trong ô Thao tác, và đừng tự thêm padding riêng.

R5

### Tiêu đề luôn là "Thao tác" và luôn hiện

Không dùng "Thao tác nhanh" (in hoa dài khoảng 115px, làm cột rộng hơn nội dung) và không ẩn tiêu đề bằng nhãn chỉ dành cho trình đọc màn hình như trước.

R6

### Không chốt độ rộng cho cột Thao tác, để nó tự co

Cột dùng cờ `fit` của `DS.Table`: `width: 1%` cộng `nowrap`, nên chỉ rộng bằng nội dung. Độ rộng chuẩn tính từ icon `sm` 40px, khoảng cách 2px và padding 8px mỗi bên.

**Làm** Tin vào các mốc: 1 icon 81px (do chữ tiêu đề), 2 icon 98px, 3 icon 140px, switch + 1 icon 98px, switch + 2 icon 140px.

**Không** Đặt `width` hoặc `max-width` cố định cho `act`. Đã thử, trình duyệt vẫn chia thêm chỗ trống và cột phình ra.

Mức đã kiểm là 3 icon. Cần nhiều hơn thì hỏi lại bên thiết kế trước khi làm.

R7

### Thao tác dòng làm bằng `this.rowActions([...])`

Mỗi mục có `icon`, `label` (bắt buộc, dùng làm `aria-label`) và `onClick`. Hàm này đã gọi `stopPropagation` nên bấm icon không mở drawer. Hành động xóa phải qua `this.confirm(…, true)` (cờ `danger`, §17).

**Làm** Dùng icon từ bộ `*-line` của design system, kích thước `sm` có sẵn.

**Không** Tự vẽ `button` trong ô, hoặc xóa thẳng không hỏi lại.

R8

### Switch trong bảng: cỡ `sm`, chặn nổi bọt, giữ chỗ khi hàng không áp dụng

Bọc `DS.Switch` trong `div` có `onClick: e => e.stopPropagation()`. Hàng không có switch thì trả `null` hoặc "—", đừng bỏ ô: ô switch có chiều rộng tối thiểu 36px để icon vẫn thẳng cột.

R9

### Giữ nguyên luồng thao tác của dự án

Bấm hàng mở drawer chỉ đọc. Icon Sửa đưa sang trang soạn thảo toàn trang. Không đưa form sửa vào drawer, modal hay popover (§1 đến §5).

R10

### Ghim bằng vạch 1px, không dùng bóng đổ

Cạnh trái cột ghim là vạch `var(--color-border)` 1px luôn hiện, vẽ bằng `.fpt-table-sticky-col::before`. `box-shadow` đã thử hai lần và hỏng: không vẽ khi bảng dùng `border-collapse: collapse`, và bị đứt nét ở từng hàng.

R11

### Bảng tự dựng (không qua `tbl()`) phải tự áp đủ chuẩn

Truyền cho cột hành động: `sticky: true`, `fit: true`, `width: 56`, `align: 'right'`, `header: 'Thao tác'`. Truyền `overflow: 'visible'` vào `style` của `DS.Table` và gắn `onScroll` cho khung cuộn ngang, nếu không ghim phải sẽ hỏng.

## Checklist QA

Chạy cho từng bảng khi làm mới hoặc sửa. Ô đã tích chỉ lưu trên trình duyệt này. Đã tích 0/12.

- [ ] Tiêu đề cột là "Thao tác", hiện rõ và căn phải. R4, R5
- [ ] Nút cuối cùng và chữ tiêu đề cùng cách mép phải ô 8px. R4
- [ ] Độ rộng đúng mốc: 1 icon 81px, 2 icon hoặc switch + 1 icon 98px, 3 icon hoặc switch + 2 icon 140px. Không tự phình khi bảng ít cột. R6
- [ ] Không còn cột "Bật/Tắt" riêng. Switch nằm trái icon trong ô Thao tác. R3
- [ ] Hàng không có switch (hiện "—") vẫn giữ icon thẳng cột với các hàng khác. R8
- [ ] Bấm switch đổi trạng thái, hiện toast, và không mở drawer. R8, R9
- [ ] Bấm icon Sửa mở trang soạn thảo toàn trang. Bấm icon Xóa hiện hộp xác nhận kiểu danger. R7, R9
- [ ] Bấm vào hàng mở drawer chỉ đọc, giữ nguyên bộ lọc, sắp xếp và trang đang xem. R9
- [ ] Cuộn ngang bảng: cột Thao tác vẫn ghim phải, có vạch 1px bên trái, không có bóng đổ. R10
- [ ] Hàng demo cực đoan (chữ dài, chuỗi liền, nhiều chip) không làm cột Thao tác đổi độ rộng. §19
- [ ] Vai trò chỉ xem (`&role=Viewer`): icon khóa hiện đúng, không sửa được. Quản lý URL
- [ ] Giao diện tối: tiêu đề, icon và switch vẫn đọc được. Design system

Số đo lấy bằng Chrome headless ở màn hình 1680px, tab đầu của mỗi module. Quy tắc đầy đủ nằm ở CLAUDE.md §9 của dự án FPT CMS Admin.
