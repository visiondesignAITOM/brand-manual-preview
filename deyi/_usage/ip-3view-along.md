# 阿隆立體三視圖（PNG）使用說明

## 這是什麼

阿隆的正面、側面、背面三視圖（PNG，2400×1350）。依平面定稿製作，是**公仔、立牌、人偶裝等立體應用的比例與體積參考**，也是用 AI 生成角色新角度、新姿勢時最重要的參考圖。

## 立體打樣怎麼用

- 打樣時正、側、背三視同步對照，確認比例與體積。
- 檢查重點：扛鍋方向、紅毛巾、胸前「滷」字小袋、比讚手勢；背面確認髮旋與背心剪裁。
- 周邊先少量、高質感，再依反應擴充；不為壓低成本選用讓角色顯得廉價的材質。
- 立體品的顏色以母檔六色為準，CMYK、特別色與材質色依打樣核定。
- 三視圖是比例參考，**平面應用不要直接拿三視圖的立體質感圖來用**，平面一律用平面定稿。

## 用 AI 生圖：直接照做

1. **上傳參考圖**：把這張三視圖丟進生圖工具的「參考圖／角色參考／image prompt」欄位（Midjourney 可用 `--cref`；ChatGPT、Gemini、Firefly 直接附圖）。需要平面風格時，再加一張平面定稿匯出的 PNG 或動作圖當風格參考。
2. **貼角色固定描述＋動作＋風格**：把下面的指令貼上。指令預設是定稿的招牌姿勢、白底；要換姿勢，就把姿勢那一段換成你要的動作（持物也一起換，不要同時保留招牌持物）；要背景，就把 `plain white background` 換成場景描述。
3. **貼負面指令**。
4. **比對**：生成結果和三視圖、平面定稿並排，照文末清單逐項核對。

### 角色固定描述

### 阿隆｜料理職人

- **外觀固定描述**：Q 版大頭小身的男性：深褐短髮、頭頂一撮翹起的髮旋、圓臉、小圓眼與淺笑；脖子掛紅色毛巾；米白色無袖背心；胸前用細繩掛一個深褐小布袋，袋上寫白色「滷」字；深褐短褲、黃色圓頭鞋。定稿招牌姿勢：一手比讚，另一手把一個裝滿鐵蛋的大灰色滷鍋扛在肩上（做其他動作時，這個姿勢與滷鍋換成該動作的持物）。
- **固定辨識（核對重點）**：髮旋、紅毛巾、胸前「滷」字小袋、比讚手勢、米白背心、深褐短褲、黃鞋、肩扛大滷鍋（鍋內鐵蛋）
- **不能改**：不改髮型、不加鬍子或眼鏡；「滷」字不能換字或拿掉；不單獨對外主打（阿隆只用在觀光工廠導覽、料理與品牌故事）
- **說話方式**：憨厚老實、講工夫。例：「這鍋滷汁，是一天一天顧出來的。」不誇大產地或製程。

### 指令：平面插畫風（社群、簡報、討論構圖用）

```text
a chibi Taiwanese man with a big head and small body, short dark brown hair with a cowlick on top, round face, small round dark eyes, gentle smile, a red towel around his neck, an off-white sleeveless tank top, a small dark brown pouch on a string at his chest printed with the white Chinese character 滷, dark brown shorts, round yellow shoes, one hand giving a thumbs-up, the other hand carrying a large grey stock pot full of braised eggs on his shoulder, plain white background, flat 2D vector character illustration, thick rounded dark brown (#603913) outlines, solid flat fills only, no gradients, no shading, no glow, no drop shadow, warm limited palette: dark brown #603913, skin #FAE7D2, off-white #F9F2E6, red #C66247, yellow #FDCB4B, grey #CFC5B6, friendly Taiwanese food-brand mascot style, clean edges
```

負面指令（工具有「negative prompt／不要出現」欄位時貼這段）：

```text
realistic human, photorealistic skin, extra fingers, extra limbs, different hairstyle, different outfit, changed colors, neon colors, gradients, glow, drop shadow, distorted proportions, stretched or squashed body, cropped face, missing props, random extra text, watermark, extra logos or brand marks, medical symbols, certification badge
```

### 指令：立體公仔風（周邊、立牌提案用）

