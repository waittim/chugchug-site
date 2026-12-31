// King's Game / Ousama Game / 国王游戏 / 國王遊戲 / 王様ゲーム. Screenshots come from the app's King
// nearby fixtures (choose: king-choice; command and reveal: king-first-peek).

export default {
  published: '2026-12-13',
  updated: '2026-12-30',
  gameId: 'king',
  alternateNames: ["King's Game", 'Ousama Game', '王様ゲーム', '国王游戏', '國王遊戲'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' },
  heroShot: 'reveal',

  en: {
    name: "King's Game",
    summary: "The King gives orders by number without knowing who holds each one. Players can follow the order or take the agreed forfeit.",
    meta: {
      title: "King's Game Rules: How to Play, With Order Ideas | ChugChug",
      description:
        "Learn King's Game in two minutes: drawing numbers, how the King gives orders, order ideas, ground rules and variants, plus how to play with no cards or chopsticks in the ChugChug iPhone app.",
      ogDescription: "King's Game rules, order ideas and ground rules, plus how to play it with just your phones.",
    },
    h1: "King's Game Rules: How to Play",
    lead:
      'In King’s Game, everyone draws a slip. One person is the King. The others each get a secret number. The King calls out an order like “2 and 4, swap seats!” Those players can swap seats or take the forfeit agreed on before the game.',
    hook: 'No cards or chopsticks? Your phones deal the numbers.',
    facts: [
      ['Players', '2–12 in the app; best with 4 or more'],
      ['You need', 'A King card and number cards, or one phone (or one each)'],
      ['Round', 'About 2 minutes'],
      ['Also called', 'Ousama Game, 王様ゲーム'],
    ],
    sections: [
      {
        id: 'rules',
        title: 'The rules in one minute',
        blocks: [
          {
            ol: [
              'Make one King lot and a numbered lot for everyone else. For five players: a King and the numbers 1 to 4. Playing cards work well: a K plus A, 2, 3 and 4.',
              'Shuffle, and everyone draws one in secret without showing it.',
              'Whoever drew the King says so. Everyone else keeps their number hidden.',
              'The King gives an order using numbers only, such as "3 sings a chorus" or "1 and 4 swap seats". The King doesn\'t know who holds which number.',
              'The players called show their numbers and follow the order or take the agreed forfeit. Collect the slips and draw again.',
            ],
          },
          {
            example:
              'Example: three people are playing in Nearby mode. Blair draws the King and says, “1 and 2, swap seats until the next round.” The cards reveal that the host is 1, Alex is 2 and Blair is 3. The host and Alex swap seats.',
            shot: 'reveal',
          },
        ],
      },
      {
        id: 'orders',
        title: 'Giving good orders',
        blocks: [
          { p: 'The best orders are quick, a little silly and fun to watch, and anyone at the table could end up doing them.' },
          {
            ul: [
              'Name numbers, never people: the King says "2 does…", not "Alex does…".',
              'Two numbers beat one. Pairing people at random is where the best moments come from.',
              'Keep it under a minute, so the next round starts quickly.',
              'Remember that anyone might draw it, including your best friend or your boss.',
            ],
          },
          { p: 'A few orders to start with:' },
          {
            ul: [
              '1 and 3 swap seats until the next round.',
              '2 can only speak in questions until the next round.',
              '4 does an impression of someone at the table, and everyone else guesses who.',
              '2 and 5 sing the chorus of a song together.',
              'Whoever holds the highest number tells an embarrassing story.',
            ],
          },
        ],
      },
      {
        id: 'ground-rules',
        title: 'Ground rules',
        blocks: [
          { p: 'King\'s Game can escalate quickly. Agree on a few rules before the first round:' },
          {
            ul: [
              'Set limits on physical contact, and stick to them.',
              'Anyone can pass on an order by taking a forfeit the group agreed on.',
              'No photos, posts or looking through phones without consent.',
              'No orders that are dangerous, illegal or cost someone money.',
              'The group can veto an order that goes too far.',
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
              'The King\'s hidden number: make one more number than there are other players, and give the extra one face down to the King. The King may name their own number without knowing it, and end up following their own order. Both of ChugChug\'s modes play this way.',
              'Fingers on a phone: everyone puts a finger on one screen, a random finger is crowned King, and the numbers are given out afterwards. This is ChugChug\'s Local mode.',
              'Chopsticks: the classic Japanese version marks the King and the numbers on the ends of chopsticks and draws them from a cup.',
              'Order list: when the King runs out of ideas, they draw an order from a list prepared in advance.',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: "Play King's Game in ChugChug: share one phone or play in Nearby mode",
      intro:
        'ChugChug has two ways to play. In Local mode everyone shares one phone, so only one person needs the app. In Nearby mode everyone picks a face-down card on their own iPhone or iPad. Either way the King also has a hidden number, and orders are given out loud.',
      groups: [
        {
          title: 'One phone: Local mode',
          steps: [
            { shot: 'local-mode', title: 'Choose Local', body: 'Tap King\'s Game on the home screen and choose Local. 2–12 players share one phone, and only one of you needs the app.' },
            { shot: 'local-king', title: 'Fingers down: the crown picks the King', body: 'Everyone puts a finger on the screen and holds still. When the countdown ends, the crown lands on one finger: that player is the King. Everyone has a number, the King included, but nobody can see it yet. The King gives the order out loud.' },
            { shot: 'local-reveal', title: 'Reveal the numbers', body: 'Tap Reveal Numbers and each circle shows its number. Here the King was number 2, so an order for 2 lands on the King. Carry out the order, then tap Restart for the next round.' },
          ],
        },
        {
          title: 'One phone each: Nearby mode',
          intro: 'Nearby devices connect over the local network, so no internet is needed.',
          steps: [
            { shot: 'choose', title: 'Pick a face-down card', body: 'Start a nearby room for King\'s Game, and friends join with the room code. Each round, everyone picks one face-down card. Your choice is final for the round. 2–12 players.' },
            { shot: 'command', title: 'Hold to check your card', body: 'Press and hold your card to see it. Let go to hide it. Whoever sees the K is the King. The King\'s own number stays face down, hidden even from the King. The King gives the order out loud, then taps Order Given once everyone has picked.' },
            { shot: 'reveal', title: 'Reveal everyone\'s number', body: 'Every phone shows who holds which number, with the King\'s hidden number laid over the K. Carry out the order, then the host taps Next Round to deal again.' },
          ],
        },
      ],
      note: 'In Local mode nobody knows their number until the reveal, so where the order lands is pure luck. In Nearby mode you can peek at your own card, as in the classic game.',
    },
    faq: [
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'Next round, crown the King on your phone',
      body: "Download ChugChug for King's Game, Undercover, Truth or Dare and more party games on your phone.",
    },
  },

  zh: {
    name: '国王游戏',
    summary: '国王按号码下命令，不知道会点到谁。被点到的人可以照做，也可以按约定跳过。',
    meta: {
      title: '国王游戏规则详解：怎么玩、国王怎么下命令 | 吨吨吨',
      description:
        '国王游戏怎么玩？从抽签到揭晓号码，跟着示例玩一轮。附命令示例、开局约定、常见玩法和吨吨吨 App 的两种游戏模式。',
      ogDescription: '国王游戏规则、命令示例和开局约定。没带扑克牌也能用手机玩。',
    },
    h1: '国王游戏规则：怎么玩、国王怎么下命令',
    lead:
      '大家各抽一张签，一人当国王，其他人各拿一个号码。国王不知道谁是几号，只能按号码下命令，比如“2 号和 4 号换座位”。被点到的人可以照做，也可以按开局前的约定跳过。',
    hook: '没带扑克牌？手机直接发号。',
    facts: [
      ['人数', '2–12 人（App），4 人以上更好玩'],
      ['道具', '一张国王牌加若干数字牌，或一部手机（或每人一部）'],
      ['一轮', '约 2 分钟'],
      ['别名', '王様ゲーム、King’s Game'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分钟看懂基本规则',
        blocks: [
          {
            ol: [
              '准备一张国王签，再给其他每人准备一张号码签。5 个人就是国王加 1 到 4 号。用扑克牌最方便：一张 K，加上 A、2、3、4。',
              '把签打乱，每人抽一张，只看自己的签。',
              '抽到国王的人亮明身份，其他人藏好自己的号码。',
              '国王只能按号码下命令，比如“3 号唱一段副歌”“1 号和 4 号换座位”。国王不知道谁拿的是几号。',
              '被点到的人亮出号码，照做或接受事先约好的替代惩罚。收回所有签，下一轮重新抽。',
            ],
          },
          {
            example:
              '举个例子：3 个人用手机联机，聪明胡萝卜抽到国王，说“1 号和 2 号换座位，到下一轮为止”。亮牌后，房主是 1 号，勇敢番茄是 2 号，国王自己是 3 号。房主和勇敢番茄换座位。',
            shot: 'reveal',
          },
        ],
      },
      {
        id: 'orders',
        title: '国王怎么下命令？',
        blocks: [
          { p: '命令要简短，带点玩笑，最好在场的每个人都能轻松做到。' },
          {
            ul: [
              '只说号码，不点名：国王只能说“2 号做……”，不能说“小王做……”。',
              '点两个号码比点一个好玩，随机凑对最容易出效果。',
              '一条命令最好一分钟内做完，下一轮才接得上。',
              '想想这条命令落到自己头上，你愿不愿意做。',
            ],
          },
          { p: '想不到下什么命令？试试这几条。' },
          {
            ul: [
              '1 号和 3 号换座位，到下一轮为止。',
              '2 号接下来只能用问句说话，直到下一轮。',
              '4 号模仿在场的一个人，其他人猜是谁。',
              '2 号和 5 号合唱一首歌的副歌。',
              '号码最大的人讲一件自己的糗事。',
            ],
          },
        ],
      },
      {
        id: 'ground-rules',
        title: '开局约定',
        blocks: [
          { p: '国王游戏很容易越玩越过火。开局前先说好几条：' },
          {
            ul: [
              '身体接触的尺度先讲清楚，并且守住。',
              '不想做可以跳过，接受大家约好的替代惩罚。',
              '拍照、发朋友圈、翻别人手机，都要先征得同意。',
              '不出危险、违法或者让人破费的命令。',
              '命令太过分时，大家可以一起否决。',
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
              '国王也有隐藏号码：多准备一张号码签，背面朝上留给国王。这样一来，国王也可能点到自己。吨吨吨的两种模式都采用这个玩法。',
              '手指选国王：所有人把手指放在同一部手机上，随机选出一根手指当国王，下完命令再揭晓号码。吨吨吨的“本机”模式就是这样。',
              '筷子签：日本的经典玩法，在筷子一端写上国王和数字，插在杯子里大家一起抽。',
              '命令清单：国王想不出命令时，从事先准备好的清单里抽一条。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用吨吨吨玩国王游戏：共用一部手机或附近联机',
      intro:
        '吨吨吨有两种玩法：“本机”大家共用一部手机，只要一个人装了 App 就能玩；“附近联机”每人在自己的 iPhone 或 iPad 上选一张盖着的牌。两种玩法里，国王都有一个连自己都不知道的号码，命令照样当面说。',
      groups: [
        {
          title: '一部手机：本机模式',
          steps: [
            { shot: 'local-mode', title: '选“本机”', body: '在首页点“国王游戏”，选“本机”。2–12 人共用一部手机，只要一个人装了 App。' },
            { shot: 'local-king', title: '手指按住，皇冠选出国王', body: '所有人把一根手指按在屏幕上，保持不动。倒计时结束，皇冠落在谁的手指上，谁就是国王。每个人都有号码，国王也有，但这时谁都看不到。国王口头下命令。' },
            { shot: 'local-reveal', title: '揭晓号码', body: '点“确认命令后揭晓序号”，每个圆圈里都会出现号码。这一局国王是 2 号。如果命令里有 2 号，国王就点到了自己。本轮结束后，点“重新开始”进入下一轮。' },
          ],
        },
        {
          title: '每人一部手机：附近联机',
          intro: '附近的设备通过本地网络连接，不需要互联网。',
          steps: [
            { shot: 'choose', title: '选一张盖着的牌', body: '为国王游戏开一个附近联机房间，朋友输入房间密码加入。每轮开始，每人选一张盖着的牌，选定后本轮不能更换。支持 2–12 人。' },
            { shot: 'command', title: '按住看牌，抽到 K 的是国王', body: '按住自己的牌查看，松手后牌就会盖回去。看到 K 的人就是国王。国王自己的号码也盖着，连国王都看不到。国王口头下命令，等所有人都选好牌后，点“已下达命令”。' },
            { shot: 'reveal', title: '揭晓所有人的号码', body: '每部手机都会亮出谁是几号，国王的号码牌会叠在 K 上面。本轮结束后，房主点“下一轮”重新发牌。' },
          ],
        },
      ],
      note: '选“本机”时，大家要等到揭晓才知道自己的号码。选“附近联机”时，每个人都能先看自己的牌，但国王的号码仍然保密。',
    },
    faq: [
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '下一轮，用手机选国王',
      body: '下载吨吨吨，国王游戏、谁是卧底、真心话大冒险等聚会游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: '國王遊戲',
    summary: '國王按號碼下命令，不知道會點到誰。被點到的人可以照做，也可以照約定跳過。',
    meta: {
      title: '國王遊戲規則教學：怎麼玩、國王怎麼下命令 | ChugChug',
      description:
        '國王遊戲怎麼玩？從抽籤、下命令到揭曉號碼，跟著範例玩一輪。附命令範例、開局約定、常見玩法和 ChugChug App 的兩種遊戲模式。',
      ogDescription: '國王遊戲規則、命令範例和開局約定。沒帶撲克牌也能用手機玩。',
    },
    h1: '國王遊戲規則：怎麼玩、國王怎麼下命令',
    lead:
      '大家各抽一張籤，一人當國王，其他人各拿一個號碼。國王不知道誰是幾號，只能按號碼下命令，例如「2 號和 4 號換座位」。被點到的人可以照做，也可以照事先的約定跳過。',
    hook: '沒帶撲克牌？手機直接發號。',
    facts: [
      ['人數', '2–12 人（App），4 人以上更好玩'],
      ['道具', '一張國王牌加幾張數字牌，或一支手機（或每人一支）'],
      ['一輪', '約 2 分鐘'],
      ['別名', '王様ゲーム、King’s Game'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分鐘看懂基本規則',
        blocks: [
          {
            ol: [
              '準備一張國王籤，再給其他每人準備一張號碼籤。5 個人就是國王加 1 到 4 號。用撲克牌最方便：一張 K，加上 A、2、3、4。',
              '把籤打亂，每人抽一張，只看自己的籤。',
              '抽到國王的人亮明身分，其他人藏好自己的號碼。',
              '國王只能按號碼下命令，例如「3 號唱一段副歌」「1 號和 4 號換座位」。國王不知道誰拿的是幾號。',
              '被點到的人亮出號碼，照做或接受事先約好的替代懲罰。收回所有籤，下一輪重新抽。',
            ],
          },
          {
            example:
              '舉個例子：3 個人用手機連線，聰明胡蘿蔔抽到國王，說「1 號和 2 號換座位，到下一輪為止」。亮牌後，房主是 1 號，勇敢番茄是 2 號，國王自己是 3 號。房主和勇敢番茄交換座位。',
            shot: 'reveal',
          },
        ],
      },
      {
        id: 'orders',
        title: '國王怎麼下命令？',
        blocks: [
          { p: '命令要簡短，帶點玩笑，最好在場的每個人都能輕鬆做到。' },
          {
            ul: [
              '只說號碼，不點名：國王只能說「2 號做……」，不能說「小王做……」。',
              '點兩個號碼比點一個好玩，隨機湊對最容易有效果。',
              '一條命令最好一分鐘內做完，下一輪才接得上。',
              '想想這條命令要是落到自己頭上，你願不願意做。',
            ],
          },
          { p: '想不到要下什麼命令？試試這幾條。' },
          {
            ul: [
              '1 號和 3 號換座位，到下一輪為止。',
              '2 號接下來只能用問句說話，直到下一輪。',
              '4 號模仿在場的一個人，其他人猜是誰。',
              '2 號和 5 號合唱一首歌的副歌。',
              '號碼最大的人講一件自己的糗事。',
            ],
          },
        ],
      },
      {
        id: 'ground-rules',
        title: '開局約定',
        blocks: [
          { p: '國王遊戲很容易越玩越過火。開局前先說好幾條：' },
          {
            ul: [
              '肢體接觸的尺度先講清楚，並且守住。',
              '不想做可以跳過，接受大家約好的替代懲罰。',
              '拍照、發到社群、翻別人手機，都要先徵得同意。',
              '不出危險、違法或讓人破費的命令。',
              '命令太過分時，大家可以一起否決。',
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
              '國王也有隱藏號碼：多準備一張號碼籤，背面朝上留給國王。這樣一來，國王也可能點到自己。ChugChug 的兩種模式都採用這個玩法。',
              '手指選國王：所有人把手指放在同一支手機上，隨機選出一根手指當國王，下完命令再揭曉號碼。ChugChug 的「本機」模式就是這樣。',
              '筷子籤：日本的經典玩法，在筷子一端寫上國王和數字，插在杯子裡大家一起抽。',
              '命令清單：國王想不出命令時，從事先準備好的清單裡抽一條。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用 ChugChug 玩國王遊戲：共用一支手機或附近連線',
      intro:
        'ChugChug 有兩種玩法：「本機」大家共用一支手機，只要一個人裝了 App 就能玩；「附近連線」每人在自己的 iPhone 或 iPad 上選一張蓋著的牌。兩種玩法裡，國王都有一個連自己都不知道的號碼，命令照樣當面說。',
      groups: [
        {
          title: '一支手機：本機模式',
          steps: [
            { shot: 'local-mode', title: '選「本機」', body: '在首頁點「國王遊戲」，選「本機」。2–12 人共用一支手機，只要一個人裝了 App。' },
            { shot: 'local-king', title: '手指按住，皇冠選出國王', body: '所有人把一根手指按在螢幕上，保持不動。倒數結束，皇冠落在誰的手指上，誰就是國王。每個人都有號碼，國王也有，但這時誰都看不到。國王口頭下命令。' },
            { shot: 'local-reveal', title: '揭曉號碼', body: '點「確認命令後揭曉序號」，每個圓圈裡都會出現號碼。這一局國王是 2 號。如果命令裡有 2 號，國王就點到了自己。這一輪結束後，點「重新開始」進入下一輪。' },
          ],
        },
        {
          title: '每人一支手機：附近連線',
          intro: '附近的裝置透過區域網路連線，不需要網際網路。',
          steps: [
            { shot: 'choose', title: '選一張蓋著的牌', body: '為國王遊戲開一個附近連線房間，朋友輸入房間密碼加入。每輪開始，每人選一張蓋著的牌，選定後本輪不能更換。支援 2–12 人。' },
            { shot: 'command', title: '按住看牌，抽到 K 的是國王', body: '按住自己的牌查看，放開後牌就會蓋回去。看到 K 的人就是國王。國王自己的號碼也蓋著，連國王都看不到。國王口頭下命令，等所有人都選好牌後，點「已下達命令」。' },
            { shot: 'reveal', title: '揭曉所有人的號碼', body: '每支手機都會亮出誰是幾號，國王的號碼牌會疊在 K 上面。這一輪結束後，房主點「下一輪」重新發牌。' },
          ],
        },
      ],
      note: '選「本機」時，大家要等到揭曉才知道自己的號碼。選「附近連線」時，每個人都能先看自己的牌，但國王的號碼仍然保密。',
    },
    faq: [
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '下一輪，用手機選國王',
      body: '下載 ChugChug，國王遊戲、誰是臥底、真心話大冒險等聚會遊戲都在手機裡。',
    },
  },

  ja: {
    name: '王様ゲーム',
    summary: '王様は誰が何番か知らないまま、番号で命令します。指名された人は命令に従うか、みんなで決めた罰ゲームに替えられます。',
    meta: {
      title: '王様ゲームのルールと遊び方：命令の例・約束ごと | ChugChug',
      description:
        '王様ゲームのルールと遊び方を2分で解説。初対面、友達同士、体に触れないものに分けた命令の例15、割り箸がないときの遊び方、遊ぶ前の約束、iPhoneアプリChugChugでの遊び方まで。',
      ogDescription: '王様ゲームのルールと命令の例。割り箸がなくても、スマホ1台で始められます。',
    },
    h1: '王様ゲームのルールと遊び方',
    lead:
      '王様ゲームは、ひみつの番号と王様の命令で盛り上がる定番のパーティーゲームです。全員でくじを引き、1人が王様、ほかの人は番号を引きます。王様は誰が何番か知らないまま「2番と4番が席を交換！」のように命令します。指名された人はパスもできます。',
    hook: '割り箸もトランプもない？ スマホが番号を配ります。',
    facts: [
      ['人数', 'アプリでは2〜12人、4人以上がおすすめ'],
      ['道具', '王様と番号のくじ（割り箸やトランプ）、またはスマホ1台（1人1台でも）'],
      ['1ラウンド', '約2分'],
      ['別名', 'King\'s Game、国王游戏'],
    ],
    sections: [
      {
        id: 'rules',
        title: '王様ゲームの遊び方：1分でわかるルール',
        blocks: [
          {
            ol: [
              '王様のくじを1本と、ほかの人の分の番号のくじを用意します。5人なら王様と1〜4番。トランプなら、Kと A、2、3、4 で代用できます。',
              'よく混ぜて、「王様だーれだ！」の掛け声で全員がこっそり1本ずつ引きます。',
              '王様を引いた人は名乗り出ます。ほかの人は自分の番号を隠したままです。',
              '王様は「3番がサビを歌う」「1番と4番が席を交換」のように、番号だけを使って命令します。王様は誰が何番かを知りません。',
              '指名された人は番号を見せて、命令に従うか、みんなで決めた罰ゲームを選びます。くじを戻して次のラウンドへ進みます。',
            ],
          },
          {
            example:
              '例：3人で「近くで遊ぶ」を選びました。かしこいにんじんがKを引いて王様に。「1番と2番は、次のラウンドまで席を交換！」と命令しました。全員のカードを公開すると、1番はホスト、2番は勇敢なトマト。2人は席を交換します。王様の番号は3番だったので、今回は自分の命令を免れました。',
            shot: 'reveal',
          },
        ],
      },
      {
        id: 'no-chopsticks',
        title: '割り箸がないときの遊び方',
        blocks: [
          { p: 'スマホが1台あれば、くじは要りません。ChugChugの「1台で遊ぶ」が王様と番号を決めます。アプリを入れるのは1人だけです。', shot: 'local-mode' },
          { p: 'スマホを使わないなら、紙かトランプで、王様のくじ1つとほかの人の分の番号を用意します。' },
          {
            ul: [
              '紙：同じ大きさに切って「王」と番号を書き、同じ形に折ります。袋や帽子に入れて混ぜ、1枚ずつ引きます。',
              'トランプ：Kを王様、Aを1番、2を2番…として、人数分だけ抜き出します。よく混ぜて裏向きに置き、1枚ずつ引きます。',
            ],
          },
        ],
      },
      {
        id: 'order-ideas',
        title: '王様ゲームの命令の例15',
        blocks: [
          { p: '1〜4番が出てくるので、5人いればそのまま使えます。人数に合わせて番号を変えてください。どの命令も、やりたくなければパスしてかまいません。' },
          { h3: '初対面でもやりやすい命令' },
          {
            ul: [
              '1番と2番は、2人の共通点を3つ見つけて発表する。',
              '2番は、10秒ぴったりを狙って自己紹介する。',
              '4番は、最近買ってよかったものを1つすすめる。',
              '2番は、今ハマっているものをヒントだけで説明する。ほかの人はそれが何か当てる。',
              '1番と3番は、「せーの」で好きな食べ物を言う。そろったら全員で拍手。',
            ],
          },
          { h3: '友達同士で盛り上がる命令' },
          {
            ul: [
              '2番は、4番のモノマネをする。似ているかどうかは4番が判定。',
              '1番と3番は、好きな曲のサビをいっしょに歌う。',
              '2番と3番は、指相撲で勝負。負けた人は、勝った人を10秒間ほめる。',
              '3番は、次のラウンドまで語尾に「ござる」をつけて話す。',
              '1番と2番は、このメンバーとの思い出を交互に言う。先に詰まったほうの負け。',
            ],
          },
          { h3: '体に触れない命令' },
          {
            ul: [
              '2番は、次のラウンドまで質問でしか話せない。',
              '1番と4番は、にらめっこで勝負。先に笑ったほうの負け。',
              '3番は、好きな映画をジェスチャーだけで伝える。ほかの人はタイトルを当てる。',
              '1番は、次のラウンドまでカタカナ語を使わない。',
              '2番は、今のみんなの様子をスポーツ中継のように30秒実況する。',
            ],
          },
          { p: '王様と番号はスマホに任せて、命令はこのリストから選べます。', shot: 'local-mode' },
        ],
      },
      {
        id: 'orders',
        title: 'いい命令の出し方',
        blocks: [
          { p: '命令は、短くて、ちょっとばかばかしくて、見ていて楽しく、しかも誰が当たってもできるものがいちばんです。' },
          {
            ul: [
              '名前ではなく番号で：王様は「アレックスが…」ではなく「2番が…」と言います。',
              '1人より2人：ランダムに2人を組み合わせると、名場面が生まれやすくなります。',
              '1分以内で終わるものにして、次のラウンドをすぐ始めましょう。',
              '誰が当たるかわかりません。親友かもしれないし、上司かもしれません。',
            ],
          },
        ],
      },
      {
        id: 'ground-rules',
        title: '遊ぶ前の約束',
        blocks: [
          { p: '王様ゲームは、すぐにエスカレートしがちです。最初のラウンドの前に、いくつか約束を決めておきましょう。' },
          {
            ul: [
              '体の接触はどこまでOKかを決め、それを守る。',
              'みんなで決めた罰ゲームに替えれば、誰でも命令をパスできる。',
              'お酒を飲ませる命令はなし。飲まない人もそのまま遊べます。お酒は20歳になってから。',
              '撮影、投稿、スマホをのぞくことは、本人のOKなしではしない。',
              '危ないこと、法に触れること、誰かにお金がかかることは命令しない。',
              '行き過ぎた命令はみんなで却下できる。',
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
              '王様にもひみつの番号：番号のくじをほかの人数より1本多く作り、余った1本を裏向きのまま王様に渡します。王様は知らずに自分の番号を指名して、自分の命令に従うことになるかもしれません。ChugChugはどちらのモードもこの遊び方です。',
              'スマホに指を置く：全員が1台の画面に指を置き、ランダムに選ばれた指が王様に。番号はそのあとで配られます。ChugChugの「1台で遊ぶ」モードです。',
              '割り箸：いちばん定番の遊び方。割り箸の先に「王」と番号を書いてコップに入れ、一斉に引きます。',
              '命令リスト：王様のネタが尽きたら、あらかじめ用意したリストから命令を引きます。上の15の例も使えます。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'ChugChugで王様ゲーム：カードもカンニングもなし',
      intro:
        'ChugChugには2つの遊び方があります。「1台で遊ぶ」なら全員で1台のスマホを使うので、アプリが必要なのは1人だけ。「近くで遊ぶ」なら、全員が自分のiPhoneやiPadで裏向きのカードを1枚選びます。どちらのモードでも王様にもひみつの番号があり、命令は声に出して行います。',
      groups: [
        {
          title: 'スマホ1台：1台で遊ぶ',
          steps: [
            { shot: 'local-mode', title: '「1台で遊ぶ」を選ぶ', body: 'ホームで王様ゲームをタップし、「1台で遊ぶ」を選びます。2〜12人で1台のスマホを使うので、アプリが必要なのは1人だけです。' },
            { shot: 'local-king', title: '指を置くと、王冠が王様を選ぶ', body: '全員が画面に指を置いて、そのまま動かさずに待ちます。カウントダウンが終わると、王冠が1本の指に止まります。その人が王様です。王様を含めた全員に番号がありますが、まだ誰にも見えません。王様は声に出して命令します。' },
            { shot: 'local-reveal', title: '番号を公開', body: '「番号を公開」をタップすると、それぞれの円に番号が表示されます。この例では王様が2番だったので、2番への命令は王様自身に当たります。命令を実行したら、「やり直す」で次のラウンドへ。' },
          ],
        },
        {
          title: '1人1台：近くで遊ぶ',
          intro: '近くの端末どうしはローカルネットワークでつながるので、インターネットは不要です。',
          steps: [
            { shot: 'choose', title: '裏向きのカードを選ぶ', body: '王様ゲームで近くのルームを作り、友達はルームコードで参加します。ラウンドごとに、全員が裏向きのカードを1枚選びます。選んだカードは、そのラウンド中は変更できません。2〜12人で遊べます。' },
            { shot: 'command', title: '長押しで確認、Kなら王様', body: 'カードを長押しすると中身が見え、離すと隠れます。Kを見た人が王様です。王様自身の番号は裏向きのままで、王様にも見えません。王様は声に出して命令し、全員がカードを選んだら「命令したので公開する」をタップします。' },
            { shot: 'reveal', title: '全員の番号を公開', body: 'すべての端末に誰が何番かが表示され、王様のひみつの番号はKに重ねて表示されます。命令を実行したら、ホストが「次のラウンド」をタップして配り直します。' },
          ],
        },
      ],
      note: '「1台で遊ぶ」では公開まで誰も自分の番号を知らないので、命令が誰に当たるかは完全に運しだい。「近くで遊ぶ」では、定番の遊び方と同じように自分のカードだけをこっそり確認できます。',
    },
    faq: [
      ['ChugChugは無料？', 'はい。ChugChugはApp Storeから無料でダウンロードでき、広告もアカウント登録もありません。'],
    ],
    cta: {
      title: '次のラウンドは、スマホで王様を決めよう',
      body: 'ChugChugをダウンロードして、王様ゲーム、ワードウルフ、真実か挑戦かなどのパーティーゲームをスマホで。',
    },
  },
};
