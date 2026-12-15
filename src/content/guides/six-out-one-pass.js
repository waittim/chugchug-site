// Six-Out One-Pass / 六一 / 6抜き・1渡し: a two-player dice race on one phone (the app's 六一 card).
// Screenshots come from the 1v1 "Play on one phone" mode. The sixes and ones highlights
// pass quickly, so they were captured with a debug-only flag that holds each one longer;
// the frames themselves are the app's own visuals.

export default {
  updated: '2026-12-13',
  gameId: 'six',
  alternateNames: ['Six-Out One-Pass', '六一', '六一（红蓝对战）', '六一（紅藍對戰）', '6抜き・1渡し'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' },
  heroShot: 'sixes',

  en: {
    name: 'Six-Out One-Pass',
    summary: 'Both players roll at once: sixes are out and ones go to the other side. First to clear their dice wins.',
    meta: {
      title: 'Six-Out One-Pass Rules: The Red vs Blue Dice Race | ChugChug',
      description:
        'Learn Six-Out One-Pass in one minute: two sides roll five dice at once, every 6 leaves the table and every 1 goes to your opponent. First side with no dice wins. Rules, odds and how to play in ChugChug on one shared phone or one each.',
      ogDescription: 'Six-Out One-Pass rules: roll together, 6s are out, 1s change sides. First to clear wins.',
    },
    h1: 'Six-Out One-Pass Rules: How to Play the Red vs Blue Dice Race',
    lead:
      'Six-Out One-Pass (六一 in Chinese) is a two-player dice race. Red and Blue start with five dice each and roll at the same time: every 6 leaves the table, every 1 goes to your opponent. The first side with no dice left wins.',
    hook: 'No dice? One phone between two players.',
    facts: [
      ['Players', '2'],
      ['You need', '10 dice, or one shared phone (or one each)'],
      ['Game', 'About 5 minutes'],
      ['Skill', 'None: it is pure luck'],
    ],
    sections: [
      {
        id: 'rules',
        title: 'The rules in one minute',
        blocks: [
          {
            ol: [
              'Two sides, Red and Blue, start with five dice each.',
              'Both sides roll all of their dice at the same time.',
              'Every 6 is out: take it off the table for good.',
              'Every 1 changes sides: hand it to your opponent. The 6s come off first, then the 1s move.',
              'Keep rolling. The first side left with no dice wins. If both sides clear on the same roll, it is a tie.',
            ],
          },
          {
            example:
              'Example: Red rolls 4, 3, 3, 3, 1. Blue rolls 6, 1, 1, 6, 1, so every one of Blue\'s dice should leave. Both 6s come off and the three 1s go to Red, but Red\'s own 1 comes over to Blue. Blue is left with one die, and Red now has seven.',
            shot: 'ones',
          },
        ],
      },
      {
        id: 'why',
        title: 'Why the lead keeps changing',
        blocks: [
          {
            ul: [
              'On every roll, each of your dice has a one-in-three chance to leave your side: one in six to come up 6, one in six to come up 1.',
              'Every 1 your opponent rolls lands on your side, and the side with more dice rolls more 1s. So the side in front keeps getting dice back, and big leads often melt away.',
              'To win, every die you hold has to come up 6 or 1 on the same roll, while your opponent rolls no 1s at all.',
              'Dice only ever leave the table: there are ten at the start, and each 6 takes one away for good. However wild it gets, the game always winds down.',
            ],
          },
        ],
      },
      {
        id: 'real-dice',
        title: 'Playing with real dice',
        blocks: [
          { p: 'You need ten dice, five for each side, and room for each player to roll. Roll on a count of three, take out the 6s, then pass the 1s across. Keep each side\'s dice in its own pile so nobody loses count.' },
          { p: 'It is a game with no decisions, which makes it a fair way to settle who takes the forfeit or picks the next game. For a longer duel, play best of three.' },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'Play Six-Out One-Pass in ChugChug: share one phone or use one each',
      intro:
        'ChugChug rolls, removes and passes the dice for you. Choose Play on one phone to share one iPhone or iPad laid flat between two players: Red gets the top half of the screen, Blue the bottom. Or choose Nearby multiplayer and each use your own phone. The steps below show Play on one phone. Neither mode needs the internet or an account.',
      steps: [
        { shot: 'roll', title: 'Pick Play on one phone and roll together', body: 'Tap Six-Out One-Pass on the home screen and choose Play on one phone. Both players hold their HOLD TO READY button: the dice shake while you hold, and letting go locks them.' },
        { shot: 'sixes', title: 'The 6s light up and leave', body: 'Once both sides have let go, the round resolves. Every 6 lights up first and is taken off its side.' },
        { shot: 'ones', title: 'The 1s change sides', body: 'Next, every 1 lights up and moves to the other side. The count under RED and BLUE shows how many dice each side has left.' },
        { shot: 'win', title: 'Clear your side to win', body: 'As soon as a side has no dice, the app announces RED WINS or BLUE WINS, or TIE! if both clear on the same roll. Tap PLAY AGAIN for five fresh dice each.' },
      ],
      note: 'Rather use a phone each? Choose Nearby multiplayer instead: pick an opponent in the same room for a one-on-one duel, and each of you rolls on your own phone without pressing at the same time. Nearby phones connect over the local network, so no internet is needed.',
    },
    faq: [
      ['Is there any strategy in Six-Out One-Pass?', 'No. Every roll is luck and there are no choices to make. That is what makes it a fast, fair way to decide who takes a forfeit.'],
      ['What happens if both sides run out of dice at once?', 'It is a tie. In ChugChug the screen shows TIE!, and you tap PLAY AGAIN for a fresh round.'],
      ['How many dice do you need without the app?', 'Ten: five for each side. The total never goes up, because dice only leave the table when someone rolls a 6.'],
      ['Can more than two people play?', 'Each game is a duel, Red against Blue. With Nearby multiplayer in ChugChug, one room can run several duels at once: each player picks an opponent and plays on their own phone.'],
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'Settle it with a roll',
      body: 'Download ChugChug for Six-Out One-Pass, Lucky, Perudo and more party games on your phone.',
    },
  },

  zh: {
    name: '六一',
    summary: '两人同时摇骰子，摇到 6 的移除，摇到 1 的送给对方，先清空骰子的一方获胜。',
    meta: {
      title: '六一骰子游戏规则：掷到 6 移除，掷到 1 送给对方 | 吨吨吨',
      description:
        '六一（红蓝对战）规则：双方各 5 颗骰子同时摇，掷到 6 的骰子移除，掷到 1 的送给对方，先清空自己骰子的一方获胜。附概率分析、真骰子玩法，以及用吨吨吨共用一部手机或每人一部对战的方法。',
      ogDescription: '六一规则：同时摇骰，6 移除，1 送给对方，先清空的一方获胜。',
    },
    h1: '六一规则：掷到 6 移除，掷到 1 送给对方',
    lead:
      '六一是一个两人对战的骰子游戏，也叫红蓝对战。红方和蓝方各有 5 颗骰子，同时摇：掷到 6 的骰子直接移除，掷到 1 的骰子送给对方。谁先把自己的骰子清空，谁就赢。',
    hook: '没带骰子？两个人一部手机就能玩。',
    facts: [
      ['人数', '2 人'],
      ['道具', '10 颗骰子，或共用一部手机（也可以每人一部联机）'],
      ['一局', '约 5 分钟'],
      ['技巧', '不需要，全凭运气'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分钟看懂基本规则',
        blocks: [
          {
            ol: [
              '分成红蓝两方，每方 5 颗骰子。',
              '双方同时摇自己所有的骰子。',
              '掷到 6 的骰子出局，直接拿走，不再回来。',
              '掷到 1 的骰子换边，交给对方。先移除 6，再转移 1。',
              '一直摇下去，先没有骰子的一方获胜；同一次摇骰双方同时清空，就是平局。',
            ],
          },
          {
            example:
              '举个例子：红方掷出 2、6、6、2、6，蓝方掷出 6、5、3、5、1。红方的三个 6 全部移除，只剩两颗；蓝方移除一个 6，再把 1 交给红方。这一把下来，红方 3 颗、蓝方 3 颗，又回到同一起跑线。',
            shot: 'sixes',
          },
        ],
      },
      {
        id: 'why',
        title: '为什么总是来回翻盘',
        blocks: [
          {
            ul: [
              '每摇一次，你的每颗骰子都有三分之一的机会离开你这边：六分之一掷到 6，六分之一掷到 1。',
              '对方掷到的每个 1 都会送到你这边，而骰子多的一方掷出的 1 也多。所以领先的一方总会被塞回骰子，大比分领先也常常被追回来。',
              '想赢，必须在同一次摇骰里让手上每颗骰子都是 6 或 1，同时对方一个 1 都没掷到。',
              '骰子只会离开牌桌，不会增加：开局一共 10 颗，每个 6 都会永久拿走一颗。不管来回多少次，游戏总会结束。',
            ],
          },
        ],
      },
      {
        id: 'real-dice',
        title: '用真骰子怎么玩',
        blocks: [
          { p: '准备 10 颗骰子，每方 5 颗，两人各有地方摇。数到三一起摇，先拿走 6，再把 1 交给对方。双方的骰子分开放，免得数乱。' },
          { p: '这个游戏没有任何决策，正因为这样，用它来决定谁接受惩罚、谁选下一个游戏最公平。想玩久一点，可以三局两胜。' },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用吨吨吨玩六一：共用一部手机，或每人一部联机',
      intro:
        '吨吨吨替你摇骰、移除和转移骰子。对战有两种方式：“本机对战”是两人共用一部 iPhone 或 iPad，平放在中间，屏幕上半边是红方，下半边是蓝方；“附近联机”是每人用自己的手机。下面的截图来自本机对战。两种方式都不需要互联网，也不用注册。',
      steps: [
        { shot: 'roll', title: '选“本机对战”，两人一起摇', body: '在首页点“六一”，选“本机对战”。两人各自按住自己的“按住准备”：按住时骰子一直在摇，松开就锁定点数。' },
        { shot: 'sixes', title: '6 先亮起，然后移除', body: '两边都松手后开始结算。掷到的 6 会先亮起，然后从本方移除。' },
        { shot: 'ones', title: '1 转到对方那边', body: '接着，掷到的 1 会亮起，转到对方那边。红方、蓝方名字旁边会显示各自还剩几颗。' },
        { shot: 'win', title: '先清空的一方获胜', body: '一方骰子清零，屏幕就显示“红方获胜”或“蓝方获胜”；同一次摇骰双方同时清空则显示“平局！”。点“再来一局”，双方重新各拿 5 颗。' },
      ],
      note: '想每人用自己的手机？改选“附近联机”：在同一个房间里选一位对手开始 1v1，各自在自己的手机上摇，不用同时按。附近的手机通过本地网络连接，不需要互联网。',
    },
    faq: [
      ['六一有技巧吗？', '没有。每一把都看运气，没有任何选择可做。正因为这样，用它决定谁接受惩罚又快又公平。'],
      ['双方同时清空怎么算？', '算平局。吨吨吨会显示“平局！”，点“再来一局”重新开始。'],
      ['不用 App 要几颗骰子？', '10 颗，每方 5 颗。骰子总数只会减少不会增加，因为只有掷到 6 才会有骰子离开牌桌。'],
      ['可以多人一起玩吗？', '每局都是红蓝两方对战。用吨吨吨的“附近联机”，一个房间里可以同时进行好几场对战：每人选一位对手，用自己的手机玩。'],
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '谁输谁罚，摇一把就知道',
      body: '下载吨吨吨，六一、Lucky、大话骰等聚会游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: '六一',
    summary: '兩人同時搖骰子，擲到 6 的移除，擲到 1 的送給對方，先清空骰子的一方獲勝。',
    meta: {
      title: '六一骰子遊戲規則：擲到 6 移除，擲到 1 送給對方 | ChugChug',
      description:
        '六一（紅藍對戰）規則：雙方各 5 顆骰子同時搖，擲到 6 的骰子移除，擲到 1 的送給對方，先清空自己骰子的一方獲勝。附機率分析、真骰子玩法，以及用 ChugChug 共用一支手機或每人一支對戰的方法。',
      ogDescription: '六一規則：同時搖骰，6 移除，1 送給對方，先清空的一方獲勝。',
    },
    h1: '六一規則：擲到 6 移除，擲到 1 送給對方',
    lead:
      '六一是一個兩人對戰的骰子遊戲，也叫紅藍對戰。紅方和藍方各有 5 顆骰子，同時搖：擲到 6 的骰子直接移除，擲到 1 的骰子送給對方。誰先把自己的骰子清空，誰就贏。',
    hook: '沒帶骰子？兩個人一支手機就能玩。',
    facts: [
      ['人數', '2 人'],
      ['道具', '10 顆骰子，或共用一支手機（也可以每人一支連線）'],
      ['一局', '約 5 分鐘'],
      ['技巧', '不需要，全憑運氣'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分鐘看懂基本規則',
        blocks: [
          {
            ol: [
              '分成紅藍兩方，每方 5 顆骰子。',
              '雙方同時搖自己所有的骰子。',
              '擲到 6 的骰子出局，直接拿走，不再回來。',
              '擲到 1 的骰子換邊，交給對方。先移除 6，再轉移 1。',
              '一直搖下去，先沒有骰子的一方獲勝；同一次搖骰雙方同時清空，就是平局。',
            ],
          },
          {
            example:
              '舉個例子：紅方擲出 1、6、3、5、3，藍方擲出 5、4、5、3、6。雙方各移除一個 6，紅方再把 1 交給藍方。這一把下來，紅方剩 3 顆，藍方反而回到 5 顆。',
            shot: 'sixes',
          },
        ],
      },
      {
        id: 'why',
        title: '為什麼總是來回翻盤',
        blocks: [
          {
            ul: [
              '每搖一次，你的每顆骰子都有三分之一的機會離開你這邊：六分之一擲到 6，六分之一擲到 1。',
              '對方擲到的每個 1 都會送到你這邊，而骰子多的一方擲出的 1 也多。所以領先的一方總會被塞回骰子，大比分領先也常常被追回來。',
              '想贏，必須在同一次搖骰裡讓手上每顆骰子都是 6 或 1，同時對方一個 1 都沒擲到。',
              '骰子只會離開牌桌，不會增加：開局一共 10 顆，每個 6 都會永久拿走一顆。不管來回多少次，遊戲總會結束。',
            ],
          },
        ],
      },
      {
        id: 'real-dice',
        title: '用真骰子怎麼玩',
        blocks: [
          { p: '準備 10 顆骰子，每方 5 顆，兩人各有地方搖。數到三一起搖，先拿走 6，再把 1 交給對方。雙方的骰子分開放，免得數亂。' },
          { p: '這個遊戲沒有任何決策，正因為這樣，用它來決定誰接受懲罰、誰選下一個遊戲最公平。想玩久一點，可以三戰兩勝。' },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用 ChugChug 玩六一：共用一支手機，或每人一支連線',
      intro:
        'ChugChug 替你搖骰、移除和轉移骰子。對戰有兩種方式：「本機對戰」是兩人共用一支 iPhone 或 iPad，平放在中間，螢幕上半邊是紅方，下半邊是藍方；「附近連線」是每人用自己的手機。下面的截圖來自本機對戰。兩種方式都不需要網際網路，也不用註冊。',
      steps: [
        { shot: 'roll', title: '選「本機對戰」，兩人一起搖', body: '在首頁點「六一」，選「本機對戰」。兩人各自按住自己的「按住準備」：按住時骰子一直在搖，放開就鎖定點數。' },
        { shot: 'sixes', title: '6 先亮起，然後移除', body: '兩邊都放開後開始結算。擲到的 6 會先亮起，然後從本方移除。' },
        { shot: 'ones', title: '1 轉到對方那邊', body: '接著，擲到的 1 會亮起，轉到對方那邊。紅方、藍方名字旁邊會顯示各自還剩幾顆。' },
        { shot: 'win', title: '先清空的一方獲勝', body: '一方骰子清零，螢幕就顯示「紅方獲勝」或「藍方獲勝」；同一次搖骰雙方同時清空則顯示「平局！」。點「再來一局」，雙方重新各拿 5 顆。' },
      ],
      note: '想每人用自己的手機？改選「附近連線」：在同一個房間裡選一位對手開始 1v1，各自在自己的手機上搖，不用同時按。附近的手機透過區域網路連線，不需要網際網路。',
    },
    faq: [
      ['六一有技巧嗎？', '沒有。每一把都看運氣，沒有任何選擇可做。正因為這樣，用它決定誰接受懲罰又快又公平。'],
      ['雙方同時清空怎麼算？', '算平局。ChugChug 會顯示「平局！」，點「再來一局」重新開始。'],
      ['不用 App 要幾顆骰子？', '10 顆，每方 5 顆。骰子總數只會減少不會增加，因為只有擲到 6 才會有骰子離開牌桌。'],
      ['可以多人一起玩嗎？', '每局都是紅藍兩方對戰。用 ChugChug 的「附近連線」，一個房間裡可以同時進行好幾場對戰：每人選一位對手，用自己的手機玩。'],
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '誰輸誰罰，搖一把就知道',
      body: '下載 ChugChug，六一、Lucky、吹牛骰子等派對遊戲都在手機裡。',
    },
  },

  ja: {
    name: '6抜き・1渡し',
    summary: '2人同時にサイコロを振り、6は取り除き、1は相手に渡します。先にサイコロがなくなった側の勝ちです。',
    meta: {
      title: '6抜き・1渡しのルール：赤対青のサイコロレース | ChugChug',
      description:
        '6抜き・1渡しのルールを1分で解説。2人が同時にサイコロを5個振り、6が出たら取り除き、1が出たら相手に渡します。先にサイコロがなくなった側の勝ち。ルール、確率、ChugChugで1台を2人で使う遊び方と1人1台の遊び方まで。',
      ogDescription: '6抜き・1渡しのルール：同時に振って、6は抜く、1は渡す。先になくなった側の勝ち。',
    },
    h1: '6抜き・1渡しのルール：赤対青のサイコロレース',
    lead:
      '6抜き・1渡し（中国語では「六一」）は、2人で遊ぶサイコロのレースです。赤と青がサイコロ5個ずつで始めて、同時に振ります。6が出たらテーブルから取り除き、1が出たら相手に渡します。先にサイコロがなくなった側の勝ちです。',
    hook: 'サイコロがない？ 2人でスマホ1台あれば遊べます。',
    facts: [
      ['人数', '2人'],
      ['道具', 'サイコロ10個、またはスマホ1台を2人で（1人1台でも）'],
      ['1ゲーム', '約5分'],
      ['技術', '不要。完全に運だけ'],
    ],
    sections: [
      {
        id: 'rules',
        title: '1分でわかるルール',
        blocks: [
          {
            ol: [
              '赤と青の2チームが、サイコロ5個ずつで始めます。',
              '両方が同時に、持っているサイコロをすべて振ります。',
              '6が出たら抜く：そのサイコロはテーブルから取り除きます。',
              '1が出たら渡す：そのサイコロを相手に渡します。先に6を取り除き、そのあとで1を渡します。',
              '振り続けて、先にサイコロがなくなった側の勝ち。同じ回で両方がなくなったら引き分けです。',
            ],
          },
          {
            example:
              '例：赤は2、3、3、2、3で、6も1も出ませんでした。青は1、4、2、5、1。6はどちらにもないので取り除くサイコロはなく、青の1が2個とも赤に渡ります。赤のサイコロは7個に増え、青は3個に減りました。',
            shot: 'ones',
          },
        ],
      },
      {
        id: 'why',
        title: 'なぜリードが何度も入れ替わるのか',
        blocks: [
          {
            ul: [
              '1回振るごとに、どのサイコロも3分の1の確率で自分の側から離れます。6が出る確率が6分の1、1が出る確率が6分の1です。',
              '相手が出した1はすべて自分の側に来て、サイコロが多い側ほど1もたくさん出ます。だからリードしている側にサイコロが戻ってきて、大きな差もよく縮まります。',
              '勝つには、持っているサイコロが同じ回にすべて6か1になり、しかも相手が1を1つも出さないことが必要です。',
              'サイコロはテーブルから減る一方です。最初は10個で、6が出るたびに1個ずつ消えていきます。どれだけ荒れても、ゲームは必ず終わりに近づきます。',
            ],
          },
        ],
      },
      {
        id: 'real-dice',
        title: '本物のサイコロで遊ぶ',
        blocks: [
          { p: 'サイコロが10個（片側5個ずつ）と、それぞれが振れるスペースがあればOK。「せーの」で同時に振り、6を取り除いてから1を相手に渡します。数がわからなくならないよう、サイコロはそれぞれの側でまとめておきましょう。' },
          { p: '判断する場面がまったくないゲームなので、罰ゲームを受ける人や次のゲームを選ぶ人を決めるのに公平です。長めに対戦したいなら3本勝負にしましょう。' },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'ChugChugで6抜き・1渡し：1台を2人で、または1人1台',
      intro:
        'ChugChugが、振る、取り除く、渡すをすべてやってくれます。「1台の端末で遊ぶ」なら、iPhoneやiPad 1台を2人の間に平らに置き、画面の上半分が赤、下半分が青になります。「近くのマルチプレイ」なら、それぞれが自分のスマホを使います。下の手順は「1台の端末で遊ぶ」の画面です。どちらのモードもインターネットやアカウントは不要です。',
      steps: [
        { shot: 'roll', title: '「1台の端末で遊ぶ」を選んで同時に振る', body: 'ホームで6抜き・1渡しをタップし、「1台の端末で遊ぶ」を選びます。2人とも「長押しで準備」を押し続けるとサイコロが揺れ、指を離すと出目が確定します。' },
        { shot: 'sixes', title: '6が光って抜ける', body: '両方が指を離すと集計が始まります。まず6がすべて光り、それぞれの側から取り除かれます。' },
        { shot: 'ones', title: '1は相手側へ', body: '次に1がすべて光り、相手の側へ移ります。赤と青の下に、それぞれに残っているサイコロの数が表示されます。' },
        { shot: 'win', title: 'サイコロをなくせば勝ち', body: 'どちらかのサイコロがなくなった瞬間に「赤の勝ち」か「青の勝ち」、同じ回に両方なくなれば「引き分け！」と表示されます。「もう一度」で、また5個ずつから始めます。' },
      ],
      note: '1人1台で遊びたいなら「近くのマルチプレイ」を選び、同じルームにいる相手を選んで1対1で対戦します。それぞれが自分のスマホで振るので、同時に押す必要はありません。近くの端末どうしはローカルネットワークでつながるので、インターネットは不要です。',
    },
    faq: [
      ['6抜き・1渡しに戦略はある？', 'ありません。毎回の出目は運しだいで、選ぶ場面もありません。だからこそ、罰ゲームを決めるのに手早くて公平です。'],
      ['両方のサイコロが同時になくなったら？', '引き分けです。ChugChugでは「引き分け！」と表示され、「もう一度」で新しいラウンドを始めます。'],
      ['アプリなしだとサイコロは何個いる？', '10個です（片側5個ずつ）。サイコロがテーブルから減るのは6が出たときだけなので、合計が増えることはありません。'],
      ['3人以上で遊べる？', '1回の対戦は赤対青の1対1です。ChugChugの「近くのマルチプレイ」なら、1つのルームで複数の対戦を同時に進められます。それぞれが相手を選び、自分のスマホで遊びます。'],
      ['ChugChugは無料？', 'はい。ChugChugはApp Storeから無料でダウンロードでき、広告もアカウント登録もありません。'],
    ],
    cta: {
      title: 'ひと振りで決着をつけよう',
      body: 'ChugChugをダウンロードして、6抜き・1渡し、Lucky、ライアーズダイスなどのパーティーゲームをスマホで。',
    },
  },
};
