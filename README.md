# 員山豆花（中和店）商品官網首頁

純靜態響應式單頁，無 build step。所有資源皆為相對路徑，可直接以 GitHub Pages 預覽部署
（Pages 來源選 `main` 分支根目錄後，網址為 `/yuanshan-douhua/`）。

## 檔案
- `index.html` — 首頁（Hero、三步驟點法、菜單、季節限定、品牌故事、門市與外送）
- `styles.css` / `script.js` — 樣式與互動；菜單價格集中在 `script.js` 的 `MENU` 物件，改價只改一處
- `assets/logo-signboard.svg` — 正式 Logo（A 傳統招牌，Kevin 選定；B／C 提案檔保留於 repo 供參考）
- `assets-data.js` — AI 生成商品圖（WebP 壓縮後 base64 內嵌）
- `hero-video.js` — AI 生成 Hero 動態背景影片（MP4 壓縮後 base64 內嵌，延後載入）

> 註：圖片／影片先以壓縮內嵌方式存放（推送工具僅支援文字檔）；之後可拆成
> `assets/` 下的獨立 `.webp` / `.mp4` 檔案，`script.js` 改讀相對路徑即可。
> 商品圖片為 AI 生成提案素材，實品以門市供應為準；有實拍照片後可直接替換。

## 本機預覽
```sh
python3 -m http.server 8000
# 開 http://localhost:8000/yuanshan-douhua/
```
