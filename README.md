# 艾莉的房間｜Elysia Desktop Pet 展示網站

這是獨立、可持續更新的 GitHub Pages 靜態網站。原桌寵正式版仍由專案文件決定，網站不執行桌寵、也不連接使用者設備或 API 金鑰。

## 試用
解壓縮後直接開啟 `index.html`（不必安裝 npm 或啟動後端）。也可以從本目錄執行 `python -m http.server 8000`，用瀏覽器開啟 http://localhost:8000。

## 未來更新版本的方法
1. 修改 **`content/PROJECT_README.md`**，這是唯一正式技術內容來源。維持既有標題和 Markdown 表格結構；在適合的歷史章節加入新版本、更新正式版表格、功能、驗收或 roadmap。保留舊版本。
2. 在網站根目錄執行 `python tools/build_content.py`（僅 Python 標準函式庫，無需安裝套件）。
3. 開啟 index.html，確認首頁正式版、功能頁籤、相簿、日曆及正式文件同步更新。
4. 執行 python -X utf8 tools/verify.py，提交內容及生成檔。GitHub Pages 從 main 根目錄部署，請確認線上資料與提交一致。

日曆使用最後一份版本章節中的數字項次表格，記錄已發布的功能和測試範圍。功能頁第一項為二重螺旋，第二項為 AI 對話。桌寵本體與手機連動分別供角色和手機場景使用。

只發布展示網站，請勿加入桌寵程式、設定或私人資料。
