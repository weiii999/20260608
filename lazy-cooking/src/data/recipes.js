export const recipes = [
  {
    id: 1,
    name: "微波爐嫩蛋",
    emoji: "🥚",
    time: "3分鐘",
    difficulty: 1,
    tag: "早餐",
    color: "#FFD166",
    tools: ["微波爐", "馬克杯"],
    ingredients: ["雞蛋 2顆", "鹽 少許", "胡椒 少許", "牛奶 1匙（可省略）"],
    steps: [
      "把雞蛋打進馬克杯",
      "加鹽、胡椒攪拌均勻",
      "微波爐 600W 加熱 90 秒",
      "取出確認熟度，不夠再加 20 秒"
    ],
    tips: "喜歡滑嫩就加一匙牛奶，加熱時間視微波爐功率調整",
    calories: "~150大卡"
  },
  {
    id: 2,
    name: "電鍋蒸雞腿",
    emoji: "🍗",
    time: "20分鐘",
    difficulty: 1,
    tag: "主餐",
    color: "#EF8354",
    tools: ["電鍋"],
    ingredients: ["雞腿 1支", "醬油 2匙", "米酒 1匙", "薑片 3片", "鹽 少許"],
    steps: [
      "雞腿加醬油、米酒、鹽醃 10 分鐘",
      "薑片鋪底，雞腿放上去",
      "電鍋外鍋加 1 杯水",
      "按下開關，跳起後燜 5 分鐘"
    ],
    tips: "不用顧火、不用翻面，跳起來就好了！",
    calories: "~280大卡"
  },
  {
    id: 3,
    name: "番茄炒蛋",
    emoji: "🍅",
    time: "8分鐘",
    difficulty: 2,
    tag: "常備菜",
    color: "#E63946",
    tools: ["平底鍋", "鍋鏟"],
    ingredients: ["番茄 2顆", "雞蛋 3顆", "鹽 適量", "糖 1小匙", "油 適量"],
    steps: [
      "番茄切塊，雞蛋打散加鹽攪勻",
      "熱鍋下油，炒蛋至半熟先起鍋",
      "同鍋炒番茄，炒軟出汁",
      "倒回雞蛋，加糖拌炒均勻"
    ],
    tips: "雞蛋先半熟起鍋是關鍵，這樣最後不會炒老",
    calories: "~200大卡"
  },
  {
    id: 4,
    name: "泡麵升級版",
    emoji: "🍜",
    time: "5分鐘",
    difficulty: 1,
    tag: "宵夜",
    color: "#06A77D",
    tools: ["鍋子", "碗"],
    ingredients: ["泡麵 1包", "雞蛋 1顆", "起司片 1片", "蔥花 少許"],
    steps: [
      "依照包裝煮泡麵",
      "快起鍋前打入雞蛋，半熟即可",
      "盛入碗，鋪上起司片",
      "撒蔥花，等起司融化就完成"
    ],
    tips: "起司選擇再製起司片（超市常見橘黃包裝）融化效果最好",
    calories: "~450大卡"
  },
  {
    id: 5,
    name: "氣炸鍋薯條",
    emoji: "🍟",
    time: "15分鐘",
    difficulty: 1,
    tag: "點心",
    color: "#F4A261",
    tools: ["氣炸鍋"],
    ingredients: ["馬鈴薯 2顆", "橄欖油 1匙", "鹽 適量", "黑胡椒 少許"],
    steps: [
      "馬鈴薯去皮切條，泡水10分鐘去澱粉",
      "瀝乾後拌入油、鹽、黑胡椒",
      "氣炸鍋 200°C 預熱 3 分鐘",
      "放入薯條氣炸 12 分鐘，中途翻面一次"
    ],
    tips: "泡水是外酥內軟的秘訣，千萬別省略！",
    calories: "~180大卡"
  },
  {
    id: 6,
    name: "蒜香奶油義大利麵",
    emoji: "🍝",
    time: "15分鐘",
    difficulty: 2,
    tag: "主餐",
    color: "#A8DADC",
    tools: ["鍋子", "平底鍋"],
    ingredients: ["義大利麵 100g", "大蒜 3瓣", "奶油 15g", "鹽 適量", "黑胡椒 適量", "帕瑪森起司粉（可省）"],
    steps: [
      "煮一鍋鹽水，依包裝時間煮麵",
      "保留半杯煮麵水，麵撈起備用",
      "平底鍋融奶油，蒜片炒香",
      "放入麵條，加少許煮麵水拌炒",
      "撒黑胡椒、起司粉即完成"
    ],
    tips: "煮麵水含澱粉，是讓醬汁黏著麵條的關鍵",
    calories: "~380大卡"
  }
];

export const kitchenTools = [
  {
    id: 1,
    name: "電鍋",
    emoji: "🍚",
    priority: "必備",
    desc: "台灣廚房神器，不只能煮飯，蒸、燉都能做，是懶人料理的核心工具。",
    price: "約 NT$800–2000"
  },
  {
    id: 2,
    name: "微波爐",
    emoji: "📡",
    priority: "必備",
    desc: "加熱外食、解凍食材、煮蛋、蒸蔬菜都靠它，宿舍必備。",
    price: "約 NT$1500–3000"
  },
  {
    id: 3,
    name: "平底鍋",
    emoji: "🍳",
    priority: "必備",
    desc: "煎、炒、煮都行，建議選不沾鍋，清洗超輕鬆。",
    price: "約 NT$300–1200"
  },
  {
    id: 4,
    name: "氣炸鍋",
    emoji: "🔥",
    priority: "推薦",
    desc: "用少量油達到類炸食口感，薯條、雞翅、點心神器。",
    price: "約 NT$1500–3500"
  },
  {
    id: 5,
    name: "砧板 + 菜刀",
    emoji: "🔪",
    priority: "必備",
    desc: "建議入門買一塊塑膠砧板配萬用主廚刀就夠用了。",
    price: "合計約 NT$200–600"
  },
  {
    id: 6,
    name: "量匙組",
    emoji: "🥄",
    priority: "推薦",
    desc: "新手調味常常下手太重，有量匙比較好掌握。",
    price: "約 NT$50–150"
  }
];

export const pantryItems = [
  { name: "醬油", emoji: "🫙", category: "醬料", note: "萬用調味，炒菜醃肉都用得到" },
  { name: "米酒", emoji: "🍶", category: "醬料", note: "去腥提香，肉類料理必備" },
  { name: "香油", emoji: "🫒", category: "醬料", note: "起鍋前滴幾滴，香氣倍增" },
  { name: "雞蛋", emoji: "🥚", category: "常備食材", note: "最萬用的食材，買一盒放著" },
  { name: "大蒜", emoji: "🧄", category: "辛香料", note: "炒菜爆香必用，買蒜頭泥罐更方便" },
  { name: "鹽 + 黑胡椒", emoji: "🧂", category: "基礎調味", note: "幾乎所有料理都會用到" },
  { name: "泡麵", emoji: "🍜", category: "常備食材", note: "宿舍應急神物" },
  { name: "冷凍蔬菜", emoji: "🥦", category: "常備食材", note: "毛豆、玉米粒、青花菜，加熱即食" }
];
