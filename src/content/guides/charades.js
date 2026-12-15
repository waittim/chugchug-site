// Charades with the phone on your forehead / 猜词游戏 / 猜詞遊戲 / お題当て (the app's Heads Up card).
// Play runs sideways, so those screenshots are rotated upright to 1041×480 (`landscape`);
// the round setup and the results stay upright (`portraitShots`). Captured in the song
// category with a scripted tilt, since the simulator has no motion sensor. The Japanese
// pack has no song category, so its screenshots come from ジェスチャー (gestures).

export default {
  updated: '2026-12-13',
  gameId: 'charades',
  alternateNames: ['Heads Up', 'Charades', 'Forehead charades', '猜词游戏', '猜詞遊戲', '你比我猜', 'お題当て', 'ヘッズアップ'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' },
  heroShot: 'word',
  landscape: true,
  portraitShots: ['round', 'results'],

  en: {
    name: 'Heads Up charades',
    summary: 'Hold the phone to your forehead while your team gives clues, and tilt it down when you guess the word.',
    meta: {
      title: 'Heads Up Rules: How to Play Charades with Your Phone | ChugChug',
      description:
        'How to play Heads Up style charades: hold the phone to your forehead, your team gives clues, tilt down for correct and up to pass. Clue rules, team play, variants and tips, plus over 5,600 words in 12 categories in the ChugChug iPhone app.',
      ogDescription: 'Phone on your forehead, team gives clues, tilt to score. Over 5,600 words on your phone.',
    },
    h1: 'Heads Up Rules: Charades with the Phone on Your Forehead',
    lead:
      'In Heads Up style charades, the guesser holds a phone to their forehead with the word facing out. Everyone else can see it; the guesser can\'t. Your team describes, acts or hums it, you shout guesses, and you tilt the phone to score before the timer runs out.',
    hook: 'Phone on your forehead. Over 5,600 words on your phone.',
    facts: [
      ['Players', '2 or more, best in teams'],
      ['You need', 'One phone'],
      ['Round', '1 to 5 minutes'],
      ['Also called', 'Forehead charades, 你比我猜'],
    ],
    sections: [
      {
        id: 'rules',
        title: 'The rules in one minute',
        blocks: [
          {
            ol: [
              'Split into two teams, or play as one group taking turns.',
              'The guesser holds the phone to their forehead, screen facing their team, without peeking.',
              'Teammates give clues: describe it, act it out, or hum it if it\'s a song. Nobody may say the word, any part of it, or a translation of it.',
              'Guessed it? Tilt the screen down toward the floor for a point. Stuck? Tilt it up toward the ceiling to pass.',
              'When time runs out, count the correct words. Then the next guesser, or the other team, takes a turn.',
              'After everyone has had a go, the team with the most correct words wins.',
            ],
          },
          {
            example:
              'Example: the category is Bops & Bangers and the word on Sam\'s forehead is "Gangnam Style". His team skips the words and does the horse-riding dance. Sam shouts "Gangnam Style!", tilts the phone down, the screen flashes green, and the next word comes up.',
            shot: 'correct',
          },
        ],
      },
      {
        id: 'clues',
        title: 'What counts as a fair clue',
        blocks: [
          {
            ul: [
              'Allowed: describing it, acting it out, sounds, humming a tune, and "sounds like" hints.',
              'Not allowed: saying the word or any part of it, spelling it, or translating it into another language.',
              'In an act-only category, no talking at all: gestures only.',
              'If someone says the word by accident, pass it and move on. Most groups don\'t count it.',
            ],
          },
        ],
      },
      {
        id: 'variants',
        title: 'Popular variants',
        blocks: [
          {
            ul: [
              'Act only: everyone gives clues with gestures, no words.',
              'Hot seat: no teams. Pass the phone around the circle, and everyone gives clues to whoever is guessing.',
              'Pairs: teams of two, one guesser and one clue-giver, which keeps everyone busy.',
              'Your own words: in-jokes and names from your friend group make the best rounds.',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: 'Tips for more points',
        blocks: [
          {
            ul: [
              'Guesser: say everything that comes to mind. Wrong guesses cost nothing and steer your team.',
              'Clue-givers: start broad ("a song!", "a movie!"), then narrow down.',
              'Pass fast. Ten seconds on one hard word can cost you three easy ones.',
              'Bring the phone back upright between words, so each tilt counts once.',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'Play Heads Up in ChugChug: over 5,600 words in 12 categories',
      intro:
        'ChugChug turns one iPhone or iPad into the cards and the timer. Pick a category, hold the phone to your forehead, and tilt to score. No internet or account needed.',
      steps: [
        { shot: 'round', title: 'Pick a category and the time', body: 'Tap Heads Up on the home screen and choose one of 12 categories, or Random Mode to mix them all. Set the round from 1 to 5 minutes and tap Start Round.' },
        { shot: 'word', title: 'Your team gives clues', body: 'Hold the phone sideways on your forehead, screen facing your team. Once it is upright, a 3, 2, 1 countdown starts and the first word appears for your team to read.' },
        { shot: 'correct', title: 'Got it? Tilt down', body: 'When you guess it, tilt the screen down toward the floor: it flashes green, scores a point, and the next word comes up.' },
        { shot: 'pass', title: 'Stuck? Tilt up to pass', body: 'Tilt the screen up toward the ceiling: it flashes red and skips to the next word. Passed words show as misses in the results.' },
        { shot: 'results', title: 'See your score', body: 'When time is up, the phone shows how many you got right and lists every word, ticked or crossed, so the team can relive the misses.' },
      ],
      note: 'Prefer your own words? Custom Words takes one word or phrase per line, typed in or imported from a .txt file. On iPad, lock the screen rotation in Control Center first so the tilt is read correctly.',
    },
    faq: [
      ['How many players do you need?', 'Two is enough: one guesses, one gives clues. With four or more, split into teams and keep score.'],
      ['Which way do you tilt?', 'Screen down toward the floor for correct, screen up toward the ceiling to pass. Bring the phone back upright before the next word.'],
      ['How long is a round?', 'Anything from 1 to 5 minutes in ChugChug. One minute is quick and frantic; three minutes suits most groups.'],
      ['Can we use our own words?', 'Yes. Custom Words in ChugChug takes your own list, one word or phrase per line, and you can import it from a .txt file.'],
      ['Is this the same as charades?', 'It is charades with a twist: in classic charades the actor knows the word and the team guesses; here the guesser wears the word and the whole team gives clues, talking allowed.'],
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'Put the phone on your forehead',
      body: 'Download ChugChug for Heads Up, Most Likely To, Truth or Dare and more party games on your phone.',
    },
  },

  zh: {
    name: '猜词游戏',
    summary: '手机举在额头上，队友比划提示，猜对了就把手机往下翻。',
    meta: {
      title: '猜词游戏（你比我猜）规则：手机举到额头怎么玩 | 吨吨吨',
      description:
        '猜词游戏完整玩法：猜的人把手机举在额头上，队友描述、表演或哼唱，下翻答对、上翻跳过。附提示规则、组队方法、常见玩法和得分技巧，以及吨吨吨 App 里 12 个类别、5000 多个词。',
      ogDescription: '手机举到额头，队友来比划，翻一下就得分。手机里有 5000 多个词。',
    },
    h1: '猜词游戏规则：手机举到额头，队友来比划',
    lead:
      '猜词游戏，也叫你比我猜：猜的人把手机举在额头上，词朝外。所有人都看得到，只有你看不到。队友描述、表演或者哼唱，你大声猜，在计时结束前翻动手机计分。',
    hook: '手机举到额头上。手机里有 5000 多个词。',
    facts: [
      ['人数', '2 人以上，最好分队'],
      ['道具', '一部手机'],
      ['一轮', '1 到 5 分钟'],
      ['别名', '你比我猜、Heads Up'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分钟看懂基本规则',
        blocks: [
          {
            ol: [
              '分成两队，或者所有人一起轮流猜。',
              '猜的人把手机举在额头上，屏幕朝向队友，自己不许偷看。',
              '队友给提示：可以描述、做动作，歌名的话还可以哼。不能说出词里的任何一个字，也不能翻译成别的语言。',
              '猜对了，把屏幕朝地面下翻，得一分；卡住了，把屏幕朝天花板上翻，跳过。',
              '时间到，数一数答对几个，然后换下一个人或者另一队。',
              '所有人都轮过之后，答对最多的队获胜。',
            ],
          },
          {
            example:
              '举个例子：类别是“中华小曲库”，小林额头上的词是“天干物燥”。队友先哼了两句，又学打更的人敲了两下锣。小林喊出“天干物燥”，把手机往下一翻，屏幕变绿，下一个词跳出来。',
            shot: 'correct',
          },
        ],
      },
      {
        id: 'clues',
        title: '什么样的提示算合规',
        blocks: [
          {
            ul: [
              '可以：描述、表演、拟声、哼旋律，或者“读音像……”这样的提示。',
              '不可以：说出词里的任何一个字、拆字，或者翻译成别的语言。',
              '在只准做动作的类别里，全程不许出声，只能比划。',
              '有人不小心说漏了，直接跳过这个词。大多数人都不算分。',
            ],
          },
        ],
      },
      {
        id: 'variants',
        title: '其他常见玩法',
        blocks: [
          {
            ul: [
              '只准比划：所有人只能用动作提示，不许说话。',
              '轮流上阵：不分队，手机按顺序传，大家一起给当前猜的人提示。',
              '两人一组：一个猜、一个提示，每个人都有事做。',
              '自己出题：朋友圈里的梗和名字，往往是最好笑的一轮。',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: '多拿分的小技巧',
        blocks: [
          {
            ul: [
              '猜的人：想到什么就喊什么。猜错不扣分，还能帮队友调整方向。',
              '给提示的人：先说大类（“一首歌！”“一部电影！”），再慢慢缩小范围。',
              '该跳就跳。在一个难词上耗十秒，可能就丢了三个简单的。',
              '每个词之间把手机扶正，免得一次翻动被算两次。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用吨吨吨玩猜词游戏：12 个类别，5000 多个词',
      intro:
        '吨吨吨把题卡和计时器装进了一部 iPhone 或 iPad。选好类别，把手机举到额头上，翻一下就计分。不需要联网，也不用注册账号。',
      steps: [
        { shot: 'round', title: '选类别和时长', body: '在首页点“猜词游戏”，从 12 个类别里选一个，或者选“随机模式”把所有类别混在一起。回合时长可以设 1 到 5 分钟，然后点“开始游戏”。' },
        { shot: 'word', title: '队友给提示', body: '把手机横着举在额头上，屏幕朝向队友。手机立稳后会自动倒数 3、2、1，第一个词出现，队友就可以开始比划了。' },
        { shot: 'correct', title: '猜对了，往下翻', body: '猜对了，把屏幕朝地面往下翻：屏幕变绿，记一分，接着跳出下一个词。' },
        { shot: 'pass', title: '卡住了，往上翻', body: '实在猜不出，就把屏幕朝天花板往上翻：屏幕变红，直接换下一个词。跳过的词在成绩里算没猜出。' },
        { shot: 'results', title: '看成绩', body: '时间到，手机会显示一共答对几个，并列出每个词是对是错，方便大家回味刚才没猜出来的那些。' },
      ],
      note: '想用自己的词？“自定词条”支持每行一个词，可以直接粘贴，也可以从 txt 文件导入。用 iPad 玩的话，先在控制中心锁定屏幕旋转，倾斜才能被正确识别。',
    },
    faq: [
      ['几个人玩合适？', '两个人就能玩：一个猜，一个提示。四个人以上就分队记分。'],
      ['往哪边翻？', '屏幕朝地面下翻是答对，朝天花板上翻是跳过。每个词之间先把手机扶正。'],
      ['一轮多长时间？', '吨吨吨里可以设 1 到 5 分钟。1 分钟紧张刺激，3 分钟适合大多数人。'],
      ['可以用自己出的词吗？', '可以。吨吨吨的“自定词条”支持自己的词表，每行一个词，还能从 txt 文件导入。'],
      ['和“你比我猜”节目里的玩法一样吗？', '思路一样：一个人猜，其他人提示。不同的是词显示在猜的人额头上的手机里，提示的人可以说话，也可以比划。'],
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '把手机举到额头上',
      body: '下载吨吨吨，猜词游戏、公开处刑、真心话大冒险等聚会游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: '猜詞遊戲',
    summary: '手機舉在額頭上，隊友比劃提示，猜對了就把手機往下翻。',
    meta: {
      title: '猜詞遊戲（你比我猜）規則：手機舉到額頭怎麼玩 | ChugChug',
      description:
        '猜詞遊戲完整玩法：猜的人把手機舉在額頭上，隊友描述、表演或哼唱，下翻答對、上翻跳過。附提示規則、分隊方法、常見玩法和得分技巧，以及 ChugChug App 裡 12 個類別、5500 多個詞。',
      ogDescription: '手機舉到額頭，隊友來比劃，翻一下就得分。手機裡有 5500 多個詞。',
    },
    h1: '猜詞遊戲規則：手機舉到額頭，隊友來比劃',
    lead:
      '猜詞遊戲，也叫你比我猜：猜的人把手機舉在額頭上，詞朝外。所有人都看得到，只有你看不到。隊友描述、表演或者哼唱，你大聲猜，在計時結束前翻動手機計分。',
    hook: '手機舉到額頭上。手機裡有 5500 多個詞。',
    facts: [
      ['人數', '2 人以上，最好分隊'],
      ['道具', '一支手機'],
      ['一輪', '1 到 5 分鐘'],
      ['別名', '你比我猜、Heads Up'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分鐘看懂基本規則',
        blocks: [
          {
            ol: [
              '分成兩隊，或者所有人一起輪流猜。',
              '猜的人把手機舉在額頭上，螢幕朝向隊友，自己不准偷看。',
              '隊友給提示：可以描述、比動作，歌名的話還可以哼。不能說出詞裡的任何一個字，也不能翻譯成別的語言。',
              '猜對了，把螢幕朝地面下翻，得一分；卡住了，把螢幕朝天花板上翻，跳過。',
              '時間到，數一數答對幾個，然後換下一個人或者另一隊。',
              '所有人都輪過之後，答對最多的隊伍獲勝。',
            ],
          },
          {
            example:
              '舉個例子：類別是「KTV點歌王」，小林額頭上的詞是「海闊天空」。隊友用「嗯嗯嗯」哼起那段大家都會的副歌，再張開雙臂，比出一望無際的樣子。小林喊出「海闊天空」，把手機往下一翻，螢幕變綠，下一個詞跳出來。',
            shot: 'correct',
          },
        ],
      },
      {
        id: 'clues',
        title: '什麼樣的提示算合規',
        blocks: [
          {
            ul: [
              '可以：描述、表演、擬聲、哼旋律，或者「讀音像……」這樣的提示。',
              '不可以：說出詞裡的任何一個字、拆字，或者翻譯成別的語言。',
              '在只能比動作的類別裡，全程不准出聲，只能比劃。',
              '有人不小心說溜嘴，直接跳過這個詞。大多數人都不算分。',
            ],
          },
        ],
      },
      {
        id: 'variants',
        title: '其他常見玩法',
        blocks: [
          {
            ul: [
              '只准比劃：所有人只能用動作提示，不准說話。',
              '輪流上陣：不分隊，手機按順序傳，大家一起給當前猜的人提示。',
              '兩人一組：一個猜、一個提示，每個人都有事做。',
              '自己出題：朋友之間的梗和名字，往往是最好笑的一輪。',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: '多拿分的小技巧',
        blocks: [
          {
            ul: [
              '猜的人：想到什麼就喊什麼。猜錯不扣分，還能幫隊友調整方向。',
              '給提示的人：先說大類（「一首歌！」「一部電影！」），再慢慢縮小範圍。',
              '該跳就跳。在一個難詞上耗十秒，可能就丟了三個簡單的。',
              '每個詞之間把手機扶正，免得一次翻動被算兩次。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用 ChugChug 玩猜詞遊戲：12 個類別，5500 多個詞',
      intro:
        'ChugChug 把題卡和計時器裝進了一支 iPhone 或 iPad。選好類別，把手機舉到額頭上，翻一下就計分。不需要連網，也不用註冊帳號。',
      steps: [
        { shot: 'round', title: '選類別和時長', body: '在首頁點「猜詞遊戲」，從 12 個類別裡選一個，或者選「隨機模式」把所有類別混在一起。回合時長可以設 1 到 5 分鐘，然後點「開始遊戲」。' },
        { shot: 'word', title: '隊友給提示', body: '把手機橫著舉在額頭上，螢幕朝向隊友。手機立穩後會自動倒數 3、2、1，第一個詞出現，隊友就可以開始比劃了。' },
        { shot: 'correct', title: '猜對了，往下翻', body: '猜對了，把螢幕朝地面往下翻：螢幕變綠，記一分，接著跳出下一個詞。' },
        { shot: 'pass', title: '卡住了，往上翻', body: '實在猜不出，就把螢幕朝天花板往上翻：螢幕變紅，直接換下一個詞。跳過的詞在成績裡算沒猜出。' },
        { shot: 'results', title: '看成績', body: '時間到，手機會顯示一共答對幾個，並列出每個詞是對是錯，方便大家回味剛才沒猜出來的那些。' },
      ],
      note: '想用自己的詞？「自定詞條」支援每行一個詞，可以直接貼上，也可以從 txt 檔案匯入。用 iPad 玩的話，先在控制中心鎖定螢幕旋轉，傾斜才能被正確識別。',
    },
    faq: [
      ['幾個人玩合適？', '兩個人就能玩：一個猜，一個提示。四個人以上就分隊記分。'],
      ['往哪邊翻？', '螢幕朝地面下翻是答對，朝天花板上翻是跳過。每個詞之間先把手機扶正。'],
      ['一輪多長時間？', 'ChugChug 裡可以設 1 到 5 分鐘。1 分鐘緊張刺激，3 分鐘適合大多數人。'],
      ['可以用自己出的詞嗎？', '可以。ChugChug 的「自定詞條」支援自己的詞表，每行一個詞，還能從 txt 檔案匯入。'],
      ['和「你比我猜」節目裡的玩法一樣嗎？', '思路一樣：一個人猜，其他人提示。不同的是詞顯示在猜的人額頭上的手機裡，提示的人可以說話，也可以比劃。'],
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '把手機舉到額頭上',
      body: '下載 ChugChug，猜詞遊戲、公開處刑、真心話大冒險等聚會遊戲都在手機裡。',
    },
  },

  ja: {
    name: 'お題当て',
    summary: 'スマホをおでこに当てて、チームのヒントからお題を当てます。当たったらスマホを下に傾けます。',
    meta: {
      title: 'お題当て（ヘッズアップ）のルールと遊び方：スマホをおでこに | ChugChug',
      description:
        'スマホをおでこに当てるお題当て（ヘッズアップ）の遊び方を解説。チームが説明やジェスチャーでヒントを出し、下に傾けて正解、上に傾けてパス。ヒントのルール、チーム戦、アレンジとコツ、iPhoneアプリChugChugの日本語のお題660問・11カテゴリまで。',
      ogDescription: 'スマホをおでこに当てて、みんなのヒントで当てる。日本語のお題660問。',
    },
    h1: 'お題当て（ヘッズアップ）のルール：スマホをおでこに当てて遊ぶ',
    lead:
      'お題当て（ヘッズアップ）では、回答者がお題の書かれたスマホを画面を外に向けておでこに当てます。ほかの人には見えて、本人だけが見えません。チームが説明やジェスチャーでヒントを出し、回答者は思いつくまま答えを叫び、時間切れまでにスマホを傾けて得点を重ねます。',
    hook: 'スマホをおでこに。日本語のお題が660問。',
    facts: [
      ['人数', '2人以上、チーム戦がおすすめ'],
      ['道具', 'スマホ1台'],
      ['1ラウンド', '1〜5分'],
      ['別名', 'ヘッズアップ、Heads Up、ジェスチャーゲーム'],
    ],
    sections: [
      {
        id: 'rules',
        title: '1分でわかるルール',
        blocks: [
          {
            ol: [
              '2チームに分かれるか、全員で1グループになって順番に回答者をします。',
              '回答者は画面をチームに向けてスマホをおでこに当てます。のぞき見は禁止です。',
              'チームはヒントを出します。説明する、演じる、歌なら鼻歌で。お題そのもの、その一部、別の言語への訳は言ってはいけません。',
              '当たったら画面を床に向けて下に傾けると1点。わからなければ天井に向けて上に傾けてパスします。',
              '時間切れになったら正解の数を数えます。次の回答者か、相手チームの番です。',
              '全員が回答者をやり終えたら、正解がいちばん多いチームの勝ちです。',
            ],
          },
          {
            example:
              '例：カテゴリはジェスチャー。ハルトのおでこに表示されたお題は「けん玉」です。チームは言葉を使わず、ひざを曲げながら玉を振り上げて受け止めるしぐさ。ハルトが「けん玉！」と叫んでスマホを下に傾けると、画面が緑に光って次のお題が出てきます。',
            shot: 'correct',
          },
        ],
      },
      {
        id: 'clues',
        title: 'どんなヒントならOK？',
        blocks: [
          {
            ul: [
              'OK：説明する、演じる、効果音、鼻歌、「○○に似た音」のヒント。',
              'NG：お題やその一部を言う、つづりや文字を伝える、別の言語に訳す。',
              'ジェスチャーだけのルールなら、声は一切出さず身ぶりだけで伝えます。',
              'うっかりお題を言ってしまったら、そのお題はパスして次へ。たいていのグループでは得点にしません。',
            ],
          },
        ],
      },
      {
        id: 'variants',
        title: 'よく遊ばれるアレンジ',
        blocks: [
          {
            ul: [
              'ジェスチャーのみ：全員が言葉を使わず、身ぶりだけでヒントを出します。',
              '回答者リレー：チームは分けず、輪の順にスマホを回して、全員で回答者にヒントを出します。',
              'ペア戦：回答者1人とヒント役1人の2人1組で。全員がずっと忙しくなります。',
              'オリジナルのお題：仲間内のネタや名前を使うと、いちばん盛り上がります。',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: '得点を伸ばすコツ',
        blocks: [
          {
            ul: [
              '回答者：思いついたことはどんどん口に出しましょう。間違えても失点はなく、チームのヒントの方向も定まります。',
              'ヒント役：まず大きく（「食べもの！」「動物！」）、それから絞り込みます。',
              'パスは早めに。難しいお題1つに10秒かけると、簡単なお題を3つ逃すこともあります。',
              'お題が変わるたびにスマホをまっすぐに戻すと、1回の傾きが1回分として確実に判定されます。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'ChugChugでお題当て：日本語のお題660問・11カテゴリ',
      intro:
        'ChugChugを使えば、iPhoneやiPad 1台がお題カードとタイマーになります。カテゴリを選び、スマホをおでこに当てて、傾けて得点。インターネットもアカウントも不要です。',
      steps: [
        { shot: 'round', title: 'カテゴリと時間を選ぶ', body: 'ホームでお題当てをタップし、11のカテゴリから1つ選びます。ごはんとおやつ、いきもの、カラオケ、居酒屋と乾杯など。全部まぜるなら「おまかせ」を。ラウンド時間を1〜5分で決めて「ラウンド開始」をタップします。' },
        { shot: 'word', title: 'チームがヒントを出す', body: 'スマホを横向きにしておでこに当て、画面をチームに向けます。まっすぐ構えると3、2、1のカウントダウンが始まり、最初のお題が表示されます。' },
        { shot: 'correct', title: '当たったら下に傾ける', body: '当たったら、画面を床に向けて下に傾けます。緑に光って「正解」と表示され、1点入って次のお題に進みます。' },
        { shot: 'pass', title: 'わからなければ上に傾けてパス', body: '画面を天井に向けて上に傾けると、赤く光って「パス」と表示され、次のお題に進みます。パスしたお題は、結果画面に不正解として残ります。' },
        { shot: 'results', title: '結果を見る', body: '時間切れになると「時間切れ！」と正解の数が表示され、すべてのお題が○×付きで並びます。チームで惜しかったお題を振り返りましょう。' },
      ],
      note: '自分たちのお題で遊びたいなら「オリジナルのお題」へ。1行に1つずつ入力するか、.txtファイルから読み込めます。iPadでは、傾きを正しく判定できるよう、先にコントロールセンターで画面の向きをロックしてください。',
    },
    faq: [
      ['何人で遊べる？', '2人いれば遊べます。1人が当てて、1人がヒントを出します。4人以上ならチームに分かれて得点を競いましょう。'],
      ['どっちに傾ければいい？', '画面を床に向けて下に傾けると正解、天井に向けて上に傾けるとパスです。次のお題の前に、スマホをまっすぐに戻します。'],
      ['1ラウンドはどれくらい？', 'ChugChugでは1〜5分で選べます。1分ならあわただしくスリリングに、たいていのグループには3分がちょうどいい長さです。'],
      ['自分たちでお題を作れる？', 'はい。ChugChugの「オリジナルのお題」に、1行に1つずつお題を入力できます。.txtファイルからの読み込みにも対応しています。'],
      ['ジェスチャーゲームとはどう違う？', '一般的なジェスチャーゲームでは、演じる人がお題を知っていて、チームが当てます。お題当てでは、当てる人がおでこにお題を掲げ、チーム全員でヒントを出します。しゃべってもOKです。'],
      ['ChugChugは無料？', 'はい。ChugChugはApp Storeから無料でダウンロードでき、広告もアカウント登録もありません。'],
    ],
    cta: {
      title: 'スマホをおでこに当てよう',
      body: 'ChugChugをダウンロードして、お題当て、いちばん○○な人、真実か挑戦かなどのパーティーゲームをスマホで。',
    },
  },
};