```text
a chibi Taiwanese man with a big head and small body, short dark brown hair with a cowlick on top, round face, small round dark eyes, gentle smile, a red towel around his neck, an off-white sleeveless tank top, a small dark brown pouch on a string at his chest printed with the white Chinese character 滷, dark brown shorts, round yellow shoes, one hand giving a thumbs-up, the other hand carrying a large grey stock pot full of braised eggs on his shoulder, full body, front view, 3D vinyl toy figure, smooth matte plastic, soft studio lighting, white background, same proportions and colors as the reference turnaround: dark brown #603913, skin #FAE7D2, off-white #F9F2E6, red #C66247, yellow #FDCB4B, grey #CFC5B6
```

負面指令（工具有「negative prompt／不要出現」欄位時貼這段）：

```text
realistic human, photorealistic skin, extra fingers, extra limbs, different hairstyle, different outfit, changed colors, neon colors, distorted proportions, stretched or squashed body, cropped face, missing props, glossy cheap plastic, random extra text, watermark, extra logos or brand marks, medical symbols, certification badge
```

### 指令：補一個新角度（例如四分之三側面）

```text
Using the attached turnaround sheet as the exact character reference, draw the same character from a three-quarter front view, full body, keep every proportion, prop and color identical to the reference: a chibi Taiwanese man with a big head and small body, short dark brown hair with a cowlick on top, round face, small round dark eyes, gentle smile, a red towel around his neck, an off-white sleeveless tank top, a small dark brown pouch on a string at his chest printed with the white Chinese character 滷, dark brown shorts, round yellow shoes, one hand giving a thumbs-up, the other hand carrying a large grey stock pot full of braised eggs on his shoulder, 3D vinyl toy figure, smooth matte plastic, soft studio lighting, white background, same proportions and colors as the reference turnaround: dark brown #603913, skin #FAE7D2, off-white #F9F2E6, red #C66247, yellow #FDCB4B, grey #CFC5B6
```

## 角色色彩（母檔原值）

| 色名 | HEX | 用在哪裡 |
|---|---|---|
| 深褐 | #603913 | 身體、頭髮、線條、圍裙、短褲 |
| 膚色 | #FAE7D2 | 臉、手、腳 |
| 米白 | #F9F2E6 | 阿隆背心 |
| 紅 | #C66247 | 毛巾、頭巾、手套、帽帶 |
| 黃 | #FDCB4B | 鞋、阿卿上衣、碗 |
| 灰 | #CFC5B6 | 滷鍋、漏勺 |

以上為螢幕用 RGB 色值，一律用平面定稿原值，不從照片、生成圖或印刷品重新取色；CMYK 與特別色於送印前依印刷廠打樣核定。

## 禁止事項（任何用途都適用）

- 生成工具做出的角色圖，**不能取代定稿**；未逐項比對定稿前，不作正式對外素材、不直接發布。
- 不拉長、壓扁、斜切變形；不改臉型、五官、局部比例；不省略配件或道具；不任意改色；不加發光或陰影特效。
- 不裁切五官；不放在對比不足的底色上；不低解析度放大。
- 角色不說功效、不提供營養建議（不說保健、療效、降血壓、抗老、銀髮專用）；不畫成像認證標章。
- 不遮擋成分、營養標示、有效期限等法定標示。
- Logo 優先：角色不壓在 Logo 上、不取代 Logo；並排時角色高度建議不超過 Logo 高度的 2 倍。
- 真人秀卿姐出現時，Q 版阿卿不同框。
- 第三方（合作商品、媒體、活動、展會廠商）使用須先取得企業書面同意，並經審稿窗口檢查。

## 生成後的比對清單

拿生成結果和定稿（平面定稿、立體三視圖、動作圖）並排，逐項打勾才可以進入審稿：

- [ ] 角色比例與定稿一致（頭身比、手腳長度、道具大小）
- [ ] 固定辨識元素都在、位置正確（見上方「固定辨識」）
- [ ] 顏色是母檔六色，沒有新增或偏色
- [ ] 沒有多出手指、五官、文字或不明符號
- [ ] 線條是深褐色粗線收邊，沒有漸層、陰影、發光
- [ ] 出場角色符合場景選角（對外單一接觸點用鐵蛋哥）
- [ ] 角色台詞沒有功效、營養說法

不符合的地方，改回定稿重製（平面應用以平面定稿向量檔套合），不要用修圖硬補。
