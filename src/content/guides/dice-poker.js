// Lucky / dice poker duel (the app's Lucky card, 骰子对决 / ダイスポーカー対決). Screenshots come from the
// 1v1 Battle mode on one phone. Each language's worked example follows the game shown in
// its own save/out screenshots; the hands section uses the compare screenshot where it fits.

export default {
  updated: '2026-12-13',
  gameId: 'lucky',
  alternateNames: ['Lucky', 'Dice poker', 'Poker dice', 'Lucky（骰子对决）', 'Lucky（骰子對決）', 'ダイスポーカー'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' },
  heroShot: 'save',

  en: {
    name: 'Lucky',
    summary: 'Both players roll five dice and compare poker hands. Whoever is behind locks the dice they like and rerolls the rest to save the round.',
    meta: {
      title: 'Lucky Dice Poker Rules: Lock, Reroll and Save | ChugChug',
      description:
        'Learn Lucky, the two-player dice poker duel: roll five dice, compare poker hands, and if you are behind, lock what you want to keep and reroll the rest to save yourself. Hand rankings, odds for every save and how to play in ChugChug on one shared phone or one each.',
      ogDescription: 'Lucky dice poker rules: compare hands, lock your best dice, reroll to save.',
    },
    h1: 'Lucky Rules: How to Play the Dice Poker Duel',
    lead:
      'Lucky is a two-player dice poker duel. Both players roll five dice and compare poker hands. The player behind locks the dice worth keeping and rerolls the rest: beat the leader and the roles swap, fall short and you are out.',
    hook: 'Lost the roll? Lock your best dice and save it.',
    facts: [
      ['Players', '2'],
      ['You need', '5 dice each, or one shared phone (or one each)'],
      ['Game', 'About 2 minutes'],
      ['Hands', 'Poker hands, no straights; 1 is high'],
    ],
    sections: [
      {
        id: 'rules',
        title: 'The rules in one minute',
        blocks: [
          {
            ol: [
              'Both players roll five dice and compare poker hands (ranking below). If the first roll is a tie, roll again.',
              'The lower hand is behind and has to save: lock any dice worth keeping and reroll the rest, once.',
              'If the new hand beats the leader\'s, the save works and the roles swap: now the other player has to save. Saves go back and forth like this.',
              'If it does not beat the leader\'s, the save fails and the other player wins. Matching it is not enough: a tie counts as a failed save.',
            ],
          },
          {
            example:
              'Example: Red rolls 5, 5, 1, 6, 6 (Two Pairs). Blue rolls 4, 6, 1, 1, 3 (One Pair of 1s) and has to save. Blue locks both 1s and rerolls three dice: 3, 3, 1. That makes a Full House, 1s over 3s, which beats Two Pairs. Now Red has to save: Red locks the two 6s, rerolls three and gets 4, 3, 6. Three of a Kind is not enough, so Red is out and Blue wins.',
            shot: 'save',
          },
        ],
      },
      {
        id: 'hands',
        title: 'Hand rankings',
        blocks: [
          { p: 'Five dice make a poker hand. From highest to lowest, with how often a fresh roll of five gives each one:' },
          {
            ul: [
              'Five of a Kind: all five dice the same (about 0.1%).',
              'Four of a Kind (about 2%).',
              'Full House: three of one face and a pair of another (about 4%).',
              'Three of a Kind (about 15%).',
              'Two Pairs (about 23%).',
              'One Pair (about 46%).',
              'High Card: nothing matches (about 9%).',
            ],
          },
          { p: 'There are no straights. Faces rank 1 (the Ace) highest, then 6, 5, 4, 3, 2. When both hands are the same type, compare the matched faces first (the three in a Full House, the higher pair in Two Pairs), then the leftover dice from high to low.' },
          {
            example:
              'Example: both players roll One Pair of 2s. Red\'s other dice are 1, 6, 4 and Blue\'s are 1, 5, 3. The Aces match, but Red\'s 6 beats Blue\'s 5, so Red is ahead and Blue has to save.',
            shot: 'compare',
          },
        ],
      },
      {
        id: 'saving',
        title: 'What to lock when you are behind',
        blocks: [
          {
            ul: [
              'Holding a pair: lock it and reroll three. About 44% of the time you end with Three of a Kind or better, and about 72% with at least Two Pairs.',
              'Holding Three of a Kind: lock it and reroll two. About 44% of the time you reach a Full House or better, and about 31% Four of a Kind or better.',
              'Holding Two Pairs: lock all four and reroll one. That is a one-in-three chance of a Full House.',
              'You only need to beat the leader, by any margin. Against One Pair of 5s, a pair of 6s or Aces is enough, so keep your target in mind before you lock.',
            ],
          },
        ],
      },
      {
        id: 'vs-dice-poker',
        title: 'How Lucky differs from other dice poker',
        blocks: [
          {
            ul: [
              'No straights: only matching faces count.',
              '1s are Aces, the highest face, not the lowest.',
              'Only the player who is behind rerolls, once per turn, and turns go back and forth until a save fails. Many dice poker games instead give every player up to three rolls and compare hands once.',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'Play Lucky in ChugChug: share one phone or use one each',
      intro:
        'ChugChug rolls the dice, names every hand and keeps track of whose turn it is to save. There are two ways to duel. In 1v1 Battle, two players share one iPhone or iPad laid flat between them: Red gets the top half of the screen, Blue the bottom. In Nearby multiplayer, each player uses their own phone. The steps below show 1v1 Battle. Neither mode needs the internet or an account.',
      steps: [
        { shot: 'compare', title: 'Pick 1v1 Battle and roll together', body: 'Tap Lucky on the home screen and choose 1v1 Battle. Both players hold HOLD TO READY to shake, then let go. Each hand is named under its dice, and the player behind sees YOUR TURN: REROLL TO SAVE.' },
        { shot: 'lock', title: 'Tap the dice you want to keep', body: 'Tap a die to lock it: it lifts up and shows a lock. Tap it again to unlock it.' },
        { shot: 'save', title: 'Hold to reroll', body: 'Hold HOLD TO REROLL: only the unlocked dice roll again. If your new hand wins, the roles swap and the other player sees YOUR TURN: REROLL TO SAVE.' },
        { shot: 'out', title: 'A failed save ends the duel', body: 'If the reroll does not beat the leader, the save failed and the app announces the winner. Tap PLAY AGAIN for a new duel.' },
      ],
      note: 'Playing on two phones? Choose Nearby multiplayer and pick an opponent in the same room for a one-on-one duel. You each roll on your own phone without pressing at the same time, and the saving rules are the same. Nearby phones connect over the local network. There is also Solo Mode, for practising rolls and locks on your own.',
    },
    faq: [
      ['Is Lucky the same as poker dice?', 'It uses the same idea, five dice making poker hands, with its own duel rules: no straights, 1s are high, and the player behind keeps rerolling to save until a save fails.'],
      ['What if both players roll the same hand?', 'If the first roll is a complete tie, both players roll again from scratch. During a save, matching the leader is not enough: a tie counts as a failed save.'],
      ['Do straights count?', 'No. In Lucky only matching faces count, so 2, 3, 4, 5, 6 is a High Card.'],
      ['Can I practise on my own?', 'Yes. Solo Mode in ChugChug lets you roll, lock and reroll by yourself to get a feel for the hands.'],
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'One more roll to save it',
      body: 'Download ChugChug for Lucky, Six-Out One-Pass, Perudo and more party games on your phone.',
    },
  },

  zh: {
    name: 'Lucky',
    summary: '两人各摇 5 颗骰子比牌型，落后的一方锁住想留的骰子，重摇其余的来救场。',
    meta: {
      title: 'Lucky 骰子扑克规则：锁骰、重摇、救场 | 吨吨吨',
      description:
        'Lucky 骰子对决规则：两人各摇 5 颗骰子比扑克牌型，落后的一方锁住想留的骰子、重摇其余的来救场，救场成功就换对方。附牌型大小、各种救场的概率，以及用吨吨吨共用一部手机或每人一部对战的方法。',
      ogDescription: 'Lucky 骰子扑克规则：比牌型，锁好骰子，重摇救场。',
    },
    h1: 'Lucky 规则：两人骰子扑克对决',
    lead:
      'Lucky 是一个两人对战的骰子扑克游戏。双方各摇 5 颗骰子比牌型，落后的一方锁住想留的骰子、重摇其余的来救场：赢过对方就互换角色，没赢就出局。',
    hook: '摇输了？锁好骰子，重摇救场。',
    facts: [
      ['人数', '2 人'],
      ['道具', '每人 5 颗骰子，或共用一部手机（也可以每人一部联机）'],
      ['一局', '约 2 分钟'],
      ['牌型', '扑克牌型，没有顺子；1 点最大'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分钟看懂基本规则',
        blocks: [
          {
            ol: [
              '双方各摇 5 颗骰子，比扑克牌型（大小见下文）。第一把就打平的话，重摇。',
              '牌型小的一方落后，要“救场”：锁住想留的骰子，其余的重摇一次。',
              '重摇后比对方大，就是救场成功，攻守互换，轮到对方救场。双方就这样来回救场。',
              '重摇后没比对方大，就是救场失败，对方赢下这一局。打平也算失败。',
            ],
          },
          {
            example:
              '举个例子：红方摇出 2、4、3、6、6（一对 6），蓝方摇出 4、2、4、4、1（三条 4），红方落后。红方锁住两个 6，重摇另外三颗，摇出 6、3、5，凑成三条 6，比三条 4 大，救场成功，轮到蓝方救场。蓝方锁住三个 4，重摇两颗，摇出 6 和 4，变成四条 4，又救了回来。红方再锁一个 6，重摇两颗，只摇出 2 和 1，还是三条 6，救场失败，蓝方获胜。',
            shot: 'save',
          },
        ],
      },
      {
        id: 'hands',
        title: '牌型大小',
        blocks: [
          { p: '5 颗骰子组成一手扑克牌型。从大到小依次是（括号里是随手摇 5 颗时出现的概率）：' },
          {
            ul: [
              '五条：5 颗点数全部相同（约 0.1%）。',
              '四条（约 2%）。',
              '葫芦：三颗相同加一对（约 4%）。',
              '三条（约 15%）。',
              '两对（约 23%）。',
              '一对（约 46%）。',
              '散牌：没有任何相同点数（约 9%）。',
            ],
          },
          { p: '没有顺子。点数大小是 1（Ace）最大，然后 6、5、4、3、2。牌型相同时，先比组成牌型的点数（葫芦先比三条那组，两对先比大的那对），再从大到小比剩下的骰子。' },
          {
            example:
              '举个例子：双方都是一对 2。红方剩下的骰子是 1、6、4，蓝方是 1、5、3。两边都有一个 A，再比下一颗：6 比 5 大，红方领先，蓝方要救场。',
          },
        ],
      },
      {
        id: 'saving',
        title: '落后时该锁哪些骰子',
        blocks: [
          {
            ul: [
              '手上有一对：锁住这对，重摇三颗。约 44% 的机会摇成三条或更好，约 72% 至少是两对。',
              '手上有三条：锁住三条，重摇两颗。约 44% 的机会变成葫芦或更好，约 31% 变成四条或更好。',
              '手上有两对：锁住四颗，重摇一颗，有三分之一的机会凑成葫芦。',
              '只要赢过对方就行，赢多少都一样。对方是一对 5，你有一对 6 或一对 A 就够了，锁之前先看清目标。',
            ],
          },
        ],
      },
      {
        id: 'vs-dice-poker',
        title: '和其他骰子扑克有什么不同',
        blocks: [
          {
            ul: [
              '没有顺子：只看相同的点数。',
              '1 点当 A，是最大的点数，不是最小的。',
              '只有落后的一方重摇，每回合一次，双方来回救场，直到有人失败。很多骰子扑克则是每人最多摇三次，最后比一次牌。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用吨吨吨玩 Lucky：共用一部手机，或每人一部联机',
      intro:
        '吨吨吨负责摇骰、显示牌型，还会提示轮到谁救场。对战有两种方式：“1v1 对战”是两人共用一部 iPhone 或 iPad，平放在中间，屏幕上半边是红方，下半边是蓝方；“附近联机”是每人用自己的手机。下面的截图来自 1v1 对战。两种方式都不需要互联网，也不用注册。',
      steps: [
        { shot: 'compare', title: '选“1v1 对战”，两人一起摇', body: '在首页点“Lucky”，选“1v1 对战”。两人同时按住“按住准备”摇骰，然后松开。每组骰子下方会显示牌型，落后的一方会看到“你的回合：重摇救场”。' },
        { shot: 'lock', title: '点击要留下的骰子', body: '点一下骰子就锁定：骰子会抬起，带上锁的标记。再点一次可以解锁。' },
        { shot: 'save', title: '按住重摇', body: '按住“按住重摇”，只有没锁的骰子会重新摇。新牌型赢了，双方角色互换，对方会看到“你的回合：重摇救场”。' },
        { shot: 'out', title: '救场失败，对决结束', body: '重摇后没赢过对方，就是救场失败，屏幕会宣布获胜的一方。点“再来一局”开始新的对决。' },
      ],
      note: '想每人用自己的手机？选“附近联机”，在同一个房间里选一位对手开始 1v1。各自在自己的手机上摇，不用同时按，救场规则完全一样。附近的手机通过本地网络连接。另外还有“单人模式”，可以一个人练习掷骰和锁骰，熟悉牌型。',
    },
    faq: [
      ['Lucky 和一般的骰子扑克一样吗？', '思路一样，都是用 5 颗骰子组成扑克牌型，但 Lucky 有自己的对决规则：没有顺子，1 点最大，落后的一方不断重摇救场，直到有人失败。'],
      ['双方牌型一样大怎么办？', '第一次摇就完全打平，双方全部重摇。救场时和对方打平不算赢，算救场失败。'],
      ['顺子算牌型吗？', '不算。Lucky 只看相同的点数，2、3、4、5、6 只是散牌。'],
      ['可以一个人练习吗？', '可以。吨吨吨的“单人模式”可以一个人摇骰、锁骰、重摇，熟悉各种牌型。'],
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '输了也能救回来',
      body: '下载吨吨吨，Lucky、六一、大话骰等聚会游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: 'Lucky',
    summary: '兩人各搖 5 顆骰子比牌型，落後的一方鎖住想留的骰子，重搖其餘的來救場。',
    meta: {
      title: 'Lucky 骰子撲克規則：鎖骰、重搖、救場 | ChugChug',
      description:
        'Lucky 骰子對決規則：兩人各搖 5 顆骰子比撲克牌型，落後的一方鎖住想留的骰子、重搖其餘的來救場，救場成功就換對方。附牌型大小、各種救場的機率，以及用 ChugChug 共用一支手機或每人一支對戰的方法。',
      ogDescription: 'Lucky 骰子撲克規則：比牌型，鎖好骰子，重搖救場。',
    },
    h1: 'Lucky 規則：兩人骰子撲克對決',
    lead:
      'Lucky 是一個兩人對戰的骰子撲克遊戲。雙方各搖 5 顆骰子比牌型，落後的一方鎖住想留的骰子、重搖其餘的來救場：贏過對方就互換角色，沒贏就出局。',
    hook: '搖輸了？鎖好骰子，重搖救場。',
    facts: [
      ['人數', '2 人'],
      ['道具', '每人 5 顆骰子，或共用一支手機（也可以每人一支連線）'],
      ['一局', '約 2 分鐘'],
      ['牌型', '撲克牌型，沒有順子；1 點最大'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分鐘看懂基本規則',
        blocks: [
          {
            ol: [
              '雙方各搖 5 顆骰子，比撲克牌型（大小見下文）。第一把就平手的話，重搖。',
              '牌型小的一方落後，要「救場」：鎖住想留的骰子，其餘的重搖一次。',
              '重搖後比對方大，就是救場成功，攻守互換，輪到對方救場。雙方就這樣來回救場。',
              '重搖後沒比對方大，就是救場失敗，對方贏下這一局。平手也算失敗。',
            ],
          },
          {
            example:
              '舉個例子：紅方搖出 4、2、5、5、4（兩對，5 和 4），藍方搖出 4、6、3、6、1（一對 6），藍方落後。藍方鎖住兩個 6，重搖另外三顆，搖出 6、3、1，湊成三條 6，贏過兩對，救場成功，換紅方救場。紅方鎖住 4、5、5、4，只重搖一顆，搖出 2，還是兩對，救場失敗，藍方獲勝。',
            shot: 'save',
          },
        ],
      },
      {
        id: 'hands',
        title: '牌型大小',
        blocks: [
          { p: '5 顆骰子組成一手撲克牌型。從大到小依次是（括號裡是隨手搖 5 顆時出現的機率）：' },
          {
            ul: [
              '五條：5 顆點數全部相同（約 0.1%）。',
              '四條（約 2%）。',
              '葫蘆：三顆相同加一對（約 4%）。',
              '三條（約 15%）。',
              '兩對（約 23%）。',
              '一對（約 46%）。',
              '散牌：沒有任何相同點數（約 9%）。',
            ],
          },
          { p: '沒有順子。點數大小是 1（Ace）最大，然後 6、5、4、3、2。牌型相同時，先比組成牌型的點數（葫蘆先比三條那組，兩對先比大的那對），再從大到小比剩下的骰子。' },
          {
            example:
              '舉個例子：紅方是兩對（5 和 4），藍方是一對 6。6 雖然比 5 大，但先比的是牌型，兩對比一對高，所以藍方落後，要救場。',
            shot: 'compare',
          },
        ],
      },
      {
        id: 'saving',
        title: '落後時該鎖哪些骰子',
        blocks: [
          {
            ul: [
              '手上有一對：鎖住這對，重搖三顆。約 44% 的機會搖成三條或更好，約 72% 至少是兩對。',
              '手上有三條：鎖住三條，重搖兩顆。約 44% 的機會變成葫蘆或更好，約 31% 變成四條或更好。',
              '手上有兩對：鎖住四顆，重搖一顆，有三分之一的機會湊成葫蘆。',
              '只要贏過對方就行，贏多少都一樣。對方是一對 5，你有一對 6 或一對 A 就夠了，鎖之前先看清目標。',
            ],
          },
        ],
      },
      {
        id: 'vs-dice-poker',
        title: '和其他骰子撲克有什麼不同',
        blocks: [
          {
            ul: [
              '沒有順子：只看相同的點數。',
              '1 點當 A，是最大的點數，不是最小的。',
              '只有落後的一方重搖，每回合一次，雙方來回救場，直到有人失敗。很多骰子撲克則是每人最多搖三次，最後比一次牌。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用 ChugChug 玩 Lucky：共用一支手機，或每人一支連線',
      intro:
        'ChugChug 負責搖骰、顯示牌型，還會提示輪到誰救場。對戰有兩種方式：「1v1 對戰」是兩人共用一支 iPhone 或 iPad，平放在中間，螢幕上半邊是紅方，下半邊是藍方；「附近連線」是每人用自己的手機。下面的截圖來自 1v1 對戰。兩種方式都不需要網際網路，也不用註冊。',
      steps: [
        { shot: 'compare', title: '選「1v1 對戰」，兩人一起搖', body: '在首頁點「Lucky」，選「1v1 對戰」。兩人同時按住「按住準備」搖骰，然後放開。每組骰子下方會顯示牌型，落後的一方會看到「你的回合：重搖救場」。' },
        { shot: 'lock', title: '點擊要留下的骰子', body: '點一下骰子就鎖定：骰子會抬起，帶上鎖的標記。再點一次可以解鎖。' },
        { shot: 'save', title: '按住重搖', body: '按住「按住重搖」，只有沒鎖的骰子會重新搖。新牌型贏了，雙方角色互換，對方會看到「你的回合：重搖救場」。' },
        { shot: 'out', title: '救場失敗，對決結束', body: '重搖後沒贏過對方，就是救場失敗，螢幕會宣布獲勝的一方。點「再來一局」開始新的對決。' },
      ],
      note: '想每人用自己的手機？選「附近連線」，在同一個房間裡選一位對手開始 1v1。各自在自己的手機上搖，不用同時按，救場規則完全一樣。附近的手機透過區域網路連線。另外還有「單人模式」，可以一個人練習擲骰和鎖骰，熟悉牌型。',
    },
    faq: [
      ['Lucky 和一般的骰子撲克一樣嗎？', '思路一樣，都是用 5 顆骰子組成撲克牌型，但 Lucky 有自己的對決規則：沒有順子，1 點最大，落後的一方不斷重搖救場，直到有人失敗。'],
      ['雙方牌型一樣大怎麼辦？', '第一次搖就完全平手，雙方全部重搖。救場時和對方平手不算贏，算救場失敗。'],
      ['順子算牌型嗎？', '不算。Lucky 只看相同的點數，2、3、4、5、6 只是散牌。'],
      ['可以一個人練習嗎？', '可以。ChugChug 的「單人模式」可以一個人搖骰、鎖骰、重搖，熟悉各種牌型。'],
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '輸了也能救回來',
      body: '下載 ChugChug，Lucky、六一、吹牛骰子等派對遊戲都在手機裡。',
    },
  },

  ja: {
    name: 'Lucky',
    summary: '5個のサイコロでポーカーの役を比べます。負けている側は残したい出目を固定して、残りを振り直します。',
    meta: {
      title: 'Lucky（ダイスポーカー対決）のルール：固定して振り直し、逆転する | ChugChug',
      description:
        '2人で遊ぶダイスポーカー対決Luckyのルールを解説。サイコロ5個で役を比べ、負けている側は残したい出目を固定して振り直し、逆転を狙います。役の強さ、逆転の確率、ChugChugで1台を2人で使う遊び方と1人1台の遊び方まで。',
      ogDescription: 'Luckyのルール：役を比べ、出目を固定して、振り直しで逆転。',
    },
    h1: 'Lucky（ダイスポーカー対決）のルールと遊び方',
    lead:
      'Luckyは、2人で遊ぶダイスポーカーの対決ゲームです。2人ともサイコロを5個振って、ポーカーの役を比べます。負けている側は残したい出目を固定して、残りを振り直し。相手を上回れば立場が逆転、届かなければ負けです。',
    hook: '負けた？ いい出目を固定して、振り直しで逆転。',
    facts: [
      ['人数', '2人'],
      ['道具', '1人にサイコロ5個、またはスマホ1台を2人で（1人1台でも）'],
      ['1ゲーム', '約2分'],
      ['役', 'ポーカーの役（ストレートなし）、1がいちばん強い'],
    ],
    sections: [
      {
        id: 'rules',
        title: '1分でわかるルール',
        blocks: [
          {
            ol: [
              '2人ともサイコロを5個振り、ポーカーの役を比べます（強さは下で解説）。最初の役がまったく同じなら、振り直します。',
              '役が弱いほうが負けていて、逆転に挑みます。残したい出目を固定して、残りを1回だけ振り直します。',
              '振り直した役が相手を上回れば逆転成功。立場が入れ替わり、今度は相手が逆転に挑みます。こうして交互に逆転を狙います。',
              '相手を上回れなければ逆転失敗で、相手の勝ちです。同じ強さでは足りません。引き分けは逆転失敗になります。',
            ],
          },
          {
            example:
              '例：赤は6、3、4、6、5で、6のワンペア。青は1、2、5、3、4で、何もそろわないハイカードです。逆転に挑むのは青。青はエースの1だけを固定して4個を振り直し、5、5、1、2が出ました。1と5のツーペアになり、赤のワンペアを上回ります。今度は赤が逆転する番。赤は6を2個固定して3個を振り直しましたが、出たのは3、5、4で、6のワンペアのまま。逆転できず、青の勝ちです。',
            shot: 'save',
          },
        ],
      },
      {
        id: 'hands',
        title: '役の強さ',
        blocks: [
          { p: 'サイコロ5個でポーカーの役を作ります。強い順に、5個を振ったときにその役が出る確率と合わせて紹介します。' },
          {
            ul: [
              'ファイブカード：5個すべて同じ目（約0.1%）。',
              'フォーカード（約2%）。',
              'フルハウス：同じ目が3個と、別の目のペア（約4%）。',
              'スリーカード（約15%）。',
              'ツーペア（約23%）。',
              'ワンペア（約46%）。',
              'ハイカード：何もそろわない（約9%）。',
            ],
          },
          { p: 'ストレートはありません。目の強さは1（エース）がいちばん上で、次に6、5、4、3、2です。役の種類が同じときは、そろった目（フルハウスなら3個の目、ツーペアなら強いほうのペア）を先に比べ、それでも同じなら残りの目を強い順に比べます。' },
          {
            example:
              '例：赤は6のワンペア、青は最強の目の1を含むハイカード。1はいちばん強い目ですが、役の種類が先に比べられるので、ペアにはかないません。赤がリードし、青が逆転に挑みます。',
            shot: 'compare',
          },
        ],
      },
      {
        id: 'saving',
        title: '負けているときに何を固定する？',
        blocks: [
          {
            ul: [
              'ペアを持っているなら：ペアを固定して3個を振り直します。約44%でスリーカード以上、約72%でツーペア以上になります。',
              'スリーカードなら：3個を固定して2個を振り直します。約44%でフルハウス以上、約31%でフォーカード以上になります。',
              'ツーペアなら：4個すべてを固定して1個を振り直します。フルハウスになる確率は3分の1です。',
              '相手をわずかでも上回れば十分です。相手が5のワンペアなら、6か1のペアで勝てます。固定する前に、どこまで届けばいいかを確認しましょう。',
            ],
          },
        ],
      },
      {
        id: 'vs-dice-poker',
        title: 'ほかのダイスポーカーとの違い',
        blocks: [
          {
            ul: [
              'ストレートなし：そろった目だけが役になります。',
              '1はエースで、いちばん弱い目ではなくいちばん強い目です。',
              '振り直せるのは負けている側だけで、1回の番に1回。逆転に失敗するまで交互に続きます。多くのダイスポーカーでは、全員が最大3回まで振って、最後に1度だけ役を比べます。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'ChugChugでLucky：1台を2人で、または1人1台',
      intro:
        'ChugChugがサイコロを振り、役の名前を表示し、どちらが逆転する番かも管理します。対戦のしかたは2つ。「1対1で対戦」では、iPhoneやiPad 1台を2人の間に平らに置き、画面の上半分が赤、下半分が青になります。「近くのマルチプレイ」では、それぞれが自分のスマホを使います。下の手順は「1対1で対戦」の画面です。どちらのモードもインターネットやアカウントは不要です。',
      steps: [
        { shot: 'compare', title: '「1対1で対戦」を選んで同時に振る', body: 'ホームでLuckyをタップし、「1対1で対戦」を選びます。2人とも「長押しで準備」を押してサイコロを振り、指を離します。役の名前がサイコロの下に表示され、負けている側には「あなたの番：振り直して逆転」と表示されます。' },
        { shot: 'lock', title: '残したい出目をタップ', body: 'サイコロをタップすると固定されます。持ち上がって鍵のマークが付き、もう一度タップすると解除されます。' },
        { shot: 'save', title: '長押しで振り直す', body: '「長押しで振り直す」を押すと、固定していないサイコロだけが振り直されます。新しい役が上回れば立場が逆転し、相手側に「あなたの番：振り直して逆転」と表示されます。' },
        { shot: 'out', title: '逆転失敗で決着', body: '振り直しても相手を上回れなければ逆転失敗。アプリが勝者を発表します。「もう一度」で新しい対戦を始めます。' },
      ],
      note: '2台で遊ぶなら「近くのマルチプレイ」を選び、同じルームにいる相手を選んで1対1で対戦します。それぞれが自分のスマホで振るので、同時に押す必要はなく、逆転のルールは同じです。近くの端末どうしはローカルネットワークでつながります。ひとりで出目の固定や振り直しを練習できる「ひとりで練習」もあります。',
    },
    faq: [
      ['Luckyはポーカーダイスと同じ？', 'サイコロ5個でポーカーの役を作るアイデアは同じですが、対決のルールは独自です。ストレートはなく、1がいちばん強く、負けている側が逆転に失敗するまで振り直しを続けます。'],
      ['2人の役がまったく同じだったら？', '最初の役が完全に同じなら、2人とも最初から振り直します。逆転のときは、相手と同じ強さでは足りず、引き分けは逆転失敗になります。'],
      ['ストレートは役になる？', 'いいえ。Luckyではそろった目だけが役になるので、2、3、4、5、6はハイカードです。'],
      ['ひとりで練習できる？', 'はい。ChugChugの「ひとりで練習」なら、ひとりで振って、固定して、振り直して、役の感覚をつかめます。'],
      ['ChugChugは無料？', 'はい。ChugChugはApp Storeから無料でダウンロードでき、広告もアカウント登録もありません。'],
    ],
    cta: {
      title: 'もう1回振って、逆転しよう',
      body: 'ChugChugをダウンロードして、Lucky、6抜き・1渡し、ライアーズダイスなどのパーティーゲームをスマホで。',
    },
  },
};
