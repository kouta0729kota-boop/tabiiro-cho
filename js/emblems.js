/* たびいろ帖 都道府県章アイコン
   各都道府県の標章・シンボルマークSVGは Wikimedia Commons 収録分を基にしています
   （東京都はシンボルマーク、新潟県・佐賀県・鹿児島県はシンボルマーク、
   兵庫県は県旗の図案、愛媛県は多色の県章など、現在の公式図案に合わせています）。
   形を保ったまま、色は公式色（color）で表示し、未踏の県はグレーのシルエットにします。
   Commonsのメタデータでは47件すべて Public domain（帰属表示必須ではない）とされています。
   ただし公式標章・シンボルマーク（東京都シンボルマーク等）には著作権とは別の
   商標・使用規程があり得るため、公開・商用利用・公式と誤認される使い方をする前に
   各自治体の規程を確認してください。
   参照画像の切り抜きは使用していません。出典一覧はREADME.mdに記載しています。 */
const PREF_EMBLEMS = {
  "1": {
    "viewBox": "0 0 585.72 571.43",
    "body": "<path d=\"m351.16 0-56.7 27.01 23.56 207.35L494.21 125.82 351.06 271.72 542.97 342.12 339.26 320.48 405.48 516.71 294.43 342.9 184.15 516.71 250.38 320.88 42.75 343.71 237.8 272.51 93.47 123.85l175 109.33 25.91-206.13-0.09 0.04L237.7 2.03 237.24 167.46 105.63 62.02 93.09 124.7 34.66 152.25 163.6 256.96 0 293.45l42.49 51.25-14.94 61.56 161.3-36.49-72.26 151.06 66.46-1.76 38.98 52.35 71.8-152.63 72.99 151.52 38.71-51.24 66.27 1.11L396.13 370.23 560.65 404.7 544.98 343.59 585.72 293.45 422.77 257.42 553.73 152.9 496.41 125.8 481.2 63.13 352.26 166.54 351.16 0Z\" fill=\"currentColor\"/>",
    "source": "Emblem of Hokkaido Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Hokkaido_Prefecture.svg",
    "color": "#111111"
  },
  "2": {
    "viewBox": "0 0 261 183",
    "body": "<g id=\"e2-layer1\" transform=\"translate(-455.21429,-620.86218)\"><path style=\"fill:currentColor;fill-opacity:1;fill-rule:evenodd;stroke:currentColor;stroke-width:1px;stroke-linecap:butt;stroke-linejoin:miter;stroke-opacity:1\" d=\"m 585.71429,621.36218 c 13.54794,11.82117 30.87203,25.53206 52,26 20.87543,0.46795 28,-7.00777 42,-13 0,0 -14.79849,38.12735 -16,51 -1.20414,12.90083 -0.77028,12.16133 0,23 0.7689,10.81925 12.10098,69.27859 52,95 l -260,0 c 33.79452,-30.11986 54.44819,-67.90522 54,-118 l 40,0 c 2.73575,23.73172 1.37395,57.81131 16,66 14.07906,7.88245 20.42157,-13.5285 20,-21 l 18,0 c -0.95905,10.67056 6.02974,21.33706 16,21 10.98983,-0.37153 17.97519,-26.59267 18,-43 0.0248,-16.05019 -3.36433,-20.54166 -12,-23 -8.63567,-2.45834 -29.26626,12.36236 -40,23 l 0,-87 z\" id=\"e2-path1871\"/></g>",
    "source": "Emblem of Aomori Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Aomori_Prefecture.svg",
    "color": "#1f5c1f"
  },
  "3": {
    "viewBox": "-15 -17.5 30 35",
    "body": "<mask id=\"e3-a\"><path id=\"e3-b\" d=\"M-15-5h4l3 3 h4l-2-2 6-6 6 6-2 2h4l3-3h4l-5 5h-20zM0-2l2-2-2-2-2 2z\" transform=\"scale(1 1.7320508075689)\" fill=\"#fff\"/><use href=\"#e3-b\" transform=\"scale(1-1)\"/><path d=\"M-15-0.2H15v0.4h-30z\" fill=\"#000\"/></mask><circle r=\"17.5\" mask=\"url(#e3-a)\" fill=\"currentColor\"/>",
    "source": "Emblem of Iwate Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Iwate_Prefecture.svg",
    "color": "#1e5a46"
  },
  "4": {
    "viewBox": "0 0 825 660",
    "body": "<path d=\"m416.78 0c-81.54 0-134.22 61.73-134.22 177.99 0 109.38 36.69 161.1 82.67 181.49 1.95-2.45 3.87-4.92 5.78-7.42 19.34-25.43 36.16-53.4 49.04-80.45-2.99 0.65-6.09 1.05-9.36 1.05-18.46 0-41.15-49.02-39.62-94.67 1.53-45.64 13.92-87.92 45.72-87.92 22 0 42.78 33.74 42.78 87.92 0 57.76-45.56 148.08-104.22 212.44C277.02 327.68 222.5 251.12 110 251.12 54.72 251.12 0 302.1 0 365.86c0 68.17 99.43 188.76 246.62 188.76 37.45 0 79.32-18.12 119.51-48.25 12.52 7.12 25.88 13.8 40.16 19.86C383.75 572.73 366.74 619.1 357.15 660l97.7 0c7.79-35.66 20.45-72.76 36.63-108.52 27.56 5.04 57.9 7.89 91.55 7.89 149.81 0 241.97-123.44 241.97-191.16 0-33.04-22.97-120.65-117.32-120.65-94.86 0-189.4 91.51-257.69 199.89-5.14-2.06-10.13-4.27-15.03-6.53C497.24 367.9 543.89 269.85 543.89 177.99 543.89 32.68 455.15 0 416.78 0Zm287.26 339.57c22.37 0 31.76 16.85 31.76 31.05 0 39.42-91.56 100.36-155.24 100.36-15.36 0-29.86-0.81-43.63-2.3 48.87-74.31 110.59-129.11 167.11-129.11zm-584.53 2.14c62.7 0 104.73 53.03 166.57 106.74-20.67 11.96-41.4 18.92-61.17 18.92-69.89 0-133.74-65.67-133.74-93.41 0-16.67 11.48-32.25 28.34-32.25z\" fill=\"currentColor\"/>",
    "source": "Emblem of Miyagi Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Miyagi_Prefecture.svg",
    "color": "#3e9b4f"
  },
  "5": {
    "viewBox": "0 0 675 520",
    "body": "<path d=\"m0 0 425 170c50.34555 22.200475 69.8334 31.99913 103.1941 49.71588 33.96635 18.038395 71.63535 36.391155 100 61.17647C651.266 301.052805 674.721 329.36213 675 360c.2995 32.9105-24.90235 64.21875-46.8059 68.9659L110 520c23.96628-7.47605 43.24213-14.2485 57.827545-26.6495a74.34491 74.34491 0 1 1 62.48999 5.512635c10.45154-2.1936 18.913105-6.37725 34.3396-16.0333L425 380.700635c18.91055-12.60068 35.2189-38.59927 32.22015-61.567175-5.2518-40.224235-47.7778-66.381065-82.22015-89.721695z\"/>",
    "source": "Emblem of Akita Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Akita_Prefecture.svg",
    "color": "#8e1f3c"
  },
  "6": {
    "viewBox": "0 0 58000 19488",
    "body": "<path fill=\"currentColor\" d=\"M0 19488H2552L6061 12712 9570 19488H21460L24969 12712 28478 19488H40368L43877 12712 47386 19488H58000L47908 0 38454 18256 29000 0 19546 18256 10092 0Z\"/>",
    "source": "Emblem of Yamagata Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Yamagata_Prefecture.svg",
    "color": "#111111"
  },
  "7": {
    "viewBox": "-402 -387 804 687",
    "body": "<path d=\"M47.270823-386.370331a60 60 0 0 0 30.374884 96.592583 300 300 0 1 1 -174.455702 5.827354 225 225 0 0 0 75.911691 85.045238 200 200 0 1 0 72.662106 5.719991 200 200 0 0 1 -148.236191-193.185165z\"/><path id=\"e7-a\" d=\"M293.277436 140.047654a100 100 0 0 0 108.683731 62.257116 450 450 0 0 1 -64.329808 95.193239 200 200 0 0 1 -107.010267-68.502568 325 325 0 0 0 62.656344-88.947787z\"/><use href=\"#e7-a\" transform=\"scale(-1 1)\"/>",
    "source": "Emblem of Fukushima Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Fukushima_Prefecture.svg",
    "color": "#111111"
  },
  "8": {
    "viewBox": "0 0 237.066 250.894",
    "body": "<g><g id=\"e8-レイヤー_1\"><path id=\"e8-path2492\" fill=\"currentColor\" d=\"M164.167,67.97c0,26.954-21.034,47.872-48.204,47.872 c-23.002,0-38.324-19.663-38.324-37.759c0-18.489,12.643-32.847,31.147-33.899c17.495-0.994,27.33,10.886,27.33,23.08 c0,12.981-9.66,19.537-19.69,19.537c-11.593,0-19.231-10.687-16.461-23.078c1.183,7.083,6.356,11.559,11.851,12.194 c5.663,0.656,10.93-3.017,10.93-9.31c0-6.293-5.003-10.227-12.907-10.227c-9.612,0-17.38,7.606-17.38,18.356 c0,14.622,10.618,24.586,23.903,24.586c17.402,0,32.001-12.691,32.001-32.452c0-21.097-18.3-35.372-39.675-35.372 c-21.368,0-47.07,18.062-47.07,47.563c0,29.443,24.465,53.709,54.039,53.709c35.878,0,65.525-26.271,65.525-61.99 c0-22.937-9.203-48.363-32.621-70.782c64.799,30.682,88.505,84.656,88.505,132.887c0,65.173-53.071,118.006-118.534,118.006 C53.071,250.894,0,198.061,0,132.887C0,73.517,44.927,24.549,99.175,16.504C139.739,10.49,164.167,40.647,164.167,67.97z\"/></g></g><pgf id=\"e8-adobe_illustrator_pgf\"/>",
    "source": "Emblem of Ibaraki Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Ibaraki_Prefecture.svg",
    "color": "#1e3a7d"
  },
  "9": {
    "viewBox": "0 0 140 120",
    "body": "<path d=\"M0 0H140V120H0z\" fill=\"currentColor\"/><path d=\"M20 10h50v40H20zM90 10h40v25A27.518176 27.518176 0 0 1 104.86248 61.416577L73.767857 64.095994A26 26 0 0 0 50 90v20H10V85A27.518176 27.518176 0 0 1 35.13752 58.583423L66.2323143 55.904006A26 26 0 0 0 90 30zM130 70 101.545769 73.918766A25.317978 25.317978 0 0 0 80 95v15H56V90A20 20 0 0 1 76 70z\" fill=\"var(--emblem-cutout,#FFFDF7)\"/><path d=\"M15 33.359688l30-24 30 24m0 10 -30-24-30 24m0 10 30-24 30 24M45 9v42\" stroke=\"currentColor\" fill=\"none\"/><circle cx=\"105\" cy=\"95\" r=\"15.811388\" fill=\"var(--emblem-cutout,#FFFDF7)\"/>",
    "source": "Emblem of Tochigi Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Tochigi_Prefecture.svg",
    "color": "#4da65a"
  },
  "10": {
    "viewBox": "-150 -173.21 300 286.13",
    "body": "<clipPath id=\"e10-c\"><circle r=\"80\"/></clipPath><path id=\"e10-a\" d=\"M101.600896-49.854427l41.283467 71.505062h-30.384363l37.5 64.951905h-75l15.192181 26.31363h-82.566934v-13.207316a100 100 0 0 0 82.537777-142.959623z\"/><use href=\"#e10-a\" transform=\"scale(-1 1)\"/><use href=\"#e10-a\" transform=\"rotate(240)\"/><path d=\"M-50.108219-60.901699a9.442719 9.442719 0 0 1 3.085399-3.81966 80 80 0 0 1 94.04564 0 9.442719 9.442719 0 0 1 0 15.27864 80 80 0 0 1 -94.04564 0 9.442719 9.442719 0 0 1-3.085399-3.81966h11.030719a72.36068 72.36068 0 0 0 81.61004-2.36068 1.803399 1.803399 0 0 0 0-2.917961 72.36068 72.36068 0 0 0-81.61004-2.36068zM-22.917961-60.901699h45.835921v7.63932H-22.917961z\"/><g clip-path=\"url(#e10-c)\"><circle id=\"e10-b\" cx=\"-47.02282\" cy=\"-64.72136\" r=\"45.623059\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"7.63932\"/><use href=\"#e10-b\" transform=\"scale(-1 1)\"/><path d=\"M30.422187-18.14882a30.557281 30.557281 0 1 1-60.844375 0zM-22.416249-10.5095a22.917961 22.917961 0 0 0 44.832498 0zM-37.8977-10.5095a38.196601 38.196601 0 0 0 75.795399 0h7.689437a45.835921 45.835921 0 0 1-91.174272 0z\"/><path d=\"M-81 19.09830h57m48 0h57M-75 38.196601H75M-65 57.294902H65M0 25V85\" stroke=\"currentColor\" stroke-width=\"7.63932\"/></g>",
    "source": "Emblem of Gunma Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Gunma_Prefecture.svg",
    "color": "#111111"
  },
  "11": {
    "viewBox": "0 0 450 450",
    "body": "<g id=\"e11-c\"><g id=\"e11-b\"><path id=\"e11-a\" d=\"M224.32 106.709c-38.064-18.05-46.25-72.399-16.814-98.437 6.09-5.428 15.689-9.135 24.272-8.098 16.726 1.986 28.951 16.417 26.634 33.827-1.545 11.342-8.87 20.345-18.668 24.516-15.689 6.73-20.212 28.928-4.656 41.947 4.325 3.95 10.35 3.751 8.849 8.694-1.434 4.965-11.607 1.302-19.617-2.45M307.068 21.115c22.705 33.364 6.244 81.975-30.385 90.89-7.635 1.853-17.101.64-23.92-4.171-13.24-9.18-17.763-27.759-8.275-41.77 6.951-10.13 15.425-13.527 27.362-13.704 13.924-.176 24.648-14.652 23.412-27.935-.441-5.12-7.37-12.578-2.714-15.6 3.354-2.274 9.82 5.229 14.52 12.29\" fill=\"currentColor\"/><use transform=\"rotate(180 225 225)\" href=\"#e11-a\"/></g><use transform=\"rotate(90 225 225)\" href=\"#e11-b\"/></g><use transform=\"rotate(45 225 225)\" href=\"#e11-c\"/>",
    "source": "Emblem of Saitama Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Saitama_Prefecture.svg",
    "color": "#e62e2e"
  },
  "12": {
    "viewBox": "-121.5 -140 243 280",
    "body": "<path d=\"M0-140 28-100 0-60-28-100zM0-100 18.49478-34.40678 121.243557-70 24.248711 14 0 140-24.248711 14-121.243557-70-18.49478-34.40678zM27.456514 15.852026 42.705807 2.645751 121.243557 70 23.548721 36.157516zM-27.456514 15.852026-42.705807 2.645751-121.243557 70-23.548721 36.157516z\"/>",
    "source": "Emblem of Chiba prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Chiba_prefecture.svg",
    "color": "#3b6ea5"
  },
  "13": {
    "viewBox": "0 0 500 500",
    "body": "<path fill=\"currentColor\" d=\"M 250,0 C 112,0 0,112 0,250 0,250.03138 0,250.06234 0,250.09373 134.48692,254.07043 242.43364,364.4458 242.5,499.875 245,500 247.48626,500 250,500 252.51381,500 255,500 257.5,500 257.56636,364.44581 365.51307,254.07044 500,250.09373 500,250.06234 500,250.03138 500,250 500,112 388,0 250,0 z\"/>",
    "source": "Symbol of Tokyo Metropolis.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Symbol_of_Tokyo_Metropolis.svg",
    "color": "#3d9e50"
  },
  "14": {
    "viewBox": "0 0 22 24",
    "body": "<path d=\"M0 23a5 5 0 0 0 5-5V6m.32 7.76A6 6 0 1 1 13 8v13a1 1 0 0 1-4 0V8a6 6 0 1 1 7.68 5.76M17 6v12a5 5 0 0 0 5 5M7 0v2m8-2v2\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/>",
    "source": "Emblem of Kanagawa Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Kanagawa_Prefecture.svg",
    "color": "#111111"
  },
  "15": {
    "viewBox": "-100 -100 200 200",
    "body": "<circle fill=\"currentColor\" r=\"100\"></circle> <path fill=\"#fff\" d=\"M0 94.4-93.775471 11.158665a39 39 0 0 1 50.612681-5.635696 18.693327 18.693327 0 0 0 21.125579 0 39 39 0 0 1 44.074421 0 18.693327 18.693327 0 0 0 21.125579 0 39 39 0 0 1 50.612681 5.635696z\"></path>",
    "source": "Symbol mark of Niigata Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Symbol_mark_of_Niigata_Prefecture.svg",
    "color": "#2e6dae"
  },
  "16": {
    "viewBox": "0 0 137.46434 93.888913",
    "body": "<path d=\"m94.914796 64.539453-56.924793 93.888917 22.313783-.00009h33.91648 23.692154 33.91646l23.62546.00009-55.75598-93.888917-12.44139 20.53052zm-6.96796 17.69692 10.93558 17.20896-34.30935 56.053657h-20.894963zm37.999644 0 44.06254 73.262617h-20.99185l-31.38127-52.32952-8.39863 14.33161 11.85456 19.96829h-27.999994z\" fill=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"4.80779\" transform=\"translate(-37.990003 -64.539453)\"/>",
    "source": "Emblem of Toyama Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Toyama_Prefecture.svg",
    "color": "#3fa34d"
  },
  "17": {
    "viewBox": "-4 63 288 208",
    "body": "<defs id=\"e17-defs2214\"/><path id=\"e17-path2220\" d=\"M0 267 108.92 89.03C116.01 76.74 129.04 67 144.95 67l135.01 0-37.09 59.17c-7.49 12.99-19.76 20.73-40.66 20.73l-29.29 0-15.24 23.81 38.98 0c13.38 0 18.48 6.43 12.51 16.79L160.66 267l-34.88 0 42.04-68.78-49.36 0c-5.98 0-8.11-4.16-4.45-10.51l38.36-60.69c2.65-4.59 8.49-8.16 15.47-8.16l41.12 0c3.69 0 8.03-3.18 10.17-6.9l9.09-15.32-72.68 0c-9.56 0-20.01 5.83-23.89 12.56L34.88 267 0 267Z\" fill=\"currentColor\"/><use href=\"#e17-path5133\" height=\"310\" width=\"440\" y=\"0\" x=\"0\" id=\"e17-use3589\" transform=\"translate(58.13291,0)\"/><path id=\"e17-path5133\" d=\"M240.99 171.76 183.91 267l34.88 0 57.08-95.24-34.88 0z\" fill=\"currentColor\"/>",
    "source": "Emblem of Ishikawa Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Ishikawa_Prefecture.svg",
    "color": "#4a9bc4"
  },
  "18": {
    "viewBox": "-21 -21 42 42",
    "body": "<path d=\"M3-.576862A18.6 18.6 0 0 0 0 6.672839 18.6 18.6 0 0 0-3-.576862V-16h6zM19.167358-8.579766a18.6 18.6 0 0 0-6.340585.80327 15 15 0 0 0-25.653547 0 18.6 18.6 0 0 0-6.340585-.80327 21 21 0 0 1 38.3347165 0zM.3 10A18 18 0 0 1 19.431107-7.964426 21 21 0 0 1 .3 20.997857V14.997A15 15 0 0 0 14.923285-1.515112 12 12 0 0 0 6.627467 12.784236 14.4 14.4 0 0 1 .3 14.396875zM-.3 10A18 18 0 0 0-19.431107-7.964426 21 21 0 0 0-.3 20.997857V14.997A15 15 0 0 1-14.923285-1.515112 12 12 0 0 1-6.627467 12.784236 14.4 14.4 0 0 0-.3 14.396875z\"/>",
    "source": "Emblem of Fukui Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Fukui_Prefecture.svg",
    "color": "#1b2a5e"
  },
  "19": {
    "viewBox": "-50 -50 100 100",
    "body": "<path d=\"M29.210678-38.5v4.644661h4.644661v4.644661h4.644661v58.421356h-4.644661v4.644661h-4.644661v4.644661h-58.421356v-4.644661h-4.644661v-4.644661h-4.644661v-58.421356h4.644661v-4.644661h4.644661v-4.644661z\" stroke=\"currentColor\" stroke-width=\"3\" fill=\"none\" transform=\"rotate(45)\"/><path d=\"M0-32V18M15.041631 28.79899 0 13.757359-15.041631 28.79899M18-22V7M27.541631 16.29899 18 6.757359 8.458369 16.29899M-18-22V7M-27.541631 16.29899-18 6.757359-8.458369 16.29899\" stroke=\"currentColor\" stroke-width=\"6\" fill=\"none\"/>",
    "source": "Emblem of Yamanashi prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Yamanashi_prefecture.svg",
    "color": "#7b4b9e"
  },
  "20": {
    "viewBox": "8 7 484 486",
    "body": "<defs><clipPath id=\"e20-mask1\"><path d=\"M0,0 H500 V226 H0\" id=\"e20-path1\"/><path d=\"M0,274 H500 V500 H0\" id=\"e20-path2\"/></clipPath><clipPath id=\"e20-mask2\"><circle cx=\"250\" cy=\"250\" r=\"240\" id=\"e20-circle2\"/></clipPath></defs><g clip-path=\"url(#e20-mask1)\" id=\"e20-g5\"><g clip-path=\"url(#e20-mask2)\" id=\"e20-g4\"><circle cx=\"106\" cy=\"250\" r=\"240\" fill=\"currentColor\" id=\"e20-circle3\" style=\"fill:currentColor;fill-opacity:1\"/><circle cx=\"106\" cy=\"250\" r=\"336\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"96\" id=\"e20-circle4\" style=\"stroke:currentColor;stroke-opacity:1\"/></g></g>",
    "source": "Emblem of Nagano Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Nagano_Prefecture.svg",
    "color": "#e8734a"
  },
  "21": {
    "viewBox": "0 0 445 445",
    "body": "<g id=\"e21-layer1\" transform=\"translate(-152.5,-309.86218)\"><g transform=\"translate(-74.999995,232.40773)\" id=\"e21-g2821\"><path d=\"M 657.49999,300 A 207.5,207.5 0 0 1 242.5,300 a 207.5,207.5 0 1 1 414.99999,0 z\" style=\"fill:none;stroke:currentColor;stroke-width:30\" id=\"e21-circ\"/><path d=\"m 483.03125,144 0,26 -55.0625,0 0,40 0,182 -72,0 0,-182 16,0 0,166.96875 40,0 0,-207 -96,0.0312 0,40 0,222 152,0 0,-222 15.0625,0 0,56 40,0 14.9375,0 0,126 -14.9375,0 0,-110 -40,0 0,150 94.9375,0 0,-206 -54.9375,0 0,-16 54.9375,0 0,-40 -54.9375,0 0,-26 -40,0 z\" style=\"fill:currentColor\" id=\"e21-rect3143\"/></g></g>",
    "source": "Emblem of Gifu Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Gifu_Prefecture.svg",
    "color": "#2e7d5b"
  },
  "22": {
    "viewBox": "-7 0 14 9",
    "body": "<path d=\"M.495373.5a.75.75 0 0 1 .73610675.60630973A7.287407 7.287407 0 0 0 3.92638 5.475281 5.024938 5.024938 0 0 0 6.5 6.5a8.5 8.5 0 0 0-4.782636 1.836576.75.75 0 0 1-.934728-1.173152 10 10 0 0 1 .686529-.500835.75.75 0 0 0 .1380296-1.129797 2.176183 2.176183 0 0 0-3.3245582 2.803784A8.5 8.5 0 0 0-6.5 6.5a5.0249378 5.0249378 0 0 0 2.57362-1.024719 7.287407 7.287407 0 0 0 2.6949-4.368971A.75.75 0 0 1 -.495373.5zm-1.726853.60631a7.287407 7.287407 0 0 0 .065311-.3908A.25.25 0 0 1 -.9185596.5h.4231866m.990746 0H.91856a.25.25 0 0 1 .247609.21551 7.287407 7.287407 0 0 0 .065311.3908m.237685 5.556279a10 10 0 0 1 .212647-.137832.5.5 0 0 0 .155536-.690922 2.176183 2.176183 0 0 0-.2301534-.301043\" stroke=\"currentColor\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>",
    "source": "Emblem of Shizuoka Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Shizuoka_Prefecture.svg",
    "color": "#111111"
  },
  "23": {
    "viewBox": "38 0 344 419.99887",
    "body": "<path d=\"m 311.01524,116.99213 c -25.05611,14.85825 -45.76116,36.278 -59.5812,62.00025 0,0 42.711,23.40675 42.19835,72.92562 -0.0362,3.912 -0.34125,7.64188 -0.82612,11.21188 -5.07291,75.04625 -66.98243,133.88775 -143.34958,133.88775 -10.01587,0 -19.78756,-1.03875 -29.22868,-2.9845 25.98645,16.4275 56.75664,25.96575 89.77162,25.96575 92.97245,0 168.34286,-75.37325 168.34286,-168.34575 0,-55.06225 -26.44697,-103.94725 -67.32729,-134.661 z\" id=\"e23-path240\" style=\"fill:currentColor;fill-opacity:1;fill-rule:nonzero;stroke:none\"/><path d=\"m 149.45673,389.80125 c 60.06171,0 111.55766,-38.482 130.23426,-92.19837 -15.32941,22.59062 -37.80872,31.49487 -37.80872,31.49487 -11.13898,-22.4515 -17.40069,-47.75537 -17.40069,-74.51575 0,-60.236 31.71481,-113.06062 79.35877,-142.69412 -0.004,-0.006 -0.007,-0.006 -0.007,-0.006 16.00556,-9.94938 33.7861,-17.31925 52.78972,-21.42613 0,0 -44.60379,-20.55512 -105.8336,-7.90037 0,0 -11.66877,-55.66913 -40.05709,-81.32788 L 209.84987,0 209.01663,1.2275 c -28.39188,25.65875 -40.06066,81.32788 -40.06066,81.32788 -61.2298,-12.65475 -105.833575,7.90037 -105.833575,7.90037 19.05643,4.1205 36.878395,11.51888 52.921775,21.50325 0,0 -0.007,0.006 -0.0137,0.0125 47.57041,29.64775 79.2331,82.43025 79.2331,142.6105 0,26.7605 -6.26527,52.06438 -17.39999,74.51575 0,0 -51.16179,-20.22737 -51.75441,-77.17962 -0.51262,-49.51888 42.20193,-72.92575 42.20193,-72.92575 -13.79576,-25.673 -34.44512,-47.05838 -59.43482,-61.91663 -40.817495,30.721 -67.218775,79.56375 -67.218775,134.5775 0,52.41988 23.96085,99.24063 61.522545,130.11575 14.46118,5.18 30.03048,8.03238 46.27665,8.03238 z\" id=\"e23-path238\" style=\"fill:currentColor;fill-opacity:1;fill-rule:nonzero;stroke:none\"/>",
    "source": "Emblem of Aichi Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Aichi_Prefecture.svg",
    "color": "#111111"
  },
  "24": {
    "viewBox": "157 93 474 320",
    "body": "<path d=\"m567.107408 107.851605 63.821239-14.734294L402.758542 413h-73.5a129.876824 129.876824 0 0 0 42.801385-31.701912zm-22.410512 5.173874L425.472651 280.171707 488 343.8l-46.340096 64.966418-60.722842-61.792012-9.505095-119.980845 8.254974-11.573046a131.5 131.5 0 0 0-71.76197-47.73193z\"/><circle cx=\"275\" cy=\"295\" r=\"78.5\" fill=\"none\" stroke-width=\"79\" stroke=\"currentColor\"/>",
    "source": "Emblem of Mie Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Mie_Prefecture.svg",
    "color": "#3e9b4f"
  },
  "25": {
    "viewBox": "-324 -205 648 396",
    "body": "<path d=\"M324-169l-29.157272 77.181014-117.898462 39.299487a188 188 0 0 0-32.38001-56.668586zM291.198069-82.171359L262.040797 4.990345l-74.244902 14.767611a188 188 0 0 0-8.309483-64.692096zM-324-169l273.151398 91.050466A54 54 0 0 0-80.498447-61a108 108 0 0 0-20.516488 33.790278l-193.827793-64.609264zM-291.198069-82.171359l187.63185 62.54395a108 108 0 0 0 2.326465 68.237412L-262.040797-4.990345zM-97.018035 58.449983A108 108 0 0 0-4 118.925901v72.029649A180 180 0 0 1-178.866677 31.1671zM-130.530338-112.942853A180 180 0 0 1-53.065997-161 90 90 0 0 0 0-205a90 90 0 0 0 53.065997 44A180 180 0 0 1 4 190.95555v-72.029649A108 108 0 0 0 80.498447-61 54 54 0 0 0 0-61a54 54 0 0 0-22.894479-16.064233z\" fill=\"currentColor\"/>",
    "source": "Emblem of Shiga Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Shiga_Prefecture.svg",
    "color": "#4a9fd8"
  },
  "26": {
    "viewBox": "-5.72 -6.6 11.44 13.2",
    "body": "<mask id=\"e26-g\"><g id=\"e26-b\"><path id=\"e26-a\" d=\"M-2.198545-3.807992a2.220013 2.220013 0 0 1 .925451-1.510714A5.10392 5.10392 0 0 0 0-6.6a5.10392 5.10392 0 0 0 1.273094 1.281294 2.220013 2.220013 0 0 1 .925451 1.510714L0 1z\" fill=\"#fff\"/><use href=\"#e26-a\" transform=\"rotate(180)\"/></g><use href=\"#e26-b\" transform=\"rotate(60)\"/><use href=\"#e26-b\" transform=\"rotate(120)\"/><g id=\"e26-d\"><path id=\"e26-c\" d=\"M-.921696-2.381611l-.307794-.896066a1.3 1.3 0 1 1 2.458978 0l-.307794 .896066a.4 .4 0 0 0 .679993.392594L0 .2z\" fill=\"#000\"/><use href=\"#e26-c\" transform=\"rotate(180)\"/></g><use href=\"#e26-d\" transform=\"rotate(60)\"/><use href=\"#e26-d\" transform=\"rotate(120)\"/><g id=\"e26-f\"><path id=\"e26-e\" d=\"M-.40535-1.8119961l-.1893-1.408059a.6.6 0 1 1 1.1893 0l-.1893 1.408059a.6 .6 0 0 0 .96121.554955L0 .6z\" fill=\"#fff\"/><use href=\"#e26-e\" transform=\"rotate(180)\"/></g><use href=\"#e26-f\" transform=\"rotate(60)\"/><use href=\"#e26-f\" transform=\"rotate(120)\"/><circle r=\"1\" fill=\"#000\"/></mask><circle r=\"6.6\" fill=\"currentColor\" mask=\"url(#e26-g)\"/>",
    "source": "Emblem of Kyoto Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Kyoto_Prefecture.svg",
    "color": "#6e1423"
  },
  "27": {
    "viewBox": "-9 -6.5 18 13",
    "body": "<g id=\"e27-b\"><circle id=\"e27-a\" cx=\"6\" r=\"2\" stroke=\"currentColor\" stroke-width=\"2\" fill=\"none\"/><use href=\"#e27-a\" transform=\"rotate(120 2 0)\"/></g><use href=\"#e27-b\" transform=\"rotate(180)\"/><path id=\"e27-c\" d=\"M6 0a1 1 0 0 0 0 1.7320508075688773h-3A1 1 0 0 0 3 0z\" fill=\"currentColor\" transform=\"rotate(60 3 0)\"/><use href=\"#e27-c\" transform=\"rotate(120 2 0)\"/><use href=\"#e27-c\" transform=\"scale(-1 1)\"/>",
    "source": "Emblem of Osaka Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Osaka_Prefecture.svg",
    "color": "#1d3a8f"
  },
  "28": {
    "viewBox": "0 0 182.27 128.15",
    "body": "<g transform=\"translate(-13.474 -28.251)\" stroke-linecap=\"round\" stroke-linejoin=\"round\"> <path transform=\"scale(1 -1)\" d=\"m13.474-156.4h182.27v128.15h-182.27z\" fill=\"currentColor\" stroke-width=\"9.8449\"/> <g fill=\"#fff\" stroke-width=\".1\"> <path d=\"m19.061 54.761c35.868 3.1468 60.066-5.2079 92.787-12.03 30.938-6.4504 47.187-7.7258 78.005 12.844-30.317-5.7802-45.268-1.8359-87.346 6.478-16.412 3.2427-28.902 7.2383-40.506 7.8988-14.859 0.84578-34.623-7.1502-42.94-15.191z\"/> <path d=\"m19.736 126.47c35.151 6.819 60.066-2.6746 92.787-9.4966 30.938-6.4504 41.899-10.369 78.005 13.731-27.15-6.7935-56.089-2.1735-86.966 6.5414-5.8052 1.6384-26.481 6.2522-40.886 6.2522-12.784 0-34.623-8.9868-42.94-17.028z\"/> <path d=\"m145.12 62.372c-14.734-0.02059-29.38 3.8948-44.885 6.9463-32.087 6.3153-50.427 13.032-80.501 5.3676 5.6077 10.779 24.406 18.932 42.116 17.923 0.79516-0.04526 1.5974-0.09995 2.405-0.16071l5.1186 11.375c-12.381 2.3069-24.622 3.1825-50.315 1.4934 9.1544 8.1192 32.198 16.2 49.909 15.192 11.604-0.66048 16.631-2.1304 34.234-6.0348 45.886-10.178 57.229-12.24 86.65-7.3551-13.82-14.321-29.934-17.804-46.703-17.023l-5.1981-11.552c22.084-4.1735 30.851-3.646 52.576 0.49609-15.852-12.692-30.673-16.648-45.407-16.669zm-26.293 20.131 4.5258 10.058c-7.9832 1.4601-15.97 3.2964-23.792 4.8359-4.1141 0.80972-7.7644 1.5857-11.127 2.3229l-4.4602-9.9126c5.9683-1.0686 12.509-2.4147 19.904-4.038 5.5702-1.2227 10.378-2.2755 14.949-3.266z\"/> </g> </g>",
    "source": "Flag of Hyogo Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Flag_of_Hyogo_Prefecture.svg",
    "color": "#1b6fb5"
  },
  "29": {
    "viewBox": "27 52 506 446",
    "body": "<defs><clipPath id=\"e29-mask1\"><circle cx=\"250\" cy=\"275\" r=\"220\"/></clipPath><clipPath id=\"e29-mask2\"><rect x=\"0\" y=\"0\" width=\"500\" height=\"270\"/><rect x=\"0\" y=\"280\" width=\"500\" height=\"270\"/></clipPath></defs><g stroke=\"currentColor\"><g clip-path=\"url(#e29-mask1)\"><g clip-path=\"url(#e29-mask2)\"><circle cx=\"110\" cy=\"275\" r=\"220\" fill=\"none\" stroke-width=\"288\"/></g></g><line x1=\"110\" y1=\"275\" x2=\"530\" y2=\"275\" stroke-width=\"80\"/></g>",
    "source": "Emblem of Nara Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Nara_Prefecture.svg",
    "color": "#5c2e2e"
  },
  "30": {
    "viewBox": "-20 -20 40 40",
    "body": "<path d=\"M-19.364917 5A20 20 0 1 1 19.364917 5L0 20-8.909944 13.098387 8 0A8 8 0 0 0-8 0L-0.672511 5.675848-9.582456 12.577462z\"/>",
    "source": "Emblem of Wakayama Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Wakayama_Prefecture.svg",
    "color": "#2e2a6e"
  },
  "31": {
    "viewBox": "0 0 525 525",
    "body": "<path d=\"M85.22444 6.122202A35 35 0 0 1 140 35v82.030303A210 210 0 0 1 210 105h315l-131.25 87.5h-183.75A115.7 115.7 0 0 0 94.5 315 115.5 115.5 0 1 0 258.117045 210h133.74829A210 210 0 1 1 6.6830275 262.443281L60.952624 52.5H17.5z\" fill=\"currentColor\"/>",
    "source": "Emblem of Tottori Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Tottori_Prefecture.svg",
    "color": "#111111"
  },
  "32": {
    "viewBox": "-30 -30 60 60",
    "body": "<g id=\"e32-b\"><path id=\"e32-a\" d=\"M0 0L10-8.944272A12 12 0 0 1 17.272078-11.977902v8.044693a4 4 0 1 0 1.455844 0v-8.044693A12 12 0 1 1 6 0z\" fill=\"currentColor\"/><use href=\"#e32-a\" transform=\"rotate(180)\"/></g><use href=\"#e32-b\" transform=\"rotate(90)\"/>",
    "source": "Emblem of Shimane Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Shimane_Prefecture.svg",
    "color": "#111111"
  },
  "33": {
    "viewBox": "-5.7 -4 11.4 8",
    "body": "<path d=\"M-5.674235-2.12132h2L-3.464102-2A4 4 0 0 1 3.464102-2l0.190133-0.12132h2L0 1.154701zM0 0 2.598076-1.5A3 3 0 0 0 1.94949-2.280239L0.5-1.443376V-2.95804A3 3 0 0 0-0.5-2.95804V-1.443376L-1.94949-2.280239A3 3 0 0 0 -2.598076-1.5zM-3.930612-.741815A4 4 0 1 0 3.930612-.741815L2.993283-0.200647A3 3 0 0 1 .789137 2.89435L0 1.527525-.789137 2.89435A3 3 0 0 1-2.993283-.200647z\" fill=\"currentColor\"/>",
    "source": "Emblem of Okayama Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Okayama_Prefecture.svg",
    "color": "#1d5fa8"
  },
  "34": {
    "viewBox": "-50 -50 100 100",
    "body": "<path d=\"M8.154964-49.330483A25.753829 25.753829 0 1 0 38.643969-31.727648 40.38433 40.38433 0 0 1-21.810834 13.987963 42 42 0 0 0 49.58513 6.427663 50 50 0 1 1 8.154964-49.330483z\" fill=\"currentColor\"/>",
    "source": "Emblem of Hiroshima Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Hiroshima_Prefecture.svg",
    "color": "#c25e5e"
  },
  "35": {
    "viewBox": "-175.5 -110 351 220",
    "body": "<path d=\"M-75.640275 79.865817a110 110 0 0 0 151.28055 0L175.066539-14.3h-66a110 110 0 0 0-218.133079 0h-66zM0-11L-28.496421 59.531118a66 66 0 1 1 56.992843 0z\" fill=\"currentColor\"/>",
    "source": "Emblem of Yamaguchi Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Yamaguchi_Prefecture.svg",
    "color": "#b03a3a"
  },
  "36": {
    "viewBox": "-50 -45 106 90",
    "body": "<mask id=\"e36-m\" fill=\"#000\"><path d=\"M-50-45h106v90h-106z\" fill=\"#fff\"/><circle r=\"20\"/><path d=\"M0-20h50v4H0z\"/><path d=\"M-1 18l21 27h-5.067446334l-21-27z\"/></mask><g mask=\"url(#e36-m)\" fill=\"currentColor\"><circle r=\"45\"/><path d=\"M-50-45h30l70 90h-30zM0 45v-90h55.815630565z\"/></g>",
    "source": "Emblem of Tokushima Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Tokushima_Prefecture.svg",
    "color": "#1d3a8f"
  },
  "37": {
    "viewBox": "0 0 5 4.5",
    "body": "<clipPath id=\"e37-a\"><path d=\"M0 0h5v4.5H0z\"/></clipPath><g clip-path=\"url(#e37-a)\" stroke=\"currentColor\" fill=\"none\"><circle cx=\"-1.25\" cy=\"5\" r=\"4.25\"/><path d=\"M4.5 5A5.75 5.75 0 0 0 2.2 .4m.6 0A5.75 5.75 0 0 0 .5 5\"/></g>",
    "source": "Emblem of Kagawa Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Kagawa_Prefecture.svg",
    "color": "#3e8e4f"
  },
  "38": {
    "viewBox": "-2 -2 4 4",
    "body": "<clipPath id=\"e38-e\"> <circle cy=\"1\" r=\"1\"/> </clipPath> <mask id=\"e38-a\" fill=\"#000\"> <circle cy=\"-1\" r=\"1\" fill=\"#fff\"/> <circle cx=\"-1\" r=\"1\" transform=\"rotate(60)\"/> <circle cx=\"-1\" r=\"1\" transform=\"rotate(30)\" fill=\"#fff\"/> <circle cx=\"-1\" r=\"1\"/> <circle cy=\"1\" r=\"1\" transform=\"rotate(60)\" fill=\"#fff\"/> <circle cy=\"1\" r=\"1\" transform=\"rotate(30)\"/> </mask> <mask id=\"e38-b\" fill=\"#000\"> <circle cy=\"1\" r=\"1\" fill=\"#fff\"/> <circle cx=\"1\" r=\"1\" transform=\"rotate(30)\"/> </mask> <mask id=\"e38-c\" fill=\"#000\"> <circle cx=\"1\" r=\"1\" transform=\"rotate(30)\" fill=\"#fff\"/> <circle cx=\"1\" r=\"1\"/> <circle cy=\"-1\" r=\"1\" transform=\"rotate(60)\" fill=\"#fff\"/> <circle cy=\"-1\" r=\"1\" transform=\"rotate(30)\"/> <circle cy=\"1\" r=\"1\"/> </mask> <mask id=\"e38-d\" fill=\"#000\"> <circle cx=\"1\" r=\"1\" fill=\"#fff\"/> <circle cy=\"-1\" r=\"1\" transform=\"rotate(60)\"/> </mask> <circle r=\"4\" mask=\"url(#e38-a)\" fill=\"#e63a30\"/> <circle r=\"4\" mask=\"url(#e38-b)\" fill=\"#e63a30\"/> <circle r=\"4\" mask=\"url(#e38-c)\" fill=\"#2e6dae\"/> <circle r=\"4\" mask=\"url(#e38-d)\" clip-path=\"url(#e38-e)\" fill=\"#2e8b57\"/>",
    "source": "Emblem of Ehime prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Ehime_prefecture.svg",
    "color": "#e63a30"
  },
  "39": {
    "viewBox": "-100 -125 200 225",
    "body": "<path d=\"M0-125L26.826246-6.05a27.5 27.5 0 1 1-53.652493 0zM-99.968745-2.5a100 100 0 0 1 199.93749 0H57.445626a57.5 57.5 0 0 0-114.891253 0zM-99.968745 2.5a100 100 0 0 0 199.93749 0H57.445626a57.5 57.5 0 0 1-114.891253 0z\" fill=\"currentColor\"/>",
    "source": "Emblem of Kochi Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Kochi_Prefecture.svg",
    "color": "#7b1e26"
  },
  "40": {
    "viewBox": "-8.8 -9.1 17.6 17.2",
    "body": "<path id=\"e40-a\" d=\"M-2.915713 -5.29387a3 3 0 1 1 5.831425 0 8.442992 8.442992 0 0 1 -3.379161 4.940045 8.681837 8.681837 0 0 0 -0.943527 -1.785952 6.442992 6.442992 0 0 0 2.378879 -3.624846 1 1 0 1 0 -1.943808 0 6.442992 6.442992 0 0 0 0.829151 1.947082 6.204148 6.204148 0 0 1 -1.406975 1.486268 8.442992 8.442992 0 0 1 -1.365984 -2.962597z\" fill=\"currentColor\"/><g id=\"e40-b\"><use href=\"#e40-a\" transform=\"rotate(72)\"/><use href=\"#e40-a\" transform=\"rotate(144)\"/></g><use href=\"#e40-b\" transform=\"rotate(144)\"/>",
    "source": "Emblem of Fukuoka Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Fukuoka_Prefecture.svg",
    "color": "#1d4e9e"
  },
  "41": {
    "viewBox": "-49 0 98 75",
    "body": "<mask id=\"e41-a\" fill=\"#000\" stroke=\"#fff\" stroke-width=\"15\"> <circle cx=\"-19\" cy=\"35\" r=\"22.5\"/> <circle cx=\"19\" cy=\"35\" r=\"22.5\"/> <circle cy=\"30\" r=\"22.5\"/> <circle cy=\"75\" r=\"22.5\"/> </mask> <path d=\"M-49 0h98v75h-98z\" fill=\"currentColor\" mask=\"url(#e41-a)\"/>",
    "source": "Symbol mark of Saga prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Symbol_mark_of_Saga_prefecture.svg",
    "color": "#3e9b4f"
  },
  "42": {
    "viewBox": "0 0 318.401 198.077",
    "body": "<g><g id=\"e42-レイヤー_1\"><g><g><path fill=\"currentColor\" d=\"M200.776,18.221c19.715-5.616,33.813-3.584,42.177,5.974 c10.813,12.427,8.065,32.26-8.185,59.622c-5.497,9.26-12.187,18.699-19.834,28.078c-6.213,7.468-10.693,12.366-13.621,14.577 c4.182-23.299,6.75-46.18,7.826-68.762c0.836-17.384-3.167-31.065-11.948-40.982C185.543,3.704,168.337-1.732,145.636,0.418 c-22.403,2.091-45.283,11.052-68.702,26.943c11.351,0.956,20.909,5.616,28.735,13.92c7.945,8.244,12.008,18.161,12.426,29.631 c0.239,8.603-0.956,20.252-3.525,35.008c-3.106,17.265-4.898,28.675-5.257,34.41c-1.195,17.026,2.867,30.587,12.008,40.922 c6.631,7.468,15.413,12.486,26.346,14.995c10.514,2.45,22.403,2.45,35.426-0.06c27.6-5.317,54.125-19.296,79.753-41.997 c25.509-22.761,42.476-47.554,50.958-74.377c4.003-12.666,5.376-24.434,4.182-35.128 c-1.254-11.111-5.197-20.491-11.769-27.958C295.883,5.078,280.948-0.478,261.354,0 C242.177,0.418,222.045,6.511,200.776,18.221\"/><path fill=\"currentColor\" d=\"M73.947,39.667c-8.901-0.298-16.547,2.51-22.821,8.364 C27.171,70.434,11.459,94.569,3.932,120.377c-3.584,12.247-4.72,23.538-3.406,33.933c1.375,10.753,5.317,19.773,11.77,27.002 c10.275,11.59,25.27,17.206,44.865,16.728c19.117-0.418,39.309-6.512,60.517-18.221c-8.423,2.33-15.354,3.465-20.91,3.345 c-8.96-0.239-15.95-3.345-21.148-9.32c-7.885-9.021-8.483-22.104-1.912-39.309c4.839-12.785,13.083-26.823,24.853-41.998 c6.034-7.886,8.244-16.31,6.75-25.331c-1.254-7.288-4.6-13.501-9.917-18.758C89.659,42.894,82.551,39.966,73.947,39.667\"/></g></g></g></g><pgf id=\"e42-adobe_illustrator_pgf\"/>",
    "source": "Emblem of Nagasaki Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Nagasaki_Prefecture.svg",
    "color": "#4aa3df"
  },
  "43": {
    "viewBox": "-90 -50 140 100",
    "body": "<path d=\"M-72-50H0A50 50 0 1 1 -45.825757 20 30 30 0 0 0 9.165151-4 30 30 0 0 0-45.825757 20H-90z\" fill=\"currentColor\"/>",
    "source": "Emblem of Kumamoto Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Kumamoto_Prefecture.svg",
    "color": "#7b1e26"
  },
  "44": {
    "viewBox": "14 0 292 320",
    "body": "<g transform=\"translate(-1253.4543,-787.54021)\"><path d=\"m1426.76 824.94 0-23.49c0-7.35-5.96-13.3-13.3-13.3-7.35 0-13.3 5.96-13.3 13.3l0 23.49c-72.4 6.73-129.28 67.82-129.28 141.95 0 67.79 48.19 126.59 114.58 139.82 6 1.2 11.84-2.7 13.03-8.7 1.2-6.01-2.7-11.84-8.7-13.04-56.06-11.17-96.74-60.82-96.74-118.07 0-61.9 46.95-113.03 107.11-119.67l0 42.8c-36.71 6.34-64.72 38.38-64.72 76.87 0 31.53 18.81 59.78 47.91 71.98 5.65 2.37 12.14-0.3 14.51-5.94 2.36-5.65-0.3-12.14-5.94-14.51-20.83-8.73-34.3-28.96-34.3-51.53 0-30.8 25.06-55.86 55.85-55.86 30.8 0 55.85 25.06 55.85 55.86 0 22.57-13.47 42.8-34.3 51.53-5.65 2.36-8.31 8.86-5.94 14.51 2.37 5.65 8.86 8.31 14.51 5.94 29.1-12.19 47.9-40.44 47.9-71.98 0-38.49-28.02-70.54-64.72-76.87l0-42.8c60.15 6.65 107.11 57.77 107.11 119.67 0 57.25-40.69 106.91-96.74 118.07-6 1.2-9.9 7.04-8.7 13.04 1.2 6 7.03 9.9 13.04 8.7 66.39-13.23 114.58-72.03 114.58-139.82 0-74.13-56.87-135.22-129.28-141.95z\" fill=\"currentColor\"/></g>",
    "source": "Emblem of Oita Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Oita_Prefecture.svg",
    "color": "#111111"
  },
  "45": {
    "viewBox": "-70 -78 140 129",
    "body": "<mask id=\"e45-a\"><path d=\"M-24.25-59.227844-5-69.8212V-77.839579H5V-69.8212L24.25-59.227844V-10h-10V-53.316708L0-61.158543-14.25-53.316708V-10h-10zM-5-54.772256h10V-20h-10z\" fill=\"#fff\"/><circle r=\"28\" fill=\"#000\"/><path d=\"M-5-54.772256h10V-20h-10z\" fill=\"#fff\"/></mask><circle id=\"e45-b\" r=\"78\" mask=\"url(#e45-a)\"/><use href=\"#e45-b\" transform=\"rotate(120)\"/><use href=\"#e45-b\" transform=\"rotate(240)\"/><circle r=\"21\" fill=\"none\" stroke-width=\"10\" stroke=\"currentColor\"/><circle r=\"10\"/>",
    "source": "Emblem of Miyazaki Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Miyazaki_Prefecture.svg",
    "color": "#111111"
  },
  "46": {
    "viewBox": "0 0 318.74 315.85",
    "body": "<defs id=\"e46-defs4\"><linearGradient id=\"e46-linearGradient4145\"><stop id=\"e46-stop4147\" offset=\"0\" style=\"stop-color:#1d4e9e;stop-opacity:1\"/><stop id=\"e46-stop4149\" offset=\"1\" style=\"stop-color:#4aa3df;stop-opacity:1\"/></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" y2=\"3605.59\" x2=\"3918.32\" y1=\"3921.44\" x1=\"3918.32\" id=\"e46-linearGradient4151\" href=\"#e46-linearGradient4145\"/></defs><g transform=\"translate(-3758.953,-3605.5908)\" id=\"e46-layer1\"><g id=\"e46-g4137\" fill=\"url(#e46-linearGradient4151)\"><path d=\"m4071.47 3623.48c-47.35 34.34-83.68 3.16-100.89-17.89l-62.09 38.03c44.79 45.78 114.42 51.16 162.97-20.14zM4040.75 3661.05 4040.75 3661.05 4040.75 3661.05 4040.75 3661.05c-63.2 58.74-126.11 29.81-159.16-0.97l-62.09 38.03c51.02 46.42 148.51 67.59 221.26-37.06zM4012.61 3883.93c-30.97-17.7-70.83-58.12-119.26-88.08-34.63-21.43-80.52-28.15-134.4 1.21 42.98-0.3 91.11 38.44 129.55 68.71 31.89 25.11 65.38 49.04 85.06 53.88 16.48 4.05 21.13 0.78 26.94-5.45 5.55-5.95 23.31-28.15 23.31-28.15 0 0-5.55 1.11-11.2-2.12zM3967.21 3745.9c-51.46-19.07-107.76 6.96-138.94 21.49 52.67-10.29 97.16 9.38 119.56 24.21 22.92 15.18 81.42 59.83 85.96 63.46 4.54 3.63 10.8 3.43 14.73-1.51l29.16-36.53c-12.62-13.52-60.72-52.69-110.48-71.13z\" id=\"e46-path4224\" style=\"fill-opacity:1;fill:url(#e46-linearGradient4151)\"/></g></g>",
    "source": "Symbol mark of Kagoshima Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Symbol_mark_of_Kagoshima_Prefecture.svg",
    "color": "#1d4e9e"
  },
  "47": {
    "viewBox": "0 0 106 106",
    "body": "<circle cx=\"53\" cy=\"53\" r=\"53\" fill=\"currentColor\"/><circle cx=\"53\" cy=\"42.4\" r=\"37.1\" fill=\"var(--emblem-cutout,#FFFDF7)\"/><circle cx=\"53\" cy=\"34.5\" r=\"23.8\" fill=\"currentColor\"/>",
    "source": "Emblem of Okinawa Prefecture.svg",
    "url": "https://commons.wikimedia.org/wiki/File:Emblem_of_Okinawa_Prefecture.svg",
    "color": "#e63a3a"
  }
};
