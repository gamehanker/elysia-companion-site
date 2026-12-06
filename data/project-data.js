// 自動生成：請修改 content/PROJECT_README.md 後執行 tools/build_content.py
window.PROJECT_DATA = {
  "stable": "v2.8a.1",
  "status": [
    {
      "role": "正式版／日常穩定基準",
      "version": "v2.8a.1 — Data Preservation Hotfix",
      "description": "已驗證、合併與部署。正式功能基準 5ae77d3；截至 2026-12-07，原有紀錄中的 main／正式版本基準為 b40bfdc。"
    },
    {
      "role": "前一正式版",
      "version": "v2.8a — Mini Skill System",
      "description": "已發布，歷史功能基準 a13de72。"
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
    },
    {
      "role": "下一階段",
      "version": "v3.0 — Product Edition",
      "description": "已有產品化企劃；開發分支以 v2.10 封存點為基礎建立，Part 1 尚未開始。未發布。"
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
          "description": "修正設定／個人資料的暫時 I/O 風險，進行保留資料的更新及部署；目前正式版本。"
        }
      ]
    },
    {
      "title": "研究、封存與未來",
      "items": [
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
          "version": "v3.0",
          "title": "下一階段",
          "description": "已有產品化企劃；開發分支以 v2.10 封存點為基礎建立，Part 1 尚未開始。未發布。"
        }
      ]
    }
  ],
  "roadmap": [
    {
      "part": "1",
      "title": "Product Audit｜產品稽核",
      "description": "盤點實際功能、歷史技術債、驗收缺口、資料安全及已知錯誤，確認下一階段範圍。"
    },
    {
      "part": "2",
      "title": "Design System｜設計系統",
      "description": "統一介面視覺、元件、色彩、文字、提示與互動狀態。"
    },
    {
      "part": "3",
      "title": "Control Center｜控制中心",
      "description": "整合原有設定、功能入口與狀態資訊，降低使用者找功能及理解設定的難度。"
    },
    {
      "part": "4",
      "title": "Feature Polish｜功能精修",
      "description": "整理既有功能的操作流程、錯誤回饋、權限提示與待完成驗收；不把原型偽裝成完整功能。"
    },
    {
      "part": "5",
      "title": "Branding & Packaging｜品牌及打包",
      "description": "統一產品呈現與安裝／啟動體驗，減少開發工具式操作。"
    },
    {
      "part": "6",
      "title": "Performance & Stability｜效能與穩定性",
      "description": "評估長時間資源消耗、模型與攝影機生命週期、睡眠喚醒、異常復原、資料保存及整合回歸。"
    },
    {
      "part": "7",
      "title": "Final Release｜最終發布",
      "description": "完成指定驗收及版本文件，確認升級、還原及資料保留流程；另行取得正式合併與部署授權。"
    }
  ],
  "roadmapTitle": "v3.0｜Product Edition（未來規劃）",
  "features": [
    {
      "title": "桌寵本體與角色行為",
      "markdown": "- 桌面拖曳、重力落下、螢幕邊界與工作區域限制。\n- 在一般 Windows 視窗上緣站立、隨視窗移動；視窗消失後重新落下。\n- 自主走動、跨螢幕、閱讀、休息、坐下、睡覺及互動反應。\n- 普通、陪讀、休息、睡覺和活潑五種模式。\n- 動畫狀態機、優先順序、轉場、冷卻時間與角色台詞氣泡。\n- 設定及個人狀態保存、自我檢查與穩定性維護。\n\n特殊視窗、全螢幕或非一般 Windows 視窗的互動存在限制。"
    },
    {
      "title": "台詞與情境反應",
      "markdown": "- 以 320 條正式角色台詞為基礎，支援分類、語氣、權重、近期歷史與冷卻。\n- 每日首次見面、久離回歸、應用程式情境與互動節奏反應。\n- 根據狀況選擇說話、播放動作，或保持安靜。\n- 可獨立關閉角色反應，不影響原有手機事件與通知設定。"
    },
    {
      "title": "AI 對話",
      "markdown": "- 點擊艾莉開啟桌邊輸入框，支援中文輸入法與回覆氣泡。\n- 完整聊天視窗、多段對話紀錄、近期上下文及對話摘要。\n- 在桌寵內設定 Groq、模型及 API 金鑰。\n- 金鑰由 Windows 認證管理員保管；聊天資料與摘要保存在本機 SQLite。\n\n[AI 對話操作說明](docs/v2_6a_dialogue_product_ux.md)"
    },
    {
      "title": "手勢互動",
      "markdown": "- 以攝影機辨識四種正式靜態手勢，分別對應角色台詞。\n- 包含 UNKNOWN／NO_HAND、穩定確認、釋放門與冷卻機制。\n- 攝影機預設關閉；須另行準備所需依賴與本機模型。\n- 靜態手勢台詞不寫入 AI 聊天紀錄。\n\n[手勢安裝與模型](docs/v2_7a_hand_gesture_part1.md) · [v2.7a 驗收範圍](docs/releases/v2_7a_release.md)"
    },
    {
      "title": "Mini Skill System｜迷你技能系統",
      "markdown": "統一桌寵的功能呼叫入口，為後續多模態互動建立共同基礎。\n\n| Action ID | 功能 |\n| --- | --- |\n| `dialogue.say` | 顯示角色台詞 |\n| `chat.open` | 開啟 AI 聊天 |\n| `chat.history` | 開啟聊天歷史 |\n| `settings.open` | 開啟設定 |\n\nActionRouter 負責分派動作，ActionRegistry 管理已註冊功能與用途。本版不會自動載入外掛，也不包含 AI 自動工具執行。\n\n[技能核心](docs/v2_8a_part1_skill_core.md) · [Router 整合](docs/v2_8a_part3_router_integration.md)"
    },
    {
      "title": "應用程式／遊戲感知",
      "markdown": "- Windows 前景程式分類及應用情境辨識。\n- 共用 Recognition Core、辨識設定檔、ROI、Detector 及 Scene Resolver。\n- 《二重螺旋》以 WGC 取得前景畫面，在 RAM 中分析有限區域。\n- 扼守與驅離模式設定；驅離的完整事件與連戰能力仍關閉。\n- 不猜測未知遊戲事件或未經確認的精確輪數。\n\n[辨識模式架構](docs/v2_4a_dna_multi_mode_foundation.md)"
    },
    {
      "title": "手機連動／PWA 通知",
      "markdown": "- 可經區域網路或明確啟用的 Tailscale 私人網路查看桌寵及遊戲語意狀態。\n- 使用 WebSocket 更新狀態，以 PWA Web Push 傳遞符合條件的通知。\n- 連戰中途輪次不推播；確認整批連戰停止時才發送通知。\n- 手機服務、遠端連線及推播均須使用者主動啟用；失敗推播預設關閉。\n\n[私人遠端連動](docs/v2_1b_personal_remote_link.md) · [推播通知](docs/v2_1c_attention_aware_mobile_push.md)"
    }
  ],
  "markdown": "# Elysia Desktop Pet｜艾莉西亞互動桌寵\n\n> 從一個會在桌面上活動的小小角色，逐步成長為能與使用者互動、理解情境並提供個人化陪伴的 Windows 桌寵。\n\n艾莉西亞（艾莉）是一款以 Windows 為主要平台的互動式桌寵。她能在桌面走動、站在一般應用程式視窗上、播放角色動畫與台詞、進行 AI 對話及手勢互動，也能在限定範圍內感知《二重螺旋》的遊戲狀態，將已確認的事件傳遞到私人手機頁面。\n\n本專案並非單純的聊天機器人，而是首先建立一個具有角色行為與動畫的桌寵，再逐步擴充感知、互動及 AI 陪伴能力。\n\n## 目前版本\n\n**正式版：v2.8a.1（Mini Skill System 資料保留熱修復版）**\n\n| 用途 | 版本 | 目前狀態 |\n| --- | --- | --- |\n| 正式版／日常穩定基準 | **v2.8a.1 — Data Preservation Hotfix** | 已驗證、合併與部署。正式功能基準 `5ae77d3`；截至 2026-12-07，原有紀錄中的 main／正式版本基準為 `b40bfdc`。 |\n| 前一正式版 | v2.8a — Mini Skill System | 已發布，歷史功能基準 `a13de72`。 |\n| 歷史研究版 | v2.9a — Hand Interaction Extension | 研究檢查點 `742881b`；Part 1、2 PASS，Part 3 研究暫停，尚未完成正式空中書寫整合；未合併、未發布。 |\n| 開發封存版 | v2.10 — Personal AI Companion / Development Final | 已封存至 `8001f8f`；開發標籤 `v2.10-dev-final`，保留已實作功能、研究成果及未完成驗收。**不是正式發布版本。** |\n| 下一階段 | v3.0 — Product Edition | 已有產品化企劃；開發分支以 v2.10 封存點為基礎建立，Part 1 尚未開始。未發布。 |\n\n版本狀態依正式紀錄與開發檢查點整理，並不表示所有開發分支中的功能都已進入 main。版本編號與開發、驗收、合併、發布、部署狀態分開管理；`a`、`b`、`c` 等為功能迭代編號，不等同於 Alpha／Beta。\n\n- [v2.8a.1 正式發布紀錄](docs/releases/v2_8a_1_release.md)\n- [v2.8a 歷史發布紀錄](docs/releases/v2_8a_release.md)\n- [版本管理規範](VERSIONING.md)\n- [完整更新日誌](CHANGELOG.md)\n\n---\n\n## 正式版功能｜v2.8a.1\n\n以下僅列出正式版已有的功能；後面的研究封存與未來規劃不包含在本節。\n\n### 桌寵本體與角色行為\n\n- 桌面拖曳、重力落下、螢幕邊界與工作區域限制。\n- 在一般 Windows 視窗上緣站立、隨視窗移動；視窗消失後重新落下。\n- 自主走動、跨螢幕、閱讀、休息、坐下、睡覺及互動反應。\n- 普通、陪讀、休息、睡覺和活潑五種模式。\n- 動畫狀態機、優先順序、轉場、冷卻時間與角色台詞氣泡。\n- 設定及個人狀態保存、自我檢查與穩定性維護。\n\n特殊視窗、全螢幕或非一般 Windows 視窗的互動存在限制。\n\n### 台詞與情境反應\n\n- 以 320 條正式角色台詞為基礎，支援分類、語氣、權重、近期歷史與冷卻。\n- 每日首次見面、久離回歸、應用程式情境與互動節奏反應。\n- 根據狀況選擇說話、播放動作，或保持安靜。\n- 可獨立關閉角色反應，不影響原有手機事件與通知設定。\n\n### AI 對話\n\n- 點擊艾莉開啟桌邊輸入框，支援中文輸入法與回覆氣泡。\n- 完整聊天視窗、多段對話紀錄、近期上下文及對話摘要。\n- 在桌寵內設定 Groq、模型及 API 金鑰。\n- 金鑰由 Windows 認證管理員保管；聊天資料與摘要保存在本機 SQLite。\n\n[AI 對話操作說明](docs/v2_6a_dialogue_product_ux.md)\n\n### 手勢互動\n\n- 以攝影機辨識四種正式靜態手勢，分別對應角色台詞。\n- 包含 UNKNOWN／NO_HAND、穩定確認、釋放門與冷卻機制。\n- 攝影機預設關閉；須另行準備所需依賴與本機模型。\n- 靜態手勢台詞不寫入 AI 聊天紀錄。\n\n[手勢安裝與模型](docs/v2_7a_hand_gesture_part1.md) · [v2.7a 驗收範圍](docs/releases/v2_7a_release.md)\n\n### Mini Skill System｜迷你技能系統\n\n統一桌寵的功能呼叫入口，為後續多模態互動建立共同基礎。\n\n| Action ID | 功能 |\n| --- | --- |\n| `dialogue.say` | 顯示角色台詞 |\n| `chat.open` | 開啟 AI 聊天 |\n| `chat.history` | 開啟聊天歷史 |\n| `settings.open` | 開啟設定 |\n\nActionRouter 負責分派動作，ActionRegistry 管理已註冊功能與用途。本版不會自動載入外掛，也不包含 AI 自動工具執行。\n\n[技能核心](docs/v2_8a_part1_skill_core.md) · [Router 整合](docs/v2_8a_part3_router_integration.md)\n\n### 應用程式／遊戲感知\n\n- Windows 前景程式分類及應用情境辨識。\n- 共用 Recognition Core、辨識設定檔、ROI、Detector 及 Scene Resolver。\n- 《二重螺旋》以 WGC 取得前景畫面，在 RAM 中分析有限區域。\n- 扼守與驅離模式設定；驅離的完整事件與連戰能力仍關閉。\n- 不猜測未知遊戲事件或未經確認的精確輪數。\n\n[辨識模式架構](docs/v2_4a_dna_multi_mode_foundation.md)\n\n### 手機連動／PWA 通知\n\n- 可經區域網路或明確啟用的 Tailscale 私人網路查看桌寵及遊戲語意狀態。\n- 使用 WebSocket 更新狀態，以 PWA Web Push 傳遞符合條件的通知。\n- 連戰中途輪次不推播；確認整批連戰停止時才發送通知。\n- 手機服務、遠端連線及推播均須使用者主動啟用；失敗推播預設關閉。\n\n[私人遠端連動](docs/v2_1b_personal_remote_link.md) · [推播通知](docs/v2_1c_attention_aware_mobile_push.md)\n\n---\n\n## 開發歷程\n\n以下依版本編號排列，而非僅列出 GitHub 上有獨立版本標籤的項目。歷史開發文件、程式碼快照、測試紀錄及正式發布是不同種類的證據；有開發文件不表示一定找得到當時的獨立 Commit，也不代表正式發布。\n\n### 第一階段｜v1.x：從靜態角色到完整桌寵\n\n| 版本 | 主題 | 開發內容與歷史狀態 |\n| --- | --- | --- |\n| v1.0–v1.4 | 原型階段 | 尚未補齊確切版本紀錄；不虛構各版功能。 |\n| v1.5 | Static Companion | 靜態優先、五種模式、右鍵切換、姿勢變化、點擊反應及早期台詞庫。最早可確認的 Git 初始提交為 `5078794`。 |\n| v1.6 | Hybrid GIF Edition | 平常靜態、互動時播放 GIF；加入揮手、跳躍、坐姿、打哈欠及睡眠等動畫。 |\n| v1.7a | Desktop Engine | 新增桌面物理引擎、螢幕邊界、工作區域、重力落下、滑鼠靠近及快速移動反應。 |\n| v1.7a Hotfix | Transparent Animation | 修正 GIF 灰色背景與尺寸異常，以透明 PNG 連續幀優先播放並保留原始素材。 |\n| v1.7 後續／v1.8 | Window Interaction & Autonomous Behaviour | 視窗平台跟隨、物理跳躍及自主行為；情緒、精力、好奇、無聊、注意力及睡意作為隱藏決策狀態。由 v1.9 歷史文件確認整合成果，不宣稱有獨立發布快照。 |\n| v1.9 | Complete Edition | 整合桌面引擎、自主行為、動畫狀態機、事件系統、設定介面、資料保存與效能策略。 |\n| v1.9.1 | Hotfix | 修正 v1.9 實機回饋問題；獨立 Git 快照 `8ca3980`。 |\n| v1.9.2 | Polish Edition | 自然轉場、走路減速、站久坐下、邊緣遲疑、相鄰雙螢幕走動及 8／16 方向注視支援；當時正式方向素材尚未齊備。 |\n| v1.9.3 | 64 Gaze Edition | 64 張滑鼠注視素材、8×8 網格判定、死區與鄰格平滑。 |\n| v1.9.4 | Official Head Motion | 改為 360°、64 方向的頭部轉向，加入獨立追蹤計時器、平滑及校正設定。 |\n| v1.9.5 | Stability Release | Watchdog、自動儲存、非正常關閉偵測、睡眠喚醒復原、螢幕變動、Mixed-DPI、自適應效能與日誌輪替。 |\n| v1.9.5.1 | Head Motion & Frame Speed Hotfix | 嘗試上半身與下半身融合，調整主要連續幀動畫的預設播放速度。 |\n| v1.9.5.2 | No Gaze Hotfix | 移除未達預期的滑鼠視線追蹤與 64 方向轉頭功能；素材保留但不參與執行。Git 基準 `a1cd55d`。 |\n| v1.9.5.3 | Maintenance Baseline | 修復 GIF 備援回呼、移除殘留視線設定、修正巢狀預設合併與 GetTickCount64 型別。Git 基準 `bb30606`。 |\n\n歷史文件：\n\n- [v1.5](docs/v1_5_release_notes.md) · [v1.6](docs/v1_6_hybrid_gif_release_notes.md) · [v1.7a](docs/v1_7a_desktop_engine_release_notes.md) · [GIF Hotfix](docs/v1_7a_gif_hotfix_note.md)\n- [v1.9 完整版](docs/v1_9_release_notes.md) · [核心架構](docs/architecture_v1_9.md) · [v1.9.1](docs/v1_9_1_hotfix.md) · [v1.9.2](docs/v1_9_2_release_notes.md)\n- [v1.9.3](docs/v1_9_3_release_notes.md) · [v1.9.4](docs/v1_9_4_release_notes.md) · [v1.9.5](docs/v1_9_5_release_notes.md)\n- [v1.9.5.1](docs/v1_9_5_1_hotfix.md) · [v1.9.5.2](docs/v1_9_5_2_no_gaze_hotfix.md) · [v1.9.5.3](docs/v1_9_5_3_maintenance.md)\n\n### 第二階段｜v2.0：應用程式與遊戲感知\n\n| 版本 | 主題 | 開發內容 |\n| --- | --- | --- |\n| v2.0a | Application Awareness | 前景應用程式偵測、分類、切換防抖、情境及 Profile 架構。 |\n| v2.0b | Screen Awareness Core | Opt-in 畫面擷取、Template／HSV、ROI、背景工作層及 ENTER／ACTIVE／EXIT 狀態追蹤。 |\n| v2.0c | Duet Night Abyss Foundation | 建立《二重螺旋》唯讀遊戲模組、程序及焦點生命週期、GameEvent Schema 與擷取探測。實機發現 GDI 畫面凍結、失真。 |\n| v2.0c.1 | Windows Graphics Capture | 加入 HWND 導向的 WGC 擷取後端，統一 RAM 中的影格；完成畫面正確性、DPI、前景與重啟等指定實機驗收。 |\n| v2.0d | Duet Night Abyss Recognition | 辨識任務完成、結算及失敗，以小型 ROI 和 HSV 模板輸出唯讀事件。 |\n\n歷史文件：[v2.0a](docs/v2_0a_application_awareness.md) · [v2.0b](docs/v2_0b_screen_awareness.md) · [v2.0c](docs/v2_0c_duet_night_abyss_foundation.md) · [v2.0c.1](docs/v2_0c_1_windows_graphics_capture.md) · [v2.0d](docs/v2_0d_duet_night_abyss_recognition.md)\n\n### 第三階段｜v2.1–v2.4：手機連動、角色反應與辨識核心\n\n| 版本 | 主題 | 開發內容 |\n| --- | --- | --- |\n| v2.1a | Mobile Link Foundation | LAN 手機連動、QR 配對、高強度 Token、HTTP／WebSocket、唯讀狀態與重連。 |\n| v2.1b | Personal Remote Link | 加入 Tailscale 私人裝置網路遠端查看；不開公網、不操作其他程式。 |\n| v2.1b.1 | Recognition Core | 將畫面辨識整理為可共用的 FrameContext、Label、ROI、Detector 和 Scene Resolver；維持原事件語意。 |\n| v2.1b.2 | Awareness Source Investigation | 調查遊戲日誌與 OCR 可行性，記錄研究結果；不代表 OCR 已正式導入。 |\n| v2.1c | Attention-Aware Mobile Push | 連戰完成監控、PWA Web Push、Android 鎖屏等指定實機驗收；中途不通知，失敗推播延後、預設關閉。 |\n| v2.2a | Dialogue System 2.0 | 正式導入 320 條角色台詞、Catalog／Selector、語氣、稀有度、歷史及冷卻機制。 |\n| v2.2b | Companion Reaction Core | 統一日常反應政策、互動抑制、應用情境與既有遊戲事件；完成指定日常及受控回歸驗收。 |\n| v2.3a | Recognition Core 2.0 | Anchored ROI、多證據場景辨識、時間穩定判定及唯讀開發者 Inspector。保留未完成實機項目。 |\n| v2.3b | DNA Full Run Awareness | 連戰進度狀態、結算與真正結束判定；只追蹤可靠觀察，不猜測精確總輪數。 |\n| v2.4a | Multi-Mode Recognition Foundation | 模式設定、共用證據、時間穩定判定與 UNKNOWN 安全降級；當時僅正式扼守設定。 |\n| v2.4b | Second Mode Integration | 加入驅離模式設定與正常 HUD 診斷；完整事件、連戰能力及實機驗收延後。 |\n| v2.4c | Round Recognition & Mobile UI 2.0 | 中文手機首頁、可靠輪數表示及固定數字區域候選辨識；數字辨識預設關閉，保留未完成聯合實機驗收。 |\n\n歷史文件：\n\n- [v2.1a](docs/v2_1a_mobile_link_foundation.md) · [v2.1b](docs/v2_1b_personal_remote_link.md) · [v2.1b.1](docs/v2_1b_1_recognition_core.md) · [v2.1c](docs/v2_1c_release_notes.md)\n- [v2.2a](docs/v2_2a_release_notes.md) · [v2.2b](docs/v2_2b_release_notes.md)\n- [v2.3a](docs/v2_3a_release_notes.md) · [v2.3b](docs/v2_3b_release_notes.md)\n- [v2.4a](docs/v2_4a_release_notes.md) · [v2.4b](docs/v2_4b_release_notes.md) · [v2.4c](docs/v2_4c_release_notes.md)\n\n### 第四階段｜v2.5–v2.8：AI 對話、多模態互動與技能架構\n\n| 版本 | 主題 | 開發內容與狀態 |\n| --- | --- | --- |\n| v2.5a | Animation Engineering | 角色動畫素材與正式動畫工程研究；未合併、未正式發布，開發成果與素材保留。 |\n| v2.6a | Dialogue AI | 正式加入 Groq LLM 對話、中文輸入、氣泡、聊天視窗、多對話、本機資料保存與摘要。 |\n| v2.7a | Hand Gesture Interaction | 導入攝影機靜態手勢辨識、安全門控與角色反應；已發布，依驗收文件限定支援範圍。 |\n| v2.8a | Mini Skill System | 建立動作路由、技能核心、統一功能入口與已註冊動作管理；正式發布。 |\n| **v2.8a.1** | **Data Preservation Hotfix** | 修正設定／個人資料的暫時 I/O 風險，進行保留資料的更新及部署；目前正式版本。 |\n\nv2.6b 等曾列於早期規劃中的後續版本，不強行視為已完成版本；對話摘要已納入 v2.6a 的實際功能範圍。未有足夠證據的其他版本不憑推測補寫發布紀錄。\n\n歷史文件：[v2.6a 對話](docs/v2_6a_dialogue_product_ux.md) · [v2.7a](docs/releases/v2_7a_release.md) · [v2.8a](docs/releases/v2_8a_release.md) · [v2.8a.1](docs/releases/v2_8a_1_release.md) · [資料保留修正](docs/maintenance/v2_8a_1_data_preservation.md)\n\n---\n\n## v2.9a｜Hand Interaction Extension（歷史研究版）\n\nv2.9a 延伸原有攝影機手勢與 Mini Skill System，希望讓手部互動不再只觸發固定台詞，而能路由至桌寵功能，並研究空中書寫。\n\n| 階段 | 內容 | 研究狀態 |\n| --- | --- | --- |\n| Part 1 | 手勢與技能綁定 | PASS |\n| Part 2 | 空中書寫核心 | PASS |\n| Part 3R.1 | 資料域差異分析 | 初步完成 |\n| Part 3R.2 | 真人多模型比較 | 研究完成 |\n| Part 3R.3 | 前處理最佳化 | 未開始／暫停 |\n| Part 3R.4–3R.5 | 後續辨識研究及收斂 | 尚未完成 |\n| Recognition Runtime | 正式辨識執行層整合 | 未開始 |\n| Part 4 | 桌寵整合 | 未開始 |\n\n- 研究分支：`feature/v2.9a-hand-interaction`\n- 保留檢查點：`742881b3af8d138aa47ee0fefdeab59292a0bd00`\n- 研究進度文件：[v2.9a Development Checkpoint](https://github.com/gamehanker/elysia-desktop-pet/blob/742881b3af8d138aa47ee0fefdeab59292a0bd00/docs/v2_9a_development_checkpoint.md)\n\n空中書寫候選結果與真人比較屬研究證據，不代表辨識器已完成、已凍結或具備穩定的正式應用準確率。v2.9a 本身未完成正式驗收及發布；後續 v2.10 保留相關研發成果。\n\n## v2.10｜Personal AI Companion（Development Final）\n\nv2.10 的方向由單一手部互動擴充為更完整的個人 AI 陪伴桌寵，讓原有桌寵本體、感知、記憶、互動與生活功能能夠透過共同架構運作。\n\n### 已保留的開發內容\n\n| 領域 | 開發成果 | 驗收與限制 |\n| --- | --- | --- |\n| 多模態互動 | 語音、九種候選手勢、空中書寫 | 開發功能／研究成果；真人手勢、空中書寫、麥克風與自然語音待驗收。 |\n| Face Vision | 張嘴辨識原型 | 真人及攝影機驗收尚未齊備。 |\n| AI 記憶 | 長期記憶相關功能 | 開發版功能，真實服務及使用情境仍須確認。 |\n| 活動感知 | 活動統計及跨應用情境 | 跨應用活動統計、鍵鼠資料邊界及實機驗收待確認。 |\n| 角色陪伴 | 主動陪伴、抽獎與收藏 | 已保留開發成果；不視為正式發布。 |\n| 生活工具 | 計時、提醒、待辦事項 | 開發版功能，仍須依個別驗收紀錄判斷。 |\n| AI 工具 | 受控 AI 工具呼叫及技能路由 | 保留已知 `SKILL_EXECUTION_FAILED`／`Routing failed.` 問題，不宣稱已完全穩定。 |\n\n### 封存狀態\n\n- 開發分支：`feature/v2.10a-personal-ai-companion`\n- v2.9a 研究檢查點 `93150cf` 保留於後續開發脈絡，不重新訓練空中書寫模型。\n- 封存前工程檢查點 `d854b21` 的紀錄顯示 Python 回歸 1,048 項、Mobile 21 項通過；這是該次工程測試結果，不等同於全部真人驗收。\n- **Development Final 封存提交：** [`8001f8f`](https://github.com/gamehanker/elysia-desktop-pet/commit/8001f8f75f4182217b10f38131e7bc2cf97442f3)\n- **開發封存標籤：** [`v2.10-dev-final`](https://github.com/gamehanker/elysia-desktop-pet/tree/v2.10-dev-final)\n\n真人手勢、張嘴、自然語音、跨應用鍵鼠、真實 Groq、睡眠喚醒及長時間穩定性仍有待驗收的項目。封存代表開發成果已保存，**不代表完成正式產品發布，也不取代 v2.8a.1 正式版。**\n\n---\n\n## v3.0｜Product Edition（未來規劃）\n\n**目標：完成艾莉桌寵的產品化收尾，而不是繼續無限制地增加功能。**\n\nv3.0 將以 v2.10 Development Final 為開發基礎，把歷經多個版本逐步建立的功能整理成完整、易用、可安裝、可維護的個人 AI 陪伴產品。\n\n截至 2026-12-07，`feature/v3.0-product-edition` 已以 `8001f8f` 封存點建立；Part 1 尚未開始。以下為既定產品化企劃方向，不是正式版已完成能力。\n\n| Part | 階段 | 規劃目標 |\n| --- | --- | --- |\n| 1 | Product Audit｜產品稽核 | 盤點實際功能、歷史技術債、驗收缺口、資料安全及已知錯誤，確認下一階段範圍。 |\n| 2 | Design System｜設計系統 | 統一介面視覺、元件、色彩、文字、提示與互動狀態。 |\n| 3 | Control Center｜控制中心 | 整合原有設定、功能入口與狀態資訊，降低使用者找功能及理解設定的難度。 |\n| 4 | Feature Polish｜功能精修 | 整理既有功能的操作流程、錯誤回饋、權限提示與待完成驗收；不把原型偽裝成完整功能。 |\n| 5 | Branding & Packaging｜品牌及打包 | 統一產品呈現與安裝／啟動體驗，減少開發工具式操作。 |\n| 6 | Performance & Stability｜效能與穩定性 | 評估長時間資源消耗、模型與攝影機生命週期、睡眠喚醒、異常復原、資料保存及整合回歸。 |\n| 7 | Final Release｜最終發布 | 完成指定驗收及版本文件，確認升級、還原及資料保留流程；另行取得正式合併與部署授權。 |\n\n### v3.0 的開發範圍\n\n- 以現有能力的整合、整理、穩定與產品體驗為主。\n- 不新增獨立大型功能，不重新訓練空中書寫模型，不重新製作整套角色動畫。\n- 工程 PASS、真人實機 PASS、使用者豁免及未驗收須分別記錄。\n- v2.10 的已知問題必須保留，未完成功能不得直接標示為 RELEASED。\n- 目標是在產品化完成後轉入維護期，而非宣稱所有未來研究都已實現。\n\n早期路線圖曾把 v3.0 定位於 Long-term Companion（長期記憶與角色成長）；相關能力方向已在 v2.10 研究擴充。本次採用後來確定的 v3.0 Product Edition 產品化收尾企劃。\n\n---\n\n## 開始使用（正式版）\n\n1. 使用 Windows 並保留完整的專案目錄。\n2. 執行 `install_dependencies.bat`，安裝核心與 WGC 依賴。\n3. 執行 `run_pet.bat` 啟動桌寵，從右鍵選單調整設定、啟用所需功能。\n4. 若需 AI 對話，在指定桌寵設定視窗中輸入 Groq API 金鑰及模型。\n5. 若需攝影機手勢，依模型說明另行準備本機依賴及模型檔。\n6. 若需 Mobile Link／Push，須由使用者明確啟用；一般本機桌寵使用不需 Tailscale Funnel。\n\n不要把開發封存版當成正式更新套件，也不要直接使用開發版覆蓋日常使用者資料。正式更新與還原須保留設定、聊天、SQLite、配對與憑證；未來的正式部署仍須另行授權。\n\n## 隱私、安全與已知限制\n\n- 攝影機及遊戲畫面在 RAM 處理；不將原始影格、視窗標題、執行路徑或擷取資料傳給手機、LLM 或其他服務。\n- 啟用 AI 對話與摘要時，所需的有限文字會傳送至使用者指定的 AI 服務。金鑰由 Windows 認證管理員保存，不納入 Git。\n- 遊戲模組保持 `observe_only`，不控制鍵盤滑鼠、不讀取遊戲記憶體、不注入；DNA 不退回已知失真的 GDI 擷取。\n- DNA 已驗證範圍主要為扼守、2560×1440；驅離完整事件與連戰能力仍關閉。\n- 數字辨識預設關閉，不猜總輪數。v2.4c 完整連戰重測、桌面完成目視與 Android 真實連戰鎖屏送達的驗收缺口仍保留，不能以較早或受控測試取代。\n- 正式版攝影機睡眠／喚醒復原、長時間攝影機測試及廣泛裝置辨識準確率尚未完整實測。\n- v2.8a.1 已修復指定資料保存問題，但不保證斷電或任意多程序同時寫入下的完整保護。真實 Groq 未於該熱修復重新測試，中文真人驗收使用明確標記的本機 Mock。\n- v1.9.5.2 起已移除滑鼠視線追蹤與 64 方向轉頭；素材存在不代表功能可使用。\n- v2.5a 動畫工程、v2.9a 進階手部互動以及 v2.10 語音、長期記憶、Face Vision、空中書寫、生活與 AI 工具研究／開發成果不應被誤認成 v2.8a.1 正式功能。\n- v2.8a.1 不包含正式 OCR、Face Vision、自然語音或長期語意記憶功能。\n\n## 文件與版本追溯\n\n| 文件 | 用途 |\n| --- | --- |\n| [CHANGELOG.md](CHANGELOG.md) | 歷史功能、修正、暫停開發及完整舊版 README 紀錄。 |\n| [VERSIONING.md](VERSIONING.md) | 版本編號與開發、驗收、合併、發布、部署狀態規範。 |\n| [AGENTS.md](AGENTS.md) | 開發、驗證與 Git 工作規範。 |\n| [release_manifest.json](release_manifest.json) | 正式版本、使用者選擇及研究狀態 Metadata。 |\n| [docs/](docs/) | 各階段的設計、架構、測試與歷史開發文件。 |\n| [v2.8a 發布紀錄](docs/releases/v2_8a_release.md) | 正式歷史基準與發布證據。 |\n| [v2.8a.1 發布紀錄](docs/releases/v2_8a_1_release.md) | 目前正式版的修正與發布狀態。 |\n| [v2.8a.1 資料保留紀錄](docs/maintenance/v2_8a_1_data_preservation.md) | 資料安全、熱修復及實際驗收證據。 |\n\n歷史文件內的「目前」、「下一步」、「未合併」等敘述，屬於文件撰寫當時的狀態。正確的版本追溯須結合 Git、實際程式、驗收與部署紀錄，不以文件標題代替發布證明，也不回填不存在的 PASS。\n\n**正式版仍為 v2.8a.1。v2.9a 已保留研究紀錄，v2.10 已封存開發成果，v3.0 為尚未開始施工的產品化企劃。**\n"
};
