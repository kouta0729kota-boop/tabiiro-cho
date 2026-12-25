# たびいろ帖 VS Code用コード

旅行記録アプリ「たびいろ帖」の6画面MVPです。  
日本地図の都道府県が、通過・降り立った・観光・宿泊の到達レベルに応じて色づき、県ごとのアルバムや日記、写真、同行者との共有アルバムを触れます。

フレームワークなし、APIキーなし、ビルド不要です。外部CDNや外部画像にも依存しないので、オフラインでも動きます。

## 開き方

### VS Code + Live Server

1. ZIPを解凍します。
2. VS Codeで `tabiiro-cho-vscode` フォルダを開きます。
3. Live Server拡張機能で `index.html` を開きます。

### ブラウザで直接開く

`index.html` をブラウザにドラッグ＆ドロップしても動きます。

PCで開くと、画面中央にスマホ本体風フレームが表示され、アプリはその中だけでスクロールします。実際のスマホ幅ではフレームが外れて全画面表示になります。

## スマホで開く

スマホ実機では、PCでLive Serverを起動し、同じWi-FiにつないだスマホのブラウザでPCのURLを開く方法が簡単です。

1. PCとスマホを同じWi-Fiにつなぎます。
2. VS Codeで `tabiiro-cho-vscode` フォルダを開き、Live Serverで `index.html` を起動します。
3. PCのIPアドレスを確認します。Windowsはコマンドプロンプトで `ipconfig`、Macは「システム設定 → Wi-Fi → 詳細」などで確認できます。
4. スマホのブラウザで `http://PCのIPアドレス:5500/` を開きます。例：`http://192.168.1.10:5500/`。ポート番号はLive Serverの表示に合わせてください。
5. 開けない場合は、PCのファイアウォールでVS Code／Live Serverの通信が許可されているか、PCとスマホが同じWi-Fiかを確認してください。

スマホ幅では二重のスマホ枠は表示されず、ノッチやホームバーを避けて全画面表示になります。写真追加では、写真ライブラリとカメラのどちらからでも選べます。

### ホーム画面に追加する（PWA）

`manifest.webmanifest`、アプリアイコン、service workerを入れているので、http/httpsで開いたときにホーム画面へ追加でき、基本ファイルはキャッシュされてオフラインでも開けます。`file://` で直接開いた場合はservice workerを登録しないため、エラーで止まることはありませんが、ホーム画面追加とオフラインキャッシュは使えません。

- iPhone（Safari）：ページを開く → 共有ボタン → 「ホーム画面に追加」 → 「追加」
- Android（Chrome）：ページを開く → 右上のメニュー → 「ホーム画面に追加」または「アプリをインストール」

注意：自宅Wi-Fiの `http://192.168...` のようなローカルURLでは、ブラウザの仕様でPWAのインストールやservice workerが制限される場合があります。その場合は、HTTPSで公開できる場所へ置くか、まずブラウザのブックマーク／ホーム画面ショートカットとして使ってください。記録は開いたURLごとにブラウザの `localStorage` へ保存されるため、PCで入れた記録とスマホで入れた記録は自動では同期しません。

## ファイル構成

```text
tabiiro-cho-vscode/
├─ index.html              … 画面の土台、スマホフレーム、ボトムナビ、PWA設定
├─ manifest.webmanifest    … ホーム画面追加用PWAマニフェスト
├─ service-worker.js       … 基本ファイルのオフラインキャッシュ
├─ icons/
│  ├─ icon-192.png         … PWAアイコン（192px）
│  ├─ icon-512.png         … PWAアイコン（512px）
│  ├─ apple-touch-icon.png … iPhoneホーム画面用アイコン（180px）
│  └─ icon.svg             … アイコンの元絵
├─ css/
│  └─ style.css            … 色、カード、地図、スタンプ、スマホ表示の見た目
├─ js/
│  ├─ data.js              … 47都道府県データ、実境界ベース地図SVGパス、サンプル記録
│  ├─ emblems.js           … 47都道府県章の公式色SVGデータ
│  └─ app.js               … 6画面の描画、記録保存、制覇率計算、共有アルバム操作
└─ README.md
```

## できること

