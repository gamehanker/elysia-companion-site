// 自動生成：請修改 content/PROJECT_README.md 後執行 tools/build_content.py
window.PROJECT_DATA = {
  "stable": "v3.0.1",
  "status": [
    {
      "role": "正式版",
      "version": "v3.0.1 — Maintenance Edition",
      "description": "2026-12-17 發布於 Windows x64。整理 elysia/ 套件架構，重新封裝安裝版與可攜版，沿用 v3.0 功能。"
    },
    {
      "role": "前一正式版",
      "version": "v3.0 — Product Edition",
      "description": "2026-12-17 發布於 Windows x64。沿用二重螺旋辨識與手機推播，整合八分類控制中心、生活助手與 AI 工具確認。"
    },
    {
      "role": "前一正式版",
      "version": "v2.8a.1 — Data Preservation Hotfix",
      "description": "修正設定與個人資料保存問題，保留既有資料。"
    },
    {
      "role": "歷史研究版",
      "version": "v2.9a — Hand Interaction Extension",
      "description": "研究檢查點 742881b；Part 1、2 PASS，Part 3 研究暫停，尚未完成正式空中書寫整合；未合併、未發布。"
    },
    {
      "role": "開發封存版",
      "version": "v2.10 — Personal AI Companion / Development Final",
      "description": "已封存至 8001f8f；開發標籤 v2.10-dev-final，保留已實作功能、研究成果及未完成驗收。不是正式發布版本。"
    }
  ],
  "history": [
    {
      "title": "第一階段｜v1.x：從靜態角色到完整桌寵",
      "items": [
        {
          "version": "v1.0–v1.4",
          "title": "原型階段",
          "description": "尚未補齊確切版本紀錄；不虛構各版功能。"
        },
        {
          "version": "v1.5",
          "title": "Static Companion",
          "description": "靜態優先、五種模式、右鍵切換、姿勢變化、點擊反應及早期台詞庫。最早可確認的 Git 初始提交為 5078794。"
        },
        {
          "version": "v1.6",
          "title": "Hybrid GIF Edition",
          "description": "平常靜態、互動時播放 GIF；加入揮手、跳躍、坐姿、打哈欠及睡眠等動畫。"
        },
        {
          "version": "v1.7a",
          "title": "Desktop Engine",
          "description": "新增桌面物理引擎、螢幕邊界、工作區域、重力落下、滑鼠靠近及快速移動反應。"
        },
        {
          "version": "v1.7a Hotfix",
          "title": "Transparent Animation",
          "description": "修正 GIF 灰色背景與尺寸異常，以透明 PNG 連續幀優先播放並保留原始素材。"
        },
        {
          "version": "v1.7 後續／v1.8",
          "title": "Window Interaction & Autonomous Behaviour",
          "description": "視窗平台跟隨、物理跳躍及自主行為；情緒、精力、好奇、無聊、注意力及睡意作為隱藏決策狀態。由 v1.9 歷史文件確認整合成果，不宣稱有獨立發布快照。"
        },
        {
          "version": "v1.9",
          "title": "Complete Edition",
          "description": "整合桌面引擎、自主行為、動畫狀態機、事件系統、設定介面、資料保存與效能策略。"
        },
        {
          "version": "v1.9.1",
          "title": "Hotfix",
          "description": "修正 v1.9 實機回饋問題；獨立 Git 快照 8ca3980。"
        },
        {
          "version": "v1.9.2",
          "title": "Polish Edition",
          "description": "自然轉場、走路減速、站久坐下、邊緣遲疑、相鄰雙螢幕走動及 8／16 方向注視支援；當時正式方向素材尚未齊備。"
        },
        {
          "version": "v1.9.3",
          "title": "64 Gaze Edition",
          "description": "64 張滑鼠注視素材、8×8 網格判定、死區與鄰格平滑。"
        },
        {
          "version": "v1.9.4",
          "title": "Official Head Motion",
          "description": "改為 360°、64 方向的頭部轉向，加入獨立追蹤計時器、平滑及校正設定。"
        },
        {
          "version": "v1.9.5",
          "title": "Stability Release",
          "description": "Watchdog、自動儲存、非正常關閉偵測、睡眠喚醒復原、螢幕變動、Mixed-DPI、自適應效能與日誌輪替。"
        },
        {
          "version": "v1.9.5.1",
          "title": "Head Motion & Frame Speed Hotfix",
          "description": "嘗試上半身與下半身融合，調整主要連續幀動畫的預設播放速度。"
        },
        {
          "version": "v1.9.5.2",
          "title": "No Gaze Hotfix",
          "description": "移除未達預期的滑鼠視線追蹤與 64 方向轉頭功能；素材保留但不參與執行。Git 基準 a1cd55d。"
        },
        {
          "version": "v1.9.5.3",
          "title": "Maintenance Baseline",
          "description": "修復 GIF 備援回呼、移除殘留視線設定、修正巢狀預設合併與 GetTickCount64 型別。Git 基準 bb30606。"
        }
      ]
    },
    {
      "title": "第二階段｜v2.0：應用程式與遊戲感知",
      "items": [
        {
          "version": "v2.0a",
          "title": "Application Awareness",
          "description": "前景應用程式偵測、分類、切換防抖、情境及 Profile 架構。"
        },
        {
          "version": "v2.0b",
          "title": "Screen Awareness Core",
          "description": "Opt-in 畫面擷取、Template／HSV、ROI、背景工作層及 ENTER／ACTIVE／EXIT 狀態追蹤。"
        },
        {
          "version": "v2.0c",
          "title": "Duet Night Abyss Foundation",
          "description": "建立《二重螺旋》唯讀遊戲模組、程序及焦點生命週期、GameEvent Schema 與擷取探測。實機發現 GDI 畫面凍結、失真。"
        },
        {
          "version": "v2.0c.1",
          "title": "Windows Graphics Capture",
          "description": "加入 HWND 導向的 WGC 擷取後端，統一 RAM 中的影格；完成畫面正確性、DPI、前景與重啟等指定實機驗收。"
        },
        {
          "version": "v2.0d",
          "title": "Duet Night Abyss Recognition",
          "description": "辨識任務完成、結算及失敗，以小型 ROI 和 HSV 模板輸出唯讀事件。"
        }
      ]
    },
    {
      "title": "第三階段｜v2.1–v2.4：手機連動、角色反應與辨識核心",
      "items": [
        {
          "version": "v2.1a",
          "title": "Mobile Link Foundation",
          "description": "LAN 手機連動、QR 配對、高強度 Token、HTTP／WebSocket、唯讀狀態與重連。"
        },
        {
          "version": "v2.1b",
          "title": "Personal Remote Link",
          "description": "加入 Tailscale 私人裝置網路遠端查看；不開公網、不操作其他程式。"
        },
        {
          "version": "v2.1b.1",
          "title": "Recognition Core",
          "description": "將畫面辨識整理為可共用的 FrameContext、Label、ROI、Detector 和 Scene Resolver；維持原事件語意。"
        },
        {
          "version": "v2.1b.2",
          "title": "Awareness Source Investigation",
          "description": "調查遊戲日誌與 OCR 可行性，記錄研究結果；不代表 OCR 已正式導入。"
        },
        {
          "version": "v2.1c",
          "title": "Attention-Aware Mobile Push",
          "description": "連戰完成監控、PWA Web Push、Android 鎖屏等指定實機驗收；中途不通知，失敗推播延後、預設關閉。"
        },
        {
          "version": "v2.2a",
          "title": "Dialogue System 2.0",
          "description": "正式導入 320 條角色台詞、Catalog／Selector、語氣、稀有度、歷史及冷卻機制。"
        },
        {
          "version": "v2.2b",
          "title": "Companion Reaction Core",
          "description": "統一日常反應政策、互動抑制、應用情境與既有遊戲事件；完成指定日常及受控回歸驗收。"
        },
        {
          "version": "v2.3a",
          "title": "Recognition Core 2.0",
          "description": "Anchored ROI、多證據場景辨識、時間穩定判定及唯讀開發者 Inspector。保留未完成實機項目。"
        },
        {
          "version": "v2.3b",
          "title": "DNA Full Run Awareness",
          "description": "連戰進度狀態、結算與真正結束判定；只追蹤可靠觀察，不猜測精確總輪數。"
        },
        {
          "version": "v2.4a",
          "title": "Multi-Mode Recognition Foundation",
          "description": "模式設定、共用證據、時間穩定判定與 UNKNOWN 安全降級；當時僅正式扼守設定。"
        },
        {
          "version": "v2.4b",
          "title": "Second Mode Integration",
          "description": "加入驅離模式設定與正常 HUD 診斷；完整事件、連戰能力及實機驗收延後。"
        },
        {
          "version": "v2.4c",
          "title": "Round Recognition & Mobile UI 2.0",
          "description": "中文手機首頁、可靠輪數表示及固定數字區域候選辨識；數字辨識預設關閉，保留未完成聯合實機驗收。"
        }
      ]
    },
    {
      "title": "第四階段｜v2.5–v2.8：AI 對話、多模態互動與技能架構",
      "items": [
        {
          "version": "v2.5a",
          "title": "Animation Engineering",
          "description": "角色動畫素材與正式動畫工程研究；未合併、未正式發布，開發成果與素材保留。"
        },
        {
          "version": "v2.6a",
          "title": "Dialogue AI",
          "description": "正式加入 Groq LLM 對話、中文輸入、氣泡、聊天視窗、多對話、本機資料保存與摘要。"
        },
        {
          "version": "v2.7a",
          "title": "Hand Gesture Interaction",
          "description": "導入攝影機靜態手勢辨識、安全門控與角色反應；已發布，依驗收文件限定支援範圍。"
        },
        {
          "version": "v2.8a",
          "title": "Mini Skill System",
          "description": "建立動作路由、技能核心、統一功能入口與已註冊動作管理；正式發布。"
        },
        {
          "version": "v2.8a.1",
          "title": "Data Preservation Hotfix",
          "description": "修正設定／個人資料的暫時 I/O 風險，進行保留資料的更新及部署。"
        }
      ]
    },
    {
      "title": "從手部互動研究到正式發布",
      "items": [
        {
          "version": "v3.0",
          "title": "前一正式版",
          "description": "2026-12-17 發布於 Windows x64。沿用二重螺旋辨識與手機推播，整合八分類控制中心、生活助手與 AI 工具確認。"
        },
        {
          "version": "v2.9a",
          "title": "歷史研究版",
          "description": "研究檢查點 742881b；Part 1、2 PASS，Part 3 研究暫停，尚未完成正式空中書寫整合；未合併、未發布。"
        },
        {
          "version": "v2.10",
          "title": "開發封存版",
          "description": "已封存至 8001f8f；開發標籤 v2.10-dev-final，保留已實作功能、研究成果及未完成驗收。不是正式發布版本。"
        },
        {
          "version": "v3.0.1",
          "title": "正式版",
          "description": "2026-12-17 發布於 Windows x64。整理 elysia/ 套件架構，重新封裝安裝版與可攜版，沿用 v3.0 功能。"
        }
      ]
    }
  ],
  "roadmap": [
    {
      "part": "1",
      "title": "架構整理",
      "description": "完成檔案稽核與工具分類。正式模組移入 elysia/，根目錄保留既有啟動入口。歷史素材與研究成果保留。"
    },
    {
      "part": "2",
      "title": "重新封裝",
      "description": "安裝版 175,890,121 位元組，可攜版 199,307,749 位元組。移除三份開發說明及 15 個第三方範例檔，保留動畫、圖示、模型與手機 PWA。正式檔案下載後已核對 SHA-256。"
    },
    {
      "part": "3",
      "title": "隔離驗證",
      "description": "Python 1,095 項、Mobile 31 個情境、扼守離線重播、終局推播與去重均通過。模型載入、可攜版啟動及隔離安裝、v3.0 升級、回退、重裝、卸載和資料保全通過。"
    },
    {
      "part": "4",
      "title": "已知限制",
      "description": "驅離模式兩項自檢仍為既有 FAIL。安裝器未簽章。真人安裝、遊戲、攝影機、語音與手機鎖屏送達本輪未重驗。"
    }
  ],
  "roadmapTitle": "v3.0.1｜Maintenance Edition",
  "features": [
    {
      "title": "二重螺旋",
      "markdown": "**扼守連戰中，艾莉會跟著戰況反應。** 她辨識輪數、連戰與終局。中途換輪時手機保持安靜，確認整批結束後才推播。\n\n遊戲在前景時，艾莉透過 Windows Graphics Capture 擷取畫面，只在記憶體分析指定區域。看不清楚就保留未知狀態，不猜輪數，也不操作遊戲。\n\n驅離可辨識模式，完整事件與連戰判定仍關閉。v3.0.1 沿用 v3.0 的辨識與推播機制。"
    },
    {
      "title": "AI 對話",
      "markdown": "點一下艾莉，用中文在桌邊聊天。回覆會出現在氣泡裡，也可以開啟聊天視窗，接續不同對話。近期內容與摘要讓她能接續前面的話題。\n\n若要透過 AI 操作生活助手工具，每次都要由使用者確認才會執行。"
    },
    {
      "title": "生活助手",
      "markdown": "八分類控制中心把計時、提醒、待辦、活動與收藏放在一起，也提供長期記憶與語音入口。語音尚未完成人工驗證。"
    },
    {
      "title": "桌寵本體",
      "markdown": "把艾莉拖到一般視窗上緣，她會站穩並跟著視窗移動。她也會自己走動、跨螢幕活動，從 320 條台詞中挑選適合見面、返回或目前程式情境的回應。部分全螢幕與特殊視窗有限制。"
    },
    {
      "title": "手勢互動",
      "markdown": "啟用攝影機並備妥本機模型後，張掌、握拳、剪刀手或比讚都會觸發角色台詞。手勢回應不寫入聊天紀錄。攝影機預設關閉。"
    },
    {
      "title": "手機連動",
      "markdown": "透過區域網路或自行啟用的 Tailscale，在私人手機頁面查看遊戲狀態。服務、遠端連線與 PWA 推播需各自啟用，失敗推播預設關閉。關閉角色反應不會改變通知設定。"
    },
    {
      "title": "迷你技能",
      "markdown": "手勢透過 ActionRouter 呼叫既有功能，包括顯示台詞、開啟聊天、查看歷史與開啟設定。"
    }
  ],
  "markdown": "# 日常艾莉｜艾莉的房間\n\n**正式版：v3.0.1（Maintenance Edition）**\n\n《二重螺旋》裡，一場連戰可能有好幾輪。艾莉在 Windows 桌面上留意戰況，等到整批打完，才把通知送到已啟用推播的手機。\n\n## 學術交付聲明\n\n本專案為長庚大學課程期末專案，透過 AI 協作進行設計與開發。本作品為非官方、非營利之學術研究與技術展示專案，與相關遊戲開發商及角色權利人無官方合作關係。第三方素材及相關智慧財產權仍歸原權利人所有。\n\n## 目前版本\n\n| 用途 | 版本 | 紀錄 |\n| --- | --- | --- |\n| 正式版 | v3.0.1 — Maintenance Edition | 2026-12-17 發布於 Windows x64。整理 elysia/ 套件架構，重新封裝安裝版與可攜版，沿用 v3.0 功能。 |\n| 前一正式版 | v3.0 — Product Edition | 2026-12-17 發布於 Windows x64。沿用二重螺旋辨識與手機推播，整合八分類控制中心、生活助手與 AI 工具確認。 |\n| 前一正式版 | v2.8a.1 — Data Preservation Hotfix | 修正設定與個人資料保存問題，保留既有資料。 |\n| 歷史研究版 | v2.9a — Hand Interaction Extension | 研究檢查點 `742881b`；Part 1、2 PASS，Part 3 研究暫停，尚未完成正式空中書寫整合；未合併、未發布。 |\n| 開發封存版 | v2.10 — Personal AI Companion / Development Final | 已封存至 `8001f8f`；開發標籤 `v2.10-dev-final`，保留已實作功能、研究成果及未完成驗收。**不是正式發布版本。** |\n\n## 正式版功能｜v3.0.1\n\n### 二重螺旋\n\n**扼守連戰中，艾莉會跟著戰況反應。** 她辨識輪數、連戰與終局。中途換輪時手機保持安靜，確認整批結束後才推播。\n\n遊戲在前景時，艾莉透過 Windows Graphics Capture 擷取畫面，只在記憶體分析指定區域。看不清楚就保留未知狀態，不猜輪數，也不操作遊戲。\n\n驅離可辨識模式，完整事件與連戰判定仍關閉。v3.0.1 沿用 v3.0 的辨識與推播機制。\n\n### AI 對話\n\n點一下艾莉，用中文在桌邊聊天。回覆會出現在氣泡裡，也可以開啟聊天視窗，接續不同對話。近期內容與摘要讓她能接續前面的話題。\n\n若要透過 AI 操作生活助手工具，每次都要由使用者確認才會執行。\n\n### 生活助手\n\n八分類控制中心把計時、提醒、待辦、活動與收藏放在一起，也提供長期記憶與語音入口。語音尚未完成人工驗證。\n\n### 桌寵本體\n\n把艾莉拖到一般視窗上緣，她會站穩並跟著視窗移動。她也會自己走動、跨螢幕活動，從 320 條台詞中挑選適合見面、返回或目前程式情境的回應。部分全螢幕與特殊視窗有限制。\n\n### 手勢互動\n\n啟用攝影機並備妥本機模型後，張掌、握拳、剪刀手或比讚都會觸發角色台詞。手勢回應不寫入聊天紀錄。攝影機預設關閉。\n\n### 手機連動\n\n透過區域網路或自行啟用的 Tailscale，在私人手機頁面查看遊戲狀態。服務、遠端連線與 PWA 推播需各自啟用，失敗推播預設關閉。關閉角色反應不會改變通知設定。\n\n### 迷你技能\n\n手勢透過 ActionRouter 呼叫既有功能，包括顯示台詞、開啟聊天、查看歷史與開啟設定。\n\n## 開發歷程\n\n以下依版本編號排列，而非僅列出 GitHub 上有獨立版本標籤的項目。歷史開發文件、程式碼快照、測試紀錄及正式發布是不同種類的證據；有開發文件不表示一定找得到當時的獨立 Commit，也不代表正式發布。\n\n### 第一階段｜v1.x：從靜態角色到完整桌寵\n\n| 版本 | 主題 | 開發內容與歷史狀態 |\n| --- | --- | --- |\n| v1.0–v1.4 | 原型階段 | 尚未補齊確切版本紀錄；不虛構各版功能。 |\n| v1.5 | Static Companion | 靜態優先、五種模式、右鍵切換、姿勢變化、點擊反應及早期台詞庫。最早可確認的 Git 初始提交為 `5078794`。 |\n| v1.6 | Hybrid GIF Edition | 平常靜態、互動時播放 GIF；加入揮手、跳躍、坐姿、打哈欠及睡眠等動畫。 |\n| v1.7a | Desktop Engine | 新增桌面物理引擎、螢幕邊界、工作區域、重力落下、滑鼠靠近及快速移動反應。 |\n| v1.7a Hotfix | Transparent Animation | 修正 GIF 灰色背景與尺寸異常，以透明 PNG 連續幀優先播放並保留原始素材。 |\n| v1.7 後續／v1.8 | Window Interaction & Autonomous Behaviour | 視窗平台跟隨、物理跳躍及自主行為；情緒、精力、好奇、無聊、注意力及睡意作為隱藏決策狀態。由 v1.9 歷史文件確認整合成果，不宣稱有獨立發布快照。 |\n| v1.9 | Complete Edition | 整合桌面引擎、自主行為、動畫狀態機、事件系統、設定介面、資料保存與效能策略。 |\n| v1.9.1 | Hotfix | 修正 v1.9 實機回饋問題；獨立 Git 快照 `8ca3980`。 |\n| v1.9.2 | Polish Edition | 自然轉場、走路減速、站久坐下、邊緣遲疑、相鄰雙螢幕走動及 8／16 方向注視支援；當時正式方向素材尚未齊備。 |\n| v1.9.3 | 64 Gaze Edition | 64 張滑鼠注視素材、8×8 網格判定、死區與鄰格平滑。 |\n| v1.9.4 | Official Head Motion | 改為 360°、64 方向的頭部轉向，加入獨立追蹤計時器、平滑及校正設定。 |\n| v1.9.5 | Stability Release | Watchdog、自動儲存、非正常關閉偵測、睡眠喚醒復原、螢幕變動、Mixed-DPI、自適應效能與日誌輪替。 |\n| v1.9.5.1 | Head Motion & Frame Speed Hotfix | 嘗試上半身與下半身融合，調整主要連續幀動畫的預設播放速度。 |\n| v1.9.5.2 | No Gaze Hotfix | 移除未達預期的滑鼠視線追蹤與 64 方向轉頭功能；素材保留但不參與執行。Git 基準 `a1cd55d`。 |\n| v1.9.5.3 | Maintenance Baseline | 修復 GIF 備援回呼、移除殘留視線設定、修正巢狀預設合併與 GetTickCount64 型別。Git 基準 `bb30606`。 |\n\n\n\n\n\n\n\n\n### 第二階段｜v2.0：應用程式與遊戲感知\n\n| 版本 | 主題 | 開發內容 |\n| --- | --- | --- |\n| v2.0a | Application Awareness | 前景應用程式偵測、分類、切換防抖、情境及 Profile 架構。 |\n| v2.0b | Screen Awareness Core | Opt-in 畫面擷取、Template／HSV、ROI、背景工作層及 ENTER／ACTIVE／EXIT 狀態追蹤。 |\n| v2.0c | Duet Night Abyss Foundation | 建立《二重螺旋》唯讀遊戲模組、程序及焦點生命週期、GameEvent Schema 與擷取探測。實機發現 GDI 畫面凍結、失真。 |\n| v2.0c.1 | Windows Graphics Capture | 加入 HWND 導向的 WGC 擷取後端，統一 RAM 中的影格；完成畫面正確性、DPI、前景與重啟等指定實機驗收。 |\n| v2.0d | Duet Night Abyss Recognition | 辨識任務完成、結算及失敗，以小型 ROI 和 HSV 模板輸出唯讀事件。 |\n\n\n\n### 第三階段｜v2.1–v2.4：手機連動、角色反應與辨識核心\n\n| 版本 | 主題 | 開發內容 |\n| --- | --- | --- |\n| v2.1a | Mobile Link Foundation | LAN 手機連動、QR 配對、高強度 Token、HTTP／WebSocket、唯讀狀態與重連。 |\n| v2.1b | Personal Remote Link | 加入 Tailscale 私人裝置網路遠端查看；不開公網、不操作其他程式。 |\n| v2.1b.1 | Recognition Core | 將畫面辨識整理為可共用的 FrameContext、Label、ROI、Detector 和 Scene Resolver；維持原事件語意。 |\n| v2.1b.2 | Awareness Source Investigation | 調查遊戲日誌與 OCR 可行性，記錄研究結果；不代表 OCR 已正式導入。 |\n| v2.1c | Attention-Aware Mobile Push | 連戰完成監控、PWA Web Push、Android 鎖屏等指定實機驗收；中途不通知，失敗推播延後、預設關閉。 |\n| v2.2a | Dialogue System 2.0 | 正式導入 320 條角色台詞、Catalog／Selector、語氣、稀有度、歷史及冷卻機制。 |\n| v2.2b | Companion Reaction Core | 統一日常反應政策、互動抑制、應用情境與既有遊戲事件；完成指定日常及受控回歸驗收。 |\n| v2.3a | Recognition Core 2.0 | Anchored ROI、多證據場景辨識、時間穩定判定及唯讀開發者 Inspector。保留未完成實機項目。 |\n| v2.3b | DNA Full Run Awareness | 連戰進度狀態、結算與真正結束判定；只追蹤可靠觀察，不猜測精確總輪數。 |\n| v2.4a | Multi-Mode Recognition Foundation | 模式設定、共用證據、時間穩定判定與 UNKNOWN 安全降級；當時僅正式扼守設定。 |\n| v2.4b | Second Mode Integration | 加入驅離模式設定與正常 HUD 診斷；完整事件、連戰能力及實機驗收延後。 |\n| v2.4c | Round Recognition & Mobile UI 2.0 | 中文手機首頁、可靠輪數表示及固定數字區域候選辨識；數字辨識預設關閉，保留未完成聯合實機驗收。 |\n\n\n\n\n\n\n\n\n### 第四階段｜v2.5–v2.8：AI 對話、多模態互動與技能架構\n\n| 版本 | 主題 | 開發內容與狀態 |\n| --- | --- | --- |\n| v2.5a | Animation Engineering | 角色動畫素材與正式動畫工程研究；未合併、未正式發布，開發成果與素材保留。 |\n| v2.6a | Dialogue AI | 正式加入 Groq LLM 對話、中文輸入、氣泡、聊天視窗、多對話、本機資料保存與摘要。 |\n| v2.7a | Hand Gesture Interaction | 導入攝影機靜態手勢辨識、安全門控與角色反應；已發布，依驗收文件限定支援範圍。 |\n| v2.8a | Mini Skill System | 建立動作路由、技能核心、統一功能入口與已註冊動作管理；正式發布。 |\n| **v2.8a.1** | **Data Preservation Hotfix** | 修正設定／個人資料的暫時 I/O 風險，進行保留資料的更新及部署。 |\n\nv2.6b 等曾列於早期規劃中的後續版本，不強行視為已完成版本；對話摘要已納入 v2.6a 的實際功能範圍。未有足夠證據的其他版本不憑推測補寫發布紀錄。\n\n\n\n---\n\n## v2.9a｜Hand Interaction Extension（歷史研究版）\n\nv2.9a 延伸原有攝影機手勢與 Mini Skill System，希望讓手部互動不再只觸發固定台詞，而能路由至桌寵功能，並研究空中書寫。\n\n| 階段 | 內容 | 研究狀態 |\n| --- | --- | --- |\n| Part 1 | 手勢與技能綁定 | PASS |\n| Part 2 | 空中書寫核心 | PASS |\n| Part 3R.1 | 資料域差異分析 | 初步完成 |\n| Part 3R.2 | 真人多模型比較 | 研究完成 |\n| Part 3R.3 | 前處理最佳化 | 未開始／暫停 |\n| Part 3R.4–3R.5 | 後續辨識研究及收斂 | 尚未完成 |\n| Recognition Runtime | 正式辨識執行層整合 | 未開始 |\n| Part 4 | 桌寵整合 | 未開始 |\n\n- 研究分支：`feature/v2.9a-hand-interaction`\n- 保留檢查點：`742881b3af8d138aa47ee0fefdeab59292a0bd00`\n- 研究進度文件：v2.9a Development Checkpoint\n\n空中書寫候選結果與真人比較屬研究證據，不代表辨識器已完成、已凍結或具備穩定的正式應用準確率。v2.9a 本身未完成正式驗收及發布；後續 v2.10 保留相關研發成果。\n\n## v2.10｜Personal AI Companion（Development Final）\n\nv2.10 的方向由單一手部互動擴充為更完整的個人 AI 陪伴桌寵，讓原有桌寵本體、感知、記憶、互動與生活功能能夠透過共同架構運作。\n\n### 已保留的開發內容\n\n| 領域 | 開發成果 | 驗收與限制 |\n| --- | --- | --- |\n| 多模態互動 | 語音、九種候選手勢、空中書寫 | 開發功能／研究成果；真人手勢、空中書寫、麥克風與自然語音待驗收。 |\n| Face Vision | 張嘴辨識原型 | 真人及攝影機驗收尚未齊備。 |\n| AI 記憶 | 長期記憶相關功能 | 開發版功能，真實服務及使用情境仍須確認。 |\n| 活動感知 | 活動統計及跨應用情境 | 跨應用活動統計、鍵鼠資料邊界及實機驗收待確認。 |\n| 角色陪伴 | 主動陪伴、抽獎與收藏 | 已保留開發成果；不視為正式發布。 |\n| 生活工具 | 計時、提醒、待辦事項 | 開發版功能，仍須依個別驗收紀錄判斷。 |\n| AI 工具 | 受控 AI 工具呼叫及技能路由 | 保留已知 `SKILL_EXECUTION_FAILED`／`Routing failed.` 問題，不宣稱已完全穩定。 |\n\n### 封存狀態\n\n- 開發分支：`feature/v2.10a-personal-ai-companion`\n- v2.9a 研究檢查點 `93150cf` 保留於後續開發脈絡，不重新訓練空中書寫模型。\n- 封存前工程檢查點 `d854b21` 的紀錄顯示 Python 回歸 1,048 項、Mobile 21 項通過；這是該次工程測試結果，不等同於全部真人驗收。\n- **Development Final 封存提交：** `8001f8f`\n- **開發封存標籤：** `v2.10-dev-final`\n\n真人手勢、張嘴、自然語音、跨應用鍵鼠、真實 Groq、睡眠喚醒及長時間穩定性仍有待驗收的項目。封存代表開發成果已保存，**不代表完成正式產品發布，也不取代當時的 v2.8a.1 正式版。**\n\n---\n\n## v3.0｜Product Edition\n\n2026-12-17 正式發布。Tag v3.0 指向 f4bd9af，main 的 7355535 記錄正式發布與檔案驗證。依據為正式發布紀錄及分項真人驗收。\n\n| 項次 | 主題 | 發布紀錄 |\n| --- | --- | --- |\n| 1 | 扼守連戰 | 真人實測通過模式辨識、輪數、連戰、終局與艾莉反應。 |\n| 2 | 手機通知 | 獨立的終局推播已送達鎖屏。修正後由同一場實戰觸發並送達鎖屏的完整流程仍待驗證。 |\n| 3 | AI 對話 | 已實測 Groq 對話與工具確認。生活助手每次執行工具前都會詢問。 |\n| 4 | 日常安排 | 八分類控制中心整合計時、提醒、待辦、活動與收藏。 |\n| 5 | 手勢陪伴 | 攝影機與手勢指定情境通過真人測試，相機睡眠後喚醒仍待驗證。 |\n\n## v3.0.1｜Maintenance Edition\n\n2026-12-17 正式發布 Windows x64 安裝版與可攜版。這次沿用 v3.0 的功能、介面、辨識演算法與通知行為，將整理後的正式程式重新封裝。\n\n| 項次 | 主題 | 發布紀錄 |\n| --- | --- | --- |\n| 1 | 架構整理 | 完成檔案稽核與工具分類。正式模組移入 elysia/，根目錄保留既有啟動入口。歷史素材與研究成果保留。 |\n| 2 | 重新封裝 | 安裝版 175,890,121 位元組，可攜版 199,307,749 位元組。移除三份開發說明及 15 個第三方範例檔，保留動畫、圖示、模型與手機 PWA。正式檔案下載後已核對 SHA-256。 |\n| 3 | 隔離驗證 | Python 1,095 項、Mobile 31 個情境、扼守離線重播、終局推播與去重均通過。模型載入、可攜版啟動及隔離安裝、v3.0 升級、回退、重裝、卸載和資料保全通過。 |\n| 4 | 已知限制 | 驅離模式兩項自檢仍為既有 FAIL。安裝器未簽章。真人安裝、遊戲、攝影機、語音與手機鎖屏送達本輪未重驗。 |\n\n## 隱私與已知限制\n\n網站僅展示個人作品，房間互動與手機通知均為示意，不會連接遊戲、攝影機或 AI 服務。\n\n桌寵使用 Groq 時會傳送對話所需文字，金鑰由 Windows 認證管理員保存，聊天與摘要留在本機 SQLite。\n\n真人安裝、語音、其他解析度與設備、長時間運作、斷電及一般多程序同時寫入尚未驗證。關閉程式時可能漏顯示提醒。\n"
};
