// King's Game / Ousama Game / 国王游戏 / 國王遊戲 / 王様ゲーム. Screenshots come from the app's King
// nearby fixtures (choose: king-choice; command and reveal: king-first-peek).

export default {
  updated: '2026-12-13',
  gameId: 'king',
  alternateNames: ["King's Game", 'Ousama Game', '王様ゲーム', '国王游戏', '國王遊戲'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' },
  heroShot: 'reveal',

  en: {
    name: "King's Game",
    summary: "The King doesn't know who holds which number but gives orders by number anyway, and whoever is called has to do it.",
    meta: {
      title: "King's Game Rules: How to Play, With Order Ideas | ChugChug",
      description:
        "Learn King's Game in two minutes: drawing numbers, how the King gives orders, order ideas, ground rules and variants, plus how to play with no cards or chopsticks in the ChugChug iPhone app.",
      ogDescription: "King's Game rules, order ideas and ground rules, plus how to play it with just your phones.",
    },
    h1: "King's Game Rules: How to Play",
    lead:
      'King\'s Game is a party game of secret numbers and royal orders. Everyone draws a lot: one person gets the King, everyone else a number. The King, not knowing who holds which number, gives an order such as "2 and 4 swap seats", and the numbers named have to do it.',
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
              'The numbers named reveal themselves and carry out the order. Then everyone puts their lots back and draws again.',
            ],
          },
          {
            example:
              'Example: five players. Blair draws the King, and the other four draw 1 to 4. Blair says "1 and 2 swap seats until the next round." Everyone turns over their card: 1 is the Host and 2 is Alex, so they swap. Blair had no idea who would end up sitting where, which is the fun of it.',
            shot: 'reveal',
          },
        ],
      },
      {
        id: 'orders',
        title: 'Giving good orders',
        blocks: [
          { p: 'The orders make the game. The best ones are quick, a little silly and fun to watch, and anyone at the table could end up doing them.' },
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
              'The King\'s word is final, but the table can veto an order that goes too far.',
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
      title: "Play King's Game in ChugChug: no cards, no peeking",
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
            { shot: 'command', title: 'Hold to peek: the K is the King', body: 'Hold your card to peek and release to hide it. Whoever sees the K is the King. The King\'s own number stays face down, hidden even from the King. The King gives the order out loud, then taps Order Given once everyone has picked.' },
            { shot: 'reveal', title: 'Reveal everyone\'s number', body: 'Every phone shows who holds which number, with the King\'s hidden number laid over the K. Carry out the order, then the host taps Next Round to deal again.' },
          ],
        },
      ],
      note: 'In Local mode nobody knows their number until the reveal, so where the order lands is pure luck. In Nearby mode you can peek at your own card, as in the classic game.',
    },
    faq: [
      ["How many people do you need for King's Game?", 'Three or more, and it is liveliest with five or more. ChugChug supports 2 to 12 players.'],
      ['Can the King be part of their own order?', 'In the classic game, no: the King has no number. In ChugChug, in both Local and Nearby mode, the King also gets a hidden number, so they can end up following their own order.'],
      ['What if someone refuses an order?', 'Agree on a substitute forfeit before you start, and let anyone pass on an order that makes them uncomfortable.'],
      ["What do you need to play King's Game?", 'A King card and some number cards, numbered chopsticks or paper slips. Or just ChugChug: one phone for everyone, or one each.'],
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'Next round, crown the King on your phone',
      body: "Download ChugChug for King's Game, Undercover, Truth or Dare and more party games on your phone.",
    },
  },

  zh: {
    name: '国王游戏',
    summary: '国王不知道谁是几号，只能按号码下命令，被点到的人必须照做。',
    meta: {
      title: '国王游戏规则详解：怎么玩、国王怎么下命令 | 吨吨吨',
      description:
        '国王游戏完整规则：抽到国王的人按号码下命令，被点到号码的人照做。附命令怎么出、命令点子、开局约定和常见玩法，以及用吨吨吨 App 不用扑克牌也能开局的方法。',
      ogDescription: '国王游戏完整规则、命令点子和开局约定，以及只用手机就能开局的方法。',
    },
    h1: '国王游戏规则：怎么玩、国王怎么下命令',
    lead:
      '国王游戏是聚会上很受欢迎的抽签游戏。每人抽一张签，抽到国王的人当国王，其他人拿到号码。国王不知道谁是几号，只能按号码下命令，比如“2 号和 4 号换座位”，被点到的人必须照做。',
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
              '洗好后每人抽一张，偷偷看，不给别人看。',
              '抽到国王的人亮明身份，其他人藏好自己的号码。',
              '国王只能按号码下命令，比如“3 号唱一段副歌”“1 号和 4 号换座位”。国王不知道谁拿的是几号。',
              '被点到的号码亮出来，照命令去做。然后收回所有签，重新抽下一轮。',
            ],
          },
          {
            example:
              '举个例子：5 个人，聪明胡萝卜抽到国王，其他 4 个人抽到 1 到 4 号。国王说“1 号和 2 号换座位，到下一轮为止”。大家亮牌，1 号是房主，2 号是勇敢番茄，两人换座位。国王下令时完全不知道会换到谁，这就是好玩的地方。',
            shot: 'reveal',
          },
        ],
      },
      {
        id: 'orders',
        title: '命令怎么出',
        blocks: [
          { p: '好不好玩，全看命令。好的命令短、有点糗、看着热闹，而且谁抽到都能做。' },
          {
            ul: [
              '只说号码，不点名：国王只能说“2 号做……”，不能说“小王做……”。',
              '点两个号码比点一个好玩，随机凑对最容易出效果。',
              '一条命令最好一分钟内做完，下一轮才接得上。',
              '记住谁都可能抽到，包括你最好的朋友，或者你的领导。',
            ],
          },
          { p: '几个命令点子：' },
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
              '国王的话算数，但命令太过分时，大家可以一起否决。',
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
              '国王也有暗号：号码签比其他人多准备一张，多出来的那张背面朝上留给国王。国王可能不知不觉点到自己，只好亲自执行。吨吨吨的本机和附近联机都是这样玩的。',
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
      title: '用吨吨吨玩国王游戏：不用扑克牌，也没法偷看',
      intro:
        '吨吨吨有两种玩法：“本机”大家共用一部手机，只要一个人装了 App 就能玩；“附近联机”每人在自己的 iPhone 或 iPad 上选一张盖着的牌。两种玩法里，国王都有一个连自己都不知道的号码，命令照样当面说。',
      groups: [
        {
          title: '一部手机：本机模式',
          steps: [
            { shot: 'local-mode', title: '选“本机”', body: '在首页点“国王游戏”，选“本机”。2–12 人共用一部手机，只要一个人装了 App。' },
            { shot: 'local-king', title: '手指按住，皇冠选出国王', body: '所有人把一根手指按在屏幕上，保持不动。倒计时结束，皇冠落在谁的手指上，谁就是国王。每个人都有号码，国王也有，但这时谁都看不到。国王口头下命令。' },
            { shot: 'local-reveal', title: '揭晓号码', body: '点“确认命令后揭晓序号”，每个圆圈里都会出现号码。这一局国王是 2 号，点到 2 号就得亲自执行。照命令执行，再点“重新开始”进入下一轮。' },
          ],
        },
        {
          title: '每人一部手机：附近联机',
          intro: '附近的设备通过本地网络连接，不需要互联网。',
          steps: [
            { shot: 'choose', title: '选一张盖着的牌', body: '为国王游戏开一个附近联机房间，朋友输入房间密码加入。每轮开始，每人选一张盖着的牌，选定后本轮不能更换。支持 2–12 人。' },
            { shot: 'command', title: '按住看牌，抽到 K 的是国王', body: '按住自己的牌偷看，松开就盖回去。看到 K 的人就是国王。国王自己的号码也盖着，连国王都看不到。国王口头下命令，等所有人都选好牌后，点“已下达命令”。' },
            { shot: 'reveal', title: '揭晓所有人的号码', body: '每部手机都会亮出谁是几号，国王的暗号叠在 K 上面。照命令执行，然后房主点“下一轮”重新发牌。' },
          ],
        },
      ],
      note: '本机模式里，揭晓之前谁都不知道自己的号码，命令落到谁头上全凭运气；附近联机则可以偷看自己的牌，和传统玩法一样。',
    },
    faq: [
      ['国王游戏几个人玩合适？', '3 个人以上就能玩，5 个人以上最热闹。吨吨吨支持 2–12 人。'],
      ['国王会被自己的命令点到吗？', '经典玩法里不会，国王没有号码。吨吨吨的本机和附近联机里，国王也有一个连自己都看不到的号码，所以可能要亲自执行自己的命令。'],
      ['有人不愿意执行命令怎么办？', '开局前约好替代惩罚，谁觉得不舒服都可以跳过。'],
      ['玩国王游戏要准备什么？', '一张 K 和几张数字牌，或者写了号码的筷子、纸条。也可以只用吨吨吨：大家共用一部手机，或者每人一部。'],
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '下一轮，用手机选国王',
      body: '下载吨吨吨，国王游戏、谁是卧底、真心话大冒险等聚会游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: '國王遊戲',
    summary: '國王不知道誰是幾號，只能按號碼下命令，被點到的人必須照做。',
    meta: {
      title: '國王遊戲規則教學：怎麼玩、國王怎麼下命令 | ChugChug',
      description:
        '國王遊戲完整規則：抽到國王的人按號碼下命令，被點到號碼的人照做。附命令怎麼出、命令點子、開局約定和常見玩法，以及用 ChugChug App 不用撲克牌也能開局的方法。',
      ogDescription: '國王遊戲完整規則、命令點子和開局約定，以及只用手機就能開局的方法。',
    },
    h1: '國王遊戲規則：怎麼玩、國王怎麼下命令',
    lead:
      '國王遊戲是聚會上很受歡迎的抽籤遊戲。每人抽一張籤，抽到國王的人當國王，其他人拿到號碼。國王不知道誰是幾號，只能按號碼下命令，例如「2 號和 4 號換座位」，被點到的人必須照做。',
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
              '洗好後每人抽一張，偷偷看，不給別人看。',
              '抽到國王的人亮明身分，其他人藏好自己的號碼。',
              '國王只能按號碼下命令，例如「3 號唱一段副歌」「1 號和 4 號換座位」。國王不知道誰拿的是幾號。',
              '被點到的號碼亮出來，照命令去做。然後收回所有籤，重新抽下一輪。',
            ],
          },
          {
            example:
              '舉個例子：5 個人，聰明胡蘿蔔抽到國王，其他 4 個人抽到 1 到 4 號。國王說「1 號和 2 號換座位，到下一輪為止」。大家亮牌，1 號是房主，2 號是勇敢番茄，兩人換座位。國王下令時完全不知道會換到誰，這就是好玩的地方。',
            shot: 'reveal',
          },
        ],
      },
      {
        id: 'orders',
        title: '命令怎麼出',
        blocks: [
          { p: '好不好玩，全看命令。好的命令短、有點糗、看起來熱鬧，而且誰抽到都能做。' },
          {
            ul: [
              '只說號碼，不點名：國王只能說「2 號做……」，不能說「小王做……」。',
              '點兩個號碼比點一個好玩，隨機湊對最容易有效果。',
              '一條命令最好一分鐘內做完，下一輪才接得上。',
              '記住誰都可能抽到，包括你最好的朋友，或是你的主管。',
            ],
          },
          { p: '幾個命令點子：' },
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
              '國王的話算數，但命令太過分時，大家可以一起否決。',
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
              '國王也有暗號：號碼籤比其他人多準備一張，多出來的那張背面朝上留給國王。國王可能不知不覺點到自己，只好親自執行。ChugChug 的本機和附近連線都是這樣玩的。',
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
      title: '用 ChugChug 玩國王遊戲：不用撲克牌，也沒辦法偷看',
      intro:
        'ChugChug 有兩種玩法：「本機」大家共用一支手機，只要一個人裝了 App 就能玩；「附近連線」每人在自己的 iPhone 或 iPad 上選一張蓋著的牌。兩種玩法裡，國王都有一個連自己都不知道的號碼，命令照樣當面說。',
      groups: [
        {
          title: '一支手機：本機模式',
          steps: [
            { shot: 'local-mode', title: '選「本機」', body: '在首頁點「國王遊戲」，選「本機」。2–12 人共用一支手機，只要一個人裝了 App。' },
            { shot: 'local-king', title: '手指按住，皇冠選出國王', body: '所有人把一根手指按在螢幕上，保持不動。倒數結束，皇冠落在誰的手指上，誰就是國王。每個人都有號碼，國王也有，但這時誰都看不到。國王口頭下命令。' },
            { shot: 'local-reveal', title: '揭曉號碼', body: '點「確認命令後揭曉序號」，每個圓圈裡都會出現號碼。這一局國王是 2 號，點到 2 號就得親自執行。照命令執行，再點「重新開始」進入下一輪。' },
          ],
        },
        {
          title: '每人一支手機：附近連線',
          intro: '附近的裝置透過區域網路連線，不需要網際網路。',
          steps: [
            { shot: 'choose', title: '選一張蓋著的牌', body: '為國王遊戲開一個附近連線房間，朋友輸入房間密碼加入。每輪開始，每人選一張蓋著的牌，選定後本輪不能更換。支援 2–12 人。' },
            { shot: 'command', title: '按住看牌，抽到 K 的是國王', body: '按住自己的牌偷看，放開就蓋回去。看到 K 的人就是國王。國王自己的號碼也蓋著，連國王都看不到。國王口頭下命令，等所有人都選好牌後，點「已下達命令」。' },
            { shot: 'reveal', title: '揭曉所有人的號碼', body: '每支手機都會亮出誰是幾號，國王的暗號疊在 K 上面。照命令執行，然後房主點「下一輪」重新發牌。' },
          ],
        },
      ],
      note: '本機模式裡，揭曉之前誰都不知道自己的號碼，命令落到誰頭上全憑運氣；附近連線則可以偷看自己的牌，和傳統玩法一樣。',
    },
    faq: [
      ['國王遊戲幾個人玩合適？', '3 個人以上就能玩，5 個人以上最熱鬧。ChugChug 支援 2–12 人。'],
      ['國王會被自己的命令點到嗎？', '經典玩法裡不會，國王沒有號碼。ChugChug 的本機和附近連線裡，國王也有一個連自己都看不到的號碼，所以可能要親自執行自己的命令。'],
      ['有人不願意執行命令怎麼辦？', '開局前約好替代懲罰，誰覺得不舒服都可以跳過。'],
      ['玩國王遊戲要準備什麼？', '一張 K 和幾張數字牌，或寫了號碼的筷子、紙條。也可以只用 ChugChug：大家共用一支手機，或每人一支。'],
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '下一輪，用手機選國王',
      body: '下載 ChugChug，國王遊戲、誰是臥底、真心話大冒險等聚會遊戲都在手機裡。',
    },
  },

  ja: {
    name: '王様ゲーム',
    summary: '王様は誰が何番か知らないまま、番号で命令します。指名された番号の人は必ず従います。',
    meta: {
      title: '王様ゲームのルールと遊び方：命令の例・約束ごと | ChugChug',
      description:
        '王様ゲームのルールを2分で解説。くじの引き方、王様の命令のしかた、命令の例、遊ぶ前の約束とアレンジ、割り箸もトランプもなしでiPhoneアプリChugChugを使って遊ぶ方法まで。',
      ogDescription: '王様ゲームのルール、命令の例と約束ごと、スマホだけで遊ぶ方法。',
    },
    h1: '王様ゲームのルールと遊び方',
    lead:
      '王様ゲームは、ひみつの番号と王様の命令で盛り上がる定番のパーティーゲームです。全員でくじを引き、1人が王様、ほかの人は番号を引きます。王様は誰が何番か知らないまま「2番と4番が席を交換！」のように命令し、指名された番号の人がそれに従います。',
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
        title: '1分でわかるルール',
        blocks: [
          {
            ol: [
              '王様のくじを1本と、ほかの人の分の番号のくじを用意します。5人なら王様と1〜4番。トランプなら、Kと A、2、3、4 で代用できます。',
              'よく混ぜて、「王様だーれだ！」の掛け声で全員がこっそり1本ずつ引きます。',
              '王様を引いた人は名乗り出ます。ほかの人は自分の番号を隠したままです。',
              '王様は「3番がサビを歌う」「1番と4番が席を交換」のように、番号だけを使って命令します。王様は誰が何番かを知りません。',
              '指名された番号の人が名乗り出て、命令を実行します。くじを戻して、また引きます。',
            ],
          },
          {
            example:
              '例：かしこいにんじんがKを引いて王様に。「1番と2番は、次のラウンドまで席を交換！」と命令しました。全員のカードを公開すると、1番はホスト、2番は勇敢なトマト。2人は席を交換します。王様の番号は3番だったので、今回は自分の命令を免れました。誰がどこに座ることになるか、王様にもわからないのがおもしろいところです。',
            shot: 'reveal',
          },
        ],
      },
      {
        id: 'orders',
        title: 'いい命令の出し方',
        blocks: [
          { p: 'ゲームの盛り上がりは命令しだいです。短くて、ちょっとばかばかしくて、見ていて楽しく、しかも誰が当たってもできるものがいちばんです。' },
          {
            ul: [
              '名前ではなく番号で：王様は「アレックスが…」ではなく「2番が…」と言います。',
              '1人より2人：ランダムに2人を組み合わせると、名場面が生まれやすくなります。',
              '1分以内で終わるものにして、次のラウンドをすぐ始めましょう。',
              '誰が当たるかわかりません。親友かもしれないし、上司かもしれません。',
            ],
          },
          { p: '最初はこんな命令から：' },
          {
            ul: [
              '1番と3番は、次のラウンドまで席を交換。',
              '2番は、次のラウンドまで質問でしか話せない。',
              '4番は、この中の誰かのモノマネをする。ほかの人は誰のマネか当てる。',
              '2番と5番で、好きな曲のサビをいっしょに歌う。',
              'いちばん大きい番号の人が、恥ずかしかった話をひとつ。',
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
              '撮影、投稿、スマホをのぞくことは、本人のOKなしではしない。',
              '危ないこと、法に触れること、誰かにお金がかかることは命令しない。',
              '王様の命令は絶対。ただし、行き過ぎた命令はみんなで却下できる。',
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
              '命令リスト：王様のネタが尽きたら、あらかじめ用意したリストから命令を引きます。',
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
      ['王様ゲームは何人から遊べる？', '3人以上で遊べて、5人以上いるといちばん盛り上がります。ChugChugは2〜12人に対応しています。'],
      ['王様が自分の命令に当たることはある？', '定番のルールでは王様に番号がないので、ありません。ChugChugでは「1台で遊ぶ」「近くで遊ぶ」のどちらでも王様にもひみつの番号があるので、自分の命令に従うことになる場合もあります。'],
      ['命令を断りたい人がいたら？', '始める前に代わりの罰ゲームを決めておき、気が進まない命令は誰でもパスできるようにしておきましょう。'],
      ['王様ゲームに必要なものは？', '王様と番号のくじ。割り箸、トランプ、紙切れで作れます。またはChugChugだけ。全員で1台でも、1人1台でも遊べます。'],
      ['ChugChugは無料？', 'はい。ChugChugはApp Storeから無料でダウンロードでき、広告もアカウント登録もありません。'],
    ],
    cta: {
      title: '次のラウンドは、スマホで王様を決めよう',
      body: 'ChugChugをダウンロードして、王様ゲーム、ワードウルフ、真実か挑戦かなどのパーティーゲームをスマホで。',
    },
  },
};
