// Card drinking games for the app's Playing Cards deck: 小姐牌 (Xiaojie Pai), its newer
// variant 大姐牌, and 猜大小 (Higher or Lower); the English and Japanese pages add Kings Cup.
// The zh page follows the Shenzhen card list on Chinese Wikipedia's 陪酒员 article; the
// zh-Hant page follows the majority Taiwan version. Examples match the cards drawn in
// each language's screenshots.

export default {
  published: '2026-12-13',
  updated: '2026-12-30',
  gameId: 'poker',
  alternateNames: ['Playing Cards', '扑克', '撲克', '小姐牌', '陪酒员', '陪酒員', '大姐牌', '猜大小', 'Kings Cup', 'Higher or Lower', 'トランプ', 'キングスカップ', 'ハイ&ロー'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' },
  heroShot: 'card',

  en: {
    name: 'Card Drinking Games',
    summary: 'In Kings Cup and Xiaojie Pai every card from A to K has a rule. Higher or Lower is the simple one.',
    meta: {
      title: 'Kings Cup, Xiaojie Pai & Higher or Lower Rules: Card Drinking Games | ChugChug',
      description:
        'Rules for three card drinking games that need one deck: Kings Cup card by card, Xiaojie Pai (小姐牌), the Chinese take on it, plus its newer variant Dajie Pai, and Higher or Lower. Play with a real deck or draw from ChugChug on your phone.',
      ogDescription: 'Kings Cup, Xiaojie Pai and Higher or Lower: what every card means, and how to play with one deck.',
    },
    h1: 'Card Drinking Games: Kings Cup, Xiaojie Pai and Higher or Lower',
    lead:
      'In Kings Cup and its Chinese cousin Xiaojie Pai (小姐牌), every rank from Ace to King has its own rule. Higher or Lower is even simpler: guess whether the next card beats the last one.',
    hook: 'No deck? Your phone is one.',
    facts: [
      ['Players', '2 or more; 4 to 8 is best for Kings Cup'],
      ['You need', 'One deck of cards, or one phone'],
      ['Length', 'Varies by game'],
      ['Jokers', 'Take them out'],
    ],
    sections: [
      {
        id: 'kings-cup',
        title: 'Kings Cup: what every card means',
        blocks: [
          { p: 'Kings Cup is also called King\'s Cup, Ring of Fire or Circle of Death. Spread the deck face down in a circle around an empty cup. Players take turns drawing a card and doing what its rank says. The most common version:' },
          {
            table: {
              head: ['Card', 'Rule'],
              rows: [
                ['Ace', 'Waterfall', 'the drawer starts drinking and everyone joins in. You can only stop once the person before you has stopped.'],
                ['2', 'You', 'pick someone to drink.'],
                ['3', 'Me', 'you drink.'],
                ['4', 'Floor', 'the last person to touch the floor drinks.'],
                ['5', 'Guys', 'all the guys drink.'],
                ['6', 'Chicks', 'all the girls drink.'],
                ['7', 'Heaven', 'the last person to raise a hand drinks.'],
                ['8', 'Mate', 'pick a mate. For the rest of the game, they drink whenever you do.'],
                ['9', 'Rhyme', 'say a word. Going around the circle, everyone says a word that rhymes. The first to repeat one or get stuck drinks.'],
                ['10', 'Categories', 'name a category. Going around, everyone names something in it. The first to repeat or get stuck drinks.'],
                ['Jack', 'Make a Rule', 'set a rule for the rest of the game, like drinking only with your left hand. Anyone who breaks it drinks.'],
                ['Queen', 'Questions', 'ask someone a question. They must answer with a question to someone else, and so on. The first to answer normally or hesitate drinks.'],
                ['King', 'King\'s Cup', 'each time one of the first three Kings appears, the player who drew it pours a little of their drink into the centre cup. Whoever draws the fourth King drinks what’s in the cup, and the game is over.'],
              ],
            },
          },
          {
            example:
              'Example: the fifth card of the night is the 10 of hearts, Categories. The drawer picks pizza toppings, and the circle goes round: pepperoni, mushrooms, olives, pineapple… The next player says mushrooms again, so they drink.',
            shot: 'card',
          },
          { p: 'Some groups add one more rule: whoever breaks the circle of cards while drawing has to drink. Keep the pours into the King\'s Cup small, because one person drinks all of it.' },
        ],
      },
      {
        id: 'xiaojie-pai',
        title: 'Xiaojie Pai: the Chinese take on Kings Cup',
        blocks: [
          { p: 'Xiaojie Pai (小姐牌) is the version played across China, Hong Kong and Taiwan, also called Peijiuyuan (陪酒员, "the drinking companion"). It takes its name from the 2: whoever draws it has to keep everyone company when they drink. Take the jokers out, shuffle, put the deck face down in the middle and draw in turn. Many cards start a party mini-game. This is the common Shenzhen version listed on Chinese Wikipedia:' },
          {
            table: {
              head: ['Card', 'Rule'],
              rows: [
                ['Ace', 'Pick', 'point at anyone to drink.'],
                ['2', 'the Companion', 'whenever someone has to drink, they can call on you to drink with them, until the next 2 turns up.'],
                ['3', 'the Three Parks game', 'name a kind of park, like a zoo. Going around, everyone names something you would find there. The first to repeat or get stuck drinks.'],
                ['4', 'Touch Your Nose', 'at any moment, touch your nose. Everyone has to copy you, and the last to notice drinks.'],
                ['5', 'Camera', 'at any moment, shout "camera!" Everyone freezes, and anyone who moves drinks.'],
                ['6', 'Willow Twist', 'say "one willow tree twists once". The next player says "two willow trees twist twice", and so on. The first to slip up drinks.'],
                ['7', 'Skip Seven', 'count up around the circle. Every number that ends in 7 or is a multiple of 7 is skipped with a clap. The first to say one drinks.'],
                ['8', 'Toilet Pass', 'you may leave for the bathroom once. Without this card, nobody goes.'],
                ['9', 'Drink', 'you drink.'],
                ['10', 'the Madman', 'nobody may talk to you, and you go around trying to start conversations. Whoever answers drinks, until the next 10.'],
                ['Jack', 'Left', 'the player on your left drinks.'],
                ['Queen', 'Right', 'the player on your right drinks.'],
                ['King', 'the King', 'the first King sets a rule for whoever draws the next one, like singing a line of a song. Each King after that follows the rule.'],
              ],
            },
          },
          { p: 'Taiwan\'s common version keeps the 4, 5, 6 and 8 in your hand to use later: the 4 becomes a pass that cancels one drink, the 6 is Touch Your Nose, 7 also counts numbers that contain a 7, and the King makes both of your neighbours drink.' },
        ],
      },
      {
        id: 'dajie-pai',
        title: 'Dajie Pai: the newer variant',
        blocks: [
          { p: 'Dajie Pai (大姐牌, "big sister cards") appeared in the 2020s, according to Chinese Wikipedia. It plays like Xiaojie Pai with five changes:' },
          {
            ul: [
              '2, Big Sister: you still drink along with whoever is punished, but you can also make anyone drink with you any way you like, such as arm in arm.',
              '4, Paper Strip: a strip of paper goes around the circle, and each player tears a piece off before passing it on. Whoever can\'t pass it any more drinks.',
              '7, Say Seven: count in turn. Say only multiples of 7 out loud. Clap for every other number.',
              '10, Medusa: whoever meets your eyes drinks.',
              'Jack and Queen swap sides: Jack is now the player on your right, Queen the one on your left.',
            ],
          },
        ],
      },
      {
        id: 'higher-or-lower',
        title: 'Higher or Lower: the simplest card game',
        blocks: [
          {
            ol: [
              'Turn the top card face up.',
              'The next player calls "higher" or "lower" for the next card, then turns it over.',
              'If you guess wrong, you drink. The next player compares their card with the one you just turned over.',
              'Ace is lowest and King is highest. If the two cards are the same rank, the call counts as wrong.',
            ],
          },
          {
            example:
              'Example: the 8 of hearts is up. The first player calls higher, and the 8 of spades comes out: a tie, so they drink. From the 8, lower brings the 5 of diamonds, and from the 5, higher brings the 6 of clubs. Both calls are right.',
            shot: 'history',
          },
          { p: 'Some groups play Ace high instead, or let a tie off without a drink.' },
        ],
      },
      {
        id: 'house-rules',
        title: 'Agree on house rules first',
        blocks: [
          {
            ul: [
              'Every group plays a slightly different version. Before the first draw, agree on what the Jack, Queen, King and 7 mean, and which way the circle goes.',
              'A "drink" can be a sip. Anyone not drinking alcohol can play with soda or water, or swap every drink for a truth or dare.',
              'Know your limits, and keep the King\'s Cup small.',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'Draw from ChugChug: the deck in your pocket',
      intro:
        'ChugChug\'s Playing Cards is a shuffled standard deck on your phone. It has no rules of its own, so it works for Kings Cup, Xiaojie Pai, Higher or Lower or your own house rules. Pass the phone around the circle. No internet or account needed.',
      steps: [
        { shot: 'draw', title: 'Tap the card to turn it over', body: 'Tap Playing Cards on the home screen. The deck sits face down; whoever\'s turn it is taps the card to reveal it.' },
        { shot: 'card', title: 'Play the card, then swipe it away', body: 'Do what the card says, then swipe it away in any direction and pass the phone on. Shuffle mixes the cards that are left; Reset brings the whole deck back. When the deck runs out, the app says No cards left. Tap Restart for a fresh deck.' },
        { shot: 'history', title: 'Settings: jokers, decks and drawn history', body: 'Tap the settings button at the top right. Turn off Include Jokers for these games, or add a second deck for a big group. Apply Changes shuffles a fresh deck. Drawn History lists every card so far, newest first: handy for Higher or Lower, or counting how many Kings are out.' },
      ],
      note: 'Rather have the rules printed on the cards? Try Chug Cards in ChugChug: every card it deals comes with its own penalty.',
    },
    faq: [
      ['What is the difference between Kings Cup and Xiaojie Pai?', 'Both give every rank its own rule. Kings Cup has the King\'s Cup in the middle and a Mate on the 8. Xiaojie Pai, played in China, Hong Kong and Taiwan, centres on the 2, a companion who drinks with whoever is punished, and adds party mini-games like Camera and the Madman.'],
      ['Do you use the jokers?', 'No. All three games use the 52 standard cards. In ChugChug, turn off Include Jokers in settings.'],
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'Forgot the cards? Not a problem',
      body: 'Download ChugChug for Playing Cards, Chug Cards, Truth or Dare and more party games on your phone.',
    },
  },

  zh: {
    name: '扑克喝酒游戏',
    summary: '小姐牌 A 到 K 每张牌对应一条规则，还有大姐牌和简单的猜大小。',
    meta: {
      title: '扑克喝酒游戏：小姐牌、大姐牌和猜大小规则 | 吨吨吨',
      description:
        '一副扑克就能玩的酒桌游戏：小姐牌（陪酒员）A 到 K 每张牌的意思和各地不同的规则，它的新变体大姐牌，以及最简单的猜大小。用一副扑克或吨吨吨的扑克就能开局。',
      ogDescription: '小姐牌 A 到 K 每张牌的玩法，还有大姐牌和猜大小。',
    },
    h1: '扑克喝酒游戏：小姐牌、大姐牌和猜大小怎么玩',
    lead:
      '扑克喝酒游戏里最流行的是小姐牌，也叫陪酒员：大家轮流抽牌，A 到 K 每张牌对应一条规则，抽到什么就做什么；大姐牌是它近几年流行的变体。人少、想简单点的话，可以玩猜大小。',
    hook: '没带扑克？手机就是一副牌。',
    facts: [
      ['人数', '2 人以上，小姐牌 4 到 8 人最合适'],
      ['道具', '一副扑克，或一部手机'],
      ['一局', '抽完一副牌为止'],
      ['大小王', '不用'],
    ],
    sections: [
      {
        id: 'rules',
        title: '小姐牌怎么玩',
        blocks: [
          {
            ol: [
              '去掉大小王，把 52 张牌洗匀，背面朝上放在桌子中间。',
              '大家围坐一圈，按顺序轮流抽一张牌，翻开给所有人看。',
              '按这张牌的规则执行，然后轮到下一个人抽。',
              '牌抽完，一局结束。',
            ],
          },
          {
            example:
              '举个例子：第一个人翻出黑桃 3，逛三园。他说“动物园”，大家就从他开始轮流说动物：老虎、熊猫、长颈鹿……第四个人又说了一次熊猫，重复了，他喝。',
            shot: 'card',
          },
        ],
      },
      {
        id: 'cards',
        title: '小姐牌 A 到 K：每张牌的意思',
        blocks: [
          { p: '各地玩法不太一样，下面是维基百科记载的深圳常见玩法：' },
          {
            table: {
              head: ['牌', '规则'],
              rows: [
                ['A', '指定', '指定任何一个人喝。'],
                ['2', '小姐', '抽到 2 的人成为“小姐”。之后每当有人受罚，“小姐”都要陪着喝，直到下一张 2 出现。'],
                ['3', '逛三园', '抽到 3 的人先选一个“园”，比如动物园，再从自己开始轮流说园里有什么。说错、重复或接不上就喝。想增加难度，可以选“岁寒三友园”。松、竹、梅说完，第四个人就没得说了。'],
                ['4', '摸鼻子', '抽到的人随时可以摸鼻子，大家发现后要跟着摸，最后一个摸的人喝。'],
                ['5', '照相机', '抽到的人随时可以喊“照相机”，全场定格不许动，动了的人喝。'],
                ['6', '扭一扭', '抽到的人说“一棵柳树扭一扭”，下一个人说“两棵柳树扭两扭”，依次往下接，说错的人喝。'],
                ['7', '逢 7 过', '轮流数数，遇到个位是 7 或 7 的倍数，不能说出来，要拍手或喊“过”，错的人喝。'],
                ['8', '厕所牌', '抽到的人可以去一次厕所，没有这张牌的人不能去。'],
                ['9', '自己喝', '抽到的人自己喝。'],
                ['10', '神经病', '抽到的人成为“神经病”，谁都不能跟他说话，他会到处找人搭话，接话的人喝，直到下一个人抽到 10。'],
                ['J', '左边喝', '抽到的人左边那位喝。'],
                ['Q', '右边喝', '抽到的人右边那位喝。'],
                ['K', '国王', '第一个抽到 K 的人定一条规则，比如“下一个抽到 K 的人唱一句歌”，之后抽到 K 的人照做。'],
              ],
            },
          },
        ],
      },
      {
        id: 'house-rules',
        title: '小姐牌各地不同的规则',
        blocks: [
          {
            ul: [
              'J 和 Q 哪边喝：深圳常见 J 左 Q 右，大姐牌反过来，台湾的玩法两种都有。',
              'K：有些人约定，抽到 K 就由左右两边的人一起喝。也可以玩国王杯。前 3 次抽到 K 时，抽牌的人都往桌子中间的杯子里倒一点酒。抽到第 4 张 K 的人喝掉杯里的酒。',
              '3 和 7：有些地方把 3 改成“拍三”，把逢 7 过里的 7 换成 3 就行。玩逢 7 过时，也有人约定，只要数字里有 7 就要跳过，比如 71。',
              '台湾常见版本里，4、5、6、8 是可以收起来留着用的牌：4 变成免死金牌，被罚时拿出来抵一次；6 是摸鼻子。',
            ],
          },
        ],
      },
      {
        id: 'dajie',
        title: '大姐牌：和小姐牌哪里不一样',
        blocks: [
          { p: '据维基百科记载，大姐牌是 2020 年代出现的变体，玩法和小姐牌基本一样，只改了下面几张：' },
          {
            ul: [
              '2 大姐：同样要陪被罚的人喝，但大姐还可以指定任何一个人、用任何方式陪自己喝，比如喝交杯酒。',
              '4 撕纸条：一张纸条轮流传，每人撕掉一截再传给下一个，撕到最后传不下去的人喝。',
              '7 逢 7 不过：轮流数数时，遇到 7 的倍数才念出声，其他数字都拍手或喊“过”，错的人喝。',
              '10 美杜莎：谁和抽到的人对上眼，谁喝。',
              'J 和 Q 换边：J 右边喝，Q 左边喝。',
            ],
          },
        ],
      },
      {
        id: 'higher-lower',
        title: '猜大小：最简单的扑克喝酒游戏',
        blocks: [
          {
            ol: [
              '翻开第一张牌。',
              '下一个人猜下一张牌比它大还是小，猜完翻开。',
              '猜错的人喝。不管对错，新翻开的牌就是下一个人要比的牌。',
              'A 最小，K 最大；点数一样算猜错。',
            ],
          },
          {
            example:
              '举个例子：第一张是黑桃 3，第二个人猜“大”，翻出梅花 4，猜对；第三个人从 4 猜“大”，翻出方块 3，猜错喝；下一个人从 3 猜“小”，翻出方块 A，A 最小，猜对；再下一个人从 A 猜“大”，翻出方块 K，又猜对了。',
            shot: 'history',
          },
          { p: '也有人把 A 当最大，或者点数一样不用喝。' },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用吨吨吨抽牌：手机就是一副扑克',
      intro:
        '吨吨吨的“扑克”是一副会自动洗牌的标准扑克，本身不带规则，小姐牌、大姐牌、猜大小或者你们自己的家规都能用。一部手机在桌上传着抽就行，不需要联网，也不用注册。',
      steps: [
        { shot: 'draw', title: '轮到谁，谁点一下翻牌', body: '在首页点“扑克”。牌堆背面朝上，轮到谁就点一下牌，把它翻开。' },
        { shot: 'card', title: '按规则执行，再把牌滑走', body: '按这张牌的规则执行，然后把牌往任意方向滑走，手机交给下一个人。“洗牌”会把剩下的牌重新洗一遍，“重置”会把整副牌收回来重新开始。牌抽完会显示“牌抽完啦”，点“重新开始”换一副新牌。' },
        { shot: 'history', title: '设置：大小王、牌组数和已抽记录', body: '点右上角的设置按钮。玩小姐牌记得关掉“加入大小王”；人多可以加到 2 副牌。点“应用修改”会按新设置洗好一副新牌。下面的“已抽记录”按顺序列出已经抽过的牌，最新的在最前面，猜大小时看上一张、数 K 出了几张都方便。' },
      ],
      note: '想要牌上直接写好惩罚？试试吨吨吨里的“Chug牌”：每抽一张，都自带一条惩罚。',
    },
    faq: [
      ['小姐牌要不要大小王？', '不要，只用 52 张标准牌。在吨吨吨里，到设置里关掉“加入大小王”就行。'],
      ['不喝酒能玩吗？', '可以。“喝”可以换成喝饮料，或者把每次罚酒换成一个真心话或大冒险。'],
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '没带扑克，照样开局',
      body: '下载吨吨吨，扑克、Chug牌、真心话大冒险等聚会游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: '撲克喝酒遊戲',
    summary: '小姐牌 A 到 K 每張牌對應一條規則，還有大姐牌和簡單的猜大小。',
    meta: {
      title: '撲克喝酒遊戲：小姐牌、大姐牌和猜大小規則 | ChugChug',
      description:
        '一副撲克牌就能玩的喝酒遊戲：小姐牌（陪酒員）A 到 K 每張牌的意思和各地不同的規則，它的新變體大姐牌，以及最簡單的猜大小。用一副撲克牌或 ChugChug 的撲克就能開局。',
      ogDescription: '小姐牌 A 到 K 每張牌的玩法，還有大姐牌和猜大小。',
    },
    h1: '撲克喝酒遊戲：小姐牌、大姐牌和猜大小怎麼玩',
    lead:
      '撲克牌喝酒遊戲裡最流行的是小姐牌，也叫陪酒員：大家輪流抽牌，A 到 K 每張牌對應一條規則，抽到什麼就做什麼；大姐牌是它近幾年流行的變體。人少、想簡單一點的話，可以玩猜大小。',
    hook: '沒帶撲克牌？手機就是一副牌。',
    facts: [
      ['人數', '2 人以上，小姐牌 4 到 8 人最適合'],
      ['道具', '一副撲克牌，或一支手機'],
      ['一局', '抽完一副牌為止'],
      ['鬼牌', '不用'],
    ],
    sections: [
      {
        id: 'rules',
        title: '小姐牌怎麼玩',
        blocks: [
          {
            ol: [
              '拿掉兩張鬼牌（大小王），把 52 張牌洗勻，背面朝上放在桌子中間。',
              '大家圍成一圈，依序輪流抽一張牌，翻開給所有人看。',
              '照這張牌的規則做，然後輪到下一個人抽。',
              '有些牌要「收著」：先收在自己面前，之後想用的時候再拿出來。',
              '牌抽完，一局結束。',
            ],
          },
          {
            example:
              '舉個例子：前四張依序是黑桃 9（自己喝）、紅心 6（摸鼻子，收著）、梅花 K（左右兩邊一起喝）、紅心 J（左邊喝）。第五個人翻到方塊 5，照相機，他先收起來，等大家聊開了突然喊「照相機」，最後一個停下來的人喝。',
            shot: 'card',
          },
        ],
      },
      {
        id: 'cards',
        title: '小姐牌 A 到 K：每張牌的意思',
        blocks: [
          { p: '各地玩法不太一樣，下面是台灣多數版本的玩法：' },
          {
            table: {
              head: ['牌', '規則'],
              rows: [
                ['A', '指定', '指定任何一個人喝。'],
                ['2', '陪酒員', '抽到的人成為陪酒員，之後誰被罰，都可以喊「陪酒員」叫他陪喝，直到下一張 2 出現換人。'],
                ['3', '逛三園', '出一個主題，例如「便利商店園」，從抽到的人開始輪流說出這一類東西，重複或卡住的人喝。'],
                ['4', '免死金牌（收著）', '被罰的時候拿出來，抵掉一次。'],
                ['5', '照相機（收著）', '任何時候喊「照相機」，全場定格，最後停下或還在動的人喝。'],
                ['6', '摸鼻子（收著）', '任何時候偷偷摸鼻子，看到的人要跟著摸，最後一個摸的人喝。'],
                ['7', '拍七', '從抽到的人開始輪流數數，遇到 7、7 的倍數或含 7 的數字要拍手、不能說出來，錯的人喝。'],
                ['8', '廁所牌（收著）', '有這張牌才能離席上廁所，也可以送給別人。'],
                ['9', '自己喝', '抽到的人自己喝。'],
                ['10', '神經病', '抽到的人成為神經病，會故意找人聊天，回話的人喝，直到下一張 10 出現。'],
                ['J', '左邊喝', '抽到的人左手邊那位喝。'],
                ['Q', '右邊喝', '抽到的人右手邊那位喝。'],
                ['K', '兩邊喝', '抽到的人左右兩邊一起喝。'],
              ],
            },
          },
        ],
      },
      {
        id: 'house-rules',
        title: '小姐牌各地不同的規則',
        blocks: [
          {
            ul: [
              'J 和 Q 哪邊喝：台灣的玩法兩種都有，大約各半；大姐牌固定是 J 右 Q 左。',
              'K：有些人玩國王杯。前 3 次抽到 K 時，抽牌的人都往桌子中間的杯子裡倒一點酒。抽到第 4 張 K 的人喝掉杯裡的酒。中國大陸常見的玩法是「國王」，由第一個抽到 K 的人訂一條規則，之後抽到 K 的人照做。',
              '3 有人玩「拍三」，規則和拍七一樣，只是換成 3。',
              '深圳常見的版本裡，4 是摸鼻子、6 是扭一扭，7 只算個位是 7 和 7 的倍數；10 神經病則是誰都不能跟他說話。',
            ],
          },
        ],
      },
      {
        id: 'dajie',
        title: '大姐牌：和小姐牌哪裡不一樣',
        blocks: [
          { p: '根據維基百科記載，大姐牌是 2020 年代出現的變體，玩法和小姐牌大致相同，只改了下面幾張：' },
          {
            ul: [
              '2 大姐：一樣要陪被罰的人喝，但大姐還可以指定任何一個人、用任何方式陪自己喝，例如喝交杯酒。',
              '4 撕紙條：一張紙條輪流傳，每人撕掉一截再傳給下一個，撕到最後傳不下去的人喝。',
              '7 逢 7 不過：輪流數數時，只有 7 的倍數要念出來，其他數字都拍手或喊「過」，錯的人喝。',
              '10 美杜莎：誰和抽到的人對到眼，誰喝。',
              'J 和 Q 換邊：J 右邊喝，Q 左邊喝。',
            ],
          },
        ],
      },
      {
        id: 'higher-lower',
        title: '猜大小：最簡單的撲克牌喝酒遊戲',
        blocks: [
          {
            ol: [
              '翻開第一張牌。',
              '下一個人猜下一張牌比它大還是小，猜完翻開。',
              '猜錯的人喝。不管對錯，新翻開的牌就是下一個人要比的牌。',
              'A 最小，K 最大；點數一樣算猜錯。',
            ],
          },
          {
            example:
              '舉個例子：第一張是黑桃 9，第二個人猜「大」，翻出紅心 6，猜錯喝；第三個人從 6 猜「大」，翻出梅花 K，猜對；下一個人從 K 猜「小」，翻出紅心 J，也猜對。',
            shot: 'history',
          },
          { p: '也有人把 A 當最大，或者點數一樣不用喝。' },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用 ChugChug 抽牌：手機就是一副撲克牌',
      intro:
        'ChugChug 的「撲克」是一副會自動洗牌的標準撲克牌，本身不帶規則，小姐牌、大姐牌、猜大小或你們自己的家規都能用。一支手機在桌上傳著抽就行，不需要連網，也不用註冊。',
      steps: [
        { shot: 'draw', title: '輪到誰，誰點一下翻牌', body: '在首頁點「撲克」。牌堆背面朝上，輪到誰就點一下牌，把它翻開。' },
        { shot: 'card', title: '照規則做，再把牌滑走', body: '照這張牌的規則做，然後把牌往任意方向滑走，手機交給下一個人。「洗牌」會把剩下的牌重新洗一遍，「重置」會把整副牌收回來重新開始。牌抽完會顯示「牌抽完啦」，點「重新開始」換一副新牌。' },
        { shot: 'history', title: '設定：大小王、牌組數和已抽記錄', body: '點右上角的設定按鈕。玩小姐牌記得關掉「加入大小王」；人多可以加到 2 副牌。點「套用修改」會照新設定洗好一副新牌。下面的「已抽記錄」依序列出已經抽過的牌，最新的在最前面，猜大小時看上一張、算 K 出了幾張都很方便。' },
      ],
      note: '想要牌上直接寫好懲罰？試試 ChugChug 裡的「Chug牌」：每抽一張，都附帶一條懲罰。',
    },
    faq: [
      ['小姐牌要不要鬼牌？', '不用。拿掉兩張鬼牌（大小王），剩下 52 張就能玩。在 ChugChug 裡，到設定關掉「加入大小王」就好。'],
      ['不喝酒能玩嗎？', '可以。「喝」可以換成喝飲料，或者把每次罰酒換成一個真心話或大冒險。'],
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '沒帶撲克牌，照樣開局',
      body: '下載 ChugChug，撲克、Chug牌、真心話大冒險等派對遊戲都在手機裡。',
    },
  },

  ja: {
    name: 'トランプの飲みゲーム',
    summary: 'キングスカップと小姐牌は、AからKまでカードごとにルールがあります。ハイ&ローはもっとシンプルです。',
    meta: {
      title: 'キングスカップのルール一覧：A〜Kのカードの意味 | ChugChug',
      description:
        'キングスカップのルールを、A〜Kのカードごとに表で一覧にしました。準備と遊び方、2人で遊ぶときの変え方も紹介。中国版の小姐牌（シャオジエパイ）と大姐牌、ハイ&ローのルールも載せています。',
      ogDescription: 'キングスカップのA〜K、カードごとの意味がひと目でわかる一覧表。2人で遊ぶ方法も。',
    },
    h1: 'キングスカップのルール一覧：A〜Kのカードの意味',
    titleAccent: 'キングスカップ',
    lead:
      'キングスカップは、引いたカードの数字で誰が飲むかが決まる、トランプの飲みゲームです。A〜Kの意味を表にまとめました。中国版の小姐牌（シャオジエパイ）と、ハイ&ローのルールも紹介します。',
    hook: 'トランプがない？ スマホがトランプになります。',
    facts: [
      ['人数', '2人以上、キングスカップは4〜8人がおすすめ'],
      ['道具', 'トランプ1組、またはスマホ1台'],
      ['時間', '遊び方によって異なります'],
      ['ジョーカー', '抜いておく'],
    ],
    sections: [
      {
        id: 'kings-cup',
        title: 'キングスカップのルール一覧：A〜Kの意味',
        blocks: [
          { p: '順番に1枚引き、出たカードのとおりにします。よく遊ばれるルールはこちら。' },
          {
            table: {
              head: ['カード', 'ルール'],
              rows: [
                ['A', 'ウォーターフォール', '引いた人が飲み始めると、全員が続いて飲みます。自分の前の人が飲むのをやめるまで、やめられません。'],
                ['2', 'あなた', '誰か1人を指名して飲ませます。'],
                ['3', 'わたし', '自分が飲みます。'],
                ['4', '床', '最後に床に触れた人が飲みます。'],
                ['5', '男性', '男性全員が飲みます。'],
                ['6', '女性', '女性全員が飲みます。'],
                ['7', '天国', '最後に手を挙げた人が飲みます。'],
                ['8', '相棒', '相棒を1人選びます。ゲームが終わるまで、自分が飲むたびに相棒も飲みます。'],
                ['9', 'ライム', '韻を踏む言葉を順番に言います。日本語なら、しりとりにすると遊びやすいです。同じ言葉を言うか、詰まった人が飲みます。'],
                ['10', 'カテゴリー', 'お題を1つ決め、当てはまるものを順番に言います。同じものを言うか、詰まった人が飲みます。'],
                ['J', 'ルール作り', 'ゲームが終わるまで続くルールを1つ決めます。破った人が飲みます。'],
                ['Q', '質問', '誰かに質問します。聞かれた人は、別の誰かへの質問で返します。ふつうに答えるか、言葉に詰まった人が飲みます。'],
                ['K', 'キングスカップ', '1〜3枚目のKを引いた人は、自分の飲み物を少しだけ真ん中のコップに注ぎます。4枚目のKを引いた人がそれを飲んで、ゲーム終了です。'],
              ],
            },
          },
          {
            example:
              '例：最初に引かれたカードはダイヤのJ、ルール作り。引いた人は「グラスは左手でしか持てない」と決めました。数分後、話に夢中になって右手でグラスを持った人が飲みます。',
            shot: 'card',
          },
        ],
      },
      {
        id: 'kings-cup-setup',
        title: 'キングスカップの準備と遊び方',
        blocks: [
          {
            ol: [
              'ジョーカーを抜いてよく混ぜ、空のコップを真ん中に置きます。',
              'コップのまわりに、トランプを裏向きで輪になるように並べます。',
              '順番に1枚引き、上の表のとおりにします。',
              '4枚目のKが出たらゲーム終了です。',
            ],
          },
          { p: '英語圏の定番の飲みゲームで、リング・オブ・ファイアやサークル・オブ・デスとも呼ばれます。カードを引くときに輪を途切れさせた人が飲む、というルールを足すグループもあります。真ん中のコップは最後の1人がまるごと飲むので、注ぐ量は少なめに。' },
        ],
      },
      {
        id: 'kings-cup-two-players',
        title: 'キングスカップは2人でも遊べる？',
        blocks: [
          { p: 'はい、2人でも遊べます。ほとんどのカードは表のままで大丈夫ですが、次の2つは変えるのがおすすめです。' },
          {
            ul: [
              '5と6：「男性」「女性」の代わりに、5は引いた人、6は相手が飲みます。',
              '8：相棒は必ず相手になるので、「次の8が出るまで」と区切ります。',
            ],
          },
          { p: '2人だと飲む回数が増えるので、ひと口は少なめに。もっと手軽に遊ぶなら、下のハイ&ローも2人向きです。' },
        ],
      },
      {
        id: 'xiaojie-pai',
        title: '小姐牌：中国版キングスカップ',
        blocks: [
          { p: '小姐牌（シャオジエパイ）は、中国本土、香港、台湾で遊ばれているアレンジで、陪酒员（誰かが飲むときに一緒に飲む役）とも呼ばれます。名前の由来は2のカード。引いた人は、誰かが飲むたびに付き合って飲む役になります。ジョーカーを抜いてよく混ぜ、山札を裏向きで真ん中に置いて、順番に引きます。多くのカードがちょっとしたミニゲームの合図です。中国語版ウィキペディアにも載っている、深圳でよく遊ばれるルールがこちら。' },
          {
            table: {
              head: ['カード', 'ルール'],
              rows: [
                ['A', '指名', '好きな人を指して飲ませます。'],
                ['2', '一緒に飲む係', '誰かが罰ゲームで飲むとき、呼ばれたら一緒に飲みます。次の2が出るまで続きます。'],
                ['3', '三つの園', '動物園のような「○○園」を1つ挙げ、順番にそこにありそうなものを言っていきます。同じものを言うか、詰まった人が飲みます。'],
                ['4', '鼻タッチ', '好きなタイミングで自分の鼻を触ります。全員がまねをし、最後に気づいた人が飲みます。'],
                ['5', 'カメラ', '好きなタイミングで「カメラ！」と叫びます。全員がその場で静止し、動いた人が飲みます。'],
                ['6', '柳の木', '「柳が1本、1回くねっ」と言ったら、次の人は「柳が2本、2回くねっ」と続けます。最初に間違えた人が飲みます。'],
                ['7', '7とばし', '輪の順に数を数えていき、一の位が7の数と7の倍数は言わずに手をたたきます。うっかり言ってしまった人が飲みます。'],
                ['8', 'トイレ券', '1回だけトイレに立てます。このカードがないと、誰もトイレに行けません。'],
                ['9', '飲む', '自分が飲みます。'],
                ['10', '変人', '誰もあなたに話しかけてはいけません。あなたはみんなに話しかけ、うっかり返事をした人が飲みます。次の10が出るまで続きます。'],
                ['J', '左', '左隣の人が飲みます。'],
                ['Q', '右', '右隣の人が飲みます。'],
                ['K', '王様', '最初のKを引いた人は、次のKを引いた人へのルールを決めます（歌を1フレーズ歌う、など）。それ以降のKを引いた人は、そのルールに従います。'],
              ],
            },
          },
          { p: '台湾でよく遊ばれるルールでは、4、5、6、8は手元にとっておき、あとで使えます。4は飲むのを1回免除できるパス、6は鼻タッチ、7は7のつく数も対象になり、Kを引くと両隣の2人が飲みます。' },
        ],
      },
      {
        id: 'dajie-pai',
        title: '大姐牌：新しいアレンジ',
        blocks: [
          { p: '中国語版ウィキペディアによると、大姐牌（「お姉さんカード」）は2020年代に生まれた遊び方です。小姐牌とほぼ同じで、変わるのは次の5つです。' },
          {
            ul: [
              '2、お姉さん：罰を受ける人と一緒に飲むのは同じですが、腕を組んで飲むなど、好きな飲み方で誰かを付き合わせることもできます。',
              '4、紙切れ：細長い紙を輪の順に回し、それぞれ少しちぎってから次へ渡します。渡せなくなった人が飲みます。',
              '7、7を言う：順番に数を数え、7の倍数だけを声に出し、それ以外の数は手をたたきます。',
              '10、メデューサ：あなたと目が合った人が飲みます。',
              'JとQの左右が入れ替わります。Jが右隣、Qが左隣です。',
            ],
          },
        ],
      },
      {
        id: 'higher-or-lower',
        title: 'ハイ&ロー：いちばんシンプルなトランプゲーム',
        blocks: [
          {
            ol: [
              '山札のいちばん上のカードを表にします。',
              '次の人は、次のカードが「ハイ」（大きい）か「ロー」（小さい）かを宣言してからめくります。',
              '外れたら飲みます。当たっても外れても、めくったカードが次の人の基準になります。',
              'Aがいちばん小さく、Kがいちばん大きい数です。同じ数が出たら、外れとして扱います。',
            ],
          },
          {
            example:
              '例：最初のカードはダイヤのJ。次の人が「ロー」と言うとダイヤの10が出て、正解。10から「ハイ」でハートのQ、これも正解。Qから「ハイ」と言った人がめくるとハートのA。Aはいちばん小さいので外れで、その人が飲みます。',
            shot: 'history',
          },
          { p: 'Aをいちばん大きい数にしたり、同じ数なら飲まなくてよいことにしたりするグループもあります。' },
        ],
      },
      {
        id: 'house-rules',
        title: '先にハウスルールを決めておく',
        blocks: [
          {
            ul: [
              'グループごとにルールは少しずつ違います。最初に引く前に、J、Q、K、7の意味と、どちら回りにするかを決めておきましょう。',
              '「飲む」はひと口でかまいません。お酒を飲まない人はジュースや水で参加するか、飲む代わりに真実か挑戦かのお題にしてもOKです。',
              'お酒は20歳になってから。自分の限度を守り、キングスカップは少なめに。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'ChugChugで引く：ポケットの中のトランプ',
      intro:
        'ChugChugのトランプは、スマホの中にあるシャッフル済みの普通のトランプです。決まったルールはないので、キングスカップにも小姐牌にもハイ&ローにも、自分たちのハウスルールにも使えます。輪の順にスマホを回しましょう。インターネットもアカウントも不要です。',
      steps: [
        { shot: 'draw', title: 'カードをタップして表にする', body: 'ホームでトランプをタップします。カードは裏向きで置かれているので、自分の番の人がタップしてめくります。' },
        { shot: 'card', title: 'カードのとおりにして、スワイプ', body: 'カードに決められたことをしたら、好きな方向にスワイプして次の人にスマホを渡します。「シャッフル」で残りのカードを混ぜ、「リセット」ですべてのカードを戻します。山札がなくなると「カードがなくなりました。」と表示されるので、「やり直す」で新しい山札に。' },
        { shot: 'history', title: '設定：ジョーカー、組数、引いたカード', body: '右上の設定ボタンをタップします。これらのゲームでは「ジョーカーを入れる」をオフに。大人数なら組数を増やせます。「変更を適用」で新しい山札がシャッフルされます。「引いたカード」には、これまでのカードが新しい順に並ぶので、ハイ&ローや、Kが何枚出たかを数えるのに便利です。' },
      ],
      note: 'カードにルールが書いてあるほうがいい？ ChugChugの「Chugカード」なら、引くカードの1枚1枚に罰ゲームが書かれています。',
    },
    faq: [
      ['キングスカップと小姐牌の違いは？', 'どちらもカードの数字ごとにルールがあります。キングスカップは真ん中のコップと、8の相棒が特徴。中国本土、香港、台湾で遊ばれる小姐牌は、2の「一緒に飲む係」が中心で、カメラや変人などのミニゲームが加わります。'],
      ['ジョーカーは使う？', '使いません。3つとも普通の52枚で遊びます。ChugChugでは、設定で「ジョーカーを入れる」をオフにしてください。'],
      ['ChugChugは無料？', 'はい。ChugChugはApp Storeから無料でダウンロードでき、広告もアカウント登録もありません。'],
    ],
    cta: {
      title: 'トランプを忘れても大丈夫',
      body: 'ChugChugをダウンロードして、トランプ、Chugカード、真実か挑戦かなどのパーティーゲームをスマホで。',
    },
  },
};
