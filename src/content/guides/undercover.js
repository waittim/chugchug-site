// Undercover / Who Is the Spy / 谁是卧底 / 誰是臥底 / ワードウルフ. Screenshots come from the app's
// Undercover nearby fixtures (word: memorizing, vote: guest-voting, result: result).

export default {
  updated: '2026-12-13',
  gameId: 'undercover',
  alternateNames: ['Who Is the Spy', 'Who Is Undercover', 'Undercover', '谁是卧底', '誰是臥底', 'ワードウルフ'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' },
  heroShot: 'word',

  en: {
    name: 'Undercover',
    summary: "Most players share a word, but the undercover's is slightly different. Take turns describing yours, then vote out whoever sounds off.",
    meta: {
      title: 'Undercover Rules: How to Play Who Is the Spy | ChugChug',
      description:
        'Learn Undercover (Who Is the Spy) in two minutes: word pairs, how to describe without giving yourself away, voting and ties, how many spies to use, tips for both sides, and how to play it on your phones with ChugChug.',
      ogDescription: 'Undercover (Who Is the Spy) rules, tips for both sides, and how to deal the words with your phones.',
    },
    h1: 'Undercover Rules: How to Play Who Is the Spy',
    lead:
      'Undercover, also called Who Is the Spy, is a word game of bluffing and deduction. Most players get the same secret word, and the spies get a similar one. Nobody is told which side they are on. Take turns describing your word, then vote out whoever sounds off.',
    hook: 'No word cards or game master? Your phones deal the words.',
    facts: [
      ['Players', '3–12'],
      ['You need', 'Two similar words on slips, or one phone each (or one to pass around)'],
      ['Game', '10–20 minutes'],
      ['Also called', 'Who Is the Spy, Who Is Undercover'],
    ],
    sections: [
      {
        id: 'rules',
        title: 'The rules in one minute',
        blocks: [
          {
            ol: [
              'Pick two similar words, such as Coffee and Tea. Most players (the civilians) get one word; one to three players (the spies) get the other.',
              'Everyone looks at their own word in secret. Nobody is told whether they are a civilian or a spy.',
              'Going around the table, each player describes their word in one sentence without saying it.',
              'After everyone has spoken, discuss and vote. The player with the most votes is out.',
              'Keep playing round by round. Civilians win when every spy is out; spies win when there are as many spies left as civilians.',
            ],
          },
          {
            example:
              'Example: three players. Avery and Riley get Coffee, Morgan gets Tea, but nobody knows who has what. Avery says "I need it every morning." Morgan says "There\'s a whole ceremony for it in Japan." Riley says "Mine comes from a machine." Morgan\'s clue doesn\'t fit Coffee, so Avery and Riley vote for Morgan. Morgan was the spy: the civilians win.',
            shot: 'result',
          },
        ],
      },
      {
        id: 'word-pairs',
        title: 'Choosing good word pairs',
        blocks: [
          { p: 'The game lives or dies on the pair. The two words should be close enough that most clues fit both, but different enough that someone eventually slips.' },
          {
            ul: [
              'Good pairs: Coffee and Tea, Guitar and Violin, Beach and Swimming pool, Lipstick and Lip balm, Taxi and Bus.',
              'Too far apart (Coffee and Elephant): the spy gives themself away in the first round.',
              'Too close (soda and pop): they are the same thing, so nobody can tell the difference and the vote is just a guess.',
              'Pick words everyone at the table knows. In-jokes that only half the group gets make for a lopsided game.',
            ],
          },
          { p: 'Playing with paper means someone has to pick the pair and hand out the slips, so that person sits out. An app can deal the words so everyone plays.' },
        ],
      },
      {
        id: 'describing',
        title: 'How to describe your word',
        blocks: [
          {
            ul: [
              'One sentence, and never the word itself. Most groups also ban saying part of it, rhyming with it or translating it.',
              'Say something true about your word, ideally something that could also fit a neighbouring word.',
              'Listen before you commit. If most clues don\'t quite fit your word, you may be the spy.',
              'Don\'t repeat a clue someone already gave; it sounds like you are borrowing.',
            ],
          },
        ],
      },
      {
        id: 'voting',
        title: 'Voting, ties and winning',
        blocks: [
          { p: 'After each round of descriptions, discuss for a minute, then everyone still in the game votes for one player:' },
          {
            ul: [
              'The player with the most votes is out. They stay quiet and watch the rest of the game.',
              'If the top votes are tied, vote again among the tied players only.',
              'Civilians win as soon as every spy is out.',
              'Spies win when the number of spies left equals or beats the number of civilians.',
            ],
          },
        ],
      },
      {
        id: 'how-many-spies',
        title: 'How many spies?',
        blocks: [
          {
            ul: [
              '3 to 5 players: 1 spy.',
              '6 to 8 players: 2 spies.',
              '9 to 12 players: 3 spies.',
            ],
          },
          { p: 'More spies make it harder for the civilians: every wrong vote brings the spies a step closer to winning. ChugChug sets the number for you.' },
        ],
      },
      {
        id: 'variants',
        title: 'Popular variants',
        blocks: [
          {
            ul: [
              'Blank: one player gets no word at all and must bluff from everyone else\'s clues. The blank wins by surviving to the end.',
              'Last guess: an eliminated spy gets one guess at the civilians\' word. A right guess steals the win.',
              'One-word clues: everyone describes their word in a single word. Faster and much harder.',
            ],
          },
          { p: 'These are house rules: agree on them before you start. ChugChug plays the classic game.' },
        ],
      },
      {
        id: 'tips',
        title: 'Tips for civilians and spies',
        blocks: [
          {
            ul: [
              'Civilians: be specific enough that other civilians recognise your word, but not so specific that the spy works it out.',
              'Spies: once you suspect you are the spy, guess the civilians\' word and describe that instead.',
              'Speaking first is hardest. Keep your clue broad and save the detail for later rounds.',
              'Watch for hesitation, and for clues that echo someone else\'s: they are often borrowed.',
              'Don\'t be too loud or too quiet. Vague clues that follow the table\'s rhythm blend in best.',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'Play Undercover in ChugChug: the app deals the words',
      intro:
        'ChugChug picks the word pair and the spies, and shows each player their word on their own iPhone or iPad. Clues are still said out loud; votes are cast on the phones. Nearby devices connect over the local network, so no internet is needed.',
      steps: [
        { shot: 'word', title: 'Hold to see your secret word', body: 'Start a nearby room, choose Undercover, and friends join with the room code. Each phone shows a scrambled word: hold the fingerprint to decrypt it, then tap I\'ve memorized it. Clues start once everyone has.' },
        { shot: 'vote', title: 'Describe, then vote on your phone', body: 'Take turns describing your word out loud. When the host starts the vote, everyone picks a player on their own phone and can change it until they confirm. A tie goes to a revote among the tied players.' },
        { shot: 'result', title: 'See who the spy was', body: 'The player with the most votes is out and watches from then on. When one side wins, every phone shows both words and who held which. The host takes everyone back to the room for the next game.' },
      ],
      note: 'Only one phone? Tap Undercover on the home screen and pass the phone around: hold to see your word, tap Remembered and hand it on; after each vote, tap the player who is out. ChugChug has about 400 word pairs in each language.',
    },
    faq: [
      ['How many spies should there be?', 'One spy for 3 to 5 players, two for 6 to 8, and three for 9 to 12. ChugChug sets the number automatically.'],
      ['Do the spies know they are the spies?', 'Not at first. Everyone just sees a word. Spies usually work it out from the other clues, then try to blend in.'],
      ['How many players do you need?', 'At least three. With three or four players the game is short; it gets better with six or more and two spies. ChugChug supports 3 to 12 players.'],
      ['Can we play with only one phone?', 'Yes. Open Undercover from ChugChug\'s home screen and pass one phone around to deal the words. With one phone each, everyone sees their word on their own screen and votes in private.'],
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'Next game, let the app deal the words',
      body: 'Download ChugChug for Undercover, Perudo, Truth or Dare and more party games on your phone.',
    },
  },

  zh: {
    name: '谁是卧底',
    summary: '大多数人拿到同一个词，卧底拿到一个相近的词。轮流描述，再投票把卧底找出来。',
    meta: {
      title: '谁是卧底规则详解：怎么玩、怎么描述、怎么投票 | 吨吨吨',
      description:
        '谁是卧底完整规则：平民和卧底拿到相近的两个词，轮流描述、投票找出卧底。附词语怎么选、卧底放几个、描述技巧、平票怎么办和常见玩法，以及用吨吨吨 App 每人一部手机发词的方法。',
      ogDescription: '谁是卧底完整规则、描述和投票技巧，以及用手机发词的方法。',
    },
    h1: '谁是卧底规则：怎么玩、怎么描述、怎么投票',
    lead:
      '谁是卧底是聚会上最常见的语言推理游戏。大多数人拿到同一个词，卧底拿到一个相近的词，谁也不知道自己是哪一边。大家轮流用一句话描述自己的词，再投票把说得不对劲的人找出来。',
    hook: '不用写纸条，也不用有人当法官，手机直接发词。',
    facts: [
      ['人数', '3–12 人'],
      ['道具', '写着两个相近词语的纸条，或每人一部手机（一部轮流传也行）'],
      ['一局', '约 10–20 分钟'],
      ['别名', '谁是间谍、Who Is the Spy、Undercover'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分钟看懂基本规则',
        blocks: [
          {
            ol: [
              '选一对相近的词，比如“可乐”和“雪碧”。大多数人（平民）拿到其中一个，1 到 3 个人（卧底）拿到另一个。',
              '每人偷偷看自己的词。没有人会被告知自己是平民还是卧底。',
              '按顺序轮流，每人用一句话描述自己的词，不能直接说出这个词。',
              '所有人说完后讨论并投票，得票最多的人出局。',
              '一轮一轮继续。平民把卧底全部投出去就赢；卧底人数追平平民，卧底就赢。',
            ],
          },
          {
            example:
              '举个例子：3 个人，勇敢番茄和快乐土豆拿到“可乐”，聪明胡萝卜拿到“雪碧”，但谁也不知道别人的词。勇敢番茄说“冰的最好喝”，聪明胡萝卜说“是透明的”，快乐土豆说“喝多了会长胖”。“透明”跟可乐对不上，两个人都投了聪明胡萝卜。他果然是卧底，平民获胜。',
            shot: 'result',
          },
        ],
      },
      {
        id: 'word-pairs',
        title: '词语怎么选',
        blocks: [
          { p: '好不好玩，一大半取决于这对词。两个词要近到大部分描述都说得通，又要远到早晚有人露馅。' },
          {
            ul: [
              '好词：可乐和雪碧、馒头和包子、吉他和小提琴、口红和润唇膏、出租车和公交车。',
              '差太远（可乐和大象）：卧底第一轮就暴露了。',
              '差太近（西红柿和番茄）：其实是同一样东西，谁也分不出来，投票全靠猜。',
              '选在场所有人都熟悉的词。只有一半人听得懂的梗，玩起来会一边倒。',
            ],
          },
          { p: '用纸条玩，得有一个人出词、发纸条，这个人就没法参加。用 App 发词，所有人都能一起玩。' },
        ],
      },
      {
        id: 'describing',
        title: '描述的规矩和技巧',
        blocks: [
          {
            ul: [
              '只说一句话，不能说出词本身。多数桌也不许说词里的字、谐音或者英文翻译。',
              '说的内容要符合自己的词，最好同时也能套到相近的词上。',
              '先听别人怎么说。如果大部分人的描述都跟你的词对不太上，你可能就是卧底。',
              '别重复别人说过的描述，听起来像在抄。',
            ],
          },
        ],
      },
      {
        id: 'voting',
        title: '投票、平票和胜负',
        blocks: [
          { p: '每轮描述完，大家讨论一会儿，然后还在场上的人每人投一票：' },
          {
            ul: [
              '得票最多的人出局，之后只能旁观，不能再发言。',
              '最高票并列时，只在并列的人里重新投票。',
              '卧底全部出局，平民获胜。',
              '剩下的卧底人数等于或多于平民，卧底获胜。',
            ],
          },
        ],
      },
      {
        id: 'how-many-spies',
        title: '几个卧底合适？',
        blocks: [
          {
            ul: [
              '3–5 人：1 个卧底。',
              '6–8 人：2 个卧底。',
              '9–12 人：3 个卧底。',
            ],
          },
          { p: '卧底越多，平民越难赢：每投错一个人，卧底就离获胜更近一步。吨吨吨会按人数自动定好卧底人数。' },
        ],
      },
      {
        id: 'variants',
        title: '其他常见玩法',
        blocks: [
          {
            ul: [
              '白板：有一个人拿到的是空白，什么词都没有，只能听别人的描述来装。白板活到最后就算赢。',
              '猜词翻盘：卧底被投出局时可以猜一次平民的词，猜对就反败为胜。',
              '一词描述：每人只能用一个词来描述，节奏更快，也更难。',
            ],
          },
          { p: '这些都是各桌自己的规矩，开局前说好就行。吨吨吨用的是经典玩法。' },
        ],
      },
      {
        id: 'tips',
        title: '平民和卧底的技巧',
        blocks: [
          {
            ul: [
              '平民：描述要让其他平民认出你是自己人，又不能具体到让卧底猜出平民的词。',
              '卧底：一旦怀疑自己是卧底，就猜出平民的词，照着那个词去描述。',
              '第一个发言最难，说得宽泛一点，细节留到后面几轮。',
              '注意谁说话犹豫、谁的描述跟别人很像，跟着说的往往心虚。',
              '别太跳也别太沉默，用模糊描述跟着大家的节奏走。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用吨吨吨玩谁是卧底：手机自动发词',
      intro:
        '吨吨吨会自动选词、安排卧底，每个人的词只显示在自己的 iPhone 或 iPad 上。描述照样当面说，投票在手机上完成。附近的设备通过本地网络连接，不需要互联网。',
      steps: [
        { shot: 'word', title: '按住指纹，看自己的词', body: '开一个附近联机房间，选择谁是卧底，朋友输入房间密码加入。开局后每部手机上的词都是打乱的，按住指纹解密，记住后点“我记住了”。所有人确认后自动开始讨论。' },
        { shot: 'vote', title: '轮流描述，在手机上投票', body: '大家轮流口头描述自己的词。房主点“开始投票”后，每人在自己的手机上选一个人，确认前可以改。出现平票时，只在并列的人里重投。' },
        { shot: 'result', title: '揭晓谁是卧底', body: '得票最多的人出局，之后旁观。分出胜负后，每部手机都会亮出平民词、卧底词和每个人拿到的词。房主可以带大家回到房间，再开一局。' },
      ],
      note: '只有一部手机？直接在首页点谁是卧底，一部手机轮流传：按住指纹看词，点“我记住了”再传给下一位；每轮投完票，在手机上点选出局的人。吨吨吨每种语言都有约 400 组词。',
    },
    faq: [
      ['卧底放几个合适？', '3–5 人放 1 个，6–8 人放 2 个，9–12 人放 3 个。吨吨吨会按人数自动安排。'],
      ['卧底一开始知道自己是卧底吗？', '不知道。每个人只看到一个词。卧底通常要听了别人的描述才反应过来，然后想办法混进去。'],
      ['最少几个人能玩？', '最少 3 个人。3–4 个人一局很快结束，6 人以上放 2 个卧底更好玩。吨吨吨支持 3–12 人。'],
      ['只有一部手机能玩吗？', '能。在吨吨吨首页点谁是卧底，一部手机轮流传着看词。每人一部手机的话，词只显示在自己的屏幕上，投票也互相看不到。'],
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '下一局，让手机来发词',
      body: '下载吨吨吨，谁是卧底、大话骰、真心话大冒险等聚会游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: '誰是臥底',
    summary: '大多數人拿到同一個詞，臥底拿到一個相近的詞。輪流描述，再投票把臥底找出來。',
    meta: {
      title: '誰是臥底規則教學：怎麼玩、怎麼描述、怎麼投票 | ChugChug',
      description:
        '誰是臥底完整規則：平民和臥底拿到相近的兩個詞，輪流描述、投票找出臥底。附詞語怎麼選、臥底放幾個、描述技巧、平票怎麼辦和常見玩法，以及用 ChugChug App 每人一支手機發詞的方法。',
      ogDescription: '誰是臥底完整規則、描述和投票技巧，以及用手機發詞的方法。',
    },
    h1: '誰是臥底規則：怎麼玩、怎麼描述、怎麼投票',
    lead:
      '誰是臥底是聚會上最常見的語言推理遊戲。大多數人拿到同一個詞，臥底拿到一個相近的詞，誰也不知道自己是哪一邊。大家輪流用一句話描述自己的詞，再投票把說得不對勁的人找出來。',
    hook: '不用寫紙條，也不用有人當法官，手機直接發詞。',
    facts: [
      ['人數', '3–12 人'],
      ['道具', '寫著兩個相近詞語的紙條，或每人一支手機（一支輪流傳也行）'],
      ['一局', '約 10–20 分鐘'],
      ['別名', '誰是間諜、Who Is the Spy、Undercover'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分鐘看懂基本規則',
        blocks: [
          {
            ol: [
              '選一對相近的詞，例如「可樂」和「雪碧」。大多數人（平民）拿到其中一個，1 到 3 個人（臥底）拿到另一個。',
              '每人偷偷看自己的詞。沒有人會被告知自己是平民還是臥底。',
              '依序輪流，每人用一句話描述自己的詞，不能直接說出這個詞。',
              '所有人說完後討論並投票，得票最多的人出局。',
              '一輪一輪繼續。平民把臥底全部投出去就贏；臥底人數追平平民，臥底就贏。',
            ],
          },
          {
            example:
              '舉個例子：3 個人，勇敢番茄和快樂馬鈴薯拿到「可樂」，聰明胡蘿蔔拿到「雪碧」，但誰也不知道別人的詞。勇敢番茄說「冰的最好喝」，聰明胡蘿蔔說「是透明的」，快樂馬鈴薯說「喝多了會變胖」。「透明」跟可樂對不上，兩個人都投了聰明胡蘿蔔。他果然是臥底，平民獲勝。',
            shot: 'result',
          },
        ],
      },
      {
        id: 'word-pairs',
        title: '詞語怎麼選',
        blocks: [
          { p: '好不好玩，一大半取決於這對詞。兩個詞要近到大部分描述都說得通，又要遠到遲早有人露餡。' },
          {
            ul: [
              '好詞：可樂和雪碧、饅頭和包子、吉他和小提琴、口紅和護唇膏、計程車和公車。',
              '差太遠（可樂和大象）：臥底第一輪就曝光了。',
              '差太近（腳踏車和自行車）：其實是同一樣東西，誰也分不出來，投票全靠猜。',
              '選在場所有人都熟悉的詞。只有一半人聽得懂的梗，玩起來會一面倒。',
            ],
          },
          { p: '用紙條玩，得有一個人出詞、發紙條，這個人就沒辦法參加。用 App 發詞，所有人都能一起玩。' },
        ],
      },
      {
        id: 'describing',
        title: '描述的規矩和技巧',
        blocks: [
          {
            ul: [
              '只說一句話，不能說出詞本身。多數人也不准說詞裡的字、諧音或英文翻譯。',
              '說的內容要符合自己的詞，最好同時也能套到相近的詞上。',
              '先聽別人怎麼說。如果大部分人的描述都跟你的詞對不太上，你可能就是臥底。',
              '別重複別人說過的描述，聽起來像在抄。',
            ],
          },
        ],
      },
      {
        id: 'voting',
        title: '投票、平票和勝負',
        blocks: [
          { p: '每輪描述完，大家討論一下，然後還在場上的人每人投一票：' },
          {
            ul: [
              '得票最多的人出局，之後只能旁觀，不能再發言。',
              '最高票並列時，只在並列的人裡重新投票。',
              '臥底全部出局，平民獲勝。',
              '剩下的臥底人數等於或多於平民，臥底獲勝。',
            ],
          },
        ],
      },
      {
        id: 'how-many-spies',
        title: '幾個臥底剛好？',
        blocks: [
          {
            ul: [
              '3–5 人：1 個臥底。',
              '6–8 人：2 個臥底。',
              '9–12 人：3 個臥底。',
            ],
          },
          { p: '臥底越多，平民越難贏：每投錯一個人，臥底就離獲勝更近一步。ChugChug 會依人數自動決定臥底人數。' },
        ],
      },
      {
        id: 'variants',
        title: '其他常見玩法',
        blocks: [
          {
            ul: [
              '白板：有一個人拿到的是空白，什麼詞都沒有，只能聽別人的描述來裝。白板活到最後就算贏。',
              '猜詞翻盤：臥底被投出局時可以猜一次平民的詞，猜對就反敗為勝。',
              '一詞描述：每人只能用一個詞來描述，節奏更快，也更難。',
            ],
          },
          { p: '這些都是各桌自己的規矩，開局前說好就行。ChugChug 用的是經典玩法。' },
        ],
      },
      {
        id: 'tips',
        title: '平民和臥底的技巧',
        blocks: [
          {
            ul: [
              '平民：描述要讓其他平民認出你是自己人，又不能具體到讓臥底猜出平民的詞。',
              '臥底：一旦懷疑自己是臥底，就猜出平民的詞，照著那個詞去描述。',
              '第一個發言最難，說得廣一點，細節留到後面幾輪。',
              '注意誰說話猶豫、誰的描述跟別人很像，跟著說的往往心虛。',
              '別太招搖也別太沉默，用模糊描述跟著大家的節奏走。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用 ChugChug 玩誰是臥底：手機自動發詞',
      intro:
        'ChugChug 會自動選詞、安排臥底，每個人的詞只顯示在自己的 iPhone 或 iPad 上。描述照樣當面說，投票在手機上完成。附近的裝置透過區域網路連線，不需要網際網路。',
      steps: [
        { shot: 'word', title: '按住指紋，看自己的詞', body: '開一個附近連線房間，選擇誰是臥底，朋友輸入房間密碼加入。開局後每支手機上的詞都是打亂的，按住指紋解密，記住後點「我記住了」。所有人確認後自動開始討論。' },
        { shot: 'vote', title: '輪流描述，在手機上投票', body: '大家輪流口頭描述自己的詞。房主點「開始投票」後，每人在自己的手機上選一個人，確認前可以改。出現平票時，只在並列的人裡重投。' },
        { shot: 'result', title: '揭曉誰是臥底', body: '得票最多的人出局，之後旁觀。分出勝負後，每支手機都會亮出平民詞、臥底詞和每個人拿到的詞。房主可以帶大家回到房間，再開一局。' },
      ],
      note: '只有一支手機？直接在首頁點誰是臥底，一支手機輪流傳：按住指紋看詞，點「我記住了」再傳給下一位；每輪投完票，在手機上點選出局的人。ChugChug 每種語言都有約 400 組詞。',
    },
    faq: [
      ['臥底放幾個合適？', '3–5 人放 1 個，6–8 人放 2 個，9–12 人放 3 個。ChugChug 會依人數自動安排。'],
      ['臥底一開始知道自己是臥底嗎？', '不知道。每個人只看到一個詞。臥底通常要聽了別人的描述才反應過來，然後想辦法混進去。'],
      ['最少幾個人能玩？', '最少 3 個人。3–4 個人一局很快結束，6 人以上放 2 個臥底更好玩。ChugChug 支援 3–12 人。'],
      ['只有一支手機能玩嗎？', '能。在 ChugChug 首頁點誰是臥底，一支手機輪流傳著看詞。每人一支手機的話，詞只顯示在自己的螢幕上，投票也互相看不到。'],
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '下一局，讓手機來發詞',
      body: '下載 ChugChug，誰是臥底、吹牛骰子、真心話大冒險等聚會遊戲都在手機裡。',
    },
  },

  ja: {
    name: 'ワードウルフ',
    summary: 'ほとんどの人には同じお題、ウルフにだけ少し違うお題が配られます。順番に説明して、投票でウルフを見つけます。',
    meta: {
      title: 'ワードウルフのルールと遊び方：お題の選び方・投票・コツ | ChugChug',
      description:
        'ワードウルフのルールを2分で解説。お題の選び方、正体がばれない説明のしかた、投票と同点のときの決め方、ウルフの人数、市民とウルフそれぞれのコツ、ChugChugでスマホを使って遊ぶ方法まで。',
      ogDescription: 'ワードウルフのルール、市民とウルフのコツ、スマホでお題を配る方法。',
    },
    h1: 'ワードウルフのルールと遊び方',
    lead:
      'ワードウルフは、ことばを使った推理と駆け引きのゲームです。ほとんどの人には同じお題が配られ、少数派の「ウルフ」には少しだけ違うお題が配られます。自分がどちら側かは誰にも知らされません。順番にお題を説明し、話がかみ合わない人を投票で見つけ出します。',
    hook: 'お題カードも進行役もいらない。お題はスマホが配ります。',
    facts: [
      ['人数', '3〜12人'],
      ['道具', '似ている2つのお題を書いた紙、または1人1台のスマホ（1台を回してもOK）'],
      ['時間', '10〜20分'],
      ['別名', 'Undercover、Who Is the Spy、誰是臥底'],
    ],
    sections: [
      {
        id: 'rules',
        title: '1分でわかるルール',
        blocks: [
          {
            ol: [
              '「コーラ」と「サイダー」のような、似ている2つのお題を決めます。多数派の「市民」には片方、1〜3人の「ウルフ」にはもう片方を配ります。',
              '各自こっそり自分のお題を確認します。自分が市民なのかウルフなのかは知らされません。',
              '順番に、お題そのものは言わずに、自分のお題を一言で説明します。',
              '全員が話し終えたら話し合って投票し、いちばん票を集めた人が脱落します。',
              'これをくり返し、ウルフが全員脱落すれば市民の勝ち。残ったウルフが市民と同じ数以上になればウルフの勝ちです。',
            ],
          },
          {
            example:
              '例：3人で遊ぶとします。勇敢なトマトとごきげんなじゃがいもには「コーラ」、かしこいにんじんには「サイダー」が配られましたが、誰も相手のお題を知りません。勇敢なトマトは「冷やすとおいしい」、かしこいにんじんは「透明な飲み物」、ごきげんなじゃがいもは「飲みすぎると太りそう」。「透明」はコーラに合わないので、2人ともかしこいにんじんに投票しました。やはりウルフで、市民の勝ちです。',
            shot: 'result',
          },
        ],
      },
      {
        id: 'word-pairs',
        title: 'いいお題の選び方',
        blocks: [
          { p: '盛り上がるかどうかはお題の組み合わせしだいです。たいていの説明が両方に当てはまるくらい近く、それでもいつか誰かがボロを出すくらいには違う2つを選びましょう。' },
          {
            ul: [
              'いい組み合わせ：うどんとそば、たい焼きとどら焼き、温泉と銭湯、神社とお寺、水族館と動物園。',
              '離れすぎ（コーヒーとゾウ）：ウルフが1周目で正体を明かしてしまいます。',
              '近すぎ（ジーンズとジーパン）：同じものなので誰にも違いがわからず、投票がただの当てずっぽうになります。',
              '全員が知っている言葉にしましょう。一部の人しかわからない内輪ネタは、勝負が一方的になります。',
            ],
          },
          { p: '紙で遊ぶと、誰かがお題を決めて配る必要があり、その人はゲームに参加できません。アプリならお題を配ってくれるので、全員で遊べます。' },
        ],
      },
      {
        id: 'describing',
        title: 'お題の説明のしかた',
        blocks: [
          {
            ul: [
              '説明は一言で、お題そのものは言わないこと。お題の一部を言う、言い換える、外国語に訳すのも禁止にするグループが多いです。',
              '自分のお題について本当のことを言いましょう。似ている別のお題にも当てはまりそうなことだと、なおいいです。',
              '決めつける前によく聞くこと。ほかの人の説明が自分のお題にしっくりこないなら、自分がウルフかもしれません。',
              'ほかの人と同じ説明はくり返さないこと。人のまねをしているように聞こえます。',
            ],
          },
        ],
      },
      {
        id: 'voting',
        title: '投票、同点、勝敗',
        blocks: [
          { p: '全員が説明したら1分ほど話し合い、残っている人がそれぞれ1人に投票します。' },
          {
            ul: [
              'いちばん票を集めた人が脱落します。脱落した人はしゃべらずに、残りのゲームを見守ります。',
              '最多得票が同点なら、同点の人だけを対象にもう一度投票します。',
              'ウルフが全員脱落した時点で市民の勝ちです。',
              '残ったウルフの数が市民と同じか、それより多くなったらウルフの勝ちです。',
            ],
          },
        ],
      },
      {
        id: 'how-many-spies',
        title: 'ウルフは何人？',
        blocks: [
          {
            ul: [
              '3〜5人：ウルフ1人。',
              '6〜8人：ウルフ2人。',
              '9〜12人：ウルフ3人。',
            ],
          },
          { p: 'ウルフが多いほど市民は不利になります。投票を外すたびに、ウルフが勝利に一歩近づくからです。ChugChugは人数に合わせてウルフの数を決めてくれます。' },
        ],
      },
      {
        id: 'variants',
        title: 'よく知られた遊び方とアレンジ',
        blocks: [
          {
            ul: [
              '時間制の話し合い：順番に一言ずつではなく、3分ほど自由に話し合い、投票1回で決着をつける遊び方もよく知られています。',
              'ウルフの逆転：投票で当てられたウルフが市民のお題を当てられたら、ウルフの逆転勝ち。',
              '白紙：1人だけお題がなく、みんなの説明から話を合わせます。最後まで残れば白紙の人の勝ちです。',
              '一言しばり：説明は単語ひとつだけ。テンポが上がり、ぐっと難しくなります。',
            ],
          },
          { p: 'どれもハウスルールなので、始める前に決めておきましょう。ChugChugは、順番に説明して投票で1人ずつ脱落させる遊び方で進みます。' },
        ],
      },
      {
        id: 'tips',
        title: '市民とウルフのコツ',
        blocks: [
          {
            ul: [
              '市民：ほかの市民に仲間だと伝わるくらい具体的に、でもウルフにお題を見抜かれない程度にとどめましょう。',
              'ウルフ：自分がウルフかもと思ったら、市民のお題を推理して、そちらに合わせて説明しましょう。',
              'いちばん最初に話すのがいちばん難しい役です。説明はざっくりにして、細かいことは次の周に回しましょう。',
              '言いよどむ人や、ほかの人の説明とそっくりな人に注目。人の話に乗っかっていることがよくあります。',
              '話しすぎず、黙りすぎず。周りのペースに合わせたあいまいな説明がいちばん目立ちません。',
            ],
          },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'ChugChugでワードウルフ：お題はアプリが配る',
      intro:
        'ChugChugがお題の組み合わせとウルフを決め、それぞれのお題を本人のiPhoneやiPadにだけ表示します。説明はこれまでどおり口で言い、投票はスマホで行います。近くの端末どうしはローカルネットワークでつながるので、インターネットは不要です。',
      steps: [
        { shot: 'word', title: '長押しで自分のお題を見る', body: 'ホームの「⋯」から「近くで対戦を始める」を選んでルームを作り、ワードウルフを選びます。友達はルームコードで参加します。お題は伏せて表示されるので、指紋マークを長押しして確認し、「覚えた」をタップ。全員がそろうと話し合いが始まります。' },
        { shot: 'vote', title: '順番に説明して、スマホで投票', body: '順番に、口で自分のお題を説明します。ホストが「投票を始める」をタップしたら、各自の端末で1人を選びます。「投票を確定」するまでは選び直せます。同点なら、同点の人だけを対象にもう一度投票します。' },
        { shot: 'result', title: 'ウルフは誰だった？', body: 'いちばん票を集めた人は脱落し、それ以降は観戦になります。勝敗が決まると、全員の端末に市民のお題とウルフのお題、そして誰がどちらだったかが表示されます。ホストは「ルームに戻る」で次のゲームへ進めます。' },
      ],
      note: 'スマホが1台しかない？ ホームでワードウルフをタップし、1台を回して遊べます。長押しでお題を見て「覚えた」をタップし、次の人に渡しましょう。投票のあとは、脱落した人をタップします。日本語のお題は約180組あります。',
    },
    faq: [
      ['ウルフは何人がいい？', '3〜5人ならウルフ1人、6〜8人なら2人、9〜12人なら3人が目安です。ChugChugは人数に合わせて自動で決めます。'],
      ['ウルフは自分がウルフだと知っている？', '最初は知りません。全員、お題がひとつ見えるだけです。ウルフはたいていほかの人の説明から気づき、そこから話を合わせにいきます。'],
      ['何人から遊べる？', '3人から遊べます。3〜4人だとすぐ決着がつくので、6人以上でウルフ2人にするともっと楽しめます。ChugChugは3〜12人に対応しています。'],
      ['スマホ1台でも遊べる？', '遊べます。ChugChugのホームでワードウルフを開き、1台を回してお題を配ります。1人1台なら、お題は自分の画面にだけ表示され、投票もほかの人には見えません。'],
      ['ChugChugは無料？', 'はい。ChugChugはApp Storeから無料でダウンロードでき、広告もアカウント登録もありません。'],
    ],
    cta: {
      title: '次のゲームは、お題をアプリにおまかせ',
      body: 'ChugChugをダウンロードして、ワードウルフ、ライアーズダイス、真実か挑戦かなどのパーティーゲームをスマホで。',
    },
  },
};
