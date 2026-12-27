# PlayGround

<!-- omgithub:readme:start -->
## 🚀 Build, play, and remix with OMGithub

**Created using [OMGithub.com](https://go.ondev.store/).**

[![OMGithub](https://img.shields.io/badge/OMGithub-Open%20project-orange?style=for-the-badge)](https://go.ondev.store/huynhthihoanganh0017-cmd/PlayGround)
[![GitHub](https://img.shields.io/badge/GitHub-Source-181717?logo=github&style=for-the-badge)](https://github.com/huynhthihoanganh0017-cmd/PlayGround)

- 🎮 [Open the project](https://go.ondev.store/huynhthihoanganh0017-cmd/PlayGround).
- ✨ [Remix this project](https://go.ondev.store/huynhthihoanganh0017-cmd/PlayGround?remix=1).
- 💻 [Explore the source](https://github.com/huynhthihoanganh0017-cmd/PlayGround).
- 🛠️ [Check build runs](https://github.com/huynhthihoanganh0017-cmd/PlayGround/actions).
- 🐛 [Report an issue](https://github.com/huynhthihoanganh0017-cmd/PlayGround/issues).
- 👤 [Explore the creator's projects](https://go.ondev.store/huynhthihoanganh0017-cmd).
- 🌍 [Create with OMGithub](https://go.ondev.store/).
<!-- omgithub:readme:end -->

## The Soul Of Karma — Map 01 · Tầng 3: Nhà mình

Bản dựng 3D góc nhìn thứ nhất, chơi trực tiếp trong trình duyệt, không cần bước build. Three.js được đóng gói sẵn trong `vendor/`.

### Chơi ngay

Mở trực tiếp `index.html` (bản đóng gói `app.bundle.js` chạy được cả khi mở tệp từ ổ đĩa), hoặc chạy máy chủ tĩnh:

```bash
./start.sh   # máy chủ tĩnh tại http://localhost:3000
```

Trang có sẵn màn hình báo lỗi thân thiện kèm nút **Tải lại** nếu trình duyệt chưa bật WebGL hoặc tệp game không tải được. Nếu bản xem trước còn hiển thị phiên bản cũ, hãy tải lại trang (Ctrl/Cmd + Shift + R); các tệp JS/CSS đều có tham số phiên bản chống cache.

### Cập nhật bản đóng gói

Mã nguồn chính nằm trong các tệp module (`game.js`, `world.js`, `apartment.js`, `hallway.js`, `lowerfloors.js`, `exterior.js`, `furniture.js`, `textures.js`, `minimap.js`). Sau khi sửa mã nguồn, dựng lại `app.bundle.js`:

```bash
esbuild game.js --bundle --format=iife --minify --target=es2020 --outfile=app.bundle.js
```

Sau đó tăng tham số `?v=` của `app.bundle.js` và `style.css` trong `index.html`.

### Điều khiển

| Hành động | Máy tính | Điện thoại / máy tính bảng |
| --- | --- | --- |
| Di chuyển | `WASD` hoặc phím mũi tên | Cần điều khiển ảo bên trái |
| Nhìn quanh | Chuột (khóa con trỏ) hoặc kéo chuột | Kéo trên vùng cảnh |
| Chạy | `Shift` | — |
| Tương tác | `E` hoặc bấm vào gợi ý | Nút `E · DÙNG` |
| Bản đồ bong bóng | `M` hoặc nút `BẢN ĐỒ` | Nút `BẢN ĐỒ` |
| Tạm dừng / tiếp tục | `P`, `Esc` hoặc nút `Ⅱ` | Nút `Ⅱ` |

Trò chơi tự tạm dừng khi mất khóa con trỏ, chuyển sang tab khác hoặc rời cửa sổ. Trên điện thoại hãy xoay ngang; lớp phủ sẽ nhắc khi cầm dọc.

### Nội dung Map 01 · Tầng 3

- Bạn bắt đầu trong căn hộ **3A** (góc trên trái của tầng ba), giữa phòng khách, bếp, phòng ngủ và nhà tắm.
- Gom đủ **3 món đồ**: va li về quê (phòng ngủ), vé xe khách (bàn ăn) và ảnh gia đình (kệ TV). Mỗi món có dấu chỉ đường phát sáng và gợi ý tương tác riêng; HUD nhiệm vụ ghi rõ vị trí từng món còn thiếu.
- Nhấn **E** tại cửa 3A để mở cánh cửa duy nhất ra **hành lang tầng ba**. Nếu còn thiếu đồ, thông báo liệt kê đúng những món còn thiếu và nơi tìm. Chỉ khi đã gom đủ 3 món và mở cửa 3A mới có thể xuống cầu thang tại **(9.62, 4.37)** sang tầng 2.
- Kế tiếp đi tới cầu thang tầng 2 tại **(8.95, 4.37)** để xuống sảnh tầng 1, ra **cửa chính** tại **(0, 5.55)** và tới **taxi** tại **(0, 14.3)** để hoàn tất thoát.
- Đồng hồ **5 phút** bắt đầu ngay khi cửa 3A mở. Tạm dừng, mở bản đồ, đổi tab hoặc rời cửa sổ sẽ dừng cuộc chơi và đồng hồ; nhấn E tại taxi trước khi hết giờ để hoàn tất.
- **Bản đồ bong bóng** (`M`) là lớp phủ có thể đóng/mở bất cứ lúc nào; đóng bong bóng để tiếp tục đi trong không gian 3D thật. Bản đồ có sơ đồ tầng và vị trí/hướng nhìn của nhân vật.
- Bấm thử các bong bóng tầng 4 / 2 / 1 để xem ghi chú: tầng 4 (sân thượng) là cảnh nền ngoài lộ trình, còn tầng 2 và tầng 1 là các điểm trên tuyến thoát hiện tại.

### Các phần khác của ngôi nhà đã dựng

- **Tầng thượng (tầng 4)**: sân thượng có tường chắn, nhà bể nước, bồn nước inox, giàn phơi đồ, ang-ten, ghế nhựa, bồn cây, giếng trời, dàn nóng máy lạnh và cửa lên sân thượng. Đây là phần cảnh nền phía trên căn hộ 3A, không mở lối đi lên để giữ đúng lộ trình thoát một chiều.
- **Tầng 2**: sân thang chung, hành lang có cửa các căn 2A/2B/2C (khóa, có biển số), thảm cửa, cửa sổ hướng phố, bảng tin, ghế chờ, bình chữa cháy và cây xanh.
- **Cầu thang tầng 2 → tầng 1**: một vế thang thẳng áp tường đông, có tay vịn gỗ, trụ lan can, vách bậc và cửa sổ lấy sáng.
- **Tầng 1 / tầng trệt**: sảnh lát gạch, hộp thư, quầy bảo vệ, bảng sơ đồ tòa nhà, chuông cửa, cửa căn 1A/1B, khu tiếp khách sofa – tivi – bàn trà, đồng hồ treo trên lối ra, ghế chờ, kệ giày và cây cảnh.
- **Mặt tiền, sân và cửa trước**: vỏ nhà 4 tầng với dãy cửa sổ, ban công hoa, máy lạnh, ống thoát nước, mái hiên lối vào, bậc thềm, thảm chào, biển số nhà 3A, tường rào và cổng sắt mở hai cánh, cây sân vườn, đèn lối đi, vạch đường và cột biển đón taxi.

### Cấu trúc mã nguồn

| Tệp | Vai trò |
| --- | --- |
| `index.html`, `style.css` | Giao diện, HUD, bong bóng, màn hình giới thiệu/tạm dừng, màn hình báo lỗi tải game |
| `app.bundle.js` | Bản đóng gói một tệp của toàn bộ game (Three.js + mã nguồn), dùng trực tiếp trong `index.html` |
| `game.js` | Vòng lặp trò chơi, điều khiển, va chạm, tương tác, tạm dừng, âm thanh |
| `world.js` | Nền, tường, cửa sổ, ánh sáng và lắp ghép thế giới |
| `apartment.js` | Căn hộ 3A: phòng khách, bếp, phòng ngủ, nhà tắm |
| `hallway.js` | Hành lang tầng 3, cửa 3A/3B/3C, cầu thang xuống tầng 2 và 3 món đồ |
| `lowerfloors.js` | Tầng 2, tầng 1, cầu thang 2→1, cửa chính, taxi và tài xế |
| `exterior.js` | Sân thượng, vỏ mặt tiền, sân vườn, tường rào/cổng và đường phố |
| `furniture.js`, `textures.js`, `minimap.js` | Đồ đạc dùng chung, họa tiết vẽ bằng canvas, sơ đồ tầng |
| `vendor/` | Three.js (bản rút gọn, chạy ngoại tuyến) |

### Ghi chú phạm vi

Bản dựng này hoàn thiện **Map 01 — Nhà mình** gồm căn hộ 3A, hành lang tầng 3, tầng 2, cầu thang, sảnh tầng 1, cửa chính, sân – cổng – taxi và phần cảnh nền sân thượng/mặt tiền. Để cảnh chạy mượt trên thiết bị yếu, chỉ tầng người chơi đang đứng (cùng khu cầu thang và ngoại thất khi ở dưới) được gửi tới GPU; bản đồ bóng đổ tĩnh chỉ vẽ lại khi cửa mở, nhặt đồ hoặc đổi tầng. Bản đồ tham chiếu `https://link.3dmodelingapp.info/invite` không cung cấp mô hình GLB có thể tải trực tiếp, nên không gian được dựng lại theo bộ ảnh tham chiếu hôm nay (tầng thượng, tầng 2, tầng 1, cầu thang, tầng trệt và cửa trước). Nếu cần khớp chính xác hơn, hãy gửi thêm ảnh rõ nét hoặc tệp GLB/OBJ/FBX.
