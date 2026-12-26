# 專案知識庫（`nz-super-pension`）

> 嚴格隔離本專案知識；四層結構依 `webapp-kit/docs/KNOWLEDGE.md` 維護。

## 1. 🎯 願景、憲法與真人原話
- **產品定位**：NZ Superannuation Rates（紐西蘭 NZ Super 65 歲退休金）— 讓紐西蘭退休族與家人 1 秒查清不同居住型態（獨居、合住、夫妻）與稅碼（`M` / `S` / `SH`）的雙週與全年稅前／稅後實領金額。
- **品味憲法**：極簡明快、零廉價 emoji 當主圖示、數字等寬（`tabular-nums`）不抖動、首屏 1 秒可用、手機單手按鈕 ≥ 44×44px、零外部 CDN、零上傳隱私底線。
- **(A) 類地區鐵律**：ISO 3166-1 alpha-2 `data-region="NZ"`；清楚標示適用國家 New Zealand (`NZ`) 與官方常數來源及免責聲明；`#moreApps` 只放「？」彈窗底部，`#share` 依 R053 放「？」彈窗頂端。

## 2. 💡 給人看的技術真相與決策依據
- **MSD 扣稅計算與官方表對齊**：Work and Income (MSD) 公布之 `S`（17.5%）與 `SH`（30%）雙週淨額並非直接對雙週毛額乘以 `(1 - rate)`，而是先換算成週毛額並無條件捨去至整數紐幣後計算 PAYE 週扣額，再乘以 2 回推雙週淨額；因此程式內直接硬編官方公布的精確雙週金額，不自行四捨五入推算，確保與 Work and Income 網頁分毫不差。
- **2025–26 與 2026–27 雙年度支援**：每年 4 月 1 日 NZ Super 會依平均薪資調整；本工具預設為最新 2026–27（from 1 Apr 2026），同時於「？」保留切換至 2025–26（1 Apr 2025 – 31 Mar 2026）供對帳或跨年度查詢。
- **Beta 期單語與 18 語系清單分離**：Beta 階段 UI 先維持 `[en]`（其餘語系回退 `en`），但 `tools/directory-names.json` 必須從第一天就填齊全部 18 語系的簡短在地名稱並註明適用紐西蘭。

## 3. ⭐ 核心決策與踩坑解法
- `Couple · One qualifies (partner not included)` 與 `Couple · Both qualify (per person)` 在 MSD 費率表中對合格申請人本人的每兩週毛額／淨額完全相同，但為避免使用者困惑仍明確區分顯示為兩個獨立選項。
- 主畫面的 `toast` 必須使用 `popover="manual"`（R098），否則在「？」`<dialog>` 開啟時按「分享」複製連結，Toast 會被 `<dialog>` top-layer 遮住看不到。

## 4. 📥 近期收件區
- （無待處理項目；等待 GH 發布員統一建倉上架。）
