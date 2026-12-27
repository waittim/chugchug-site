// Truth or Dare / 真心话大冒险 / 真心話大冒險 / 真実か挑戦か. A landscape game: the app turns its UI
// sideways, so the screenshots are rotated upright to 1041×480 (see `landscape`).
// They were captured from the normal UI at the Party level.

export default {
  published: '2026-12-13',
  updated: '2026-12-26',
  gameId: 'truth',
  alternateNames: ['Truth or Dare', 'T or D', '真心话大冒险', '真心話大冒險', '真実か挑戦か'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' },
  heroShot: 'dare',
  landscape: true,

  en: {
    name: 'Truth or Dare',
    summary: 'On your turn, answer a question honestly or do a dare on the spot.',
    meta: {
      title: 'Truth or Dare Rules: How to Play, Plus Ground Rules | ChugChug',
      description:
        'How to play Truth or Dare: taking turns, skipping with a forfeit, choosing a level that fits your group, ground rules and variants, plus over 2,000 ready-made questions and dares in the ChugChug iPhone app.',
      ogDescription: 'Truth or Dare rules and ground rules, plus over 2,000 questions and dares on your phone.',
    },
    h1: 'Truth or Dare Rules: How to Play',
    lead:
      'Truth or Dare is the classic party game. On your turn, choose Truth and answer a question honestly, or choose Dare and do a challenge on the spot.',
    hook: 'Out of ideas? Over 2,000 questions and dares on your phone.',
    facts: [
      ['Players', '2 or more'],
      ['You need', 'Questions and dares, or one phone'],
      ['Game', 'As long as you like'],
      ['Also called', 'T or D, 真心话大冒险'],
    ],
    sections: [
      {
        id: 'rules',
        title: 'The rules in one minute',
        blocks: [
          {
            ol: [
              'Sit in a circle and decide who goes first.',
              'On your turn, choose Truth or Dare. Can\'t decide? Leave it to chance: flip a coin, or tap Spin in the middle of the ChugChug screen.',
              'Truth: answer the question honestly. Dare: do the challenge right away.',
              'If you want to skip a question or a dare, take the forfeit your group agreed on before the game.',
              'Then it\'s the next player\'s turn, going round the circle.',
            ],
          },
          {
            example:
              'Example: Sam can\'t decide, taps Spin, and lands on Dare: "Act out being a mime trapped inside an invisible elevator that is slowly shrinking." Thirty seconds of miming later, the table agrees it counts, and the turn passes on. Had the spin landed on Truth, it might have been "Have you ever been friend-zoned?"',
            shot: 'dare',
          },
        ],
      },
      {
        id: 'levels',
        title: 'Pick a level that fits the room',
        blocks: [
          { p: 'Choose a level everyone feels comfortable with before you start.' },
          {
            ul: [
              'Soft: easy, getting-to-know-you questions and harmless dares. Good for new friends and mixed groups.',
              'Party: goofy dares with some light physical contact. Good for friends who know each other well.',
              'Hot: private questions and bold challenges. Choose this level only if everyone is an adult, knows the others well and wants to play.',
            ],
          },
          { p: 'These are the three levels in ChugChug, each with its own questions and dares.' },
        ],
      },
      {
        id: 'ground-rules',
        title: 'Ground rules',
        blocks: [
          { p: 'Agree on these before the first turn:' },
          {
            ul: [
              'A forfeit for skipping, so passing on a question is never a big deal.',
              'Anyone pulled into someone else\'s dare joins voluntarily.',
              'Ask before taking photos, posting anything or sharing private content.',
              'No dares that are dangerous, illegal or cost someone money.',
              'What is said during Truth stays in the room.',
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
              'Double dare: refuse a dare and you face a harder one instead.',
              'Truth only: for quieter groups, skip the dares and talk.',
              'Group dare: everyone does the dare together, so nobody is on the spot alone.',
              'Next pick: whoever just played chooses who goes next, instead of going round the circle.',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: 'Tips for better questions and dares',
        blocks: [
          {
            ul: [
              'Want a story? Try asking “What happened the last time you were late?” You’ll learn more than you would by asking “Have you ever been late?”',
              'Good dares can be done right there, in under a minute, with no props.',
              'Match the room: what\'s funny among old friends can be awkward at a work party.',
              'Keep turns moving. A long silence kills the game faster than a skipped question.',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'Play Truth or Dare in ChugChug: over 2,000 questions and dares',
      intro:
        'ChugChug is a deck of questions and dares on one iPhone or iPad. Choose a level, turn the phone sideways, and pass it around or put it in the middle of the table. No internet or account needed.',
      steps: [
        { shot: 'pick', title: 'Choose Truth, Dare or Spin', body: 'Tap Truth or Dare on the home screen and choose a level: Soft, Party or Hot. On your turn, tap Truth or Dare, or tap Spin in the middle to let fate decide.' },
        { shot: 'truth', title: 'Answer the question', body: 'The question fills the screen so everyone can read it. Answer honestly, then tap Done and hand over to the next player.' },
        { shot: 'dare', title: 'Or do the dare', body: 'Dares are quick challenges you can do on the spot. If you would rather not, take your group\'s forfeit, then tap Done.' },
      ],
      note: 'The rules screen in the app keeps the ground rules in view: skip with an agreed forfeit, partners join voluntarily, and ask before taking photos or sharing private content. To change the level, close the game and pick another.',
    },
    faq: [
      ['How many players do you need?', 'Two or more. With two it is a conversation game; with five to ten it is a party.'],
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'Next round, let the phone ask',
      body: 'Download ChugChug for Truth or Dare, Undercover, Perudo and more party games on your phone.',
    },
  },

  zh: {
    name: '真心话大冒险',
    summary: '轮到你时，选真心话就老实回答，选大冒险就当场完成挑战。',
    meta: {
      title: '真心话大冒险规则详解：怎么玩、怎么定尺度 | 吨吨吨',
      description:
        '真心话大冒险完整玩法：轮到谁就选真心话或大冒险，不想做就接受替代惩罚。附三种尺度怎么选、开局约定、常见玩法和出题技巧，以及吨吨吨 App 里 2000 多道真心话和大冒险题目。',
      ogDescription: '真心话大冒险规则和开局约定，以及手机里 2000 多道题目。',
    },
    h1: '真心话大冒险规则：怎么玩、怎么定尺度',
    lead:
      '真心话大冒险是最经典的聚会游戏：轮到你时，选真心话就老实回答一个问题，选大冒险就当场完成一个挑战。',
    hook: '想不出题？手机里有 2000 多道真心话和大冒险。',
    facts: [
      ['人数', '2 人以上'],
      ['道具', '一堆题目，或一部手机'],
      ['一局', '想玩多久玩多久'],
      ['别名', '真心话、大冒险、Truth or Dare'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分钟看懂基本规则',
        blocks: [
          {
            ol: [
              '大家围坐一圈，定好谁先来。',
              '轮到你时，选真心话或大冒险。拿不定主意就交给命运：抛硬币，或者点吨吨吨屏幕中间的“命运”。',
              '真心话：老实回答问题。大冒险：马上完成挑战。',
              '不想回答问题或接受挑战时，可以跳过，改为接受事先约好的惩罚。',
              '然后轮到下一个人，按顺序转一圈。',
            ],
          },
          {
            example:
              '举个例子：轮到小林，他拿不定主意，点了“命运”，转到大冒险，抽到“让大家给你一个电影片名，你演出它的结尾。”大家说《泰坦尼克号》，小林当场演了一段漂在木板上的告别，全场通过，轮到下一个人。如果转到的是真心话，可能就是“什么样的社交媒体行为会让你立刻降低好感？”',
            shot: 'dare',
          },
        ],
      },
      {
        id: 'levels',
        title: '选一个合适的尺度',
        blocks: [
          { p: '开局前，先聊聊哪些话题和挑战大家都能接受。' },
          {
            ul: [
              '走心局：轻松破冰的问题和无伤大雅的挑战，适合刚认识的朋友。',
              '派对局：稍微有点搞怪和身体接触，适合彼此熟悉的朋友。',
              '热辣局：更私密的问题和更大胆的挑战，只适合关系很近、都同意参加的成年人。',
            ],
          },
          { p: '这是吨吨吨里的三个等级，每个等级都有自己的真心话和大冒险题目。' },
        ],
      },
      {
        id: 'ground-rules',
        title: '开局约定',
        blocks: [
          { p: '第一轮开始前，先说好这几条：' },
          {
            ul: [
              '先说好跳过时要做什么，比如讲个笑话。无论抽到真心话还是大冒险，都可以跳过。',
              '大冒险需要别人配合时，对方自愿参加。',
              '拍照、发朋友圈、分享私人内容前，先征得同意。',
              '不做危险、违法或者让人破费的挑战。',
              '真心话里说的事，出了这个门就不再提。',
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
              '加倍大冒险：拒绝一个大冒险，就要换一个更难的。',
              '只玩真心话：人少、气氛安静时，跳过大冒险，专心聊天。',
              '集体大冒险：全桌一起做同一个挑战，谁也不用一个人尴尬。',
              '指定下一位：做完的人指定下一个是谁，而不是按顺序轮。',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: '出题技巧',
        blocks: [
          {
            ul: [
              '想听故事，可以把“你有没有迟到过？”换成“你迟到最久的那次，发生了什么？”',
              '好的大冒险当场就能做，一分钟内完成，不需要道具。',
              '看场合出题：老朋友之间好笑的事，放在公司聚餐可能就很尴尬。',
              '节奏要快。冷场比跳过一道题更伤气氛。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用吨吨吨玩真心话大冒险：2000 多道题，随抽随玩',
      intro:
        '选好等级，把 iPhone 或 iPad 横过来，传着玩或者放在桌子中间都行。不需要联网，也不用注册账号。',
      steps: [
        { shot: 'pick', title: '选真心话、大冒险或命运', body: '在首页点“真心话大冒险”，选一个等级：走心局、派对局或热辣局。轮到你时，点真心话或大冒险；也可以点中间的“命运”，让它帮你随机决定。' },
        { shot: 'truth', title: '回答真心话', body: '题目会铺满整个屏幕，大家都看得清。老实回答，然后点“完成”，把手机交给下一个人。' },
        { shot: 'dare', title: '或者完成大冒险', body: '大冒险都是当场就能做的小挑战。实在不想做，就接受大家约好的惩罚，然后点“完成”。' },
      ],
      note: 'App 的规则页也会提醒大家，跳过时按约定接受替代惩罚，需要搭档时先问对方愿不愿意。拍照或分享私人内容前，要先征得同意。想换等级，退出后重新选一个就行。',
    },
    faq: [
      ['几个人玩合适？', '2 个人以上就能玩。两个人更像聊天，5 到 10 个人最热闹。'],
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '下一轮，让手机来出题',
      body: '下载吨吨吨，真心话大冒险、谁是卧底、大话骰等聚会游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: '真心話大冒險',
    summary: '輪到你時，選真心話就老實回答，選大冒險就當場完成挑戰。',
    meta: {
      title: '真心話大冒險規則教學：怎麼玩、怎麼定尺度 | ChugChug',
      description:
        '真心話大冒險完整玩法：輪到誰就選真心話或大冒險，不想做就接受替代懲罰。附三種尺度怎麼選、開局約定、常見玩法和出題技巧，以及 ChugChug App 裡 2000 多道真心話和大冒險題目。',
      ogDescription: '真心話大冒險規則和開局約定，以及手機裡 2000 多道題目。',
    },
    h1: '真心話大冒險規則：怎麼玩、怎麼定尺度',
    lead:
      '真心話大冒險是最經典的聚會遊戲：輪到你時，選真心話就老實回答一個問題，選大冒險就當場完成一個挑戰。',
    hook: '想不出題？手機裡有 2000 多道真心話和大冒險。',
    facts: [
      ['人數', '2 人以上'],
      ['道具', '一堆題目，或一支手機'],
      ['一局', '想玩多久玩多久'],
      ['別名', '真心話、大冒險、Truth or Dare'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分鐘看懂基本規則',
        blocks: [
          {
            ol: [
              '大家圍坐一圈，決定誰先來。',
              '輪到你時，選真心話或大冒險。拿不定主意就交給命運：擲硬幣，或點 ChugChug 畫面中間的「命運」。',
              '真心話：老實回答問題。大冒險：馬上完成挑戰。',
              '不想回答問題或接受挑戰時，可以跳過，改成接受事先約好的懲罰。',
              '然後輪到下一個人，依序轉一圈。',
            ],
          },
          {
            example:
              '舉個例子：輪到小林，他拿不定主意，點了「命運」，轉到大冒險，抽到「模仿電影裡的喪屍咬人。」小林當場拖著腳步、張牙舞爪演了一段，全場笑翻，輪到下一個人。如果轉到的是真心話，可能就是「你有沒有被誰傷過但沒說？」',
            shot: 'dare',
          },
        ],
      },
      {
        id: 'levels',
        title: '選一個合適的尺度',
        blocks: [
          { p: '開始前，先聊聊哪些話題和挑戰大家都能接受。' },
          {
            ul: [
              '走心局：輕鬆破冰的問題和無傷大雅的挑戰，適合剛認識的朋友。',
              '派對局：稍微有點搞怪和肢體接觸，適合彼此熟悉的朋友。',
              '熱辣局：更私密的問題和更大膽的挑戰，只適合關係很近、都同意參加的成年人。',
            ],
          },
          { p: '這是 ChugChug 裡的三個等級，每個等級都有自己的真心話和大冒險題目。' },
        ],
      },
      {
        id: 'ground-rules',
        title: '開局約定',
        blocks: [
          { p: '第一輪開始前，先說好這幾條：' },
          {
            ul: [
              '先說好跳過時要做什麼，例如講個笑話。無論抽到真心話還是大冒險，都可以跳過。',
              '大冒險需要別人配合時，對方自願參加。',
              '拍照、發到社群、分享私人內容前，先徵得同意。',
              '不做危險、違法或讓人破費的挑戰。',
              '真心話裡說的事，出了這個門就不再提。',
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
              '加倍大冒險：拒絕一個大冒險，就要換一個更難的。',
              '只玩真心話：人少、氣氛安靜時，跳過大冒險，專心聊天。',
              '集體大冒險：全桌一起做同一個挑戰，誰也不用一個人尷尬。',
              '指定下一位：做完的人指定下一個是誰，而不是依序輪。',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: '出題技巧',
        blocks: [
          {
            ul: [
              '想聽故事，可以把「你有沒有遲到過？」換成「你遲到最久的那次，發生了什麼事？」',
              '好的大冒險當場就能做，一分鐘內完成，不需要道具。',
              '看場合出題：老朋友之間好笑的事，放在公司聚餐可能就很尷尬。',
              '節奏要快。冷場比跳過一題更傷氣氛。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用 ChugChug 玩真心話大冒險：2000 多道題，隨抽隨玩',
      intro:
        '選好等級，把 iPhone 或 iPad 橫過來，傳著玩或放在桌子中間都行。不需要連網，也不用註冊帳號。',
      steps: [
        { shot: 'pick', title: '選真心話、大冒險或命運', body: '在首頁點「真心話大冒險」，選一個等級：走心局、派對局或熱辣局。輪到你時，點真心話或大冒險；也可以點中間的「命運」，讓它幫你隨機決定。' },
        { shot: 'truth', title: '回答真心話', body: '題目會鋪滿整個螢幕，大家都看得清楚。老實回答，然後點「完成」，把手機交給下一個人。' },
        { shot: 'dare', title: '或者完成大冒險', body: '大冒險都是當場就能做的小挑戰。真的不想做，就接受大家約好的懲罰，然後點「完成」。' },
      ],
      note: 'App 的規則頁也會提醒大家，跳過時按約定接受替代懲罰，需要搭檔時先問對方願不願意。拍照或分享私人內容前，要先徵得同意。想換等級，退出後重新選一個就行。',
    },
    faq: [
      ['幾個人玩合適？', '2 個人以上就能玩。兩個人比較像聊天，5 到 10 個人最熱鬧。'],
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '下一輪，讓手機來出題',
      body: '下載 ChugChug，真心話大冒險、誰是臥底、吹牛骰子等聚會遊戲都在手機裡。',
    },
  },

  ja: {
    name: '真実か挑戦か',
    summary: '順番が来たら、質問に正直に答える「真実」か、その場でお題をやる「挑戦」を選びます。',
    meta: {
      title: '真実か挑戦か（Truth or Dare）のルールと遊び方・約束ごと | ChugChug',
      description:
        '真実か挑戦か（Truth or Dare）の遊び方を解説。順番の回し方、パスしたときの罰ゲーム、メンバーに合ったレベルの選び方、遊ぶ前の約束とアレンジ、iPhoneアプリChugChugに入っている日本語のお題300問まで。',
      ogDescription: '真実か挑戦かのルールと約束ごと、スマホで使える日本語のお題300問。',
    },
    h1: '真実か挑戦か（Truth or Dare）のルールと遊び方',
    lead:
      '真実か挑戦か（Truth or Dare）は、海外の定番パーティーゲームです。自分の番に「真実」を選んだら質問に正直に答え、「挑戦」を選んだらその場でお題に挑みます。',
    hook: 'お題が思いつかない？ スマホに日本語のお題が300問。',
    facts: [
      ['人数', '2人以上'],
      ['道具', '質問とお題、またはスマホ1台'],
      ['時間', '好きなだけ'],
      ['別名', 'Truth or Dare、真心话大冒险'],
    ],
    sections: [
      {
        id: 'rules',
        title: '1分でわかるルール',
        blocks: [
          {
            ol: [
              '輪になって座り、最初の人を決めます。',
              '自分の番になったら、真実か挑戦かを選びます。迷ったら運まかせ。コインを投げるか、ChugChugの画面中央にある「回す」をタップします。',
              '真実：質問に正直に答えます。挑戦：お題にその場ですぐ挑みます。',
              '質問に答えたくないときや、挑戦をパスしたいときは、みんなで決めた罰ゲームに替えられます。',
              '終わったら、輪の順に次の人の番です。',
            ],
          },
          {
            example:
              '例：迷ったユウキが「回す」をタップすると、挑戦に止まりました。お題は「とても小さな声で、野球の逆転ホームランを実況しよう。」ささやき声の実況が終わると、みんなが「クリア」と認めて次の人へ。真実に止まっていたら、「会話が盛り上がると、つい何度も使ってしまう言葉は何？」のような質問だったかもしれません。',
            shot: 'dare',
          },
        ],
      },
      {
        id: 'levels',
        title: 'その場に合ったレベルを選ぶ',
        blocks: [
          { p: '始める前に、全員が安心して楽しめるレベルを選びましょう。' },
          {
            ul: [
              'ソフト：初対面でも答えやすい質問と、誰でもできるお題。知り合ったばかりのメンバーや、いろいろな人が集まる場に。',
              'パーティー：みんなで笑える軽いお題や、ちょっとした演技。気心の知れた友達同士に。',
              'ホット：恋愛がらみの踏み込んだ質問や大胆な挑戦。全員が同意した、親しい大人同士だけで。',
            ],
          },
          { p: 'ChugChugのレベルはこの3つで、それぞれに専用の質問とお題があります。' },
        ],
      },
      {
        id: 'ground-rules',
        title: '遊ぶ前の約束',
        blocks: [
          { p: '最初の番の前に、次のことを決めておきましょう。' },
          {
            ul: [
              'パスしたときの罰ゲーム。質問をパスしても気まずくならないように。',
              'ほかの人を巻き込むお題は、相手が参加するかどうかを自分で決めます。',
              '撮影、投稿、個人的な内容の共有は、本人のOKをもらってから。',
              '危ないこと、法に触れること、誰かにお金がかかることはお題にしない。',
              '真実で話したことは、その場だけの話にする。',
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
              'ダブル挑戦：挑戦を断ったら、もっと難しいお題に挑みます。',
              '真実だけ：落ち着いたメンバーなら、挑戦はなしにして会話を楽しみます。',
              'みんなで挑戦：お題に全員で挑むので、1人だけが注目を浴びずに済みます。',
              '指名制：輪の順ではなく、終わった人が次の人を指名します。',
            ],
          },
        ],
      },
      {
        id: 'tips',
        title: '質問とお題をおもしろくするコツ',
        blocks: [
          {
            ul: [
              '話が広がる質問をしてみましょう。「遅刻したことある？」を「この前遅刻したとき、何があったの？」に変えるだけで、エピソードを引き出せます。',
              'いいお題は、その場で、1分以内に、道具なしでできるものです。',
              'メンバーに合わせる：古い友達同士なら笑えることも、職場の飲み会では気まずくなることがあります。',
              'テンポよく回す：長い沈黙は、パスよりもずっと場を冷やします。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'ChugChugで真実か挑戦か：日本語のお題300問',
      intro:
        'ChugChugは、iPhoneやiPad 1台に入った質問とお題のカードです。日本語のお題は3つのレベルに合わせて300問。レベルを選んだらスマホを横向きにして、順番に回すかテーブルの真ん中に置きましょう。インターネットもアカウントも不要です。',
      steps: [
        { shot: 'pick', title: '真実・挑戦・回すを選ぶ', body: 'ホームで真実か挑戦かをタップし、雰囲気をソフト、パーティー、ホットから選びます。自分の番になったら「真実」か「挑戦」をタップ。運まかせにするなら、真ん中の「回す」をタップします。' },
        { shot: 'truth', title: '質問に答える', body: '質問が画面いっぱいに表示されるので、全員で読めます。正直に答えたら「完了」をタップして、次の人に渡します。' },
        { shot: 'dare', title: 'または、お題に挑戦', body: 'お題はその場ですぐできる短いものです。やりたくないときは、みんなで決めた罰ゲームを受けてから「完了」をタップします。' },
      ],
      note: 'アプリのルール画面にも、遊ぶ前の約束が表示されます。パスするときは決めておいた罰ゲームに替える、相手の参加は自由、撮影や個人的な内容の共有は本人のOKをもらってから。レベルを変えるときは、ゲームを閉じて選び直します。',
    },
    faq: [
      ['何人で遊べる？', '2人から遊べます。2人ならじっくり話すゲームに、5〜10人ならパーティーになります。'],
      ['ChugChugは無料？', 'はい。ChugChugはApp Storeから無料でダウンロードでき、広告もアカウント登録もありません。'],
    ],
    cta: {
      title: '次のラウンドのお題は、スマホにおまかせ',
      body: 'ChugChugをダウンロードして、真実か挑戦か、ワードウルフ、ライアーズダイスなどのパーティーゲームをスマホで。',
    },
  },
};
