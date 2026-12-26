(function () {
  const LANGS = ['ja', 'zh-Hans'];
  const NAME = { ja: 'ミシェル・ヤン', 'zh-Hans': '杨雅齐' };
  const T = {
    'Michelle Yang': ['ミシェル・ヤン', '杨雅齐'],
    'Skip to about': ['自己紹介へ', '跳到关于我'],
    'home': ['ホーム', '首页'], 'about': ['わたし', '关于'], 'experience': ['経験', '经历'], 'projects': ['作品', '作品'],
    "hi, i'm": ['はじめまして、', '你好，我是'],
    'i study math and computer science at cornell, and i like building little worlds: games, oceans, and places to learn.': ['コーネル大学で数学とコンピュータサイエンスを学んでいます。ゲームや海、学びの場など、小さな世界を作るのが好きです。', '我在康奈尔大学学习数学和计算机科学，喜欢创造小小的世界：游戏、海洋，还有可以学习的地方。'],
    'go on, shake the tree!': ['桜の木をゆらしてみて！', '来，摇一摇这棵树！'],
    'petal shower! now try the house.': ['花ふぶき！次はおうちをどうぞ。', '花瓣雨！再点点小屋吧。'],
    'someone put the kettle on.': ['だれかがお湯をわかしたみたい。', '有人烧上水啦。'],
    'good morning again!': ['また、おはよう！', '又是早安！'],
    'hello, hello!': ['こんにちは！', '你好呀！'], 'best friend made.': ['おともだちになりました。', '交到好朋友了。'],
    'come inside': ['おじゃまします', '进来坐坐'], 'pick something up off the desk': ['机の上のものを手に取ってみて', '拿起桌上的东西看看'],
    'school': ['学校', '学校'], 'tools': ['道具', '工具'], 'classes': ['授業', '课程'], 'me': ['わたし', '我'],
    "where i've been": ['これまでの道', '我走过的路'],
    'july to august 2026': ['2026年7月〜8月', '2026年7月至8月'], 'january 2026 to now': ['2026年1月〜現在', '2026年1月至今'], 'june to november 2024': ['2024年6月〜11月', '2024年6月至11月'],
    'English Teaching Intern': ['英語指導インターン', '英语教学实习生'],
    'Taught English to 40+ students in Tokyo and Saga, reshaping lessons for very different proficiency levels.': ['東京と佐賀で40人以上の生徒に英語を教え、それぞれのレベルに合わせて授業を工夫しました。', '在东京和佐贺教40多名学生英语，并针对差异很大的英语水平调整课程。'],
    'Girls Who Code Teacher': ['Girls Who Code 講師', 'Girls Who Code 教师'],
    'Teaching Python and web development basics to 10+ elementary students through hands-on coding exercises.': ['10人以上の小学生に、手を動かす演習を通してPythonとWeb開発の基礎を教えています。', '通过动手编程练习，教10多名小学生Python和网页开发基础。'],
    'Web Development': ['Web開発', '网页开发'],
    'Led a redesign of the ACSU Link Tree, using user interviews and competitive analysis to find and fix usability issues.': ['ACSUのLink Treeのリデザインを主導。ユーザーインタビューと競合分析で使いにくい点を見つけ、改善しました。', '主导ACSU Link Tree的重新设计，通过用户访谈和竞品分析发现并解决可用性问题。'],
    'Research Intern': ['研究インターン', '科研实习生'],
    'Trained a Support Vector Classifier that detects hate speech with 91% accuracy, and built a Python pipeline scoring about 4,000,000 X (Twitter) posts against moral-foundation values to follow how moral framing shifted over time. Presented at SCCUR, the Southern California Conferences for Undergraduate Research.': ['ヘイトスピーチを91%の精度で検出するサポートベクター分類器を学習させました。また、約400万件のX（Twitter）投稿を道徳基盤の価値観で採点するPythonパイプラインを構築し、道徳的な語り方の変化を追いました。成果は南カリフォルニア学部生研究会議（SCCUR）で発表しました。', '训练了一个支持向量分类器，检测仇恨言论的准确率达91%；并用Python搭建流程，依据道德基础价值观为约400万条X（Twitter）帖子评分，追踪道德表述随时间的变化。研究成果在南加州本科生研究会议（SCCUR）上发表。'],
    "things i've made": ['つくったもの', '我做的东西'], 'open a page from my sketchbook': ['スケッチブックを開いてみて', '翻开我的速写本'],
    'a cozy place to read Japanese': ['日本語を読む、心地よい場所', '安心读日语的小天地'], 'a 3D boat ride on a stormy sea': ['嵐の海をゆく3Dの船旅', '暴风海上的3D航行'], 'a cat who bounces into space': ['宇宙まで跳ねていくネコ', '一路蹦到太空的猫'], 'a word game written in OCaml': ['OCamlで書いたことば遊び', '用OCaml写的文字游戏'],
    'come say hi': ['またね、お話ししよう', '来打个招呼吧'],
    "thanks for wandering by. the dog is asleep, but i'd love to hear from you.": ['立ち寄ってくれてありがとう。犬は寝ていますが、ご連絡お待ちしています。', '谢谢你来逛逛。小狗睡着了，不过我很期待收到你的消息。'],
    'close': ['とじる', '关闭'],
    'Cornell University': ['コーネル大学', '康奈尔大学'], 'B.A. in Mathematics & Computer Science': ['数学・コンピュータサイエンス専攻（文学士）', '数学与计算机科学 文学士'], 'Ithaca, New York': ['ニューヨーク州イサカ', '纽约州伊萨卡'], 'GPA 3.7': ['GPA 3.7', 'GPA 3.7'], 'Graduating May 2029 (expected)': ['2029年5月 卒業予定', '预计2029年5月毕业'],
    'What I build with': ['使っている道具', '我用的工具'], 'Languages': ['プログラミング言語', '编程语言'], 'Frameworks and libraries': ['フレームワークとライブラリ', '框架和库'],
    "Classes I've taken": ['受けた授業', '我上过的课'], 'Data Structures and Functional Programming': ['データ構造と関数型プログラミング', '数据结构与函数式编程'], 'Algorithms': ['アルゴリズム', '算法'], 'Object-Oriented Programming': ['オブジェクト指向プログラミング', '面向对象编程'], 'Computer Graphics': ['コンピュータグラフィックス', '计算机图形学'], 'Databases': ['データベース', '数据库'], 'Discrete Mathematics': ['離散数学', '离散数学'], 'Multivariable Calculus': ['多変数微積分', '多元微积分'], 'Linear Algebra': ['線形代数', '线性代数'], 'Mathematical Analysis': ['解析学', '数学分析'],
    'Hello!': ['こんにちは！', '你好！'],
    "I'm Michelle, a math and CS student at Cornell. I've animated an ocean, sent a cat to space, and built an app for reading Japanese.": ['ミシェルです。コーネル大学で数学とCSを学んでいます。海を動かし、ネコを宇宙へ送り、日本語を読むためのアプリを作りました。', '我是杨雅齐，在康奈尔学习数学和计算机。我让一片海洋动了起来，把一只猫送上太空，还做了一个读日语的应用。'],
    'I also teach: Python to elementary schoolers, and English in Tokyo and Saga in the summer of 2026.': ['教えることもしています。小学生にはPythonを、2026年の夏には東京と佐賀で英語を教えました。', '我也教课：教小学生Python，2026年夏天在东京和佐贺教英语。'],
    '(placeholder bio, to be rewritten by Michelle)': ['（仮の自己紹介です。ミシェルが書き直します）', '（临时简介，待雅齐改写）'],
    'A full-stack app for learning Japanese by reading. Click any word to look it up in context, and save it with one more click.': ['読んで日本語を学ぶフルスタックアプリ。単語をクリックすると文脈の中で意味を調べられ、もう一度クリックすると保存できます。', '一款通过阅读学习日语的全栈应用。点击任意单词即可在上下文中查词，再点一下就能保存。'],
    'Splits text into words and searches an indexed, 22K-entry JMdict dictionary': ['文章を単語に分け、索引付きの2万2千語のJMdict辞書を検索', '将文本切分成词，并检索带索引的2.2万词条JMdict词典'], 'Schedules flashcards with a pure-function, SM-2-style spaced-repetition system and an append-only review history': ['純粋関数で書いたSM-2風の間隔反復と、追記専用の復習履歴で単語カードを出題', '用纯函数实现的SM-2式间隔重复和只追加的复习记录来安排抽认卡'], 'Keeps data tidy with a normalized database and concurrency-safe unique constraints': ['正規化したデータベースと、同時実行に強い一意制約でデータを整理', '以规范化数据库和并发安全的唯一约束保持数据整洁'], 'Ships with 86 unit and integration tests, Playwright end-to-end tests, and GitHub Actions CI': ['86件の単体・結合テスト、PlaywrightのE2Eテスト、GitHub ActionsによるCI', '包含86个单元与集成测试、Playwright端到端测试和GitHub Actions持续集成'],
    'code on GitHub': ['GitHubでコードを見る', '在GitHub上看代码'], 'watch the demo': ['デモを見る', '观看演示'],
    'A 3D simulation where you steer a little boat around a harbor, from calm water to a full storm.': ['小さな船で港をめぐる3Dシミュレーション。おだやかな海から大嵐まで。', '驾驶小船环游港口的3D模拟，从风平浪静到狂风暴雨。'], 'Animates a 40,000-vertex ocean on the GPU with a 4-wave model, mirrored on the CPU for wave-height lookups': ['4つの波のモデルで4万頂点の海をGPU上で動かし、波の高さを調べるためCPUでも同じ計算を実行', '用四波模型在GPU上驱动4万顶点的海洋，并在CPU上同步计算以查询浪高'], 'GLSL water with half-resolution planar reflections, Fresnel blending, ripple distortion, and procedural foam': ['半解像度の平面反射、フレネル合成、さざ波のゆがみ、手続き的な泡を備えたGLSLの水面', 'GLSL水面：半分辨率平面反射、菲涅耳混合、涟漪扭曲和程序化泡沫'], 'Toon shading with anti-aliased light bands and rim lighting, plus a procedurally modeled 3D character': ['なめらかな光の帯とリムライトのトゥーンシェーディング、手続き的に作った3Dキャラクター', '带抗锯齿光带和边缘光的卡通渲染，以及程序化建模的3D角色'],
    'A 2D platformer about a cat bouncing up from the lab, through the sky, and into space.': ['研究室から空を抜け、宇宙まで跳ねていくネコの2Dアクションゲーム。', '一款2D平台游戏：小猫从实验室一路蹦过天空，跳进太空。'], 'Physics-based engine with real-time movement, camera tracking, and collision detection': ['リアルタイムの動き、カメラ追従、当たり判定を備えた物理ベースのエンジン', '基于物理的引擎，支持实时移动、镜头跟踪和碰撞检测'], 'Procedurally generated platforms that are guaranteed to be reachable': ['必ず届く位置に自動生成される足場', '程序化生成且保证可到达的平台'], 'A 600-particle pool with ring-buffer allocation, so no particles are allocated while you play': ['リングバッファ方式の600粒子プールで、プレイ中の粒子の割り当てはゼロ', '采用环形缓冲分配的600粒子池，游戏过程中不再分配粒子'],
    'An adaptation of the GamePigeon word game: a handful of scrambled letters, 60 seconds, and as many words as you can find.': ['GamePigeonのことば遊びをもとにしたゲーム。ばらばらの文字から、60秒でできるだけ多くの単語を見つけます。', '改编自GamePigeon的文字游戏：几个打乱的字母，60秒，尽可能多地找出单词。'], 'An interactive graphical interface with a live timer and score': ['タイマーと得点がリアルタイムで動くグラフィカルな画面', '带实时计时和计分的交互式图形界面'], 'Two modes, with 6 or 7 letters': ['6文字と7文字の2つのモード', '两种模式：6个或7个字母'], 'Leaderboards that save your best rounds': ['ベストスコアを残せるランキング', '可保存最佳成绩的排行榜'],
    'Main': ['メイン', '主导航'], 'Close': ['とじる', '关闭'], 'Language': ['言語', '语言'],
    'Shake the cherry blossom tree': ['桜の木をゆらす', '摇一摇樱花树'], 'Turn the cottage lights on': ['おうちの明かりをつける', '打开小屋的灯'], 'Wave to Michelle': ['ミシェルに手をふる', '向雅齐挥手'], 'Pet the little white dog': ['小さな白い犬をなでる', '摸摸小白狗']
  };
  const FONTS = {
    ja: ['Mochiy+Pop+One&family=Yomogi', ['400 40px "Mochiy Pop One"', '400 20px Yomogi', '400 20px "Klee One"', '600 20px "Klee One"']],
    'zh-Hans': ['ZCOOL+KuaiLe', ['400 40px "ZCOOL KuaiLe"']]
  };
  let lang = 'en'; const nodes = [], attrs = [], ready = {};
  const tidy = s => s.replace(/\s+/g, ' ').trim();
  const t = en => (lang === 'en' ? en : (T[en] || [])[LANGS.indexOf(lang)] || en);
  function collect() {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const n = w.currentNode, en = tidy(n.data); if (en && !n.parentElement.closest('script,style,noscript,.lanterns,#hint,body [lang]')) nodes.push([n, en, n.data]); }
    document.querySelectorAll('[aria-label]').forEach(e => { if (!e.closest('body [lang]')) attrs.push([e, e.getAttribute('aria-label')]); });
  }
  function fonts(l) {
    if (!FONTS[l]) return Promise.resolve();
    return (ready[l] ||= new Promise(done => {
      const e = document.createElement('link'); e.rel = 'stylesheet'; e.href = `https://fonts.googleapis.com/css2?family=${FONTS[l][0]}&display=swap`;
      const all = [...new Set(Object.values(T).map(v => v[LANGS.indexOf(l)]).join('') + NAME[l])].join('');
      e.onload = () => Promise.allSettled(FONTS[l][1].map(f => document.fonts.load(f, all))).then(done); e.onerror = done; document.head.append(e); setTimeout(done, 3000);
    }));
  }
  let turn = 0;
  async function set(l) {
    if (!['en', ...LANGS].includes(l)) l = 'en';
    const mine = ++turn; await fonts(l); if (mine !== turn) return false;
    lang = l; document.documentElement.lang = l; document.title = t('Michelle Yang');
    nodes.forEach(([n, en, raw]) => (n.data = l === 'en' ? raw : raw.match(/^\s*/)[0] + t(en) + raw.match(/\s*$/)[0]));
    attrs.forEach(([e, en]) => e.setAttribute('aria-label', t(en)));
    const name = document.getElementById('name'); name.hidden = !NAME[l];
    if (NAME[l]) { name.lang = l; name.firstElementChild.textContent = NAME[l]; }
    try { localStorage.setItem('lang', l); } catch {}
    return true;
  }
  let saved = 'en'; try { saved = localStorage.getItem('lang') || 'en'; } catch {}
  window.I18n = { t, set, collect, saved, missing: () => [nodes.length, attrs.length, ...nodes.concat(attrs).map(n => n[1]).filter(s => !T[s])], get lang() { return lang; } };
})();
