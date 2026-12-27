// Most Likely To / 公开处刑 / 公開處刑 / いちばん○○な人. A landscape game: the app turns its UI
// sideways, so the screenshots are rotated upright to 1041×480 (see `landscape`). They
// were captured at the Mild level; each example quotes the prompt in that language's
// screenshot. The Japanese POINT frame was captured with that label's minimum scale
// lowered from 0.7 to 0.5: at 0.7 the app cuts せーので指差し！ short on an iPhone 16 held
// sideways.

export default {
  published: '2026-12-13',
  updated: '2026-12-26',
  gameId: 'execution',
  alternateNames: ['Most Likely To', 'Who\'s Most Likely To', '公开处刑', '公開處刑', '谁最可能', '誰最可能', 'いちばん○○な人', '指差しゲーム'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' },
  heroShot: 'question',
  landscape: true,

  en: {
    name: 'Most Likely To',
    summary: "Read a “who's most likely to” prompt, count down together, and everyone points at once.",
    meta: {
      title: 'Most Likely To Rules: How to Play the Pointing Game | ChugChug',
      description:
        'How to play Most Likely To: read a prompt, count down, and everyone points at once. Who takes the penalty, ties, three intensity levels, ground rules and variants, plus over 950 prompts in the ChugChug iPhone app.',
      ogDescription: 'Most Likely To rules: read, count down, point. Plus over 950 prompts on your phone.',
    },
    h1: 'Most Likely To Rules: How to Play',
    lead:
      'Most Likely To is the party game where the group votes with fingers. Someone reads a prompt like "Who is most likely to sing at a funeral?", everyone counts down, and on "point" the whole table points at the person who fits best. The player with the most votes takes the penalty.',
    hook: 'Three, two, one, point. Over 950 prompts on your phone.',
    facts: [
      ['Players', '3 or more'],
      ['You need', 'A list of prompts, or one phone'],
      ['Game', 'As long as you like'],
      ['Also called', 'Who\'s Most Likely To, 公开处刑'],
    ],
    sections: [
      {
        id: 'rules',
        title: 'The rules in one minute',
        blocks: [
          {
            ol: [
              'Agree on a penalty before you start: a sip of your drink, a quick forfeit, or a point on a scoreboard.',
              'One person reads a "Who is most likely to…" prompt out loud.',
              'Count down together: three, two, one.',
              'On "point", everyone points at the player who fits best, all at the same time. You can\'t point at yourself.',
              'The player with the most votes takes the penalty. If several players tie for the most votes, they all take it. Anyone who didn’t point also takes the penalty.',
              'Read the next prompt and go again.',
            ],
          },
          {
            example:
              'Example: the prompt is "Who is most likely to re-gift something?" Three, two, one, point: four fingers land on Mia, and Leo is still making up his mind. Mia takes the penalty (and swears the candle was new), Leo takes one for not pointing, and the next prompt comes up.',
            shot: 'point',
          },
        ],
      },
      {
        id: 'why-together',
        title: 'Why everyone points at once',
        blocks: [
          { p: 'If people point one by one, the last few just follow the crowd. Pointing at the same moment means everyone has to make their own call.' },
          { p: 'That is also why not pointing costs a penalty: otherwise the safest move is to sit out every awkward prompt.' },
        ],
      },
      {
        id: 'levels',
        title: 'Pick an intensity that fits the room',
        blocks: [
          { p: 'Choose a level everyone feels comfortable with before you start.' },
          {
            ul: [
              'Mild: friendly prompts about harmless quirks, like who sings loudest in the shower. Good for new friends and mixed groups.',
              'Savage: prompts that roast bad habits and questionable choices. For friends who can take a joke.',
              'Wicked: the bold ones. Choose this level only if everyone is an adult, knows the others well and wants to play.',
            ],
          },
          { p: 'These are the three levels in ChugChug, each with its own set of prompts.' },
        ],
      },
      {
        id: 'ground-rules',
        title: 'Ground rules',
        blocks: [
          { p: 'Agree on these before the first prompt:' },
          {
            ul: [
              'What the penalty is, and that anyone can swap it for a non-drinking one.',
              'Fingers stay where they land: no switching after "point".',
              'Skip any prompt that would hit a real sore spot for someone at the table.',
              'If the same person keeps getting picked, move on to prompts that spread the votes around.',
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
              'Explain yourself: everyone who pointed gives a one-sentence reason. The reasons are often funnier than the votes.',
              'Defense speech: the player with the most votes gets 20 seconds to argue. If the table changes its mind, the penalty goes to the runner-up.',
              'Scoreboard: no penalties during the game; keep a tally, and whoever has the most votes at the end does one final forfeit.',
              'Paper vote: write down the name of the person you’re voting for. Show your slips at the same time.',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: 'Tips for a better game',
        blocks: [
          {
            ul: [
              'Read the prompt with some drama, then count down straight away. Hesitation is where the fun leaks out.',
              'Five to ten players is the sweet spot: enough fingers for a real vote, few enough that everyone gets picked.',
              'Mix in nice prompts. Being voted "most likely to save the day" makes the savage ones land better.',
              'Keep it moving. A quick laugh and the next prompt beats a long debate about one vote.',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'Play Most Likely To in ChugChug: over 950 prompts',
      intro:
        'ChugChug is a deck of Most Likely To prompts with a built-in countdown, on one iPhone or iPad. Choose an intensity, turn the phone sideways and put it in the middle of the table. No internet or account needed.',
      steps: [
        { shot: 'question', title: 'Read the prompt aloud', body: 'Tap Most Likely To on the home screen and choose Mild, Savage or Wicked. Put the phone where everyone can see it, and one person reads the prompt aloud.' },
        { shot: 'countdown', title: 'Tap 3, 2, 1', body: 'The phone counts down for the whole table, so nobody can wait to see where the others point.' },
        { shot: 'point', title: 'Point!', body: 'When POINT! appears, everyone points at once. The player with the most votes takes the penalty, as does anyone who didn’t point. If several players tie for the most votes, they all take it. Tap the screen for the next prompt.' },
      ],
      note: 'ChugChug brings the prompts and the countdown; counting fingers and handing out penalties is up to your table. To change the intensity, close the game and pick another. You can also cast it to a TV so the whole room sees the prompt.',
    },
    faq: [
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'Three, two, one, download',
      body: 'Download ChugChug for Most Likely To, Truth or Dare, Undercover and more party games on your phone.',
    },
  },

  zh: {
    name: '公开处刑',
    summary: '有人读出一道“谁最可能……”的题，大家一起倒数，同时指向最符合的人。',
    meta: {
      title: '公开处刑（谁最可能）游戏规则：怎么玩、怎么罚 | 吨吨吨',
      description:
        '公开处刑（Most Likely To）完整玩法：读题、倒数、全员同时指人，被指最多的人受罚。附平票怎么算、三种强度怎么选、开局约定和常见玩法，以及吨吨吨 App 里 780 多道题目。',
      ogDescription: '公开处刑规则：读题、倒数、一起指。手机里还有 780 多道题。',
    },
    h1: '公开处刑游戏规则：读题、倒数、一起指',
    lead:
      '公开处刑，英文叫 Most Likely To，是一个用手指投票的聚会游戏。有人读出一道“谁最可能……”的题目，大家一起倒数，喊到“指”的瞬间，全桌同时指向最符合的那个人。被指最多的人，接受惩罚。',
    hook: '3、2、1，指！手机里有 780 多道题。',
    facts: [
      ['人数', '3 人以上'],
      ['道具', '一堆题目，或一部手机'],
      ['一局', '想玩多久玩多久'],
      ['别名', '谁最可能、Most Likely To'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分钟看懂基本规则',
        blocks: [
          {
            ol: [
              '开局前约好惩罚，比如喝一口饮料、做个鬼脸或记一分。',
              '一个人大声读出一道“谁最可能……”的题目。',
              '大家一起倒数：3、2、1。',
              '喊到“指”的瞬间，所有人同时指向最符合题目的人。不能指自己。',
              '被指最多的人接受惩罚。平票的话，并列的人一起罚；没有指人的人也要罚。',
              '读下一题，继续。',
            ],
          },
          {
            example:
              '举个例子：题目是“谁最可能在买咖啡时非要在杯子上写一个奇怪的名字？”3、2、1，指！有 4 个人指向小林，小周还在犹豫。小林得票最多，小周没指人，两人都要受罚。接着读下一题。',
            shot: 'point',
          },
        ],
      },
      {
        id: 'why-together',
        title: '为什么要一起指',
        blocks: [
          { p: '如果一个一个指，后面的人只会跟着大多数走。同时出手，每个人只能按自己的想法指。' },
          { p: '这也是没指人也要受罚的原因：不然遇到尴尬的题，最安全的做法就是每次都不出手。' },
        ],
      },
      {
        id: 'levels',
        title: '选一个合适的强度',
        blocks: [
          { p: '题目决定了游戏有多“狠”。开局前，选一档每个人都能接受的强度。' },
          {
            ul: [
              '人畜无害：调侃无伤大雅的小怪癖，比如谁最可能在浴室开演唱会，适合刚认识的朋友。',
              '友尽边缘：专门吐槽坏习惯和迷惑行为，适合开得起玩笑的老朋友。',
              '全员恶人：尺度最大的一档，只适合关系很近、都同意参加的成年人。',
            ],
          },
          { p: '这是吨吨吨里的三个强度，每个强度都有自己的题库。' },
        ],
      },
      {
        id: 'ground-rules',
        title: '开局约定',
        blocks: [
          { p: '第一题开始前，先说好这几条：' },
          {
            ul: [
              '惩罚是什么；不喝酒的人可以换成别的惩罚。',
              '手指落下就不能改：喊完“指”之后不许换人。',
              '会戳到某人真实痛处的题，直接跳过。',
              '如果总是同一个人被指，换几道能分散票数的题。',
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
              '说出理由：每个指人的人用一句话说明为什么，理由往往比结果还好笑。',
              '申辩环节：被指最多的人有 20 秒为自己辩护，说服大家改判的话，惩罚交给票数第二的人。',
              '记分模式：游戏中不罚，只记票数，最后票数最多的人接受一个终极惩罚。',
              '纸条投票：每人把自己选的名字写在纸条上，倒数后一起亮出来。',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: '玩得更好的小技巧',
        blocks: [
          {
            ul: [
              '读题时带点戏，读完马上倒数。犹豫越久，越没意思。',
              '5 到 10 个人最合适：票数够多，每个人又都有机会被指。',
              '穿插一些夸人的题。被选为“最可能拯救世界的人”之后，再来几道狠的才更好笑。',
              '节奏要快。笑完就下一题，别为一票争论半天。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用吨吨吨玩公开处刑：780 多道题，自带倒数',
      intro:
        '选好强度，把 iPhone 或 iPad 横过来放在桌子中间就能开始。不需要联网，也不用注册账号。',
      steps: [
        { shot: 'question', title: '读出题目', body: '在首页点“公开处刑”，选一个强度：人畜无害、友尽边缘或全员恶人。把手机放在大家都看得到的地方，由一个人大声读题。' },
        { shot: 'countdown', title: '点“3, 2, 1”', body: '手机替全桌倒数，谁也没法等别人先出手再跟票。' },
        { shot: 'point', title: '指！', body: '屏幕出现“指！”时，所有人同时指人。被指最多的人和没有指人的人接受惩罚。轻点屏幕进入下一题。' },
      ],
      note: '吨吨吨负责出题和倒数，数票和惩罚由你们自己来。想换强度，退出后重新选一个就行。也可以投屏到电视上，让全场都看到题目。',
    },
    faq: [
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '3、2、1，下载',
      body: '下载吨吨吨，公开处刑、真心话大冒险、谁是卧底等聚会游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: '公開處刑',
    summary: '有人讀出一道「誰最可能……」的題目，大家一起倒數，同時指向最符合的人。',
    meta: {
      title: '公開處刑（誰最可能）遊戲規則：怎麼玩、怎麼罰 | ChugChug',
      description:
        '公開處刑（Most Likely To）完整玩法：讀題、倒數、全員同時指人，被指最多的人受罰。附平手怎麼算、三種強度怎麼選、開局約定和常見玩法，以及 ChugChug App 裡 780 多道題目。',
      ogDescription: '公開處刑規則：讀題、倒數、一起指。手機裡還有 780 多道題。',
    },
    h1: '公開處刑遊戲規則：讀題、倒數、一起指',
    lead:
      '公開處刑，英文叫 Most Likely To，是一個用手指投票的聚會遊戲。有人讀出一道「誰最可能……」的題目，大家一起倒數，喊到「指」的瞬間，全桌同時指向最符合的那個人。被指最多的人，接受懲罰。',
    hook: '3、2、1，指！手機裡有 780 多道題。',
    facts: [
      ['人數', '3 人以上'],
      ['道具', '一堆題目，或一支手機'],
      ['一局', '想玩多久玩多久'],
      ['別名', '誰最可能、Most Likely To'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分鐘看懂基本規則',
        blocks: [
          {
            ol: [
              '開始前先約好懲罰，例如喝一口飲料、扮個鬼臉或記一分。',
              '一個人大聲讀出一道「誰最可能……」的題目。',
              '大家一起倒數：3、2、1。',
              '喊到「指」的瞬間，所有人同時指向最符合題目的人。不能指自己。',
              '被指最多的人接受懲罰。平手的話，並列的人一起罰；沒有指人的人也要罰。',
              '讀下一題，繼續。',
            ],
          },
          {
            example:
              '舉個例子：題目是「誰最可能聽到熟悉的前奏就帶頭合唱，順便給每個人分配聲部？」3、2、1，指！有 4 個人指向小林，小周還在猶豫。小林得票最多，小周沒指人，兩人都要受罰。接著讀下一題。',
            shot: 'point',
          },
        ],
      },
      {
        id: 'why-together',
        title: '為什麼要一起指',
        blocks: [
          { p: '如果一個一個指，後面的人只會跟著大多數走。同時出手，每個人只能照自己的想法指。' },
          { p: '這也是沒指人也要受罰的原因：不然遇到尷尬的題，最安全的做法就是每次都不出手。' },
        ],
      },
      {
        id: 'levels',
        title: '選一個合適的強度',
        blocks: [
          { p: '題目決定了遊戲有多「狠」。開始前，選一個大家都能接受的強度。' },
          {
            ul: [
              '人畜無害：調侃無傷大雅的小怪癖，比如誰最可能在浴室開演唱會，適合剛認識的朋友。',
              '友盡邊緣：專門吐槽壞習慣和迷惑行為，適合開得起玩笑的老朋友。',
              '全員惡人：尺度最大的一檔，只適合關係很近、都同意參加的成年人。',
            ],
          },
          { p: '這是 ChugChug 裡的三個強度，每個強度都有自己的題庫。' },
        ],
      },
      {
        id: 'ground-rules',
        title: '開局約定',
        blocks: [
          { p: '第一題開始前，先說好這幾條：' },
          {
            ul: [
              '懲罰是什麼；不喝酒的人可以換成別的懲罰。',
              '手指落下就不能改：喊完「指」之後不准換人。',
              '會戳到某人真實痛處的題，直接跳過。',
              '如果總是同一個人被指，換幾道能分散票數的題。',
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
              '說出理由：每個指人的人用一句話說明為什麼，理由往往比結果還好笑。',
              '申辯環節：被指最多的人有 20 秒為自己辯護，說服大家改判的話，懲罰交給票數第二的人。',
              '記分模式：遊戲中不罰，只記票數，最後票數最多的人接受一個終極懲罰。',
              '紙條投票：每人寫下想投給誰，倒數後一起亮出紙條。',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: '玩得更好的小技巧',
        blocks: [
          {
            ul: [
              '讀題時帶點戲，讀完馬上倒數。猶豫越久，越沒意思。',
              '5 到 10 個人最合適：票數夠多，每個人又都有機會被指。',
              '穿插一些誇人的題。被選為「最可能拯救世界的人」之後，再來幾道狠的才更好笑。',
              '節奏要快。笑完就下一題，別為一票爭論半天。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用 ChugChug 玩公開處刑：780 多道題，自帶倒數',
      intro:
        '選好強度，把 iPhone 或 iPad 橫過來放在桌子中間就能開始。不需要連網，也不用註冊帳號。',
      steps: [
        { shot: 'question', title: '讀出題目', body: '在首頁點「公開處刑」，選一個強度：人畜無害、友盡邊緣或全員惡人。把手機放在大家都看得到的地方，由一個人大聲讀題。' },
        { shot: 'countdown', title: '點「3, 2, 1」', body: '手機替全桌倒數，誰也沒辦法等別人先出手再跟票。' },
        { shot: 'point', title: '指！', body: '螢幕出現「指！」時，所有人同時指人。被指最多的人和沒有指人的人接受懲罰。輕點螢幕進入下一題。' },
      ],
      note: 'ChugChug 負責出題和倒數，數票和懲罰由你們自己來。想換強度，退出後重新選一個就行。也可以投放到電視上，讓全場都看到題目。',
    },
    faq: [
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '3、2、1，下載',
      body: '下載 ChugChug，公開處刑、真心話大冒險、誰是臥底等聚會遊戲都在手機裡。',
    },
  },

  ja: {
    name: 'いちばん○○な人',
    summary: '「いちばん○○そうなのは誰？」を読んでカウントダウン。合図で全員がいっせいに指差します。',
    meta: {
      title: 'いちばん○○な人（Most Likely To）のルールと遊び方：指差しゲーム | ChugChug',
      description:
        'いちばん○○な人（Most Likely To）の遊び方を解説。お題を読んでカウントダウン、全員いっせいに指差し。罰ゲームを受ける人、同数のとき、3つのレベル、遊ぶ前の約束とアレンジ、iPhoneアプリChugChugに入っている日本語のお題180問まで。',
      ogDescription: 'いちばん○○な人のルール：読んで、数えて、指差す。スマホで使える日本語のお題180問。',
    },
    h1: 'いちばん○○な人（Most Likely To）のルールと遊び方',
    lead:
      'いちばん○○な人（Most Likely To）は、指で投票するパーティーゲームです。誰かが「プレゼントを包むのが一番きれいそうなのは誰？」のようなお題を読み、みんなでカウントダウン。合図で全員がいっせいに、いちばん当てはまる人を指差します。いちばん多く指された人が罰ゲームです。',
    hook: '3、2、1、指差し。スマホに日本語のお題が180問。',
    facts: [
      ['人数', '3人以上'],
      ['道具', 'お題のリスト、またはスマホ1台'],
      ['時間', '好きなだけ'],
      ['別名', 'Most Likely To、指差しゲーム、公开处刑'],
    ],
    sections: [
      {
        id: 'rules',
        title: '1分でわかるルール',
        blocks: [
          {
            ol: [
              '始める前に罰ゲームを決めます。ドリンクをひと口、軽い罰ゲーム、スコア表に1点など。',
              '1人が「いちばん○○しそうなのは誰？」というお題を声に出して読みます。',
              'みんなで声をそろえて「3、2、1」。',
              '合図で、全員がいちばん当てはまると思う人をいっせいに指差します。自分を指すのはなしです。',
              'いちばん多く指された人が罰ゲーム。同数なら該当者全員が、さらに指差さなかった人も罰ゲームです。',
              '次のお題を読んで、また繰り返します。',
            ],
          },
          {
            example:
              '例：お題は「道に迷っている人に最初に声をかけそうなのは誰？」。3、2、1、指差し。4本の指がハルカに集まり、ソウタはまだ迷っていました。ハルカはほめられたうえで罰ゲーム、ソウタは指差さなかったので罰ゲーム。そして次のお題へ進みます。',
            shot: 'point',
          },
        ],
      },
      {
        id: 'why-together',
        title: 'なぜ全員いっせいに指差すのか',
        blocks: [
          { p: '1人ずつ指差すと、後の人はみんなに合わせるだけになります。同時に指差せば、全員が自分の判断で選ぶしかありません。' },
          { p: '指差さなかった人も罰ゲームになるのは、そのためです。そうしないと、気まずいお題のたびに黙って見ているのがいちばん安全になってしまいます。' },
        ],
      },
      {
        id: 'levels',
        title: 'その場に合ったレベルを選ぶ',
        blocks: [
          { p: '始める前に、全員が安心して楽しめるレベルを選びましょう。' },
          {
            ul: [
              'マイルド：料理上手、気配り上手など、相手のいいところを選ぶやさしいお題。知り合ったばかりのメンバーや、いろいろな人が集まる場に。',
              '辛口：「メニューを10分見たあと結局いつものを頼みそうなのは誰？」のような、くせや残念なところをいじるお題。冗談が通じる友達同士に。',
              '激辛：恋愛がらみの大胆なお題。全員が同意した、親しい大人同士だけで。',
            ],
          },
          { p: 'ChugChugのレベルはこの3つで、それぞれに専用のお題があります。' },
        ],
      },
      {
        id: 'ground-rules',
        title: '遊ぶ前の約束',
        blocks: [
          { p: '最初のお題の前に、次のことを決めておきましょう。' },
          {
            ul: [
              '罰ゲームの内容と、お酒を飲まない罰ゲームにいつでも替えてよいこと。',
              '合図のあとは、指差す相手を変えないでください。',
              '誰かが本当に気にしていることに触れるお題は飛ばします。',
              '同じ人ばかり選ばれるなら、票がばらけそうなお題に進みましょう。',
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
              '理由をひと言：指差した全員が、選んだ理由をひと言ずつ言います。票より理由のほうが笑えることも。',
              '弁明タイム：いちばん多く指された人に20秒の弁明タイム。みんなが考えを変えたら、罰ゲームは2位の人へ。',
              'スコア制：途中の罰ゲームはなしで票数を記録し、最後にいちばん票を集めた人が罰ゲームを1回。',
              '紙で投票：投票したい人の名前を紙に書き、合図でいっせいに見せます。',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: 'もっと盛り上がるコツ',
        blocks: [
          {
            ul: [
              'お題は少し大げさに読み、すぐにカウントダウンへ。ためらうと勢いがなくなります。',
              'ちょうどいいのは5〜10人。票がしっかり集まり、全員に指名のチャンスがあります。',
              'ほめるお題もまぜましょう。「いちばん頼りになる人」に選ばれたあとなら、辛口のお題も笑って受け止められます。',
              'テンポよく。1票をめぐって長く議論するより、さっと笑って次のお題へ。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'ChugChugでいちばん○○な人：日本語のお題180問',
      intro:
        'ChugChugは、カウントダウン付きのお題カードがiPhoneやiPad 1台に入ったものです。日本語のお題は3つのレベルに合わせて180問。レベルを選んだらスマホを横向きにして、テーブルの真ん中に置きましょう。インターネットもアカウントも不要です。',
      steps: [
        { shot: 'question', title: 'お題を声に出して読む', body: 'ホームでいちばん○○な人をタップし、マイルド、辛口、激辛から選びます。全員に見える場所にスマホを置き、1人がお題を読み上げます。' },
        { shot: 'countdown', title: '「3、2、1」をタップ', body: 'スマホがテーブル全員のためにカウントダウンするので、ほかの人の指を見てから決めることはできません。' },
        { shot: 'point', title: 'せーので指差し！', body: '「せーので指差し！」と表示されたら、全員がいっせいに指差します。いちばん多く指された人と、指差さなかった人が罰ゲーム。画面をタップすると次のお題に進みます。' },
      ],
      note: 'ChugChugが受け持つのはお題とカウントダウンまで。指を数えて罰ゲームを決めるのはみんなの役目です。レベルを変えるときは、ゲームを閉じて選び直します。テレビに映せば、部屋の全員でお題を読めます。',
    },
    faq: [
      ['ChugChugは無料？', 'はい。ChugChugはApp Storeから無料でダウンロードでき、広告もアカウント登録もありません。'],
    ],
    cta: {
      title: '3、2、1、ダウンロード',
      body: 'ChugChugをダウンロードして、いちばん○○な人、真実か挑戦か、ワードウルフなどのパーティーゲームをスマホで。',
    },
  },
};
