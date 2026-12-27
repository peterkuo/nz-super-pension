# 專案交接（`nz-super-pension`）

## 目標與使用情境
- **產品名稱**：NZ Superannuation Rates（中文：紐西蘭 NZ Super 65 歲退休金）
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 `data-region="NZ"`（New Zealand）。
- **使用情境**：紐西蘭 65 歲以上退休人士或家屬快速查詢 Work and Income (MSD) NZ Superannuation 各居住型態（單身獨居／單身合住／夫妻皆符合單人與合計／夫妻僅一方符合）在 `M`、`S`（17.5%）、`SH`（30%）稅碼下的每兩週、每週與全年（26 個雙週）稅前與稅後實領金額，並一眼對比不同稅碼的年度差距。

## 使用者已確認的偏好、專案例外及原因
- **首發狀態**：`v001 · Beta`（`version.js` 為 `v001`，頁首低調純文字顯示 `v001 · Beta by TaiOne`）。
- **語系政策**：依 `webapp-kit/languages.md` (A) 類規則於 Beta 期先提供 `[en]` 英文介面，其餘瀏覽器首選語系一律自動回退 `en`；公開清單 `tools/directory-names.json` 已填齊全部 18 語系簡短在地名稱並註明 New Zealand / NZ。轉正前須補齊 18 語系 UI 與 5 角色 Persona QA。
- **雙導流按鈕**：
  - `#moreApps` 固定指向 `https://peterkuo.github.io/webApps/`（`target="_blank" rel="noopener noreferrer"`，無參數），只放在「？」說明彈窗底部（`#feedback` 旁），絕不放主頁。
  - `#share` 依 R053（純個人／家庭試算工具）放在「？」說明彈窗頂端，守住主頁極簡。
- **官方常數雙年度**：預設 **2026–27（from 1 Apr 2026）**，並於「？」提供切換至 **2025–26（1 Apr 2025 – 31 Mar 2026）**。

## 檔案分工、資料保存、版本與快取機制
- `calc.js`：純函式計算引擎與 MSD 官方雙年度費率常數（`RATE_SCHEDULES`、`computeSuperBreakdown`、`normalizeConfig`）。
- `app.js`：UI 狀態控制、即時切換、`localStorage` 本機偏好保存（`nz-super-pension.state.v1` 與 `nz-super-pension.language`，全包 `try/catch`）、複製摘要與 Undo 重置。
- `locales.js`：英文語系字典與語系匹配／回退邏輯。
- `sw.js`：瀏覽器自動查版與獨立已安裝快取（涵蓋 `./calc.js` 與全部本機資產）。

## 單檔離線版產生與驗收、授權和素材來源
- `node tools/offline.mjs`／`node tools/prepare-preview.mjs` 產出零 CDN 單檔 `offline.html`，保留 `#moreApps` 與 `#feedback` 兩組精確白名單外部連結並完整嵌入 `LICENSE`（MIT © 2026 TaiOne）。
- 圖示 `icons/app-{180,192,512}.png` 由 `tools/icons.mjs` 純程式以 Node `zlib` 繪製，無外部素材依賴。

## 本次更新的通用偏好與範本同步狀態
- 由 `webapp-kit` 最新範本建立並對齊 `docs/TASTE.md`、`languages.md`、`publishing.md` 與 `stability-lint` / `stability-smoke` 規範。

## 共用 webApps.html 與 GitHub 公開 webApps 目錄各自的登記及驗收狀態
- **Local 清單（`catalog.mjs`）**：已於本輪登記 `nz-super-pension`（"NZ Superannuation Rates"）。
- **GitHub 建倉與公開目錄（`webApps`）**：**尚未建倉／未推送**；依 GH 單線發布解耦規範，本對話已完成乾淨本機提交，**待 GH 發布員統一建倉、推送 `main`、啟用 Pages（`https://peterkuo.github.io/nz-super-pension/`）並投遞 `directory-queue`（帶 `data-region="NZ"` 與 `Beta` 標記）**。

## 本機預覽、測試、建置及發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品管檢查：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nz-super-pension --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nz-super-pension
```

## GitHub 儲存庫、分支、Pages 來源、正式網址
- 預期儲存庫：`peterkuo/nz-super-pension`（尚未建倉，待 GH 發布員統一建立）
- 本機分支：`main`
- 預期 Pages 來源：`main` 根目錄
- 預期正式網址：`https://peterkuo.github.io/nz-super-pension/`

## 如何查核線上版本與本機待發布內容
- 尚未建倉前，本機提交即為完整待首發內容；建倉發布後以 `git rev-parse HEAD` 與 `git ls-remote origin refs/heads/main` 比對。

## 統計、搜尋驗證及索引狀態
- `site.js` 已配置 GoatCounter（端點 `https://taione.goatcounter.com/count`，固定路徑 `/nz-super-pension/`，僅於正式公開站連線且非離線／非內嵌框送出）。

## 已測項目與結果、實機待測項目
- `node tools/icons.mjs`：PASS（產出 `icons/app-{180,192,512}.png`）。
- `node tools/prepare-preview.mjs`：PASS（確認 `v001` 並產出零 CDN 單檔 `offline.html`）。
- `node --test tools/verify.mjs`：PASS（19/19 通過：更新提示、`(A)` 類 `[en]` 語系與回退、2025–26/2026–27 官方費率與 `M/S/SH` 計算精度、`offline.html` 與 `#moreApps`/`#feedback` 精確白名單、SW 預快取一致性、18 語 `directory-names.json`、無孤兒控件）。
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs nz-super-pension --strict`：PASS（0 errors, 0 warnings）。
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs nz-super-pension`：PASS（5/5 gates：clean-load、corrupt-storage、3 viewports zero overflow、offline-mode、rapid-clicks）。
- 無頭 Edge DOM Hit-Test & `file://offline.html` 互動檢查：PASS（桌面 `1280×800` 與手機 `390×844` 全 15 個可見互動控件 ≥ 44×44px、無遮擋、0 水平溢位；`file://offline.html` 互動與 `<dialog>` 正常）。
- **實機待測項目**：iPhone Safari 與 Android Chrome 加入主畫面、離線啟動與區網實機觸控手感。

## 已知限制與下一步
1. 由常駐窗口「**GH 發布員**」依序排隊建倉、推送 `main`、啟用 GitHub Pages 並投遞 `directory-queue`（標註 `data-region="NZ"` 與 `Beta`）。
2. 日後拍板轉正式版時：補齊 18 語系 UI 翻譯、通過 5 角色黑盒假人驗貨（Persona QA）、移除 `Beta` 標記並編下一版發布。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T00:38:10.825Z
- **GitHub 儲存庫**：https://github.com/peterkuo/nz-super-pension（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/nz-super-pension/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs nz-super-pension --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
