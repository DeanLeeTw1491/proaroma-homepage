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

## 虎袋版（銀、橘、藍）

跟銀色豆袋統一視覺的另一個版本，放在 `/tiger/`。兩版共用同一套場景，編譯時以 `TIGER` 開關分開，`build.py` 會一次輸出兩版。

- `src/tiger.js`：坐在生豆上的老闆娘與老闆（可動）、生豆、印著老虎的銀袋；`src/foil.js`：銀箔材質；`src/scenes/cover.js`：第一幕；`src/tiger.css`：配色
- `prep/tiger.py`：從豆袋照片描出老虎與字母；`prep/people.py`：老闆娘與老闆的手繪向量；`prep/foil.py`：產生銀箔皺褶
