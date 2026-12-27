// Perudo / Liar's Dice / 大话骰 / 吹牛骰子 / ライアーズダイス. Screenshots come from the
// app's Perudo fixtures.

export default {
  published: '2026-12-13',
  updated: '2026-12-26',
  gameId: 'perudo',
  alternateNames: ["Liar's Dice", 'Dudo', 'Perudo', '大话骰', '吹牛骰子', 'ライアーズダイス', 'ペルード'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' },
  heroShot: 'revealed',

  en: {
    name: 'Perudo',
    summary: "Look only at your own dice and raise the bid on how many of a face are on the table. Don't believe it? Call the bluff.",
    meta: {
      title: "Perudo Rules: How to Play Liar's Dice | ChugChug",
      description:
        "Learn Perudo (Liar's Dice) in two minutes: how bidding works, when to call a bluff, wild ones, popular variants and odds tips, plus how to play with no dice or cups in the ChugChug iPhone app.",
      ogDescription: "Perudo (Liar's Dice) rules, bidding tips, and how to play it with just your phones.",
    },
    h1: "Perudo Rules: How to Play Liar's Dice",
    lead:
      "Perudo, also known as Liar's Dice or Dudo, is a bluffing dice game. Everyone rolls five dice in secret, then players take turns bidding on how many of one face are on the whole table.",
    hook: 'No dice or cups? One phone each is all you need.',
    facts: [
      ['Players', '2–6'],
      ['You need', '5 dice and a cup each, or one phone each'],
      ['Round', '1–5 minutes'],
      ['Also called', "Liar's Dice, Dudo, Bluff"],
    ],
    sections: [
      {
        id: 'rules',
        title: 'The rules in one minute',
        blocks: [
          {
            ol: [
              'Everyone rolls five dice and looks only at their own.',
              'The first player makes a bid about the whole table, such as "four 3s": there are at least four dice showing 3 across everyone\'s hands.',
              'To raise the bid, name more dice or keep the same number of dice and name a higher face.',
              'Anyone who doubts the last bid can call “Dudo!” or “Liar!” Reveal the dice and count the dice that match the bid, including any wild 1s.',
              'If there are at least as many as bid, the caller loses. If there are fewer, the bidder loses. The loser takes the round\'s forfeit and a new round begins.',
            ],
          },
          {
            example:
              'Example: three players, 15 dice. You hold 4, 4, 1, 6, 2. Someone bids "six 4s" and you call. The table shows five 4s plus two 1s. With wild ones that makes seven, so the bid stands and the caller loses. If your group plays without wild ones, there are only five and the bidder loses.',
            shot: 'revealed',
          },
        ],
      },
      {
        id: 'bidding',
        title: 'How bidding works',
        blocks: [
          { p: 'A bid is a quantity and a face: "five 2s" means "at least five dice on the table show 2". Every bid has to beat the one before it:' },
          {
            ul: [
              'Raise the quantity and pick any face: after "four 3s" you can bid "five 2s" or "five 6s".',
              'Keep the quantity and raise the face: after "four 3s" you can bid "four 4s" or "four 6s".',
              'You can never go down: after "four 3s", "four 2s" and "three 6s" are not allowed.',
            ],
          },
          { p: 'Some groups also agree on a minimum opening bid, such as at least as many dice as there are players.' },
        ],
      },
      {
        id: 'calling',
        title: 'Calling a bluff',
        blocks: [
          { p: 'Once everyone has rolled, any player can challenge the latest bid. Reveal all the dice and count those showing the face named in the bid. If 1s are wild for this bid, count them too.' },
          {
            ul: [
              'Count is equal to or higher than the bid: the bid was honest, so the caller loses.',
              'Count is lower than the bid: the bidder was bluffing and loses.',
            ],
          },
          { p: 'In classic Perudo the loser gives up one die and starts the next round. In the quick party version, the loser takes a forfeit and everyone rolls five fresh dice.' },
        ],
      },
      {
        id: 'wild-ones',
        title: 'Wild ones (aces)',
        blocks: [
          { p: 'In most games 1s are wild: they count as whatever face is being bid. When someone bids "five 4s", every 1 on the table also counts as a 4.' },
          {
            ul: [
              'Bidding on ones: in classic Perudo you can switch to bidding 1s by halving the quantity, rounded up. After "six 4s" you can bid "three 1s".',
              'Switching back: to move from 1s to another face, bid more than double. After "three 1s", the next bid must be at least "seven" of any face.',
              'No-wild tables: some groups play with no wild ones at all. Counts run much lower, so bid more carefully.',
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
              'Classic elimination: each lost challenge costs one die. Run out of dice and you are out; the last player with dice wins.',
              'Calza (exact): instead of calling a bluff, claim the bid is exactly right. If you are right you win back a lost die; if not, you lose one.',
              'Palifico: when a player is down to their last die, the next round is played without wild ones and the face can\'t be changed, only the quantity.',
              'Quick party rounds: everyone always has five dice and each round ends with one loser. This is the format ChugChug is built for.',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: 'Tips and odds',
        blocks: [
          {
            ul: [
              'Know the average. With wild 1s, about one die in three counts towards a bid on any given face from 2 to 6. With 20 dice, that’s about 6 or 7 matches.',
              'Add your own hand. If you hold two 4s and a 1, you already have three "4s". The other 15 dice add about five more, so expect roughly eight.',
              'Bid what you hold to keep room to raise later; bid a face you don\'t have now and then to throw others off.',
              'The further a bid runs above the average, the more likely it gets called. Either you really hold it, or you are betting nobody dares.',
              'Without wild ones, a face shows up on only one die in six, so keep your quantities lower.',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'Play Perudo in ChugChug: one phone per player, no cups',
      intro:
        "Everyone joins the same room on their own iPhone or iPad. You roll and hide your dice on your screen, then everyone's hand is revealed at once. Bids are still called out loud. Nearby devices connect over the local network, so no internet is needed.",
      steps: [
        { shot: 'entry', title: 'Open Perudo and create a room', body: 'Tap Perudo on the home screen, then Start Multiplayer Game. The host creates a room, and the app shows a four-digit room code.' },
        { shot: 'code', title: 'Friends join with the code', body: 'Everyone else opens Perudo the same way, taps the room in the nearby list and enters the room code. Once players tap Ready, the host taps Start Game. 2–6 players.' },
        { shot: 'roll', title: 'Hold to roll', body: 'Hold the button and release to stop, or just shake your phone. Your five dice appear only on your screen; nobody else can see them.' },
        { shot: 'single', title: 'Rolled a single hand? Reroll once', body: 'If all five dice are different (a "single hand"), you can hold to reroll once before the reveal.' },
        { shot: 'ready', title: 'Take turns bidding', body: 'When everyone has rolled, the app says "Take turns bidding". Call your bids out loud around the table.' },
        { shot: 'revealed', title: 'Tap Reveal to call a bluff', body: 'Once everyone has rolled, any player can tap Reveal and confirm to challenge the last bid. Every phone shows all hands at once, marked with who called. Count, settle the round, and the host taps Restart for the next one.' },
      ],
      note: 'Agree before you start whether 1s are wild. ChugChug handles rolling, hiding and revealing; the counting is up to your table. You can also cast the room to a TV: it shows question marks until someone reveals. Rather skip the room? Everyone can open Dice instead and pick 5 dice, then hold the button or shake the phone to roll. Check your own dice and keep the screen hidden; when someone calls a bluff, everyone turns their phone around to count.',
    },
    faq: [
      ['Is Perudo the same as Liar\'s Dice?', 'Yes. Perudo is the South American name for the game known in English as Liar\'s Dice; it is also called Dudo. In China it is called 大话骰, and in Taiwan 吹牛.'],
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'Next round, leave the cups at home',
      body: 'Download ChugChug for Perudo, Undercover, Truth or Dare and more party games on your phone.',
    },
  },

  zh: {
    name: '大话骰',
    summary: '只看自己的骰子，轮流报点，比如“全场至少有 4 个 3”。不信就喊“开”！',
    meta: {
      title: '大话骰规则详解：怎么玩、怎么报点、怎么开 | 吨吨吨',
      description:
        '大话骰（吹牛骰子）完整规则：每人 5 颗骰子，轮流报点，不信就开。附报点规则、1 点万能和斋的玩法、实用技巧，以及用吨吨吨 App 不带骰盅也能开局的方法。',
      ogDescription: '大话骰完整规则、报点技巧，以及只用手机就能开局的方法。',
    },
    h1: '大话骰规则：怎么玩、怎么报点、怎么开',
    lead:
      '大话骰也叫吹牛骰子，是聚会和酒桌上最常见的骰子游戏。每人摇 5 颗骰子，只看自己的点数，轮流猜全场某个点数至少有几颗。',
    hook: '没带骰盅？每人一部手机就能开局。',
    facts: [
      ['人数', '2–6 人'],
      ['道具', '每人 5 颗骰子和一个骰盅，或每人一部手机'],
      ['一局', '约 1–5 分钟'],
      ['别名', '吹牛、吹牛骰子、Liar’s Dice、Perudo'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分钟看懂基本规则',
        blocks: [
          {
            ol: [
              '每人 5 颗骰子，摇好后只看自己的，不给别人看。',
              '第一个人开始报点：猜全场（所有人的骰子加起来）某个点数至少有几颗，比如“4 个 3”。',
              '继续报点时，要么增加数量，要么保持数量不变、提高点数。',
              '觉得有人报得太高，谁都可以喊“开”。大家亮出骰子，按事先约好的规则数一数。',
              '数量够，喊“开”的人输。数量不够，最后报点的人输。输的人接受惩罚，大家开始下一局。',
            ],
          },
          {
            example:
              '举个例子：3 个人一共 15 颗骰子，你手上是 4、4、1、6、2。有人报到“6 个 4”，你不信，开骰。全场有 5 颗 4，再加上 2 颗万能的 1，一共 7 颗，“6 个 4”成立，开的人输。如果你们约定 1 不是万能，就只有 5 颗，报点的人输。',
            shot: 'revealed',
          },
        ],
      },
      {
        id: 'bidding',
        title: '报点规则详解',
        blocks: [
          { p: '比如有人报“4 个 3”，意思是全场至少有 4 颗骰子是 3 点。下一位可以增加数量，也可以提高点数。' },
          {
            ul: [
              '加数量，点数随便换：“4 个 3”之后可以报“5 个 2”或“5 个 6”。',
              '数量不变，点数变大：“4 个 3”之后可以报“4 个 4”或“4 个 6”。',
              '不能往小报：“4 个 3”之后不能报“4 个 2”，也不能报“3 个 6”。',
            ],
          },
          { p: '有些人会约定第一次报点的最低数量。比如 4 个人玩，起码要报 4 颗。' },
        ],
      },
      {
        id: 'calling',
        title: '开骰：谁输？',
        blocks: [
          { p: '所有人摇好骰子后，任何玩家都可以喊“开”，质疑上一个人的报点。大家亮出骰子，数一数报的点数有几颗。如果这次报点时 1 点算万能，也要把 1 点算进去。' },
          {
            ul: [
              '实际数量达到或超过报的数量，喊“开”的人输。',
              '实际数量少于报的数量，最后报点的人输。',
            ],
          },
          { p: '大话骰通常一局一罚：输的人接受惩罚，然后所有人重新摇 5 颗骰子。南美的 Perudo 则是输一次少一颗骰子，见下文“其他玩法”。' },
        ],
      },
      {
        id: 'wild-ones',
        title: '1 点万能和“斋”',
        blocks: [
          { p: '大多数玩法里，1 点是万能的，可以当作任何点数。有人报“5 个 4”时，场上的 1 也都算作 4。' },
          {
            ul: [
              '报“斋”：比如报“4 个 4 斋”，这次就只数 4 点，1 点不算。因为能算的骰子少了，有些人允许少报几颗，具体少报多少要事先说好。',
              '直接报 1：比如“3 个 1”。有些人约定，一旦有人报过 1，这一局里 1 就只能当 1。',
              '1 不万能：也有人从头到尾都不把 1 当万能，这样数量要报得保守很多。',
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
              '淘汰制（Perudo）：每输一次少一颗骰子，骰子输光就出局，最后还有骰子的人获胜。',
              '猜准（Calza）：Perudo 里还可以不开，而是喊“正好”，赌全场刚好是这个数量。猜对拿回一颗骰子，猜错再少一颗。',
              '一局一罚：每人每局都是 5 颗骰子，开完就分出输家。吨吨吨用的就是这种玩法。',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: '几个实用技巧',
        blocks: [
          {
            ul: [
              '先算平均数：1 点万能时，2 到 6 任意一个点数，平均每 3 颗骰子出现 1 颗。4 个人 20 颗骰子，某个点数平均大约有 6 到 7 颗。',
              '加上自己的骰子：你手上有 2 颗 4 和 1 颗 1，就已经有 3 个“4”；其余 15 颗平均还有 5 个，全场大约 8 个。',
              '多报自己手里多的点数，给自己留出往上加的余地；偶尔报一个自己没有的点数，可以干扰别人的判断。',
              '报的数量超出平均数越多，别人就越可能喊“开”。想好再加，尤其是自己手里也没几颗的时候。',
              '1 不万能（斋）时，平均每 6 颗才出现 1 颗，数量要报得保守得多。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用吨吨吨玩大话骰：不用骰盅，每人一部手机',
      intro:
        '每人用自己的 iPhone 或 iPad 加入同一个房间，摇骰、藏骰、开骰都在手机上完成，报点照样大声喊。附近的设备通过本地网络连接，不需要互联网。',
      steps: [
        { shot: 'entry', title: '打开大话骰，房主创建房间', body: '在首页点“大话骰”，再点“开始联机游戏”。房主点“创建房间”，房间会显示一个 4 位数的房间密码。' },
        { shot: 'code', title: '朋友输入密码加入', body: '其他人同样打开大话骰，在附近房间列表里点这个房间，输入房间密码就能加入。大家点“准备好了”之后，房主点“开始游戏”。支持 2–6 人。' },
        { shot: 'roll', title: '按住摇骰', body: '按住按钮摇骰，松开就停；也可以直接摇手机。你的 5 颗骰子只显示在自己的屏幕上，别人看不到。' },
        { shot: 'single', title: '摇出单骰，可以重摇一次', body: '5 颗骰子点数各不相同叫“单骰”。摇出单骰的人，开骰前可以按住“按住重摇”再摇一次。' },
        { shot: 'ready', title: '轮流报点', body: '所有人都摇好后，屏幕会提示“请依次报点”。大家围着桌子轮流口头报点。' },
        { shot: 'revealed', title: '不信就点“开骰”', body: '所有人都摇好后，任何玩家都可以点“开骰”并确认。所有人的骰子会同时亮在每个人的手机上，还会标出是谁开的。数完分出输赢，房主点“重新开始”进入下一局。' },
      ],
      note: '1 点算不算万能，开局前大家约定好。吨吨吨负责摇骰、藏骰和亮骰，数数和判输赢由你们自己来。房间画面还可以投到电视上，开骰前电视只显示问号，不会泄露点数。不想建房间也行：每人打开“骰子”，数量选 5，按住按钮或摇动手机摇骰，自己看一眼就把屏幕盖好；有人开的时候，大家把手机亮出来一起数。',
    },
    faq: [
      ['大话骰和吹牛骰子是一回事吗？', '是同一类游戏。大陆多叫大话骰，台湾常叫吹牛或吹牛骰子，英文叫 Liar’s Dice，南美的版本叫 Perudo。'],
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '下一局，不用带骰盅',
      body: '下载吨吨吨，大话骰、谁是卧底、真心话大冒险等聚会游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: '吹牛骰子',
    summary: '只看自己的骰子，輪流喊點，例如「全場至少有 4 個 3」。不信就喊「開」！',
    meta: {
      title: '吹牛骰子（大話骰）規則教學：怎麼玩、怎麼喊、怎麼開 | ChugChug',
      description:
        '吹牛骰子（大話骰）完整規則：每人 5 顆骰子，輪流喊點，不信就開。附喊點規則、1 點萬用的玩法、實用技巧，以及用 ChugChug App 不帶骰盅也能開局的方法。',
      ogDescription: '吹牛骰子完整規則、喊點技巧，以及只用手機就能開局的方法。',
    },
    h1: '吹牛骰子規則：怎麼玩、怎麼喊、怎麼開',
    lead:
      '吹牛骰子也叫大話骰，是聚會和酒桌上最常見的骰子遊戲。每人搖 5 顆骰子，只看自己的點數，輪流猜全場某個點數至少有幾顆。',
    hook: '沒帶骰盅？每人一支手機就能開局。',
    facts: [
      ['人數', '2–6 人'],
      ['道具', '每人 5 顆骰子和一個骰盅，或每人一支手機'],
      ['一局', '約 1–5 分鐘'],
      ['別名', '吹牛、大話骰、Liar’s Dice、Perudo'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分鐘看懂基本規則',
        blocks: [
          {
            ol: [
              '每人 5 顆骰子，搖好後只看自己的，不給別人看。',
              '第一個人開始喊點：猜全場（所有人的骰子加起來）某個點數至少有幾顆，例如「4 個 3」。',
              '繼續喊點時，可以增加數量，或是維持數量不變、提高點數。',
              '覺得有人喊得太高，誰都可以喊「開」。大家亮出骰子，照事先約好的規則數一數。',
              '數量夠，喊「開」的人輸。數量不夠，最後喊點的人輸。輸的人接受懲罰，大家開始下一局。',
            ],
          },
          {
            example:
              '舉個例子：3 個人一共 15 顆骰子，你手上是 4、4、1、6、2。有人喊到「6 個 4」，你不信，開骰。全場有 5 顆 4，再加上 2 顆萬用的 1，一共 7 顆，「6 個 4」成立，開的人輸。如果你們約定 1 不是萬用，就只有 5 顆，喊點的人輸。',
            shot: 'revealed',
          },
        ],
      },
      {
        id: 'bidding',
        title: '喊點規則詳解',
        blocks: [
          { p: '例如有人喊「4 個 3」，意思是全場至少有 4 顆骰子是 3 點。下一位可以增加數量，也可以提高點數。' },
          {
            ul: [
              '加數量，點數隨便換：「4 個 3」之後可以喊「5 個 2」或「5 個 6」。',
              '數量不變，點數變大：「4 個 3」之後可以喊「4 個 4」或「4 個 6」。',
              '不能往小喊：「4 個 3」之後不能喊「4 個 2」，也不能喊「3 個 6」。',
            ],
          },
          { p: '有些人會約定起喊的最小數量，例如不少於人數，避免開局喊得太小。' },
        ],
      },
      {
        id: 'calling',
        title: '開骰：誰輸？',
        blocks: [
          { p: '所有人搖好骰子後，任何玩家都可以喊「開」，質疑上一個人喊的數量。大家亮出骰子，數一數喊的點數有幾顆。這次喊點如果適用 1 點萬用的規則，就把 1 點也算進去。' },
          {
            ul: [
              '實際數量達到或超過喊的數量，喊「開」的人輸。',
              '實際數量少於喊的數量，最後喊點的人輸。',
            ],
          },
          { p: '吹牛骰子通常一局一罰：輸的人接受懲罰，然後所有人重新搖 5 顆骰子。南美的 Perudo 則是輸一次少一顆骰子，見下文「其他玩法」。' },
        ],
      },
      {
        id: 'wild-ones',
        title: '1 點萬用和「齋」',
        blocks: [
          { p: '大多數玩法裡 1 點是萬用的，可以當作任何點數。有人喊「5 個 4」時，場上的 1 也都算作 4。' },
          {
            ul: [
              '直接喊 1：例如「3 個 1」。有些人約好，一旦有人喊過 1，這一局裡 1 就只能當 1。',
              '喊「齋」：例如喊「4 個 4 齋」，這次就只算 4 點，不算 1 點。因為能算的骰子少了，有些人允許少喊幾顆，能少喊幾顆要先說好。',
              '1 不萬用：也有人從頭到尾都不把 1 當萬用，這樣數量要喊得保守很多。',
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
              '淘汰制（Perudo）：每輸一次少一顆骰子，骰子輸光就出局，最後還有骰子的人獲勝。',
              '猜準（Calza）：Perudo 裡還可以不開，而是喊「剛好」，賭全場剛好是這個數量。猜對拿回一顆骰子，猜錯再少一顆。',
              '一局一罰：每人每局都是 5 顆骰子，開完就分出輸家。ChugChug 用的就是這種玩法。',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: '幾個實用技巧',
        blocks: [
          {
            ul: [
              '先算平均數：1 點萬用時，2 到 6 任意一個點數，平均每 3 顆骰子出現 1 顆。4 個人 20 顆骰子，某個點數平均大約有 6 到 7 顆。',
              '加上自己的骰子：你手上有 2 顆 4 和 1 顆 1，就已經有 3 個「4」；其餘 15 顆平均還有 5 個，全場大約 8 個。',
              '多喊自己手上多的點數，給自己留往上加的空間；偶爾喊一個自己沒有的點數，可以干擾別人的判斷。',
              '喊的數量超過平均數越多，別人就越可能喊「開」。如果自己手上也沒幾顆，加碼前最好先想一想。',
              '1 不萬用（齋）時，平均每 6 顆才出現 1 顆，數量要喊得保守得多。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用 ChugChug 玩吹牛骰子：不用骰盅，每人一支手機',
      intro:
        '每人用自己的 iPhone 或 iPad 加入同一個房間，搖骰、藏骰、開骰都在手機上完成，喊點照樣大聲喊。附近的裝置透過區域網路連線，不需要網際網路。',
      steps: [
        { shot: 'entry', title: '打開吹牛骰子，房主建立房間', body: '在首頁點「吹牛骰子」，再點「開始連機遊戲」。房主點「建立房間」，房間會顯示一組 4 位數的房間密碼。' },
        { shot: 'code', title: '朋友輸入密碼加入', body: '其他人同樣打開吹牛骰子，在附近房間列表裡點這個房間，輸入房間密碼就能加入。大家點「準備好了」之後，房主點「開始遊戲」。支援 2–6 人。' },
        { shot: 'roll', title: '按住搖骰', body: '按住按鈕搖骰，放開就停；也可以直接搖手機。你的 5 顆骰子只顯示在自己的螢幕上，別人看不到。' },
        { shot: 'single', title: '搖出單骰，可以重搖一次', body: '5 顆骰子點數各不相同叫「單骰」。搖出單骰的人，開骰前可以按住「按住重搖」再搖一次。' },
        { shot: 'ready', title: '輪流喊點', body: '所有人都搖好後，螢幕會提示「請依次報點」。大家圍著桌子輪流口頭喊點。' },
        { shot: 'revealed', title: '不信就點「開骰」', body: '所有人都搖好後，任何人都可以點「開骰」並確認。所有人的骰子會同時亮在每個人的手機上，還會標出是誰開的。數完分出輸贏，房主點「重新開始」進入下一局。' },
      ],
      note: '1 點算不算萬用，開局前大家約定好。ChugChug 負責搖骰、藏骰和亮骰，數數和判輸贏由你們自己來。房間畫面還可以投放到電視上，開骰前電視只顯示問號，不會洩露點數。不想建房間也行：每人打開「骰子」，數量選 5，按住按鈕或搖動手機搖骰，自己看一眼就把螢幕蓋好；有人開的時候，大家把手機亮出來一起數。',
    },
    faq: [
      ['吹牛骰子和大話骰是一樣的嗎？', '是同一類遊戲。台灣常叫吹牛或吹牛骰子，大陸多叫大話骰，英文叫 Liar’s Dice，南美的版本叫 Perudo。'],
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '下一局，不用帶骰盅',
      body: '下載 ChugChug，吹牛骰子、誰是臥底、真心話大冒險等派對遊戲都在手機裡。',
    },
  },

  ja: {
    name: 'ライアーズダイス',
    summary: '自分の出目だけを見て、全員で同じ目が何個以上あるかを順番に宣言します。怪しいと思ったら「ダウト！」。',
    meta: {
      title: 'ライアーズダイス（ペルード）のルールと遊び方 | ChugChug',
      description:
        'ライアーズダイス（ペルード、ブラフ）のルールを2分で解説。宣言のしかた、はったりを見抜くタイミング、1のワイルド、よく遊ばれるアレンジと確率のコツ、サイコロもカップもなしでChugChugを使って遊ぶ方法まで。',
      ogDescription: 'ライアーズダイスのルール、宣言のコツ、スマホだけで遊ぶ方法。',
    },
    h1: 'ライアーズダイス（ペルード）のルールと遊び方',
    lead:
      'ライアーズダイスは、ペルードやドゥドとも呼ばれる、はったりのサイコロゲームです。全員がこっそりサイコロを5個振り、テーブル全体である目が何個あるかを順番に宣言していきます。',
    hook: 'サイコロもカップもない？ 1人1台のスマホがあれば遊べます。',
    facts: [
      ['人数', '2〜6人'],
      ['道具', '1人につきサイコロ5個とカップ、または1人1台のスマホ'],
      ['1ラウンド', '1〜5分'],
      ['別名', 'ペルード、ドゥド、ブラフ、Liar\'s Dice'],
    ],
    sections: [
      {
        id: 'rules',
        title: '1分でわかるルール',
        blocks: [
          {
            ol: [
              '全員がサイコロを5個振り、自分の出目だけを見ます。',
              '最初の人は、テーブル全体について「4の目が3個」のように宣言します。全員の出目を合わせると、4の目が少なくとも3個ある、という意味です。',
              '次の人は、それより上の宣言をします。個数を増やすか、同じ個数で目を上げます。',
              '前の宣言が怪しいと思ったら、誰でも「ダウト！」と言えます。全員でサイコロを見せて数えましょう。',
              '宣言どおりの個数以上あれば、公開を迫った人の負け。足りなければ、宣言した人の負けです。負けた人がそのラウンドの罰ゲームを受け、次のラウンドに進みます。',
            ],
          },
          {
            example:
              '例：3人で、サイコロは合計15個。あなたの出目は4、4、1、6、2です。誰かが「4の目が6個」と宣言し、あなたが公開を迫りました。テーブルには4の目が5個と1の目が2個。1をワイルドにするなら合計7個なので宣言は成立し、公開を迫ったあなたの負けです。1をワイルドにしないルールなら5個しかなく、宣言した人の負けになります。',
            shot: 'revealed',
          },
        ],
      },
      {
        id: 'bidding',
        title: '宣言のしかた',
        blocks: [
          { p: '宣言は「個数」と「目」の組み合わせです。「2の目が5個」は「テーブル全体で2の目が少なくとも5個ある」という意味です。宣言は必ず前の宣言を上回らなければなりません。' },
          {
            ul: [
              '個数を増やすなら、目は自由：「3の目が4個」のあとなら「2の目が5個」でも「6の目が5個」でもOKです。',
              '個数が同じなら、目を上げる：「3の目が4個」のあとなら「4の目が4個」や「6の目が4個」と宣言できます。',
              '下げることはできません：「3の目が4個」のあとに「2の目が4個」や「6の目が3個」は不可です。',
            ],
          },
          { p: '「最初の宣言は人数以上の個数から」のように、最初の宣言の下限を決めるグループもあります。' },
        ],
      },
      {
        id: 'calling',
        title: 'はったりを見抜く',
        blocks: [
          { p: '全員が振り終わったら、誰でも「ダウト！」と言って直前の宣言を確かめられます。全員のサイコロを公開して、宣言された目を数えます。1がワイルドなら、1の目も数に含めます。' },
          {
            ul: [
              '宣言の個数以上あった：宣言は正しかったので、公開を迫った人の負け。',
              '宣言の個数より少なかった：はったりだったので、宣言した人の負け。',
            ],
          },
          { p: '本来のペルードでは、負けた人がサイコロを1個失い、次のラウンドを始めます。パーティー向けの手軽な遊び方では、負けた人が罰ゲームを受け、全員が新しく5個振り直します。' },
        ],
      },
      {
        id: 'wild-ones',
        title: '1はワイルド',
        blocks: [
          { p: 'たいていのルールでは1がワイルドで、宣言されている目として数えます。「4の目が5個」と宣言されたら、テーブル上の1もすべて4として数えます。' },
          {
            ul: [
              '1の目を宣言する：本来のペルードでは、個数を半分（切り上げ）にして1の目の宣言に切り替えられます。「4の目が6個」のあとなら「1の目が3個」です。',
              '1から戻す：1の目からほかの目に戻すときは、2倍より多い個数にします。「1の目が3個」のあとは、どの目でも7個以上が必要です。',
              'ワイルドなし：1をワイルドにしないグループもあります。個数がかなり少なくなるので、慎重に宣言しましょう。',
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
              '脱落ルール：勝負に負けるたびにサイコロが1個減ります。サイコロがなくなったら脱落で、最後まで残った人の勝ちです。',
              'カルサ（ぴったり）：はったりだと迫る代わりに「ちょうどその個数」と宣言します。当たればサイコロを1個取り戻し、外れれば1個失います。',
              'パリフィコ：サイコロが残り1個になった人が出たら、次のラウンドは1をワイルドにせず、目は変えられず個数だけを上げていきます。',
              'パーティー向けの早回し：全員が毎回5個振り、各ラウンドで負けるのは1人だけ。ChugChugはこの遊び方に合わせて作られています。',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: 'コツと確率',
        blocks: [
          {
            ul: [
              '平均を知っておく：1がワイルドなら、2〜6のどの目も、サイコロ3個に1個くらいの割合で出ます。テーブルに20個あれば、どの目もだいたい6〜7個です。',
              '自分の手を足す：自分が4を2個と1を1個持っているなら、すでに「4」は3個。残り15個からさらに5個くらい出るので、合計はおよそ8個と見込めます。',
              '自分の持っている目を宣言すれば、あとで上げる余裕が残ります。ときには持っていない目を宣言して、周りを惑わせましょう。',
              '平均を大きく上回る個数を宣言するほど、ほかの人に疑われやすくなります。手元にその目が少ないときは特に慎重に。',
              '1をワイルドにしないなら、ある目が出るのはサイコロ6個に1個だけ。個数は控えめにしましょう。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'ChugChugでライアーズダイス：カップなしで1人1台',
      intro:
        '全員が自分のiPhoneやiPadで同じルームに入り、自分の画面でサイコロを振って隠し、公開するときは全員の出目を一斉に表示します。宣言はこれまでどおり声に出して行います。近くの端末どうしはローカルネットワークでつながるので、インターネットは不要です。',
      steps: [
        { shot: 'entry', title: 'ライアーズダイスを開いてルームを作る', body: 'ホームでライアーズダイスをタップし、「マルチプレイを始める」を選びます。ホストがルームを作ると、4桁のルームコードが表示されます。' },
        { shot: 'code', title: '友達はコードで参加', body: 'ほかの人も同じように開き、近くのルームの一覧からルームを選んでルームコードを入力します。全員が「準備完了」を押したら、ホストが「ゲーム開始」をタップします。2〜6人で遊べます。' },
        { shot: 'roll', title: '長押しで振る', body: 'ボタンを長押しして、離すと止まります。端末を振ってもOKです。5個の出目は自分の画面にだけ表示され、ほかの人には見えません。' },
        { shot: 'single', title: '出目がばらばらなら1回だけ振り直し', body: '5個の出目がすべて異なる場合は、公開の前に一度だけ長押しで振り直せます。' },
        { shot: 'ready', title: '順番に宣言する', body: '全員が振り終わると「順番に出目を宣言してください」と表示されます。席順に、一人ずつ声に出して宣言しましょう。' },
        { shot: 'revealed', title: '「公開」ではったりを見抜く', body: '全員が振り終われば、誰でも「公開」をタップできます。確定すると、すべての端末に全員の出目が一斉に表示され、誰が公開したかもわかります。数えて勝敗を決めたら、ホストが「やり直す」で次のラウンドへ。' },
      ],
      note: '1をワイルドにするかは、始める前に決めておきましょう。ChugChugが受け持つのは振る、隠す、公開するところまでで、数えるのはみんなの役目です。ルームをテレビに映すこともでき、誰かが公開するまでは「？」が表示されます。ルームを作らずに遊びたいなら、全員がサイコロを開いて5個を選び、ボタンを長押しするか端末を振って振りましょう。自分の出目を確認したら画面を隠し、誰かがはったりを見抜こうとしたら、全員がスマホを見せて数えます。',
    },
    faq: [
      ['ペルードとライアーズダイスは同じゲーム？', 'はい。ペルードは、英語でLiar\'s Diceと呼ばれるゲームの南米での呼び名で、ドゥドとも呼ばれます。中国では大話骰、台湾では吹牛と呼ばれています。'],
      ['ChugChugは無料？', 'はい。ChugChugはApp Storeから無料でダウンロードでき、広告もアカウント登録もありません。'],
    ],
    cta: {
      title: '次のラウンドは、カップなしで',
      body: 'ChugChugをダウンロードして、ライアーズダイス、ワードウルフ、真実か挑戦かなどのパーティーゲームをスマホで。',
    },
  },
};