- 地図：47都道府県を到達レベルで色分けし、県をタップしてカード表示。ズーム拡大／縮小・移動つき
- 県アルバム：訪問履歴、日付、行き先、コメント、写真、同行者、編集・削除
- 旅を記録：都道府県・日付・到達レベル必須。写真添付プレビュー付き。「帖に貼る」でスタンプ演出
- 共有アルバム：同行者、みんなの写真、コメント追加、招待リンクコピー、自分の地図への反映ON/OFF
- 県名一覧：地方ごとに47都道府県、検索、到達レベルフィルター。各県のアイコンは都道府県章
- マイページ：観光制覇率、踏破・宿泊・通過のみ、地方別制覇率、獲得スタンプ、集めた都道府県章、次に狙う県

県の最高レベルと制覇率は、記録から毎回再計算します。通過のみの県は観光制覇に数えません。

## 色の変え方

`css/style.css` の先頭にあるCSS変数を編集してください。

```css
:root {
  --paper: #FFF7E8;
  --vermillion: #E4572E;
  --indigo: #2F4B9B;
  --matcha: #6FA287;
  --brown: #4A2C1A;
  --level-none: #CFC8BC;
  --level-pass: #7FC8E8;
  --level-landed: #69B578;
  --level-sightseeing: #F28C28;
  --level-stay: #8B6FC7;
}
```

## サンプルデータの場所

サンプル記録は `js/data.js` の `SAMPLE_STATE` にあります。

初期状態では、京都=宿泊、滋賀=観光、大阪=観光、兵庫=降り立った、奈良=通過、和歌山=未踏などを中心に、観光制覇が8/47になるサンプルが入っています。

地図の形は、Natural Earth の「Admin 1 – States, Provinces」（1:10m、v5.1.2）の都道府県境界データを、緯度37度付近の経度縮尺補正をした投影でSVGパス化し、表示用に簡略化したものです。縦横比は歪めていません。沖縄は右下にインセット表示し、沖縄本島側を大きく、宮古・八重山側を小さく表示しています。小笠原諸島・奄美／トカラ列島・大東諸島など遠方の島嶼は、全国表示では省略しています。地図は初期表示で左寄せに表示され、北海道から九州・沖縄インセットまで全体がカード内に収まります。スマホの背の低い画面では地図画面の上部を詰め、スクロールしなくても九州南部と沖縄インセットがボトムナビに隠れずに見えるようにしています。

### 地図のズーム操作方法

- **＋／−ボタン**：地図左上のボタンで拡大／縮小します（全体表示が最小、最大5倍）。
- **全体ボタン**：列島全体の表示に戻します。地図画面に戻ったときも全体表示に戻ります。
- **ピンチ**：スマホで2本指を広げる／つまむと、その場所を中心に拡大／縮小します。
- **ドラッグ／スワイプ**：拡大中は指やマウスでドラッグして地図を移動できます。地図が画面外へ消えない範囲で止まります。
- **ダブルタップ／ダブルクリック**：タップした場所を中心に拡大し、もう一度で全体表示に戻ります。
- **マウスホイール**：PCではカーソルの位置を中心に拡大／縮小します。
- **キーボード**：地図を選んだ状態で `+`／`-`／`0` でも拡大／縮小／全体表示ができます。
- ズーム中も県をタップできます。ドラッグしたときは県のタップとして扱いません。

### 地図データの出典とライセンス

- 出典：Natural Earth, Admin 1 – States, Provinces (1:10m Cultural Vectors, v5.1.2)  
  https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-1-states-provinces/
- ライセンス：Natural Earth の地図データはパブリックドメインで、商用利用や改変、再配布ができます。帰属表示は必須ではありませんが、出典を追えるようここに明記しています。  
  利用条件：https://www.naturalearthdata.com/about/terms-of-use/
- このアプリでは、47都道府県分を抽出し、投影・簡略化して `js/data.js` に埋め込んでいるため、オフラインでも表示できます。測量・航行・法的境界の確認には使わないでください。

### 都道府県章アイコンの出典とライセンス

県名一覧、地図の選択県カード、県アルバム、記録画面、マイページの「集めた都道府県章」と「次に狙う県」では、47都道府県すべての標章・シンボルマークをアイコンとして使っています。記録のある県は公式色（愛媛県の多色もそのまま）で表示し、未踏の県は薄いグレーのシルエットにして、集めると公式色になります。到達レベルはタイル背景・枠・レベルバッジの色（通過は青、降り立ったは緑、観光は橙、宿泊は紫）で分かるようにしています。

