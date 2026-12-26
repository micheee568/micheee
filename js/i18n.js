(function () {
  const LANGS = ['ja', 'zh-Hans'];
  const NAME = { ja: 'ミシェル・ヤン', 'zh-Hans': '杨雅齐' };
  const T = {
    'Michelle Yang': ['ミシェル・ヤン', '杨雅齐'],
    'Skip to about': ['自己紹介へ', '跳到关于我'],
    'home': ['ホーム', '首页'], 'about': ['わたし', '关于'], 'experience': ['経験', '经历'], 'projects': ['作品', '作品'],
    "hi, i'm": ['はじめまして、', '你好，我是'],
    'a math and computer science student at cornell, interested in ai, algorithms, and computer graphics. i love building cool things, exploring advancements in ai & technology, and learning alongside passionate people! :-)': ['コーネル大学で数学とコンピュータサイエンスを学んでいます。AI、アルゴリズム、コンピュータグラフィックスに興味があります。わくわくするものを作ったり、AIやテクノロジーの進歩を追いかけたり、情熱のある仲間と学び合うのが大好きです！ :-)', '我在康奈尔大学学习数学和计算机科学，对人工智能、算法和计算机图形学很感兴趣。我喜欢做有意思的东西，探索人工智能与科技的新进展，也喜欢和充满热情的人一起学习！ :-)'],
    'welcome in!': ['いらっしゃい！', '欢迎进来！'], 'click an object to learn more!': ['気になるものをクリックしてみて！', '点一点物品，了解更多吧！'],
    'academics': ['学業', '学业'], 'tools': ['道具', '工具'], 'music': ['音楽', '音乐'], 'food': ['食べもの', '美食'], 'outdoors': ['自然', '户外'], 'color guard': ['カラーガード', '旗舞'], 'ballet': ['バレエ', '芭蕾'], 'climbing': ['クライミング', '攀岩'], 'snowboarding': ['スノーボード', '单板滑雪'],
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
    'an efficient Japanese reading platform': ['効率よく日本語を読めるプラットフォーム', '高效的日语阅读平台'], 'a 3D boat ride on a stormy sea': ['嵐の海をゆく3Dの船旅', '暴风海上的3D航行'], 'a cat who bounces into space': ['宇宙まで跳ねていくネコ', '一路蹦到太空的猫'], 'a word game written in OCaml': ['OCamlで書いたことば遊び', '用OCaml写的文字游戏'],
    "let's stay connected": ['つながろう！', '保持联系吧'],
    'thanks for stopping by! feel free to reach out~': ['立ち寄ってくれてありがとう！お気軽にご連絡ください〜', '谢谢你来逛逛！欢迎随时联系我～'],
    'close': ['とじる', '关闭'],
    'Cornell University': ['コーネル大学', '康奈尔大学'], 'B.A. in Mathematics & Computer Science': ['数学・コンピュータサイエンス専攻（文学士）', '数学与计算机科学 文学士'], 'Ithaca, New York': ['ニューヨーク州イサカ', '纽约州伊萨卡'], 'GPA 3.7': ['GPA 3.7', 'GPA 3.7'], 'Graduating May 2029 (expected)': ['2029年5月 卒業予定', '预计2029年5月毕业'],
    'What I build with': ['使っている道具', '我用的工具'], 'Languages': ['プログラミング言語', '编程语言'], 'Frameworks and libraries': ['フレームワークとライブラリ', '框架和库'],
    "Classes I've taken": ['受けた授業', '我上过的课'], 'Data Structures and Functional Programming': ['データ構造と関数型プログラミング', '数据结构与函数式编程'], 'Algorithms': ['アルゴリズム', '算法'], 'Object-Oriented Programming': ['オブジェクト指向プログラミング', '面向对象编程'], 'Computer Graphics': ['コンピュータグラフィックス', '计算机图形学'], 'Databases': ['データベース', '数据库'], 'Discrete Mathematics': ['離散数学', '离散数学'], 'Multivariable Calculus': ['多変数微積分', '多元微积分'], 'Linear Algebra': ['線形代数', '线性代数'], 'Mathematical Analysis': ['解析学', '数学分析'],
    'Headphones always in...': ['イヤホンはいつも耳に…', '耳机从不离耳……'],
    "Whether that's listening to my favorite artists (shoutout BTS, Taylor Swift, Olivia Rodrigo) or discovering new ones, I'm almost always listening to something.": ['大好きなアーティスト（BTS、テイラー・スウィフト、オリヴィア・ロドリゴ、最高！）を聴いたり、新しいアーティストを見つけたり、いつも何か聴いています。', '不管是听最爱的歌手（BTS、泰勒·斯威夫特、奥利维亚·罗德里戈，爱你们！），还是发现新的歌手，我几乎总在听歌。'],
    'Fun fact': ['ちょっとした豆知識', '小趣事'],
    'My 2026 Spotify Wrapped came to 180,000 minutes...you could say I love music...!': ['2026年のSpotifyまとめは、なんと18万分…音楽が大好きって言ってもいいですよね…！', '我2026年的Spotify年度总结是18万分钟……可以说我真的很爱音乐……！'],
    'Always Down for a New Bite': ['新しい味にいつでも興味津々', '随时准备尝鲜'],
    "I love finding new snacks and new foods, and I'm always down to explore a cuisine I haven't tried yet.": ['新しいお菓子や食べものを見つけるのが大好きです。まだ食べたことのない料理なら、いつでも試してみたいです。', '我喜欢发现新的零食和美食，没尝过的菜系，我随时都想去试试。'],
    "It's one of my favorite ways to immerse myself in new cultures and broaden my perspective.": ['新しい文化にひたり、視野を広げる、お気に入りの方法のひとつです。', '这是我沉浸于新文化、开阔视野最喜欢的方式之一。'],
    'Go With the Flow': ['流れに身をまかせて', '随风而舞'],
    'I did color guard for four years in high school.': ['高校で4年間、カラーガードをしていました。', '高中时，我练了四年旗舞（color guard）。'],
    'At Cornell, I joined the Big Red Marching Band so I could keep spinning!': ['コーネルでも続けたくて、Big Red Marching Bandに入りました！', '到了康奈尔，我加入了Big Red Marching Band，继续挥舞旗帜！'],
    'Twirling Ballerinas': ['くるくる回るバレリーナ', '旋转的芭蕾女孩'],
    "I've been dancing ballet since fourth grade.": ['小学4年生からバレエを続けています。', '我从四年级开始跳芭蕾。'],
    'My favorite performance was a quartet of Precious Stones, and my muscle memory always kicks in when I hear Dance of the Sugar Plum Fairy by Pyotr Ilyich Tchaikovsky.': ['いちばん好きな舞台は、4人で踊った「宝石」です。チャイコフスキーの「金平糖の精の踊り」を聴くと、今でも体が勝手に動きだします。', '我最喜欢的一次演出是四人舞《宝石》。每当听到柴可夫斯基的《糖梅仙子之舞》，身体就会自动跳起来。'],
    'The Great Outdoors': ['大自然の中へ', '走进大自然'],
    'I love the outdoors, especially watching sunsets at my local salt flat or off the coast at Half Moon Bay.': ['自然の中で過ごすのが大好きです。特に、地元の塩性湿地やハーフムーンベイの海岸で夕日を眺めるのがお気に入りです。', '我喜欢户外，尤其喜欢在家乡的盐滩或半月湾的海边看日落。'],
    'Reaching New Heights': ['もっと高いところへ', '向更高处攀登'],
    "I started rock climbing when I got to college, and I'm currently working towards getting belay certified!": ['大学に入ってからロッククライミングを始めました。今はビレイの認定を取るためにがんばっています！', '我上大学后开始攀岩，现在正在努力考取保护员（belay）认证！'],
    'Carving Through the Snow': ['雪の上をすべって', '在雪地上驰骋'],
    'Sometimes I travel to Lake Tahoe, and other times I stay local and ride at Greek Peak, near Ithaca.': ['タホ湖まで足をのばすこともあれば、イサカ近くの地元のスキー場、グリークピークで滑ることもあります。', '有时我会去太浩湖滑雪，有时就在伊萨卡附近的Greek Peak滑。'],
    'Michelle climbing an indoor wall with green, purple and pink holds, roped in with a harness': ['ハーネスとロープをつけて、緑や紫、ピンクのホールドがある室内の壁を登るミシェル', '雅齐系着安全带和绳索，攀爬布满绿色、紫色和粉色岩点的室内岩壁'],
    'Looking down at a blue snowboard strapped on in fresh snow': ['新雪の上で、足につけた青いスノーボードを見下ろした写真', '俯拍新雪上脚下穿着的蓝色单板'],
    'A full-stack app for learning Japanese by reading. Click any word to look it up in context, and save it with one more click.': ['読んで日本語を学ぶフルスタックアプリ。単語をクリックすると文脈の中で意味を調べられ、もう一度クリックすると保存できます。', '一款通过阅读学习日语的全栈应用。点击任意单词即可在上下文中查词，再点一下就能保存。'],
    'Splits text into words and searches an indexed, 22K-entry JMdict dictionary': ['文章を単語に分け、索引付きの2万2千語のJMdict辞書を検索', '将文本切分成词，并检索带索引的2.2万词条JMdict词典'], 'Schedules flashcards with a pure-function, SM-2-style spaced-repetition system and an append-only review history': ['純粋関数で書いたSM-2風の間隔反復と、追記専用の復習履歴で単語カードを出題', '用纯函数实现的SM-2式间隔重复和只追加的复习记录来安排抽认卡'], 'Keeps data tidy with a normalized database and concurrency-safe unique constraints': ['正規化したデータベースと、同時実行に強い一意制約でデータを整理', '以规范化数据库和并发安全的唯一约束保持数据整洁'], 'Ships with 86 unit and integration tests, Playwright end-to-end tests, and GitHub Actions CI': ['86件の単体・結合テスト、PlaywrightのE2Eテスト、GitHub ActionsによるCI', '包含86个单元与集成测试、Playwright端到端测试和GitHub Actions持续集成'],
    'code on GitHub': ['GitHubでコードを見る', '在GitHub上看代码'], 'watch the demo': ['デモを見る', '观看演示'],
    'A 3D simulation where you steer a little boat around a harbor, from calm water to a full storm.': ['小さな船で港をめぐる3Dシミュレーション。おだやかな海から大嵐まで。', '驾驶小船环游港口的3D模拟，从风平浪静到狂风暴雨。'], 'Animates a 40,000-vertex ocean on the GPU with a 4-wave model, mirrored on the CPU for wave-height lookups': ['4つの波のモデルで4万頂点の海をGPU上で動かし、波の高さを調べるためCPUでも同じ計算を実行', '用四波模型在GPU上驱动4万顶点的海洋，并在CPU上同步计算以查询浪高'], 'GLSL water with half-resolution planar reflections, Fresnel blending, ripple distortion, and procedural foam': ['半解像度の平面反射、フレネル合成、さざ波のゆがみ、手続き的な泡を備えたGLSLの水面', 'GLSL水面：半分辨率平面反射、菲涅耳混合、涟漪扭曲和程序化泡沫'], 'Toon shading with anti-aliased light bands and rim lighting, plus a procedurally modeled 3D character': ['なめらかな光の帯とリムライトのトゥーンシェーディング、手続き的に作った3Dキャラクター', '带抗锯齿光带和边缘光的卡通渲染，以及程序化建模的3D角色'],
    'A 2D platformer about a cat bouncing up from the lab, through the sky, and into space.': ['研究室から空を抜け、宇宙まで跳ねていくネコの2Dアクションゲーム。', '一款2D平台游戏：小猫从实验室一路蹦过天空，跳进太空。'], 'Physics-based engine with real-time movement, camera tracking, and collision detection': ['リアルタイムの動き、カメラ追従、当たり判定を備えた物理ベースのエンジン', '基于物理的引擎，支持实时移动、镜头跟踪和碰撞检测'], 'Procedurally generated platforms that are guaranteed to be reachable': ['必ず届く位置に自動生成される足場', '程序化生成且保证可到达的平台'], 'A 600-particle pool with ring-buffer allocation, so no particles are allocated while you play': ['リングバッファ方式の600粒子プールで、プレイ中の粒子の割り当てはゼロ', '采用环形缓冲分配的600粒子池，游戏过程中不再分配粒子'],
    'An adaptation of the GamePigeon word game: a handful of scrambled letters, 60 seconds, and as many words as you can find.': ['GamePigeonのことば遊びをもとにしたゲーム。ばらばらの文字から、60秒でできるだけ多くの単語を見つけます。', '改编自GamePigeon的文字游戏：几个打乱的字母，60秒，尽可能多地找出单词。'], 'An interactive graphical interface with a live timer and score': ['タイマーと得点がリアルタイムで動くグラフィカルな画面', '带实时计时和计分的交互式图形界面'], 'Two modes, with 6 or 7 letters': ['6文字と7文字の2つのモード', '两种模式：6个或7个字母'], 'Leaderboards that save your best rounds': ['ベストスコアを残せるランキング', '可保存最佳成绩的排行榜'],
    'Michelle in black, leaning back with a red sabre as red petals fly past': ['黒い衣装で赤いセイバーを持ち、赤い花びらの中で体をそらすミシェル', '身穿黑衣的雅齐手持红色军刀道具向后仰，红色花瓣飞舞'],
    'Michelle performing in a blue lace costume with a white sabre, a teammate behind': ['青いレースの衣装で白いセイバーを持って演技するミシェルと、後ろの仲間', '雅齐身穿蓝色蕾丝服装、手持白色军刀道具表演，身后是一位队友'],
    'Two friends on a stone wall taking a photo of the sunset over a city and bay': ['石垣に座り、街と湾に沈む夕日を撮る友だち二人', '两位朋友坐在石墙上，拍摄城市与海湾上的日落'],
    'photo by @stacylee.media': ['撮影：@stacylee.media', '摄影：@stacylee.media'],
    'chiikawa, hachiware, and usagi in a ray-traced snowfall': ['レイトレーシングの雪の中の、ちいかわ、ハチワレ、うさぎ', '光线追踪的飘雪里，吉伊、小八和乌萨奇'],
    'Algorithm Visualizer': ['アルゴリズム図解', '算法可视化'],
    'in progress: visualizing algorithm execution': ['制作中：アルゴリズムの動きを可視化', '制作中：可视化算法的执行过程'],
    'work in progress': ['制作中', '制作中'],
    'The finished render: Chiikawa, Hachiware and Usagi in a glass snow globe with a gold rim, snow floating around them': ['完成したレンダリング：金色の縁のガラスのスノードームの中に、ちいかわ、ハチワレ、うさぎがいて、まわりに雪が舞っている', '最终渲染图：吉伊、小八和乌萨奇在镶金边的玻璃雪花球里，四周飘着雪'],
    'A ray-traced snow globe with Chiikawa, Hachiware, and Usagi inside and 100 snowflakes floating around them, rendered with a ray tracer written in Python and NumPy.': ['ちいかわ、ハチワレ、うさぎと、舞い散る100粒の雪が入ったスノードーム。PythonとNumPyで書いたレイトレーサーで描画しました。', '一个光线追踪的雪花球，里面有吉伊、小八和乌萨奇，还有100片飘舞的雪花，用Python和NumPy编写的光线追踪器渲染而成。'],
    "Real-looking glass: light bends with Snell's law, and reflections get stronger at grazing angles with Schlick Fresnel": ['本物らしいガラス：スネルの法則で光が曲がり、Schlickのフレネル近似で浅い角度ほど反射が強くなる', '逼真的玻璃：光线按斯涅尔定律折射，并用Schlick菲涅耳近似让掠射角处反射更强'],
    "Shapes carved with constructive solid geometry, from the hollow globe to Usagi's ears": ['中が空洞のドームからうさぎの耳まで、CSG（立体の集合演算）で形を作成', '从空心球罩到乌萨奇的耳朵，都用构造实体几何（CSG）雕出形状'],
    'Three lights, soft edges from supersampling, and shadows that let light through the glass': ['3つの光源、スーパーサンプリングによるなめらかな輪郭、ガラスを通して光が届く影', '三个光源，超采样带来的柔和边缘，以及能让光穿过玻璃的阴影'],
    'Splits rendering across multiple processes to finish faster': ['複数のプロセスに分けて描画し、時間を短縮', '将渲染分配到多个进程，更快完成'],
    "An interactive website for watching how different algorithms work, one step at a time. I'm just getting started on this one!": ['いろいろなアルゴリズムの動きを、一歩ずつ目で見られるインタラクティブなサイト。まだ作り始めたばかりです！', '一个互动网站，可以一步一步观看不同算法的运行过程。我才刚刚开始做！'],
    "What I'm planning to include": ['入れる予定のもの', '计划包含的内容'],
    'Shortest paths with Dijkstra & Bellman-Ford': ['ダイクストラ法とベルマン・フォード法による最短経路', '用Dijkstra和Bellman-Ford算法求最短路径'],
    'Minimum spanning trees with Kruskal and Prim': ['クラスカル法とプリム法による最小全域木', '用Kruskal和Prim算法求最小生成树'],
    'Maximum flow with Ford-Fulkerson': ['フォード・ファルカーソン法による最大流', '用Ford-Fulkerson算法求最大流'],
    'And more to come!': ['ほかにもいろいろ！', '还有更多，敬请期待！'],
    'Main': ['メイン', '主导航'], 'Close': ['とじる', '关闭'], 'Language': ['言語', '语言'],
    'Wave to Michelle': ['ミシェルに手をふる', '向雅齐挥手'], 'Pet the little white dog': ['小さな白い犬をなでる', '摸摸小白狗']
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
    while (w.nextNode()) { const n = w.currentNode, en = tidy(n.data); if (en && !n.parentElement.closest('script,style,noscript,.lanterns,body [lang]')) nodes.push([n, en, n.data]); }
    document.querySelectorAll('[aria-label]').forEach(e => { if (!e.closest('body [lang]')) attrs.push([e, e.getAttribute('aria-label'), 'aria-label']); });
    document.querySelectorAll('img[alt]').forEach(e => attrs.push([e, e.alt, 'alt']));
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
    attrs.forEach(([e, en, k]) => e.setAttribute(k, t(en)));
    const name = document.getElementById('name'); name.hidden = !NAME[l];
    if (NAME[l]) { name.lang = l; name.firstElementChild.textContent = NAME[l]; }
    try { localStorage.setItem('lang', l); } catch {}
    return true;
  }
  let saved = 'en'; try { saved = localStorage.getItem('lang') || 'en'; } catch {}
  window.I18n = { t, set, collect, saved, missing: () => [nodes.length, attrs.length, ...nodes.concat(attrs).map(n => n[1]).filter(s => !T[s])], get lang() { return lang; } };
})();
