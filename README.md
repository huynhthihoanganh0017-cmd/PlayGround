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

Mở `index.html` qua máy chủ tĩnh bất kỳ, hoặc chạy:

```bash
./start.sh   # máy chủ tĩnh tại http://localhost:3000
```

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
- Gom đủ **3 món đồ**: va li về quê (phòng ngủ), vé xe khách (bàn ăn) và ảnh gia đình (kệ TV). Mỗi món có dấu chỉ đường và gợi ý tương tác riêng.
- Nhấn **E** tại cửa 3A để mở cánh cửa duy nhất ra **hành lang tầng ba**. Cửa 3B, 3C và cửa cầu thang đang khóa và sẽ mở ở chương sau.
- **Bản đồ bong bóng** (`M`) là lớp phủ có thể đóng/mở bất cứ lúc nào; đóng bong bóng để tiếp tục đi trong không gian 3D thật. Bản đồ có sơ đồ tầng và vị trí/hướng nhìn của nhân vật.
- Bấm thử các bong bóng tầng 4 / 2 / 1 để xem ghi chú: các tầng này, cùng đồng hồ đếm ngược 5 phút và taxi, thuộc chương tiếp theo.

### Cấu trúc mã nguồn

| Tệp | Vai trò |
| --- | --- |
| `index.html`, `style.css` | Giao diện, HUD, bong bóng, màn hình giới thiệu/tạm dừng |
| `game.js` | Vòng lặp trò chơi, điều khiển, va chạm, tương tác, tạm dừng, âm thanh |
| `world.js` | Nền, tường, cửa sổ, ánh sáng và lắp ghép thế giới |
| `apartment.js` | Căn hộ 3A: phòng khách, bếp, phòng ngủ, nhà tắm |
| `hallway.js` | Hành lang, cửa 3A/3B/3C, cầu thang và 3 món đồ |
| `furniture.js`, `textures.js`, `minimap.js` | Đồ đạc dùng chung, họa tiết vẽ bằng canvas, sơ đồ tầng |
| `vendor/` | Three.js (bản rút gọn, chạy ngoại tuyến) |

### Ghi chú phạm vi

Bản dựng này hoàn thiện **Map 01 — Tầng 3** và tạm dừng theo yêu cầu để chờ yêu cầu tiếp theo. Bản đồ tham chiếu `https://link.3dmodelingapp.info/invite` không cung cấp mô hình GLB có thể tải trực tiếp, nên không gian được dựng lại theo mô tả và ảnh chụp từ phiên trước. Nếu cần khớp chính xác hơn, hãy gửi thêm ảnh rõ nét hoặc tệp GLB/OBJ/FBX.