- 入手元：Wikimedia Commons に収録された各都道府県の標章SVGファイル（下記一覧）。参照画像の切り抜きは使っていません。
- ライセンス確認：Commons APIのメタデータで、47件すべて `Public domain`、著作権あり（Copyrighted）は `False`、帰属表示必須は `false` と確認しました。アプリ内にも出典を小さく表示しています。
- 改変内容：形を保ったまま、複数表示してもIDが衝突しないよう正規化して `js/emblems.js` に埋め込みました。外部CDNには依存せず、オフラインでも表示できます。2026-12-25にカラーの参照画像に合わせて47件すべてを照合し、東京都（緑のイチョウ型シンボルマーク）、新潟県（青い円に白い波型）、石川県（長方形の地なし・水色の図案のみ）、兵庫県（青い長方形に白い波とH型）、佐賀県（緑の丸みのある図案）、鹿児島県（青い波型）、愛媛県（赤・青・緑の多色）は現在の公式図案に差し替え、その他も公式色で表示するようにしました。
- 注意：都道府県章・シンボルマークは公式標章（insignia）です。著作権上パブリックドメインでも、東京都シンボルマークをはじめ、自治体の規程や商標・不正競争など、著作権とは別の使用制限があり得ます。公開・商用利用、自治体の公式サービスと誤認される使い方をする前に、各自治体の標章・シンボルマーク使用規程を確認してください。

使用ファイル一覧：

1. 北海道：`Emblem of Hokkaido Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Hokkaido_Prefecture.svg）
2. 青森県：`Emblem of Aomori Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Aomori_Prefecture.svg）
3. 岩手県：`Emblem of Iwate Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Iwate_Prefecture.svg）
4. 宮城県：`Emblem of Miyagi Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Miyagi_Prefecture.svg）
5. 秋田県：`Emblem of Akita Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Akita_Prefecture.svg）
6. 山形県：`Emblem of Yamagata Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Yamagata_Prefecture.svg）
7. 福島県：`Emblem of Fukushima Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Fukushima_Prefecture.svg）
8. 茨城県：`Emblem of Ibaraki Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Ibaraki_Prefecture.svg）
9. 栃木県：`Emblem of Tochigi Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Tochigi_Prefecture.svg）
10. 群馬県：`Emblem of Gunma Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Gunma_Prefecture.svg）
11. 埼玉県：`Emblem of Saitama Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Saitama_Prefecture.svg）
12. 千葉県：`Emblem of Chiba prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Chiba_prefecture.svg）
13. 東京都：`Symbol of Tokyo Metropolis.svg`（https://commons.wikimedia.org/wiki/File:Symbol_of_Tokyo_Metropolis.svg）
14. 神奈川県：`Emblem of Kanagawa Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Kanagawa_Prefecture.svg）
15. 新潟県：`Symbol mark of Niigata Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Symbol_mark_of_Niigata_Prefecture.svg）
16. 富山県：`Emblem of Toyama Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Toyama_Prefecture.svg）
17. 石川県：`Emblem of Ishikawa Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Ishikawa_Prefecture.svg）
18. 福井県：`Emblem of Fukui Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Fukui_Prefecture.svg）
19. 山梨県：`Emblem of Yamanashi prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Yamanashi_prefecture.svg）
20. 長野県：`Emblem of Nagano Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Nagano_Prefecture.svg）
21. 岐阜県：`Emblem of Gifu Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Gifu_Prefecture.svg）
22. 静岡県：`Emblem of Shizuoka Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Shizuoka_Prefecture.svg）
23. 愛知県：`Emblem of Aichi Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Aichi_Prefecture.svg）
24. 三重県：`Emblem of Mie Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Mie_Prefecture.svg）
25. 滋賀県：`Emblem of Shiga Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Shiga_Prefecture.svg）
26. 京都府：`Emblem of Kyoto Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Kyoto_Prefecture.svg）
27. 大阪府：`Emblem of Osaka Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Osaka_Prefecture.svg）
28. 兵庫県：`Flag of Hyogo Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Flag_of_Hyogo_Prefecture.svg）
29. 奈良県：`Emblem of Nara Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Nara_Prefecture.svg）
30. 和歌山県：`Emblem of Wakayama Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Wakayama_Prefecture.svg）
31. 鳥取県：`Emblem of Tottori Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Tottori_Prefecture.svg）
32. 島根県：`Emblem of Shimane Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Shimane_Prefecture.svg）
33. 岡山県：`Emblem of Okayama Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Okayama_Prefecture.svg）
34. 広島県：`Emblem of Hiroshima Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Hiroshima_Prefecture.svg）
35. 山口県：`Emblem of Yamaguchi Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Yamaguchi_Prefecture.svg）
36. 徳島県：`Emblem of Tokushima Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Tokushima_Prefecture.svg）
37. 香川県：`Emblem of Kagawa Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Kagawa_Prefecture.svg）
38. 愛媛県：`Emblem of Ehime prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Ehime_prefecture.svg）
39. 高知県：`Emblem of Kochi Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Kochi_Prefecture.svg）
40. 福岡県：`Emblem of Fukuoka Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Fukuoka_Prefecture.svg）
41. 佐賀県：`Symbol mark of Saga prefecture.svg`（https://commons.wikimedia.org/wiki/File:Symbol_mark_of_Saga_prefecture.svg）
42. 長崎県：`Emblem of Nagasaki Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Nagasaki_Prefecture.svg）
43. 熊本県：`Emblem of Kumamoto Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Kumamoto_Prefecture.svg）
44. 大分県：`Emblem of Oita Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Oita_Prefecture.svg）
45. 宮崎県：`Emblem of Miyazaki Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Miyazaki_Prefecture.svg）
46. 鹿児島県：`Symbol mark of Kagoshima Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Symbol_mark_of_Kagoshima_Prefecture.svg）
47. 沖縄県：`Emblem of Okinawa Prefecture.svg`（https://commons.wikimedia.org/wiki/File:Emblem_of_Okinawa_Prefecture.svg）

