// Most Likely To / 公开处刑 / 公開處刑. A landscape game: the app turns its UI sideways, so
// the screenshots are rotated upright to 1041×480 (see `landscape`). They were captured
// at the Mild level; each example quotes the prompt in that language's screenshot.

export default {
  updated: '2026-12-13',
  gameId: 'execution',
  alternateNames: ['Most Likely To', 'Who\'s Most Likely To', '公开处刑', '公開處刑', '谁最可能', '誰最可能'],
  shotDir: { en: 'en', zh: 'zh', 'zh-Hant': 'zh-Hant' },
  heroShot: 'question',
  landscape: true,

  en: {
    name: 'Most Likely To',
    meta: {
      title: 'Most Likely To Rules: How to Play the Pointing Game | ChugChug',
      description:
        'How to play Most Likely To: read a prompt, count down, and everyone points at once. Who takes the penalty, ties, three intensity levels, ground rules and variants, plus over 950 prompts in the ChugChug iPhone app.',
      ogDescription: 'Most Likely To rules: read, count down, point. Plus over 950 prompts on your phone.',
    },
    h1: 'Most Likely To Rules: How to Play',
    lead:
      'Most Likely To is the party game where the group votes with fingers. Someone reads a prompt like "Who is most likely to sing at a funeral?", everyone counts down, and on "point" the whole table points at the person who fits best. The most-pointed player takes the penalty.',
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
              'The player with the most fingers on them takes the penalty. In a tie, everyone tied takes it, and so does anyone who didn\'t point.',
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
          { p: 'The countdown is the whole trick. If people point one by one, the last few just follow the crowd, and nobody has to own their vote. Pointing at the same moment means every finger is an honest answer, and the reveal is the funny part.' },
          { p: 'That is also why not pointing costs a penalty: otherwise the safest move is to sit out every awkward prompt.' },
        ],
      },
      {
        id: 'levels',
        title: 'Pick an intensity that fits the room',
        blocks: [
          { p: 'The prompts decide how spicy the game gets. Agree on a level before you start, and go with the most cautious person at the table.' },
          {
            ul: [
              'Mild: friendly prompts about harmless quirks, like who sings loudest in the shower. Good for new friends and mixed groups.',
              'Savage: prompts that roast bad habits and questionable choices. For friends who can take a joke.',
              'Wicked: the bold ones. Only for close friends and adults who have all opted in.',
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
              'It\'s a joke, not a verdict. Skip any prompt that would hit a real sore spot for someone at the table.',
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
              'Defense speech: the most-pointed player gets 20 seconds to argue. If the table changes its mind, the penalty goes to the runner-up.',
              'Scoreboard: no penalties during the game; keep a tally, and whoever has the most votes at the end does one final forfeit.',
              'Secret ballot: for touchier prompts, everyone writes a name on paper and reveals at once.',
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
        { shot: 'point', title: 'Point!', body: 'When POINT! appears, everyone points at once. The most-pointed players and anyone who didn\'t point take the penalty. Tap the screen for the next prompt.' },
      ],
      note: 'ChugChug brings the prompts and the countdown; counting fingers and handing out penalties is up to your table. To change the intensity, close the game and pick another. You can also cast it to a TV so the whole room sees the prompt.',
    },
    faq: [
      ['How many players do you need?', 'Three or more. It is best with five to ten, when a vote can really pile up on someone.'],
      ['What happens in a tie?', 'Everyone tied for the most fingers takes the penalty. That is the rule in the ChugChug app, and it keeps the game moving without a recount.'],
      ['Can you point at yourself?', 'No. You have to pick someone else, which is what makes it a vote.'],
      ['What if someone doesn\'t point?', 'They take the penalty too. Otherwise the easy way out is to sit out every awkward prompt.'],
      ['Is Most Likely To OK for people who just met?', 'Yes, at the Mild level. Its prompts poke fun at harmless quirks, so nobody gets roasted by people they barely know.'],
      ['Is ChugChug free?', 'Yes. ChugChug is a free download on the App Store, with no ads and no account required.'],
    ],
    cta: {
      title: 'Three, two, one, download',
      body: 'Download ChugChug for Most Likely To, Truth or Dare, Undercover and more party games on your phone.',
    },
  },

  zh: {
    name: '公开处刑',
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
              '开局前约好惩罚：喝一口、做个小惩罚，或者在记分板上记一分。',
              '一个人大声读出一道“谁最可能……”的题目。',
              '大家一起倒数：3、2、1。',
              '喊到“指”的瞬间，所有人同时指向最符合题目的人。不能指自己。',
              '被指最多的人接受惩罚。平票的话，并列的人一起罚；没有指人的人也要罚。',
              '读下一题，继续。',
            ],
          },
          {
            example:
              '举个例子：题目是“谁最可能在买咖啡时非要在杯子上写一个奇怪的名字？”3、2、1，指！四根手指指向小林，小周还在犹豫没出手。小林因为“人设太准”受罚，小周因为没指人也一起受罚，然后读下一题。',
            shot: 'point',
          },
        ],
      },
      {
        id: 'why-together',
        title: '为什么要一起指',
        blocks: [
          { p: '倒数就是这个游戏的精髓。如果一个一个指，后面的人只会跟着大多数走，谁也不用为自己的选择负责。同一瞬间出手，每根手指都是真心话，揭晓的那一刻才最好笑。' },
          { p: '这也是没指人也要受罚的原因：不然遇到尴尬的题，最安全的做法就是每次都不出手。' },
        ],
      },
      {
        id: 'levels',
        title: '选一个合适的强度',
        blocks: [
          { p: '题目决定了游戏有多“狠”。开局前先定好强度，以最保守的那个人为准。' },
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
              '这是玩笑，不是审判。会戳到某人真实痛处的题，直接跳过。',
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
              '匿名投票：遇到敏感的题，每人把名字写在纸上，同时亮出来。',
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
        '吨吨吨把一副公开处刑题卡和倒数器装进了一部 iPhone 或 iPad。选好强度，把手机横过来放在桌子中间就能开始。不需要联网，也不用注册账号。',
      steps: [
        { shot: 'question', title: '读出题目', body: '在首页点“公开处刑”，选一个强度：人畜无害、友尽边缘或全员恶人。把手机放在大家都看得到的地方，由一个人大声读题。' },
        { shot: 'countdown', title: '点“3, 2, 1”', body: '手机替全桌倒数，谁也没法等别人先出手再跟票。' },
        { shot: 'point', title: '指！', body: '屏幕出现“指！”时，所有人同时指人。被指最多的人和没有指人的人接受惩罚。轻点屏幕进入下一题。' },
      ],
      note: '吨吨吨负责出题和倒数，数票和惩罚由你们自己来。想换强度，退出后重新选一个就行。也可以投屏到电视上，让全场都看到题目。',
    },
    faq: [
      ['几个人玩合适？', '3 个人以上就能玩，5 到 10 个人最好，票数才能真正“堆”到某个人身上。'],
      ['平票怎么办？', '并列最多的人一起受罚。吨吨吨里就是这么规定的，不用重新投票，节奏不断。'],
      ['可以指自己吗？', '不可以。必须指别人，这样才算投票。'],
      ['有人不指怎么办？', '没指人的人也要受罚。不然遇到尴尬的题，大家都会选择不出手。'],
      ['刚认识的朋友也能玩吗？', '能，选“人畜无害”就行。这一档只调侃无伤大雅的小怪癖，不会被不熟的人吐槽到下不来台。'],
      ['吨吨吨要付费吗？', '吨吨吨可以在 App Store 免费下载，没有广告，也不用注册账号。'],
    ],
    cta: {
      title: '3、2、1，下载',
      body: '下载吨吨吨，公开处刑、真心话大冒险、谁是卧底等聚会游戏都在手机里。',
    },
  },

  'zh-Hant': {
    name: '公開處刑',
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
              '開局前約好懲罰：喝一口、做個小懲罰，或者在記分板上記一分。',
              '一個人大聲讀出一道「誰最可能……」的題目。',
              '大家一起倒數：3、2、1。',
              '喊到「指」的瞬間，所有人同時指向最符合題目的人。不能指自己。',
              '被指最多的人接受懲罰。平手的話，並列的人一起罰；沒有指人的人也要罰。',
              '讀下一題，繼續。',
            ],
          },
          {
            example:
              '舉個例子：題目是「誰最可能聽到熟悉的前奏就帶頭合唱，順便給每個人分配聲部？」3、2、1，指！四根手指指向小林，小周還在猶豫沒出手。小林因為「人設太準」受罰，小周因為沒指人也一起受罰，然後讀下一題。',
            shot: 'point',
          },
        ],
      },
      {
        id: 'why-together',
        title: '為什麼要一起指',
        blocks: [
          { p: '倒數就是這個遊戲的精髓。如果一個一個指，後面的人只會跟著大多數走，誰也不用為自己的選擇負責。同一瞬間出手，每根手指都是真心話，揭曉的那一刻才最好笑。' },
          { p: '這也是沒指人也要受罰的原因：不然遇到尷尬的題，最安全的做法就是每次都不出手。' },
        ],
      },
      {
        id: 'levels',
        title: '選一個合適的強度',
        blocks: [
          { p: '題目決定了遊戲有多「狠」。開局前先定好強度，以最保守的那個人為準。' },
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
              '這是玩笑，不是審判。會戳到某人真實痛處的題，直接跳過。',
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
              '匿名投票：遇到敏感的題，每人把名字寫在紙上，同時亮出來。',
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
        'ChugChug 把一副公開處刑題卡和倒數器裝進了一支 iPhone 或 iPad。選好強度，把手機橫過來放在桌子中間就能開始。不需要連網，也不用註冊帳號。',
      steps: [
        { shot: 'question', title: '讀出題目', body: '在首頁點「公開處刑」，選一個強度：人畜無害、友盡邊緣或全員惡人。把手機放在大家都看得到的地方，由一個人大聲讀題。' },
        { shot: 'countdown', title: '點「3, 2, 1」', body: '手機替全桌倒數，誰也沒辦法等別人先出手再跟票。' },
        { shot: 'point', title: '指！', body: '螢幕出現「指！」時，所有人同時指人。被指最多的人和沒有指人的人接受懲罰。輕點螢幕進入下一題。' },
      ],
      note: 'ChugChug 負責出題和倒數，數票和懲罰由你們自己來。想換強度，退出後重新選一個就行。也可以投放到電視上，讓全場都看到題目。',
    },
    faq: [
      ['幾個人玩合適？', '3 個人以上就能玩，5 到 10 個人最好，票數才能真正「堆」到某個人身上。'],
      ['平手怎麼辦？', '並列最多的人一起受罰。ChugChug 裡就是這麼規定的，不用重新投票，節奏不斷。'],
      ['可以指自己嗎？', '不可以。必須指別人，這樣才算投票。'],
      ['有人不指怎麼辦？', '沒指人的人也要受罰。不然遇到尷尬的題，大家都會選擇不出手。'],
      ['剛認識的朋友也能玩嗎？', '能，選「人畜無害」就行。這一檔只調侃無傷大雅的小怪癖，不會被不熟的人吐槽到下不了台。'],
      ['ChugChug 要付費嗎？', 'ChugChug 可以在 App Store 免費下載，沒有廣告，也不用註冊帳號。'],
    ],
    cta: {
      title: '3、2、1，下載',
      body: '下載 ChugChug，公開處刑、真心話大冒險、誰是臥底等聚會遊戲都在手機裡。',
    },
  },
};
