# 艾莉的房間｜Elysia Desktop Pet 展示網站

這是獨立、可持續更新的 GitHub Pages 靜態網站。原桌寵正式版仍由專案文件決定，網站不執行桌寵、也不連接使用者設備或 API 金鑰。

## 試用
解壓縮後直接開啟 `index.html`（不必安裝 npm 或啟動後端）。也可以從本目錄執行 `python -m http.server 8000`，用瀏覽器開啟 http://localhost:8000。

## 未來更新版本的方法
1. 修改 **`content/PROJECT_README.md`**，這是唯一正式技術內容來源。維持既有標題和 Markdown 表格結構；在適合的歷史章節加入新版本、更新正式版表格、功能、驗收或 roadmap。保留舊版本。
2. 在網站根目錄執行 `python tools/build_content.py`（僅 Python 標準函式庫，無需安裝套件）。
3. 開啟 index.html，確認首頁正式版、功能頁籤、相簿、日曆及正式文件同步更新。
4. 提交 `content/PROJECT_README.md` 與產生的 `data/project-data.js`。**不要手動編輯生成檔。** 使用下方 GitHub Actions 自動部署時，僅提交 Markdown 更新即可，在部署過程中會自動重建資料（本機試用時仍需執行步驟 2）。

若未來發展到 v3.x 之後，直接擴充歷史表格與目前版本表格；新增以版本號起頭的二級標題與含數字 Part 的路線圖表，建置程式會自動取最後一份為最新路線圖。場景的顯示名稱、連結、台詞、時間和點擊坐標可獨立改 `data/site-config.js`。

## 專案結構
- `index.html`：頁面骨架、房間與文件模式。
- `css/site.css`：視覺、動畫、手機響應式排版。
- `js/app.js`：互動邏輯、時間切換、相簿、功能切換、搜尋、日曆。
- `data/site-config.js`：展示設定、角色台詞、物件入口位置。
- `content/PROJECT_README.md`：完整原始技術 README；一字不刪。
- `tools/build_content.py`：從 Markdown 產生網站資料。
- `data/project-data.js`：自動生成資料（已包含，可以直接試用）。
- `assets/`：四時房間背景、特寫、介面素材與原始 GIF。
- `vendor/`：本機 Marked Markdown renderer 與授權；不依賴 CDN。

## GitHub Pages 部署
建議另建展示用 repository，例如 elysia-companion-site。公開前請先確認本專案中的技術文件、素材及歷史紀錄均可公開；不要把私人 Git 專案、模型、設定、聊天／SQLite、API 金鑰、配對或憑證上傳。

1. 建立展示 repository。
2. 將本目錄內所有內容（包括資料夾、.nojekyll）上傳至 main 根目錄，不要再包一層資料夾。
3. **推薦長期維護模式：** Settings → Pages → Build and deployment → Source → GitHub Actions。壓縮包已包含 `.github/workflows/pages.yml`；它會在 main 更新時重新生成網站資料、驗證，再發布白名單內的靜態檔案。若第一次尚未執行，從 Actions 手動執行該 workflow。
4. 未來僅需修改並提交 `content/PROJECT_README.md`，部署時會自動更新。

**手動模式（不使用 Actions）：** 若你只想沿用 Deploy from a branch，移除或不要上傳 `.github/workflows/pages.yml`，選 main / (root)，每次更新後在本機重新生成 `data/project-data.js` 並一起提交。

本網站為展示原型，不是已部署正式桌寵。所有真實功能狀態以完整文件為準；角色動畫展示沿用提供的 GIF（保留原本背景），手機通知是示意模擬。