## 保存とリセット

追加・編集・削除した記録、共有コメント、共有写真は `localStorage` に保存され、再読み込み後も残ります。写真は縮小してdata URLで保存します。容量を超えた場合は、画面にエラーが表示されます。

リセット方法は2つあります。

- アプリのマイページで「サンプルデータに戻す」を押す
- ブラウザの開発者ツールで `localStorage.removeItem("tabiiro-cho-mvp-v1")` を実行して再読み込みする

## 共有機能について

このMVPでは、共有アルバムは同じ端末の中で触れるダミー実装です。招待リンクもダミーで、実際に別の人と同期はしません。

本物の共有にする場合は、次の段階でアカウント、招待リンクの発行、メンバー権限、クラウド保存、写真アップロード先などを追加してください。

## 次に広げるなら

- 写真の撮影日時から日付候補を出す
- 複数県をまとめて「通過」として記録する
- 地図画像として保存・共有する
- 地方制覇、再訪、全国制覇のスタンプ演出を増やす
- 印刷して残せる旅の帖PDF / ZINE化


## 写真からの自動入力

記録フォームで写真を選ぶと、JPEGのEXIFから撮影日時とGPS位置を読み取り、日付と都道府県を自動で入力します。

- 位置情報は端末の中だけで判定に使い、外部へは送信しません。
- 県の判定は地図の実境界ポリゴンへの投影で行います。県境や海沿いの写真では隣の県になることがあるので、違うときは手で直してください。手で直した県・日付は、写真を選んでも上書きされません。
- スクリーンショットや位置情報オフの写真、EXIFのない画像では自動入力されず、その旨が表示されます。HEIC形式の写真は端末・ブラウザによってEXIFを読めない場合があります。

## バックアップ書き出し／読み込み

マイページの設定から、全記録・写真・共有アルバムをJSONファイル（`tabiiro-cho-backup-YYYYMMDD.json`）で書き出せます。機種変更やブラウザのデータ消去に備えて、ときどき書き出して保管してください。

「バックアップから戻す」でファイルを選ぶと、内容を確認してから現在のデータを上書きします。たびいろ帖以外のJSONや壊れたファイルではエラー表示になり、今の記録はそのまま残ります。バックアップには写真も入るため、ファイルサイズが大きくなることがあります。

## 地図を画像で保存・共有

地図画面の「地図を画像で保存・共有」やマイページの設定から、観光制覇○/47・制覇率・凡例・日付入りの地図画像（PNG、1080×1350）を保存できます。共有シートに対応した端末では、そのままSNSなどへ共有できます。対応していない環境ではPNGダウンロードになります。
