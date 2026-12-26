# 勁香團首頁預覽稿

滾動式 3D 紙雕首頁的設計預覽，不是勁香團的正式官網。正式官網在 https://proaromacafe.com.tw/ ，這個 repo 不會更動它。

- `docs/`：GitHub Pages 發布的網站
- `src/`：原始碼（場景在 `src/scenes/`，文字在 `src/index.html`，商品與系列在 `src/data.json`）
- `build.py`：打包。文字有改時加 `--fonts` 重做字型子集
- `serve.py`：本機預覽

## 注意

- 商品價格與庫存是 2026-12-26 從官網抓的固定資料，不會自動更新。
- 圖片、Logo 與商標屬於勁香有限公司。
- 使用 Three.js、Lenis（皆為 MIT 授權，見 `vendor/`）。
