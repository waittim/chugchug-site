// 36 Questions / 36问 / 36問 / 36の質問: Arthur Aron's questions for getting close. A landscape
// game: the app turns its UI sideways, so the screenshots are rotated upright to 1041×480.
// The progress sheet under More stays upright (`portraitShots`). The page quotes only a
// few of the questions, by set; the app has all 36.

export default {
  updated: '2026-12-13',
  gameId: 'aron36',
  alternateNames: ['36 Questions', '36 Questions to Fall in Love', 'Arthur Aron 36 questions', '36问', '36問', '爱情36问', '愛情36問', '36の質問', '恋に落ちる36の質問'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' },
  heroShot: 'question',
  landscape: true,
  portraitShots: ['sets'],

  en: {
    name: '36 Questions',
    summary: "Two people take turns with 36 questions that grow more personal, then look into each other's eyes for a few minutes.",
    meta: {
      title: 'The 36 Questions: How to Do Arthur Aron\'s Questions Together | ChugChug',
      description:
        'How to do the 36 questions from psychologist Arthur Aron\'s closeness study: take turns, go set by set, finish with eye contact. Where they come from, example questions, tips, and the ChugChug iPhone app that walks you through all 36.',
      ogDescription: 'The 36 questions, set by set, with eye contact at the end. All 36 on your phone.',
    },
    h1: 'The 36 Questions: How to Do Them Together',
    lead:
      'The 36 questions come from a psychology study on how two people get close. You take turns answering questions that start light and grow more personal, over about 45 minutes. No winners, no points: just a conversation most people don\'t have on their own.',
    hook: 'Put your phones down, except this one. All 36 questions, in order.',
    facts: [
      ['Players', '2'],
      ['You need', 'The 36 questions, or one phone'],
      ['Time', 'About 45 minutes'],
      ['Also called', '36 Questions to Fall in Love, 36问'],
    ],
    sections: [
      {
        id: 'origin',
        title: 'Where the questions come from',
        blocks: [
          { p: 'In 1997, psychologist Arthur Aron and his colleagues published a study on creating closeness between strangers. Pairs of students took turns with three sets of questions, each set more personal than the last, and reported feeling much closer afterwards than pairs who only made small talk.' },
          { p: 'The questions became famous in 2015, when a New York Times "Modern Love" essay tried them on a date. Since then, couples, friends and first dates have used them as a way into a deeper conversation.' },
        ],
      },
      {
        id: 'rules',
        title: 'How to do the 36 questions',
        blocks: [
          {
            ol: [
              'Find a quiet spot and put your other phones away. Sit facing each other.',
              'One of you reads the first question. Both of you answer it, taking turns on who answers first.',
              'Go in order, set by set. Each of the three sets takes about 15 minutes.',
              'Answer honestly, and listen without judging. If a question is too much, say so and move on.',
              'After question 36, look into each other\'s eyes without talking for a few minutes.',
            ],
          },
          {
            example:
              'Example: the first question is "Given the choice of anyone in the world, whom would you want as a dinner guest?" Alex says a grandparent they never met; Jordan says a chef. The follow-up questions write themselves, and that is the point.',
            shot: 'question',
          },
        ],
      },
      {
        id: 'sets',
        title: 'The three sets',
        blocks: [
          {
            ul: [
              'Set 1 (questions 1 to 12) warms you up: dinner guests, fame, a perfect day.',
              'Set 2 (13 to 24) goes into values and memories. Question 13: "If a crystal ball could tell you the truth about yourself, your life, the future, or anything else, what would you want to know?"',
              'Set 3 (25 to 36) is about the two of you. Question 25 asks you each to make three true "we" statements, and question 36 asks you to share a personal problem and hear how your partner would handle it.',
            ],
          },
          { p: 'The order matters. The study\'s whole idea is that closeness builds step by step, so jumping straight to the last set feels very different from arriving there.' },
        ],
      },
      {
        id: 'tips',
        title: 'Tips',
        blocks: [
          {
            ul: [
              'Give it the full 45 minutes. Rushing turns it into a quiz.',
              'Ask follow-ups. "Why that person?" is often better than the next question.',
              'It works for friends and long-term couples too, not only first dates. Couples often hear answers they never asked for.',
              'Skipping a question is fine. Being pressured to answer is the fastest way to lose the mood.',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'Do the 36 questions in ChugChug',
      intro:
        'ChugChug walks you through all 36 questions on one iPhone or iPad, one at a time, with a timer for the eye contact at the end. Turn the phone sideways between you. No internet or account needed.',
      steps: [
        { shot: 'question', title: 'One question at a time', body: 'Tap 36 Questions on the home screen. Each question fills the screen; when you have both answered, tap Next Question.' },
        { shot: 'sets', title: 'See where you are', body: 'Tap More to see all three sets, which questions you have asked, and the one you are on. Tap any number to jump to it; skipped questions in earlier sets are optional.' },
        { shot: 'finish', title: 'Three minutes of eye contact', body: 'After the last question, ChugChug suggests three minutes of eye contact. Tap Start Timer and look at each other; no need to talk.' },
      ],
      note: 'Stopped halfway? Next time you open 36 Questions, ChugChug asks whether to continue where you left off or start over.',
    },
    faq: [
      ['Do the 36 questions make you fall in love?', 'Not by magic. The study measured closeness, not love, and it found that the questions reliably make two people feel closer. Whether that turns into more is up to you.'],
      ['How long does it take?', 'About 45 minutes, roughly 15 for each set. There is no rush: some pairs spend longer on a single question.'],
      ['Do we have to answer every question?', 'No. Skip anything that feels like too much. In ChugChug you can jump to any question, and skipped questions in earlier sets don\'t block the end.'],
      ['Can friends do the 36 questions?', 'Yes. The original study paired up strangers, and the questions work just as well for friends who want to know each other better.'],
      ['How long is the eye contact at the end?', 'The ChugChug app sets a three-minute timer. Many people find it the strangest and most memorable part.'],
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'Start with question 1',
      body: 'Download ChugChug for the 36 Questions, plus Truth or Dare, Undercover and more games for nights in.',
    },
  },

  zh: {
    name: '36问',
    summary: '两个人轮流回答 36 个问题，越问越走心，最后安静对视几分钟。',
    meta: {
      title: '36问怎么玩：心理学家亚瑟·阿伦的 36 个问题 | 吨吨吨',
      description:
        '36问（爱情36问）怎么玩：两个人轮流回答，三组问题由浅入深，最后对视几分钟。附问题的来历、每组的例题、注意事项，以及带你走完全部 36 个问题的吨吨吨 App。',
      ogDescription: '36问由浅入深，三组问题，最后对视。手机里有全部 36 问。',
    },
    h1: '36问怎么玩：两个人，36 个问题',
    lead:
      '36问来自一项关于“人和人怎样变亲近”的心理学研究。两个人轮流回答问题，从轻松的开始，越问越走心，大约 45 分钟。没有输赢，也不计分，只是一场平时很难聊到的对话。',
    hook: '放下别的手机，只留这一部。36 个问题，按顺序来。',
    facts: [
      ['人数', '2 人'],
      ['道具', '36 个问题，或一部手机'],
      ['时长', '约 45 分钟'],
      ['别名', '爱情36问、36 Questions'],
    ],
    sections: [
      {
        id: 'origin',
        title: '这 36 个问题从哪来',
        blocks: [
          { p: '1997 年，心理学家亚瑟·阿伦（Arthur Aron）和同事发表了一项研究，探讨怎样让陌生人之间产生亲近感。两两一组的学生轮流回答三组问题，一组比一组私密；结束后，他们感到的亲近程度明显高于只是闲聊的对照组。' },
          { p: '2015 年，《纽约时报》“Modern Love”专栏的一篇文章记录了作者在约会时试这些问题，36问由此走红。从那以后，情侣、朋友和第一次约会的人都拿它来开启一场更深的对话。' },
        ],
      },
      {
        id: 'rules',
        title: '36问怎么玩',
        blocks: [
          {
            ol: [
              '找个安静的地方，把别的手机收起来，面对面坐好。',
              '一个人读出第一个问题，两个人都回答，轮流决定谁先说。',
              '按顺序一组一组来。三组问题，每组大约 15 分钟。',
              '真诚回答，认真听，不评判。哪个问题太难，直说就好，跳过它。',
              '问完第 36 个问题后，不说话，看着对方的眼睛几分钟。',
            ],
          },
          {
            example:
              '举个例子：第一个问题是“如果可以在世界上所有人中任意选择，你想邀请谁共进晚餐？”小安说想见一位从没见过的祖辈，阿杰说想请一位厨师。接下来想问的问题自然就冒出来了，这正是 36问的用意。',
            shot: 'question',
          },
        ],
      },
      {
        id: 'sets',
        title: '三组问题',
        blocks: [
          {
            ul: [
              '第 1 组（第 1 到 12 问）热身：想请谁吃饭、想不想成名、完美的一天是什么样。',
              '第 2 组（第 13 到 24 问）聊价值观和回忆。第 13 问：“如果有一个水晶球可以告诉你关于自己、人生、未来乃至任何事情的真相，你会想知道吗？”',
              '第 3 组（第 25 到 36 问）聊你们两个人。第 25 问请每人用“我们”造三个真实的句子；第 36 问请你说出一个个人问题，听听对方会怎么处理。',
            ],
          },
          { p: '顺序很重要。这项研究的核心就是亲近感要一步一步建立，直接跳到最后一组，感觉会完全不一样。' },
        ],
      },
      {
        id: 'tips',
        title: '注意事项',
        blocks: [
          {
            ul: [
              '留足 45 分钟。赶时间的话，就变成了问答比赛。',
              '多追问。“为什么是这个人？”往往比下一个问题更有意思。',
              '不只适合第一次约会，老朋友和在一起很久的情侣也适合，常常会听到从没问过的答案。',
              '跳过问题完全没关系。被逼着回答，最容易破坏气氛。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用吨吨吨玩 36问',
      intro:
        '吨吨吨在一部 iPhone 或 iPad 上带你一问一问走完全部 36 个问题，最后还有对视计时。把手机横放在你们中间就行。不需要联网，也不用注册账号。',
      steps: [
        { shot: 'question', title: '一次一个问题', body: '在首页点“36问”。每个问题铺满屏幕，两个人都回答完后，点“下一问”。' },
        { shot: 'sets', title: '随时看进度', body: '点“更多”可以看到三组问题、哪些已经问过、当前是哪一问。点任意编号就能跳过去；前面组里跳过的问题可以不答。' },
        { shot: 'finish', title: '对视 3 分钟', body: '问完最后一个问题，吨吨吨会请你们对视 3 分钟。点“开始计时”，看着对方，不用说话。' },
      ],
      note: '聊到一半停下了？下次打开 36问，吨吨吨会问你们是继续上次的进度，还是重新开始。',
    },
    faq: [
      ['36问真的能让人相爱吗？', '没那么神奇。研究测量的是亲近感，不是爱情，结论是这些问题确实能让两个人感觉更亲近。之后会不会发展成别的，要看你们自己。'],
      ['要玩多久？', '大约 45 分钟，每组 15 分钟左右。不用赶，有人一个问题就能聊很久。'],
      ['每个问题都必须回答吗？', '不用。觉得太难就跳过。在吨吨吨里可以跳到任意一问，前面组里跳过的问题不影响进入最后环节。'],
      ['朋友之间可以玩吗？', '可以。原研究本来就是让陌生人两两配对，想更了解彼此的朋友也同样适合。'],
      ['最后要对视多久？', '吨吨吨设的是 3 分钟计时。很多人觉得这是整个过程里最奇妙、也最难忘的部分。'],
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '从第 1 问开始',
      body: '下载吨吨吨，36问、真心话大冒险、谁是卧底等游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: '36問',
    summary: '兩個人輪流回答 36 個問題，越問越走心，最後安靜對視幾分鐘。',
    meta: {
      title: '36問怎麼玩：心理學家亞瑟·阿倫的 36 個問題 | ChugChug',
      description:
        '36問（愛情36問）怎麼玩：兩個人輪流回答，三組問題由淺入深，最後對視幾分鐘。附問題的來歷、每組的例題、注意事項，以及帶你走完全部 36 個問題的 ChugChug App。',
      ogDescription: '36問由淺入深，三組問題，最後對視。手機裡有全部 36 問。',
    },
    h1: '36問怎麼玩：兩個人，36 個問題',
    lead:
      '36問來自一項關於「人和人怎樣變親近」的心理學研究。兩個人輪流回答問題，從輕鬆的開始，越問越走心，大約 45 分鐘。沒有輸贏，也不計分，只是一場平時很難聊到的對話。',
    hook: '放下別的手機，只留這一支。36 個問題，按順序來。',
    facts: [
      ['人數', '2 人'],
      ['道具', '36 個問題，或一支手機'],
      ['時長', '約 45 分鐘'],
      ['別名', '愛情36問、36 Questions'],
    ],
    sections: [
      {
        id: 'origin',
        title: '這 36 個問題從哪來',
        blocks: [
          { p: '1997 年，心理學家亞瑟·阿倫（Arthur Aron）和同事發表了一項研究，探討怎樣讓陌生人之間產生親近感。兩兩一組的學生輪流回答三組問題，一組比一組私密；結束後，他們感到的親近程度明顯高於只是閒聊的對照組。' },
          { p: '2015 年，《紐約時報》「Modern Love」專欄的一篇文章記錄了作者在約會時試這些問題，36問因此爆紅。從那以後，情侶、朋友和第一次約會的人都拿它來開啟一場更深的對話。' },
        ],
      },
      {
        id: 'rules',
        title: '36問怎麼玩',
        blocks: [
          {
            ol: [
              '找個安靜的地方，把別的手機收起來，面對面坐好。',
              '一個人讀出第一個問題，兩個人都回答，輪流決定誰先說。',
              '按順序一組一組來。三組問題，每組大約 15 分鐘。',
              '真誠回答，認真聽，不評判。哪個問題太難，直說就好，跳過它。',
              '問完第 36 個問題後，不說話，看著對方的眼睛幾分鐘。',
            ],
          },
          {
            example:
              '舉個例子：第一個問題是「如果可以在世界上所有人中任意選擇，你想邀請誰共進晚餐？」小安說想見一位從沒見過的祖輩，阿杰說想請一位廚師。接下來想問的問題自然就冒出來了，這正是 36問的用意。',
            shot: 'question',
          },
        ],
      },
      {
        id: 'sets',
        title: '三組問題',
        blocks: [
          {
            ul: [
              '第 1 組（第 1 到 12 問）暖身：想請誰吃飯、想不想成名、完美的一天是什麼樣子。',
              '第 2 組（第 13 到 24 問）聊價值觀和回憶。第 13 問：「如果有一個水晶球可以告訴你關於自己、人生、未來乃至任何事情的真相，你會想知道嗎？」',
              '第 3 組（第 25 到 36 問）聊你們兩個人。第 25 問請每人用「我們」造三個真實的句子；第 36 問請你說出一個個人問題，聽聽對方會怎麼處理。',
            ],
          },
          { p: '順序很重要。這項研究的核心就是親近感要一步一步建立，直接跳到最後一組，感覺會完全不一樣。' },
        ],
      },
      {
        id: 'tips',
        title: '注意事項',
        blocks: [
          {
            ul: [
              '留足 45 分鐘。趕時間的話，就變成了問答比賽。',
              '多追問。「為什麼是這個人？」往往比下一個問題更有意思。',
              '不只適合第一次約會，老朋友和在一起很久的情侶也適合，常常會聽到從沒問過的答案。',
              '跳過問題完全沒關係。被逼著回答，最容易破壞氣氛。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用 ChugChug 玩 36問',
      intro:
        'ChugChug 在一支 iPhone 或 iPad 上帶你一問一問走完全部 36 個問題，最後還有對視計時。把手機橫放在你們中間就行。不需要連網，也不用註冊帳號。',
      steps: [
        { shot: 'question', title: '一次一個問題', body: '在首頁點「36問」。每個問題鋪滿螢幕，兩個人都回答完後，點「下一問」。' },
        { shot: 'sets', title: '隨時看進度', body: '點「更多」可以看到三組問題、哪些已經問過、目前是哪一問。點任意編號就能跳過去；前面組裡跳過的問題可以不答。' },
        { shot: 'finish', title: '對視 3 分鐘', body: '問完最後一個問題，ChugChug 會請你們對視 3 分鐘。點「開始計時」，看著對方，不用說話。' },
      ],
      note: '聊到一半停下了？下次打開 36問，ChugChug 會問你們是繼續上次的進度，還是重新開始。',
    },
    faq: [
      ['36問真的能讓人相愛嗎？', '沒那麼神奇。研究測量的是親近感，不是愛情，結論是這些問題確實能讓兩個人感覺更親近。之後會不會發展成別的，要看你們自己。'],
      ['要玩多久？', '大約 45 分鐘，每組 15 分鐘左右。不用趕，有人一個問題就能聊很久。'],
      ['每個問題都必須回答嗎？', '不用。覺得太難就跳過。在 ChugChug 裡可以跳到任意一問，前面組裡跳過的問題不影響進入最後環節。'],
      ['朋友之間可以玩嗎？', '可以。原研究本來就是讓陌生人兩兩配對，想更了解彼此的朋友也同樣適合。'],
      ['最後要對視多久？', 'ChugChug 設的是 3 分鐘計時。很多人覺得這是整個過程裡最奇妙、也最難忘的部分。'],
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '從第 1 問開始',
      body: '下載 ChugChug，36問、真心話大冒險、誰是臥底等遊戲都在手機裡。',
    },
  },

  ja: {
    name: '36の質問',
    summary: '2人で36の質問に順番に答えます。質問はだんだん深くなり、最後は数分間お互いの目を見つめます。',
    meta: {
      title: '36の質問（恋に落ちる36の質問）のやり方：アーサー・アロンの質問をふたりで | ChugChug',
      description:
        '心理学者アーサー・アロンの研究から生まれた「36の質問」のやり方を解説。交互に答え、セットごとに進み、最後は見つめ合う。質問の由来、質問の例とコツ、36問すべてを順番に案内するiPhoneアプリChugChugまで。',
      ogDescription: '36の質問をセットごとに。最後は見つめ合って。36問すべてをスマホで。',
    },
    h1: '36の質問のやり方：ふたりで向き合う対話ゲーム',
    lead:
      '「36の質問」は、ふたりの人が親しくなる過程を調べた心理学の研究から生まれました。最初は軽く、だんだん踏み込んでいく質問に、約45分かけて交互に答えていきます。勝ち負けも点数もなし。ふだんなかなかできない会話をするためのものです。',
    hook: 'スマホは置いて、この1台だけ。36問すべてを順番に。',
    facts: [
      ['人数', '2人'],
      ['道具', '36の質問、またはスマホ1台'],
      ['時間', '約45分'],
      ['別名', '恋に落ちる36の質問、36 Questions'],
    ],
    sections: [
      {
        id: 'origin',
        title: '質問の由来',
        blocks: [
          { p: '1997年、心理学者アーサー・アロンらは、初対面の人どうしに親しさを生み出す研究を発表しました。学生のペアに、だんだん踏み込んでいく3つのセットの質問に交互に答えてもらったところ、雑談だけをしたペアよりもずっと親しくなったと感じたのです。' },
          { p: 'この質問が広く知られるようになったのは2015年。ニューヨーク・タイムズのコラム「Modern Love」で、筆者が実際にデートで試したエッセイが話題になりました。それ以来、カップルや友達、初デートのふたりが、深い会話のきっかけとして使っています。' },
        ],
      },
      {
        id: 'rules',
        title: '36の質問のやり方',
        blocks: [
          {
            ol: [
              '静かな場所で、ほかのスマホはしまいます。向かい合って座りましょう。',
              'どちらかが最初の質問を読みます。ふたりとも答え、先に答える人は交互に替えます。',
              'セットごとに順番に進みます。3つのセットは、それぞれ15分くらいが目安です。',
              '正直に答え、相手の答えは評価せずに聞きます。答えにくい質問は、そう伝えて次へ進んでかまいません。',
              '36問目が終わったら、話さずに数分間、お互いの目を見つめます。',
            ],
          },
          {
            example:
              '例：最初の質問は「世界中の誰とでも夕食を一緒にできるなら、誰を招きたいですか？」。アオイは会ったことのない祖父母と答え、ミナトは料理人と答えました。「どうしてその人？」と自然に話が広がります。それこそがこの質問のねらいです。',
            shot: 'question',
          },
        ],
      },
      {
        id: 'sets',
        title: '3つのセット',
        blocks: [
          {
            ul: [
              'セット1（質問1〜12）はウォーミングアップ。夕食に招きたい人、有名になること、理想の一日など。',
              'セット2（13〜24）は価値観や思い出へ。質問13は「水晶玉が自分のこと、人生、将来など何でも本当のことを教えてくれるなら、何を知りたいですか？」。',
              'セット3（25〜36）はふたりのこと。質問25では「私たち」で始まる本当のことを3つずつ挙げ、質問36では個人的な悩みを話して、相手ならどうするかを聞きます。',
            ],
          },
          { p: '順番には意味があります。親しさは一歩ずつ積み重なる、というのがこの研究の考え方。いきなり最後のセットから始めるのと、順を追ってたどり着くのとでは、まったく感じ方が違います。' },
        ],
      },
      {
        id: 'tips',
        title: 'コツ',
        blocks: [
          {
            ul: [
              '45分しっかり時間をとりましょう。急ぐとただのクイズになってしまいます。',
              '聞き返しましょう。「どうしてその人なの？」のほうが、次の質問より大切なこともあります。',
              '初デートだけでなく、友達や付き合いの長いカップルにも向いています。カップルでも、聞いたことのない答えが返ってくるものです。',
              '質問を飛ばすのはかまいません。答えを強要されるのが、雰囲気を壊すいちばんの近道です。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'ChugChugで36の質問',
      intro:
        'ChugChugは、iPhoneやiPad 1台で36問すべてを1問ずつ案内し、最後の見つめ合いにはタイマーも用意しています。スマホを横向きにして、ふたりの間に置きましょう。インターネットもアカウントも不要です。',
      steps: [
        { shot: 'question', title: '1問ずつ表示', body: 'ホームで36の質問をタップします。質問は画面いっぱいに表示されます。ふたりとも答えたら「次の質問」をタップします。' },
        { shot: 'sets', title: 'いまどこにいるかを確認', body: '「その他」をタップすると、3つのセットと、質問済みの質問、表示中の質問が見られます。番号をタップすればその質問へ移動でき、前のセットで飛ばした質問はそのままでもかまいません。' },
        { shot: 'finish', title: '3分間見つめ合う', body: '最後の質問が終わると、3分間お互いの目を見つめるよう案内されます。「タイマーを開始」をタップして、向き合いましょう。言葉はなくて大丈夫です。' },
      ],
      note: '途中でやめても大丈夫。次に36の質問を開くと、続きから始めるか、最初からやり直すかを選べます。',
    },
    faq: [
      ['36の質問で本当に恋に落ちる？', '魔法ではありません。研究で測ったのは恋愛感情ではなく親しさで、この質問がふたりの距離を確かに縮めることがわかりました。その先どうなるかは、ふたりしだいです。'],
      ['どれくらい時間がかかる？', '約45分、1セット15分くらいが目安です。急ぐ必要はありません。1つの質問にじっくり時間をかけるふたりもいます。'],
      ['全部の質問に答えないといけない？', 'いいえ。答えにくい質問は飛ばしてかまいません。ChugChugではどの質問にも移動でき、前のセットで飛ばした質問があっても最後まで進めます。'],
      ['友達どうしでもできる？', 'はい。もとの研究は初対面の人どうしのペアで行われたもので、お互いをもっと知りたい友達どうしにもぴったりです。'],
      ['最後の見つめ合いはどれくらい？', 'ChugChugでは3分のタイマーが用意されています。いちばん不思議で、いちばん記憶に残る時間だと感じる人も多いです。'],
      ['ChugChugは無料？', 'はい。ChugChugはApp Storeから無料でダウンロードでき、広告もアカウント登録もありません。'],
    ],
    cta: {
      title: '質問1から始めよう',
      body: 'ChugChugをダウンロードして、36の質問、真実か挑戦か、ワードウルフなど、家で過ごす夜のゲームをスマホで。',
    },
  },
};
