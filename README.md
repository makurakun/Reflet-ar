# reflet

写真だけで返事するSNS「reflet（ルフレ）」のテスト版です。

- アプリ本体: https://makurakun.github.io/Reflet-ar/
- 猫耳カメラ単体（旧版・凍結）: https://makurakun.github.io/Reflet-ar/camera.html

## ファイル

| ファイル | 役割 |
| --- | --- |
| `index.html` | アプリ本体（画面・投稿・加工・保存・リアルタイム猫耳カメラ）。**修正はこのファイルだけに入れる** |
| `worker.js` | 顔認識（MediaPipe Face Landmarker）を別スレッドで動かす |
| `camera.html` | 猫耳カメラ単体の旧版。**凍結しており、今後は更新しない** |

## データ

今は写真をスマホの中（IndexedDB）にだけ保存しています。本番（Firebase）への切り替え口は `index.html` の `PROD` の1か所だけで、無効の間は必ず端末内のテスト版として動きます。
