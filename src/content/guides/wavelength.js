// Wavelength / 心电感应 / 心電感應 / 以心伝心. A landscape game: the app turns its UI sideways, so the
// screenshots are rotated upright to 1041×480 (see `landscape`). The target only shows while
// the Psychic holds VIEW; in frames where the simulator drew its island over that hold, the
// island was replaced with the identical background from the same screen without the hold.
// Each language's worked example follows the round shown in its own screenshots.

export default {
  updated: '2026-12-13',
  gameId: 'wavelength',
  alternateNames: ['Wavelength', '心电感应', '心電感應', '以心伝心', 'ウェーブレングス'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant', ja: 'ja' },
  heroShot: 'result',
  landscape: true,

  en: {
    name: 'Wavelength',
    summary: 'The clue giver sees a hidden target and gives one example. Everyone else turns the dial to where they think it is.',
    meta: {
      title: 'Wavelength Rules: How to Play the Psychic Dial Game | ChugChug',
      description:
        'Learn Wavelength in two minutes: one Psychic sees a hidden target between two opposites, gives one clue, and everyone else turns the dial to find it. Rules, clue tips, scoring and how to play with just one phone in ChugChug.',
      ogDescription: 'Wavelength rules, clue tips and scoring, plus how to play with one phone as the dial.',
    },
    h1: 'Wavelength Rules: How to Give a Clue and Find the Target',
    lead:
      'Wavelength is a party game about how alike you think. One player, the Psychic, secretly sees a target somewhere between two opposites, like Cold and Hot, and gives a single clue. Everyone else turns the dial to where they think it is.',
    hook: 'No board needed: one phone is the dial.',
    facts: [
      ['Players', '2 or more, in the same room'],
      ['You need', 'One phone, or the board game'],
      ['Round', 'About 3 minutes'],
      ['Also called', '心电感应 (in Chinese)'],
    ],
    sections: [
      {
        id: 'rules',
        title: 'The rules in one minute',
        blocks: [
          {
            ol: [
              'Pick a Psychic. Only they look at the screen, which shows a pair of opposites such as Cold ↔ Hot.',
              'The Psychic secretly checks where the target sits on the dial between the two ends, then hides it.',
              'The Psychic gives one clue: something that belongs at that point on the scale. For a target a little past the middle toward Hot, "warm bath water" works.',
              'Everyone else talks it over and turns the pointer to where they think the target is, then locks it in.',
              'Reveal the target. The closer the pointer, the better the result. Then the next player becomes the Psychic.',
            ],
          },
          {
            example:
              'Example: the pair is Noncompetitive ↔ Highly Competitive, and the target sits low, at about 18. The Psychic says "mini golf on a first date". The group decides it is friendly but not zero effort and sets the pointer at 25. The target is about 7 away: GOOD.',
            shot: 'result',
          },
        ],
      },
      {
        id: 'clues',
        title: 'How to give a good clue',
        blocks: [
          {
            ul: [
              'Name one thing, person, place or situation. Never a number or a direction: "about 70" or "a bit right of the middle" breaks the game.',
              'Do not reuse the words on the dial.',
              'Pick something the whole table knows. A shared memory, like "our last road trip", can be a perfect clue in the right group.',
              'Once the clue is out, say nothing more and keep a straight face while the others argue.',
            ],
          },
          { p: 'Guessers: think out loud. Use the two ends as reference points ("is it more competitive than a pub quiz?") and agree before you lock the pointer.' },
        ],
      },
      {
        id: 'scoring',
        title: 'Reading the result',
        blocks: [
          { p: 'The dial runs from 0 to 100. ChugChug measures how far the pointer landed from the target and gives the round one of four results:' },
          {
            ul: [
              '0–3 away: PERFECT, the centre band.',
              '4–9 away: GOOD.',
              '10–15 away: OKAY.',
              '16 or more: FAIL.',
            ],
          },
          { p: 'The app does not keep a running score. Agree before you start what each result means, such as a forfeit for FAIL. Want points? Give 4, 3 and 2 for the three bands and play to 10.' },
        ],
      },
      {
        id: 'board-game',
        title: 'The board game and team play',
        blocks: [
          { p: 'Wavelength is also a board game, designed by Alex Hague, Justin Vickers and Wolfgang Warsch and published in 2019. There, two teams take turns: the Psychic\'s team scores 4, 3 or 2 points by how close they get, the other team can steal 1 point by guessing whether the target is left or right of the pointer, and the first team to 10 wins.' },
          { p: 'You can play the team version the same way with ChugChug as the dial and a piece of paper for the score.' },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'Play Wavelength in ChugChug: one phone, no board',
      intro:
        'ChugChug turns one iPhone or iPad into the dial. It picks the pair and the target, hides the target until the Psychic holds it up, and measures the error for you. 188 pairs in English, and no internet needed.',
      steps: [
        { shot: 'pair', title: 'The Psychic checks the pair', body: 'Tap Wavelength on the home screen; the game runs sideways. Only the Psychic looks: the screen shows a pair of opposites. Tap NEW PAIR for a different one, or START GAME.' },
        { shot: 'view', title: 'Press and hold VIEW', body: 'The Psychic holds the VIEW button in the middle of the dial. Coloured bands show where the target is; let go and they disappear.' },
        { shot: 'memory', title: 'Memorized? Hand it over', body: 'After you let go, the app asks Did you memorize it? Tap SHOW AGAIN for another look, or I MEMORIZED IT. Then give your clue and turn the phone to the group.' },
        { shot: 'guess', title: 'The group places the pointer', body: 'Drag the pointer around the dial to where you think the target is, then tap CONFIRM in the middle.' },
        { shot: 'result', title: 'Reveal, then pass it on', body: 'The bands reappear around your pointer with the verdict: PERFECT, GOOD, OKAY or FAIL. Tap NEXT ROUND for a new pair and hand the phone to the next Psychic.' },
      ],
      note: 'Playing with a bigger group? Cast Wavelength to a TV so the whole room can see the dial. While the Psychic peeks at the target, the TV shows that the target is hidden.',
    },
    faq: [
      ['How many people do you need for Wavelength?', 'Two can play: one gives the clue, the other guesses, then you swap. It gets livelier with more people arguing over the pointer. The board game splits players into two teams.'],
      ['Can the Psychic say a number?', 'No. The clue has to be an example, not a position, and the Psychic cannot add hints once the group starts talking.'],
      ['Is this the Wavelength board game?', 'ChugChug\'s Wavelength is a phone version of the same idea. The phone replaces the dial and the hidden target; teams and scoring are up to you.'],
      ['Does it need an internet connection?', 'No. Everything, including all the pairs, runs on one phone.'],
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'Find out who is on your wavelength',
      body: 'Download ChugChug for Wavelength, Heads Up, Undercover and more party games on your phone.',
    },
  },

  zh: {
    name: '心电感应',
    summary: '出题人偷看目标落在两个极端之间的哪里，只给一个例子，其他人转动指针来猜。',
    meta: {
      title: '心电感应（Wavelength）规则：怎么出题、怎么猜 | 吨吨吨',
      description:
        '心电感应（Wavelength）完整规则：出题人偷看两个极端之间的目标位置，只给一个例子，其他人转动指针去猜。附出题技巧、误差判定和计分方法，以及用吨吨吨一部手机就能玩的方法。',
      ogDescription: '心电感应（Wavelength）规则、出题技巧和误差判定，一部手机就是拨盘。',
    },
    h1: '心电感应规则：一个例子，看你们有多默契',
    lead:
      '心电感应（英文叫 Wavelength）是一个考验默契的聚会游戏。出题人偷偷看到目标落在两个极端之间的哪里，比如“冷 ↔ 热”，然后只给一个例子。其他人根据这个例子，把指针转到他们认为的位置。',
    hook: '不用买桌游，一部手机就是拨盘。',
    facts: [
      ['人数', '2 人以上，同处一室'],
      ['道具', '一部手机，或 Wavelength 桌游'],
      ['一轮', '约 3 分钟'],
      ['英文名', 'Wavelength'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分钟看懂基本规则',
        blocks: [
          {
            ol: [
              '选一位出题人（也叫发报员）。只有出题人看屏幕，上面是一组相反的词，比如“冷 ↔ 热”。',
              '出题人偷偷查看目标落在两端之间的哪个位置，看完藏起来。',
              '出题人给一个例子：一个刚好落在这个程度的东西。目标略微偏向“热”，可以说“温开水”。',
              '其他人一起讨论，把指针转到他们认为的目标位置，然后锁定。',
              '揭晓目标，指针离得越近，结果越好。然后换下一个人当出题人。',
            ],
          },
          {
            example:
              '举个例子：词组是“放松 ↔ 紧张”，目标在偏放松的一侧，大约 29。出题人说：“排队等奶茶。”大家觉得排队多少有点急，把指针拖到了 38 左右。揭晓：差了不到 10，结果是“顶级”。',
            shot: 'result',
          },
        ],
      },
      {
        id: 'clues',
        title: '怎么出一个好例子',
        blocks: [
          {
            ul: [
              '说一个具体的东西、人、地方或场景。不能说数字或方向，“70 左右”“偏右一点”都是犯规。',
              '不要直接用拨盘两端的词。',
              '选在场所有人都知道的东西。一段共同回忆，比如“我们上次自驾游”，在熟人局里往往是最好的例子。',
              '例子说出口后就不能再补充，其他人争论时也要绷住表情。',
            ],
          },
          { p: '猜的人：把想法说出来。拿两端做参照（“这比开会发言还紧张吗？”），大家商量好再锁定指针。' },
        ],
      },
      {
        id: 'scoring',
        title: '误差怎么判定',
        blocks: [
          { p: '拨盘从 0 到 100。吨吨吨会算出指针离目标有多远，给出四档结果：' },
          {
            ul: [
              '误差 0–3：夯，正中中心区。',
              '误差 4–9：顶级。',
              '误差 10–15：NPC。',
              '误差 16 以上：拉完了。',
            ],
          },
          { p: 'App 不会累计分数。开局前约定好每档结果对应什么，比如“拉完了”就接受惩罚。想计分的话，三档分别记 4、3、2 分，先到 10 分的获胜。' },
        ],
      },
      {
        id: 'board-game',
        title: '桌游版和分队玩法',
        blocks: [
          { p: 'Wavelength 原本是一款桌游，由 Alex Hague、Justin Vickers 和 Wolfgang Warsch 设计，2019 年出版。桌游里分成两队轮流出题：出题方按离目标的远近得 4、3 或 2 分；另一队可以猜目标在指针的左边还是右边，猜对抢 1 分；先到 10 分的队伍获胜。' },
          { p: '想玩分队版，用吨吨吨当拨盘，再拿张纸记分就行。' },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用吨吨吨玩心电感应：一部手机，不用桌游',
      intro:
        '吨吨吨把一部 iPhone 或 iPad 变成拨盘：自动抽词组和目标，只在出题人按住时显示目标，还会帮你算误差。内置 201 组词，不需要联网。',
      steps: [
        { shot: 'pair', title: '出题人确认词组', body: '在首页点“心电感应”，游戏会横过来显示。只有出题人看屏幕：上面是一组相反的词。点“更换词组”换一组，满意了就点“开始游戏”。' },
        { shot: 'view', title: '长按“查看”', body: '出题人按住拨盘中间的“查看”，彩色区域就是目标的位置；一松手就消失。' },
        { shot: 'memory', title: '记住了就交出去', body: '松手后会问“记住目标位置了吗?”。点“再看一次”可以再看，点“我记住了”进入下一步。然后说出你的例子，把手机转给大家。' },
        { shot: 'guess', title: '大家拖动指针', body: '在拨盘上拖动指针，转到你们认为的目标位置，然后点中间的“确认”。' },
        { shot: 'result', title: '揭晓，换人出题', body: '彩色区域会重新出现在指针周围，并给出结果：夯、顶级、NPC 或拉完了。点“下一轮”换一组词，手机交给下一位出题人。' },
      ],
      note: '人多的时候，可以把心电感应投到电视上，让全场都看到拨盘。出题人查看目标时，电视上会提示目标暂不显示，不会泄露位置。',
    },
    faq: [
      ['心电感应几个人玩？', '2 个人就能玩：一个出题，一个猜，然后交换。人越多，大家围着指针争论越热闹。桌游版会分成两队。'],
      ['出题人能说数字吗？', '不能。只能举例子描述程度，不能直接给位置；大家开始讨论后，出题人也不能再补充提示。'],
      ['这就是 Wavelength 桌游吗？', '吨吨吨的心电感应是同一个玩法的手机版：手机代替了拨盘和隐藏的目标，分队和计分由你们自己决定。'],
      ['需要联网吗？', '不需要。所有词组都在手机里，一部手机就能玩。'],
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '看看谁和你同频',
      body: '下载吨吨吨，心电感应、猜词游戏、谁是卧底等聚会游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: '心電感應',
    summary: '出題人偷看目標落在兩個極端之間的哪裡，只給一個例子，其他人轉動指針來猜。',
    meta: {
      title: '心電感應（Wavelength）規則：怎麼出題、怎麼猜 | ChugChug',
      description:
        '心電感應（Wavelength）完整規則：出題人偷看兩個極端之間的目標位置，只給一個例子，其他人轉動指針去猜。附出題技巧、誤差判定和計分方法，以及用 ChugChug 一支手機就能玩的方法。',
      ogDescription: '心電感應（Wavelength）規則、出題技巧和誤差判定，一支手機就是轉盤。',
    },
    h1: '心電感應規則：一個例子，看你們有多默契',
    lead:
      '心電感應（英文叫 Wavelength）是一個考驗默契的派對遊戲。出題人偷偷看到目標落在兩個極端之間的哪裡，例如「冷 ↔ 熱」，然後只給一個例子。其他人根據這個例子，把指針轉到他們認為的位置。',
    hook: '不用買桌遊，一支手機就是轉盤。',
    facts: [
      ['人數', '2 人以上，同處一室'],
      ['道具', '一支手機，或 Wavelength 桌遊'],
      ['一輪', '約 3 分鐘'],
      ['英文名', 'Wavelength'],
    ],
    sections: [
      {
        id: 'rules',
        title: '一分鐘看懂基本規則',
        blocks: [
          {
            ol: [
              '選一位出題人（也叫發報員）。只有出題人看螢幕，上面是一組相反的詞，例如「冷 ↔ 熱」。',
              '出題人偷偷查看目標落在兩端之間的哪個位置，看完藏起來。',
              '出題人給一個例子：一個剛好落在這個程度的東西。目標稍微偏向「熱」，可以說「溫開水」。',
              '其他人一起討論，把指針轉到他們認為的目標位置，然後鎖定。',
              '揭曉目標，指針離得越近，結果越好。然後換下一個人當出題人。',
            ],
          },
          {
            example:
              '舉個例子：詞組是「路人感 ↔ 明星感」，目標很靠明星感那一側，大約 83。出題人說：「選秀節目冠軍。」大家把指針拖到 82 左右。揭曉：幾乎正中目標，落在中心區，結果是「夯」。',
            shot: 'result',
          },
        ],
      },
      {
        id: 'clues',
        title: '怎麼出一個好例子',
        blocks: [
          {
            ul: [
              '說一個具體的東西、人、地方或場景。不能說數字或方向，「70 左右」「偏右一點」都是犯規。',
              '不要直接用轉盤兩端的詞。',
              '選在場所有人都知道的東西。一段共同回憶，例如「我們上次去墾丁」，在熟人局裡往往是最好的例子。',
              '例子說出口後就不能再補充，其他人爭論時也要忍住表情。',
            ],
          },
          { p: '猜的人：把想法說出來。拿兩端當參考（「這比網紅還有明星感嗎？」），大家商量好再鎖定指針。' },
        ],
      },
      {
        id: 'scoring',
        title: '誤差怎麼判定',
        blocks: [
          { p: '轉盤從 0 到 100。ChugChug 會算出指針離目標有多遠，給出四檔結果：' },
          {
            ul: [
              '誤差 0–3：夯，正中中心區。',
              '誤差 4–9：超猛。',
              '誤差 10–15：普。',
              '誤差 16 以上：爛爆。',
            ],
          },
          { p: 'App 不會累計分數。開局前約定好每檔結果代表什麼，例如「爛爆」就接受懲罰。想計分的話，三檔分別記 4、3、2 分，先到 10 分的獲勝。' },
        ],
      },
      {
        id: 'board-game',
        title: '桌遊版和分隊玩法',
        blocks: [
          { p: 'Wavelength 原本是一款桌遊，由 Alex Hague、Justin Vickers 和 Wolfgang Warsch 設計，2019 年出版。桌遊裡分成兩隊輪流出題：出題方依離目標的遠近得 4、3 或 2 分；另一隊可以猜目標在指針的左邊還是右邊，猜對搶 1 分；先到 10 分的隊伍獲勝。' },
          { p: '想玩分隊版，用 ChugChug 當轉盤，再拿張紙記分就行。' },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: '用 ChugChug 玩心電感應：一支手機，不用桌遊',
      intro:
        'ChugChug 把一支 iPhone 或 iPad 變成轉盤：自動抽詞組和目標，只在出題人按住時顯示目標，還會幫你算誤差。內建 202 組詞，不需要連網。',
      steps: [
        { shot: 'pair', title: '出題人確認詞組', body: '在首頁點「心電感應」，遊戲會橫過來顯示。只有出題人看螢幕：上面是一組相反的詞。點「更換詞組」換一組，滿意了就點「開始遊戲」。' },
        { shot: 'view', title: '長按「查看」', body: '出題人按住轉盤中間的「查看」，彩色區域就是目標的位置；一放開就消失。' },
        { shot: 'memory', title: '記住了就交出去', body: '放開後會問「記住目標位置了嗎?」。點「再看一次」可以再看，點「我記住了」進入下一步。然後說出你的例子，把手機轉給大家。' },
        { shot: 'guess', title: '大家拖動指針', body: '在轉盤上拖動指針，轉到你們認為的目標位置，然後點中間的「確認」。' },
        { shot: 'result', title: '揭曉，換人出題', body: '彩色區域會重新出現在指針周圍，並給出結果：夯、超猛、普或爛爆。點「下一輪」換一組詞，手機交給下一位出題人。' },
      ],
      note: '人多的時候，可以把心電感應投放到電視上，讓全場都看到轉盤。出題人查看目標時，電視上會提示目標暫不顯示，不會洩露位置。',
    },
    faq: [
      ['心電感應幾個人玩？', '2 個人就能玩：一個出題，一個猜，然後交換。人越多，大家圍著指針爭論越熱鬧。桌遊版會分成兩隊。'],
      ['出題人能說數字嗎？', '不能。只能舉例子描述程度，不能直接給位置；大家開始討論後，出題人也不能再補充提示。'],
      ['這就是 Wavelength 桌遊嗎？', 'ChugChug 的心電感應是同一個玩法的手機版：手機取代了轉盤和隱藏的目標，分隊和計分由你們自己決定。'],
      ['需要連網嗎？', '不需要。所有詞組都在手機裡，一支手機就能玩。'],
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '看看誰和你同頻',
      body: '下載 ChugChug，心電感應、猜詞遊戲、誰是臥底等派對遊戲都在手機裡。',
    },
  },

  ja: {
    name: '以心伝心',
    summary: '出題者だけが目標の位置を見て、ヒントを1つ出します。ほかの全員は、目標がありそうな位置に針を合わせます。',
    meta: {
      title: '以心伝心（Wavelength）のルールと遊び方：ヒントで目標を当てるゲーム | ChugChug',
      description:
        '以心伝心（Wavelength）の遊び方を2分で解説。ヒント役だけが両端のお題の間に隠れた目標を見て、ヒントを1つ出し、ほかの全員で針を合わせます。ルール、ヒントのコツ、判定のしかた、スマホ1台で遊べるChugChugまで。',
      ogDescription: '以心伝心のルール、ヒントのコツと判定。スマホ1台がダイヤルになります。',
    },
    h1: '以心伝心（Wavelength）のルール：ヒントの出し方と目標の当て方',
    lead:
      '以心伝心（Wavelength）は、感覚がどれだけ近いかを試すパーティーゲームです。ヒント役が「冷たい」と「熱い」のような両端のお題の間にある目標をこっそり確認し、ヒントを1つだけ出します。ほかの全員は、目標がありそうな位置に針を合わせます。',
    hook: 'ボードは不要。スマホ1台がダイヤルになります。',
    facts: [
      ['人数', '2人以上、同じ部屋で'],
      ['道具', 'スマホ1台、またはボードゲーム'],
      ['1ラウンド', '約3分'],
      ['別名', 'Wavelength、ウェーブレングス、心电感应'],
    ],
    sections: [
      {
        id: 'rules',
        title: '1分でわかるルール',
        blocks: [
          {
            ol: [
              'ヒント役を1人決めます。画面を見るのはヒント役だけ。「冷たい ↔ 熱い」のような両端のお題が表示されます。',
              'ヒント役は、両端の間のどこに目標があるかをこっそり確認して、また隠します。',
              'ヒント役は、その位置に当てはまるものをヒントとして1つ出します。真ん中から少し熱い寄りの目標なら「ぬるめのお風呂」のように。',
              'ほかの全員で相談して、目標がありそうな位置に針を動かし、確定します。',
              '目標を表示します。針が近いほどいい結果です。次は別の人がヒント役になります。',
            ],
          },
          {
            example:
              '例：お題は「冷たい ↔ 熱い」で、目標はかなり冷たい側の15あたり。ヒント役は「冷蔵庫から出したばかりの麦茶」と言いました。みんなは「冷たいけど氷ほどじゃない」と考えて、針を22あたりに。ずれは約7で、判定は「お見事」です。',
            shot: 'result',
          },
        ],
      },
      {
        id: 'clues',
        title: 'いいヒントの出し方',
        blocks: [
          {
            ul: [
              'もの、人、場所、場面を1つだけ挙げます。数字や方向はなし。「70くらい」「真ん中より少し右」と言ってしまうとゲームになりません。',
              '両端のお題の言葉をそのまま使わないこと。',
              'テーブルの全員が知っているものを選びます。「この前のドライブ」のような共通の思い出は、メンバーによっては完璧なヒントになります。',
              'ヒントを出したら、あとは何も言わず、みんなが議論している間もポーカーフェイスで。',
            ],
          },
          { p: '回答側は、考えていることを口に出しましょう。両端を目安にして（「真夏のプールより冷たい？」）、針を確定する前に全員で決めます。' },
        ],
      },
      {
        id: 'scoring',
        title: '結果の見方',
        blocks: [
          { p: 'ダイヤルの目盛りは0〜100です。ChugChugは針と目標のずれを測り、ラウンドの結果を4段階で表示します。' },
          {
            ul: [
              'ずれ0〜3：パーフェクト（中央の帯）。',
              'ずれ4〜9：お見事。',
              'ずれ10〜15：あと少し。',
              'ずれ16以上：はずれ。',
            ],
          },
          { p: 'アプリは得点を集計しません。それぞれの結果で何をするか、たとえば「はずれなら罰ゲーム」のように、始める前に決めておきましょう。得点制にしたいなら、3つの帯に4点、3点、2点をつけて、先に10点を取ったら勝ちにします。' },
        ],
      },
      {
        id: 'board-game',
        title: 'ボードゲーム版とチーム戦',
        blocks: [
          { p: 'Wavelengthはボードゲームとしても知られています。アレックス・ヘイグ、ジャスティン・ヴィッカーズ、ヴォルフガング・ヴァルシュがデザインし、2019年に発売されました。ボードゲーム版では2チームが交互にプレイします。ヒント役のチームは近さに応じて4点、3点、2点を獲得し、相手チームは目標が針の左右どちらにあるかを当てれば1点を奪えます。先に10点を取ったチームの勝ちです。' },
          { p: 'ChugChugをダイヤルにして、得点を紙に書いておけば、同じようにチーム戦で遊べます。' },
        ],
      },
    ],
    app: {
      id: 'in-the-app',
      title: 'ChugChugで以心伝心：スマホ1台、ボードなし',
      intro:
        'ChugChugを使えば、iPhoneやiPad 1台がダイヤルになります。お題と目標を選び、ヒント役が長押しするまで目標を隠し、ずれも測ってくれます。日本語のお題は96組。インターネットは不要です。',
      steps: [
        { shot: 'pair', title: 'ヒント役がお題を確認', body: 'ホームで以心伝心をタップすると、画面が横向きになります。見るのはヒント役だけ。両端のお題が表示されます。別のお題にするなら「別のお題」、決まったら「ゲーム開始」をタップします。' },
        { shot: 'view', title: '「見る」を長押し', body: 'ヒント役はダイヤルの中央にある「見る」を長押しします。色の帯が目標の位置を示し、指を離すと消えます。' },
        { shot: 'memory', title: '覚えたら渡す', body: '指を離すと「覚えましたか？」と聞かれます。もう一度確認するなら「もう一度見る」、大丈夫なら「覚えた」をタップ。ヒントを出して、スマホをみんなに向けます。' },
        { shot: 'guess', title: 'みんなで針を合わせる', body: '目標がありそうな位置まで、ダイヤルの針をドラッグします。決まったら中央の「確定」をタップします。' },
        { shot: 'result', title: '結果を見て、次の人へ', body: '針のまわりに色の帯が現れ、パーフェクト、お見事、あと少し、はずれのいずれかが表示されます。「次のラウンド」をタップすると新しいお題になるので、次のヒント役にスマホを渡しましょう。' },
      ],
      note: '大人数で遊ぶなら、以心伝心をテレビに映せば部屋の全員でダイヤルを見られます。ヒント役が目標を確認している間、テレビには目標が隠れていることだけが表示されます。',
    },
    faq: [
      ['何人で遊べる？', '2人から遊べます。1人がヒントを出し、もう1人が当てて、交代します。人数が増えるほど、針の位置をめぐる議論がにぎやかになります。ボードゲーム版は2チームに分かれて遊びます。'],
      ['ヒント役は数字を言ってもいい？', 'いいえ。ヒントは位置ではなく具体例で出します。みんなが相談を始めたら、ヒント役はそれ以上ヒントを足せません。'],
      ['ボードゲームのWavelengthと同じ？', 'ChugChugの以心伝心は、同じアイデアをスマホで遊べるようにしたものです。ダイヤルと隠れた目標をスマホが受け持ち、チーム分けや得点はみんなで決めます。'],
      ['インターネット接続は必要？', 'いいえ。すべてのお題を含め、スマホ1台だけで動きます。'],
      ['ChugChugは無料？', 'はい。ChugChugはApp Storeから無料でダウンロードでき、広告もアカウント登録もありません。'],
    ],
    cta: {
      title: '誰と以心伝心か、確かめよう',
      body: 'ChugChugをダウンロードして、以心伝心、お題当て、ワードウルフなどのパーティーゲームをスマホで。',
    },
  },
};
