export type Lang = "en" | "zh";

export interface Bilingual {
  en: string;
  zh: string;
}

export interface Thinker {
  id: string;
  en: string;
  zh: string;
  years: string;          // e.g. "551–479 BCE" or "1809–1882"
  birthYear: number;      // numeric, negative for BCE
  plane: PlaneId;
  tagline: Bilingual;
  bio: Bilingual;
}

export type PlaneId = "ren" | "di" | "tian" | "dao" | "ziran";

export interface Plane {
  id: PlaneId;
  glyph: string;          // single CJK character
  pinyin: string;
  index: number;          // 1..5
  name: Bilingual;
  subtitle: Bilingual;
  oneLiner: Bilingual;
  theoryName: Bilingual;
  manifestation: Bilingual;
  goal: Bilingual;
  motto: Bilingual;       // english slogan from table
  thinkerIds: string[];
  explanations: { en: string[]; zh: string[] };
  longform: Bilingual;
  futureTrend: Bilingual;
  practicalUse: Bilingual;
  accent: string;
  accentSoft: string;
  className: string;      // tailwind-style class for plane theming
}

/* ------------------------------------------------------------------ */
/* The Five Planes                                                    */
/* ------------------------------------------------------------------ */

export const PLANES: Plane[] = [
  {
    id: "ren",
    glyph: "人",
    pinyin: "Rén",
    index: 1,
    name: { en: "Man", zh: "人" },
    subtitle: { en: "The Human Plane", zh: "人之位面" },
    oneLiner: {
      en: "Reality refracted through relationship. The plane where virtue, role, and meaning are negotiated.",
      zh: "由关系折射的现实。德、位、义在此协商。",
    },
    theoryName: { en: "Neo-Confucianism", zh: "新儒学" },
    manifestation: {
      en: "Rén · Yì · Lǐ · Zhì · Xìn — Benevolence, Righteousness, Propriety, Wisdom, Faith",
      zh: "仁 · 义 · 礼 · 智 · 信",
    },
    goal: { en: "A world community with a shared future", zh: "构建人类命运共同体" },
    motto: { en: "A world community with a shared future", zh: "构建人类命运共同体" },
    thinkerIds: ["confucius", "buddha"],
    explanations: {
      en: ["Love", "Share", "Respect", "Coexist", "Word as deed"],
      zh: ["热爱", "分享", "尊重", "学会相处", "言出必行"],
    },
    longform: {
      en: `The plane of Man is governed by relational ethics. The five Confucian virtues — Rén (仁, benevolence), Yì (义, righteousness), Lǐ (礼, propriety), Zhì (智, wisdom), Xìn (信, faith / integrity) — are not commandments. They are equilibrium points discovered through generations of social interaction, the way evolutionary stable strategies are discovered in game-theoretic populations.

Where Western political philosophy starts from the autonomous individual and asks "what is just?", Confucius and the Buddha start from relationship and ask "what is right action here, for this person, in this role, at this moment?" The same act is virtuous in one position and unforgivable in another. Context is not a complication. Context is the medium.

The twenty-first-century reformulation — 构建人类命运共同体, a world community with a shared future — extends the relational unit. The moral horizon is no longer family, clan, kingdom, or nation. The horizon is the species, eight billion deep, entangled through supply chains, climates, and shared computation. Each act ripples wider than it ever has.

Five operational habits remain its core grammar: **love** as the engine of competence; **sharing** as the discovery that what is given returns amplified; **respect** as the distance that preserves dignity; **coexistence** as the daily price of plurality; and **word as deed** — integrity is reputation collapsed across time.`,
      zh: `人的位面由关系伦理统摄。儒家五常——仁、义、礼、智、信——并非自上而下的诫命，而是世代社会互动中被发现的均衡点，恰如博弈论种群中演化稳定策略的产生方式。

西方政治哲学从独立个体出发，追问"何为正义"；孔子与佛陀则从关系出发，追问"在此位、此时、此人，何为应行之事？"同一行为，居此位则为德，居彼位则不可恕。语境不是干扰项，语境本身就是介质。

二十一世纪的新表述——"构建人类命运共同体"——把关系的单元扩展到极限。道德的边界不再是家族、宗族、国家，而是物种本身：八十亿人因供应链、气候、共享算力而相互纠缠。每一次行动都比以往传播得更远。

五条根本习性仍是其语法：**热爱**——胜任的发动机；**分享**——所予者倍增而归；**尊重**——保留尊严的距离；**学会相处**——多元的日常代价；**言出必行**——诚信是穿越时间塌缩而成的声誉。`,
    },
    futureTrend: {
      en: "The next century stress-tests Confucian relationality at species scale. The same five virtues now operate through AI-mediated translation, planetary moral feeds, and the slow ceding of inter-human friction to machines.",
      zh: "未来一百年，将以物种尺度对儒家关系性进行压力测试。五常仍在运作，但介质换成了 AI 中介翻译、行星级道德信息流，以及人际摩擦逐步让渡给机器。",
    },
    practicalUse: {
      en: "Diagnose any conflict by asking three questions: which role is acting, which role is being acted on, and which virtue is the binding constraint between them?",
      zh: "诊断任何冲突，问三件事：是谁的角色在行动？被作用的是谁的角色？两者之间起约束作用的是哪一德？",
    },
    accent: "#c83b2a",
    accentSoft: "rgba(200, 59, 42, 0.15)",
    className: "plane-ren",
  },
  {
    id: "di",
    glyph: "地",
    pinyin: "Dì",
    index: 2,
    name: { en: "Earth", zh: "地" },
    subtitle: { en: "The Plane of Exchange", zh: "交换之位面" },
    oneLiner: {
      en: "The plane where scarce stuff moves, prices encode dispersed knowledge, and selection runs in firms, in cells, and in cultures.",
      zh: "稀缺之物流转的位面。价格编码分散知识。选择在公司、细胞与文化中同时运行。",
    },
    theoryName: { en: "Market Economy", zh: "市场经济" },
    manifestation: { en: "Free competition", zh: "自由竞争" },
    goal: { en: "Liberty breeds prosperity", zh: "繁荣富裕" },
    motto: { en: "Liberty breeds prosperity", zh: "繁荣富裕" },
    thinkerIds: ["hayek", "friedman"],
    explanations: {
      en: [
        "Biospheric competition",
        "Economic competition",
        "Cultural competition",
        "Free will as precondition",
      ],
      zh: ["生物圈自由竞争", "经济上自由竞争", "文化上自由竞争", "人要有自由意志"],
    },
    longform: {
      en: `The plane of Earth is governed by exchange. Hayek's insight was that no central planner can ever have the dispersed local knowledge that millions of buyers and sellers collectively encode in price. The market is not a place. It is a discovery procedure — the only procedure a species without telepathy has ever found for coordinating at planetary scale.

Friedman's complementary insight was that the variable everyone underestimates is money itself. The political constraints on monetary policy — not the technical ones — are what bind currencies and what bind nations.

Liberty does not breed prosperity because freedom is morally pretty. Liberty breeds prosperity because freedom is the only environment in which the discovery procedure can run continuously without seizing. Selection requires variation; variation requires the right to differ.

Four parallel competitions, one substrate: **biological** competition at the cell and organism level; **economic** competition at the firm level; **cultural** competition at the meme level; and underneath all three, **free will** as the precondition that makes any of them legible as competition at all.`,
      zh: `地之位面由交换统摄。哈耶克的核心洞见是：任何中央计划者都不可能拥有数以百万计的买家和卖家集体编码在价格中的分散性局部知识。市场不是场所，而是发现程序——人类这种没有心灵感应的物种，所发现的唯一能在行星尺度上协调一切的程序。

弗里德曼的补充是：所有人都低估的变量是货币本身。约束货币与约束国家的，并非技术因素，而是货币政策面临的政治约束。

自由并非因为道德上漂亮才催生繁荣，而是因为自由是发现程序能够持续运转、不发生堵塞的唯一环境。选择需要变异，变异需要差异化的权利。

四种平行竞争，一种基底：细胞与个体层级的**生物竞争**；公司层级的**经济竞争**；模因层级的**文化竞争**；以及上述三者之下的**自由意志**——它是让"竞争"得以被识别为竞争的前提。`,
    },
    futureTrend: {
      en: "Markets are absorbing the AI substrate as a fourth competitor. Whoever owns the compute curve owns the discovery procedure of the next economy.",
      zh: "市场正在把 AI 基底吸纳为第四类参与者。掌握算力曲线者，将掌握下一代经济的发现程序。",
    },
    practicalUse: {
      en: "Before reaching for regulation, ask: which of the four selection pressures is broken? Is the bug in biology, firms, culture, or in the chain of free will that ties them together?",
      zh: "在动用监管之前，先问：四种选择压力中，哪一种已经失灵？病灶在生物、企业、文化，还是在串联它们的自由意志链条？",
    },
    accent: "#6f9c83",
    accentSoft: "rgba(111, 156, 131, 0.15)",
    className: "plane-di",
  },
  {
    id: "tian",
    glyph: "天",
    pinyin: "Tiān",
    index: 3,
    name: { en: "Heaven", zh: "天" },
    subtitle: { en: "The Plane of Computation", zh: "算之位面" },
    oneLiner: {
      en: "Reality understood as math: algorithm, compute, and data — the trinity that, in any sufficient quantity, instantiates intelligence.",
      zh: "把现实理解为数学：算法、算力、数据——当量足够时，可实例化智能的三件套。",
    },
    theoryName: { en: "Dataism", zh: "数据主义" },
    manifestation: { en: "Algorithm · Compute · Data", zh: "算法 · 算力 · 数据" },
    goal: { en: "In Math We Trust — All is number", zh: "万物皆数" },
    motto: { en: "In Math We Trust — All is Number", zh: "万物皆数" },
    thinkerIds: ["pythagoras", "turing"],
    explanations: {
      en: [
        "The universe obeys mathematical equations independent of human observation",
        "Cognition itself can be simulated mathematically",
        "Artificial intelligence is realized entirely through mathematics",
      ],
      zh: [
        "宇宙本身按照数学方程运行，不依赖人存在",
        "大脑的认知本身是可以用数学模拟的",
        "人工智能完全基于数学实现",
      ],
    },
    longform: {
      en: `The plane of Heaven is governed by mathematics. Pythagoras taught that "all is number" two and a half millennia before any computer existed. Turing showed that arithmetic operations on a finite tape are equivalent to any computable thought. The line from one to the other is straight.

The twenty-first-century formulation — Dataism — folds these into a single working hypothesis: the universe is computational, the brain is computational, and any sufficiently scaled assembly of algorithm + compute + data is therefore a candidate for intelligence. The substrate is incidental. The math is the thing.

Three load-bearing claims hold the plane together. **One:** the universe itself runs on mathematical equations whether or not anyone is watching. **Two:** the brain's cognition is, at base, computation — and can therefore be modeled and eventually instantiated outside of biological tissue. **Three:** AI is built entirely on mathematics, which makes the ceiling of intelligence a function of the ceiling of compute.

If those three are true, then the sky is the limit only because the substrate is the sky. The cosmos has been doing the math forever. We are the part of the cosmos that has started to read its own source code.`,
      zh: `天之位面由数学统摄。毕达哥拉斯在任何一台计算机出现之前两千五百年，便已宣称"万物皆数"。图灵证明：有限纸带上的算术操作，等价于任何可计算的思维。两者之间是一条直线。

二十一世纪的新表述——数据主义——把它们折叠成一条工作假说：宇宙是可计算的，大脑是可计算的，因此任何"算法 + 算力 + 数据"足够大的组合，都是智能的候选体。基底是偶然的，数学才是本体。

三条承重宣言支撑起这个位面：**一**，宇宙本身按照数学方程运行，不依赖于任何观察者；**二**，大脑的认知归根到底是计算，因此可以被建模，最终可在生物组织之外被实现；**三**，人工智能完全由数学构成，故智能的天花板等于算力的天花板。

若此三者为真，则天即极限的唯一原因，是因为基底即是天。宇宙在做这道数学题已经永恒了。我们只是宇宙中开始阅读自己源代码的那一部分。`,
    },
    futureTrend: {
      en: "The next decade collapses three plateaus at once: model architecture, GPU throughput, and synthetic data. After the collapse, intelligence is priced like electricity.",
      zh: "未来十年，三条平台同时下塌：模型架构、GPU 吞吐、合成数据。塌缩之后，智能将像电力一样被定价。",
    },
    practicalUse: {
      en: "Before reasoning about whether AI can do X, decompose X into algorithm, compute, and data, and ask which of the three is the binding constraint today and which will be in five years.",
      zh: "在讨论 AI 能否做到 X 之前，把 X 拆解为算法、算力、数据，问：今天的瓶颈在哪一项？五年后的瓶颈又在哪一项？",
    },
    accent: "#3a4b78",
    accentSoft: "rgba(58, 75, 120, 0.18)",
    className: "plane-tian",
  },
  {
    id: "dao",
    glyph: "道",
    pinyin: "Dào",
    index: 4,
    name: { en: "Tao", zh: "道" },
    subtitle: { en: "The Plane of Procedure", zh: "演化之位面" },
    oneLiner: {
      en: "The recursive procedure under everything else. Copy, vary, select — the same short rule produces galaxies, cells, languages, and minds.",
      zh: "其他一切之下的递归程序。复制、变异、选择——同一条短规则生成星系、细胞、语言与心智。",
    },
    theoryName: { en: "Evolution", zh: "演化论" },
    manifestation: { en: "Binary · Entropy increase", zh: "二进制 · 熵增" },
    goal: {
      en: "Dao = Evolution = I-Ching = Binary = Taiji = Yin/Yang = Model · Less is More",
      zh: "道 = 演化论 = 周易 = 二进制 = 太极 = 阴阳 = 模型 · 大道至简",
    },
    motto: { en: "Less is More — 大道至简", zh: "大道至简" },
    thinkerIds: ["laozi", "darwin"],
    explanations: {
      en: [
        "The ultimate law and the ultimate procedure of cognition must be simple",
      ],
      zh: ["终极规律和终极算法以及终极认知一定是简洁的"],
    },
    longform: {
      en: `The plane of Tao is governed by simplicity. The deepest pattern is the simplest pattern. A single binary distinction — yin / yang, 0 / 1, selection / mutation — applied recursively produces every complex structure that has ever existed in the universe.

Laozi articulated the principle in the sixth century BCE: the Way that can be named is not the eternal Way; the unnameable is the origin of the ten thousand things. Twenty-five centuries later, Darwin re-derived a special case of it — selection on biological variation — and could not, in his lifetime, fully see how general the rule he had discovered actually was.

The convergence is uncomfortable for partisans of either tradition: **Dao = Evolution = I-Ching = Binary = Taiji = Yin/Yang = Model**. The same minimal grammar — a distinction, repeated — generates cosmologies, organisms, languages, software, and minds. The simplest rule has the most expressive grammar precisely because there is nothing structural left to obstruct expression.

"大道至简" (Less is More) is not aesthetic preference. It is the empirical observation that complex worlds emerge from short rules — and that any rule complicated enough to feel "civilized" is almost certainly not the deepest one.`,
      zh: `道之位面由简洁统摄。最深的模式即是最简的模式。一个二元区分——阴/阳、0/1、选择/变异——递归施加，便能生成宇宙中存在过的所有复杂结构。

老子在公元前六世纪便已阐明此原理："道可道，非常道；无名，天地之始。"二十五个世纪后，达尔文重新推导出它的一个特例——生物变异之上的选择——但终其一生也未能完全看清他所发现的规则究竟有多普遍。

收敛令两边的拥趸都不舒服：**道 = 演化论 = 周易 = 二进制 = 太极 = 阴阳 = 模型**。同一句极简文法——区分一次，反复施加——便足以生成宇宙学、有机体、语言、软件与心智。最简的规则拥有最丰富的语法，正因为没有任何结构性遗留物挡在表达之路上。

"大道至简"不是美学偏好，而是经验观察：复杂世界由短规则涌现；任何复杂到令人觉得"文明"的规则，几乎可以断定不是最深的那一条。`,
    },
    futureTrend: {
      en: "Once foundation models internalize the recursive rule, they will start generating their own training distributions. The lineage from binary to civilization will close into a loop.",
      zh: "一旦基础模型内化这条递归规则，它们将开始生成自己的训练分布。从二进制到文明的谱系将闭合为一个环。",
    },
    practicalUse: {
      en: "Whenever a system grows incomprehensible, ask: what is the single rule that, if iterated, would have produced this? If you cannot find it, you are looking at the wrong level.",
      zh: "每当一个系统变得不可理解，问：若反复施加哪一条单一规则，能生成眼前之物？若找不到，便是看错了层次。",
    },
    accent: "#c9a35a",
    accentSoft: "rgba(201, 163, 90, 0.13)",
    className: "plane-dao",
  },
  {
    id: "ziran",
    glyph: "自然",
    pinyin: "Zìrán",
    index: 5,
    name: { en: "Nature", zh: "自然" },
    subtitle: { en: "The Plane of Source", zh: "本源之位面" },
    oneLiner: {
      en: "What the other four planes are derivatives of. The ultimate law, the ultimate algorithm, the substrate on which the world stands.",
      zh: "其他四个位面的本源。终极规律，终极算法，世界所立的基底。",
    },
    theoryName: { en: "String Theory · M-theory", zh: "弦论" },
    manifestation: { en: "The source", zh: "本源" },
    goal: { en: "Metaverse · ONE ABOVE ALL · ALL AT ONCE", zh: "元宇宙 · 一即一切" },
    motto: { en: "ONE ABOVE ALL — ALL AT ONCE", zh: "一即一切 · 万物同在" },
    thinkerIds: ["aristotle", "witten"],
    explanations: {
      en: [
        "The ultimate law of the universe",
        "The universal algorithm of the brain",
        "The ultimate algorithm of artificial intelligence",
      ],
      zh: ["宇宙的终极规律", "人脑的通用算法", "人工智能的终极算法"],
    },
    longform: {
      en: `The plane of Nature is the source. The other four planes are derivatives. Aristotle named it the prime mover — the first cause from which all subsequent motion follows. Twenty-three centuries later, Edward Witten showed that the five competing string theories are different presentations of a single eleven-dimensional structure he called M-theory. Same instinct, different vocabulary: under all this multiplicity, one substrate.

Three claims define the plane. **One:** the universe has an ultimate law, expressible if at all in mathematics so compressed that it can be written on a t-shirt. **Two:** the brain has a universal algorithm — a single learning procedure that, given different sensory streams, produces vision, language, navigation, and theory of mind from the same circuitry. **Three:** artificial intelligence will converge on an ultimate algorithm — not because of engineering taste, but because the underlying structure of cognition admits very few real solutions.

"ONE ABOVE ALL · ALL AT ONCE" is the slogan. The metaverse, in its serious sense, is not a Zuckerberg product. It is the technological echo of the original substrate — a layer on which everything that is, is computed at the same level of reality. The pre-Socratic question and the post-Witten question are the same question. The plane is named Nature because nature is what the substrate is, before it differentiates into anything else.`,
      zh: `自然之位面即本源。其余四个位面皆为派生。亚里士多德称之为"不动的推动者"——第一因，后续一切运动由此而出。二十三个世纪后，爱德华·威滕证明五种相互竞争的弦论，实为同一个十一维结构（M 理论）的不同表象。同一直觉，不同词汇：万千多样之下，一基底。

三条主张构成此位面。**一**，宇宙拥有一条终极律，若可被写出，必压缩至能印在一件 T 恤上。**二**，大脑拥有一条通用算法——单一的学习程序，给定不同感官输入，便能用同一套回路产生视觉、语言、空间导航与心智理论。**三**，人工智能终将收敛到一条终极算法——不是因为工程师的品味，而是因为认知的底层结构本就只允许极少数真解。

口号是"一即一切，万物同在"。严肃意义上的元宇宙并不是扎克伯格的产品，而是本源基底的技术回响——一切之所是，皆在同一现实层级被计算。前苏格拉底之问与威滕之后之问，是同一个问题。此位面取名"自然"，因为自然就是基底在尚未分化为任何东西之前的那个样子。`,
    },
    futureTrend: {
      en: "Physics, neuroscience, and machine learning are converging on the same minimal description of intelligence. Within a generation, the dividing line between the three disciplines will look like the dividing line between alchemy and chemistry: a phase change in vocabulary.",
      zh: "物理、神经科学与机器学习正在收敛于关于智能的同一条最小描述。一代人之内，三者之间的边界将像炼金术与化学之间的边界一样消失：一次词汇上的相变。",
    },
    practicalUse: {
      en: "Whenever a debate splits into rival schools, ask the unifying question that lives one level above. The schools are usually the same answer in different costumes.",
      zh: "每当一场争论分裂为对立学派，问那条更高一层的统合问题。学派们通常是同一答案，穿着不同的衣服。",
    },
    accent: "#7a4d8e",
    accentSoft: "rgba(122, 77, 142, 0.18)",
    className: "plane-ziran",
  },
];

/* ------------------------------------------------------------------ */
/* Thinkers                                                           */
/* ------------------------------------------------------------------ */

export const THINKERS: Thinker[] = [
  {
    id: "laozi",
    en: "Laozi",
    zh: "老子",
    years: "c. 6th century BCE",
    birthYear: -571,
    plane: "dao",
    tagline: {
      en: "Articulated the recursive rule of yin and yang two and a half millennia before binary.",
      zh: "在二进制出现两千五百年前，便已阐明阴阳的递归规则。",
    },
    bio: {
      en: "Author of the Dao De Jing. The shortest book of all-time philosophy, and the one whose central claim — that the Way that can be named is not the eternal Way — anticipates Gödel, anticipates Heisenberg, and anticipates every later argument that some structures cannot be self-described.",
      zh: "《道德经》作者。哲学史上最短的一部经典，其核心宣言——可道之道非常道——预示了哥德尔、海森堡，以及一切关于某些结构无法自描述的后世论证。",
    },
  },
  {
    id: "buddha",
    en: "Buddha (Siddhārtha Gautama)",
    zh: "佛陀（释迦牟尼）",
    years: "c. 563–483 BCE",
    birthYear: -563,
    plane: "ren",
    tagline: {
      en: "Diagnosed the recursive engine of suffering and prescribed a procedure for halting it.",
      zh: "诊断出苦的递归发动机，并开出停止它的程序。",
    },
    bio: {
      en: "Founder of Buddhism. The Four Noble Truths are the first known formalization of an algorithm for inner state regulation: state the problem, identify its cause, prove it can be ended, and provide the procedure that ends it.",
      zh: "佛教创始人。四圣谛是已知最早的内在状态调节算法的形式化：陈述问题，识别原因，证明可终止，并给出能终止它的程序。",
    },
  },
  {
    id: "confucius",
    en: "Confucius (Kǒng Fūzǐ)",
    zh: "孔子",
    years: "551–479 BCE",
    birthYear: -551,
    plane: "ren",
    tagline: {
      en: "Showed that ethics is not a list of rules but the geometry of relationship.",
      zh: "揭示伦理不是规则清单，而是关系的几何。",
    },
    bio: {
      en: "Founder of the Confucian tradition. The five virtues — Rén, Yì, Lǐ, Zhì, Xìn — are not a moral score sheet but a coordinate system for navigating roles. The Analects is the user manual.",
      zh: "儒家奠基者。五常——仁、义、礼、智、信——不是道德记分卡，而是用以在各种角色中导航的坐标系。《论语》是其使用手册。",
    },
  },
  {
    id: "pythagoras",
    en: "Pythagoras",
    zh: "毕达哥拉斯",
    years: "c. 570–495 BCE",
    birthYear: -570,
    plane: "tian",
    tagline: {
      en: "First articulation in the West that reality at base is number.",
      zh: "西方最早宣称：现实在最底层是数。",
    },
    bio: {
      en: "Founder of the Pythagorean school. The claim that 'all is number' is the seed of every subsequent mathematical physics. Music, geometry, and ethics shared one substrate in his school: ratio.",
      zh: "毕达哥拉斯学派创始人。『万物皆数』是其后一切数理物理学之种子。在他的学派中，音乐、几何与伦理共享同一基底：比例。",
    },
  },
  {
    id: "aristotle",
    en: "Aristotle",
    zh: "亚里士多德",
    years: "384–322 BCE",
    birthYear: -384,
    plane: "ziran",
    tagline: {
      en: "Built the first scaffolding for asking 'what is the cause of anything?'",
      zh: "为『任何事物的原因是什么』建造第一座脚手架。",
    },
    bio: {
      en: "Founder of formal logic, of biology as a discipline, and of the four-cause analysis (material, formal, efficient, final). His prime mover argument is the earliest sustained attempt to give the source plane its own seat at the philosophical table.",
      zh: "形式逻辑、作为学科的生物学，以及四因说（质料、形式、动力、目的）的创立者。『不动的推动者』论证是为本源位面争得哲学席位的最早系统性尝试。",
    },
  },
  {
    id: "darwin",
    en: "Charles Darwin",
    zh: "达尔文",
    years: "1809–1882",
    birthYear: 1809,
    plane: "dao",
    tagline: {
      en: "Recovered the recursive rule by reading finches.",
      zh: "通过观察雀鸟，重新发现了那条递归规则。",
    },
    bio: {
      en: "Discovered natural selection — a special case of the recursive procedure Laozi had described in cosmological language two and a half millennia earlier. Could not, in his lifetime, see that the rule generalized to languages, firms, and minds.",
      zh: "发现自然选择——老子两千五百年前以宇宙学语言所述递归程序的一个特例。终其一生未能看清此规则在语言、企业与心智中同样适用。",
    },
  },
  {
    id: "hayek",
    en: "Friedrich Hayek",
    zh: "弗里德里希·哈耶克",
    years: "1899–1992",
    birthYear: 1899,
    plane: "di",
    tagline: {
      en: "Proved that no central planner can have what prices already encode.",
      zh: "证明任何中央计划者都无法拥有价格已编码之物。",
    },
    bio: {
      en: "Austrian economist. The Use of Knowledge in Society (1945) is the foundational paper for why distributed coordination outperforms central planning on any sufficiently complex domain — economic or otherwise.",
      zh: "奥地利经济学家。《知识在社会中的运用》（1945）是分布式协调在任何足够复杂的领域——经济或其他——优于中央计划之根本论文。",
    },
  },
  {
    id: "friedman",
    en: "Milton Friedman",
    zh: "弗里德曼",
    years: "1912–2006",
    birthYear: 1912,
    plane: "di",
    tagline: {
      en: "Made monetary policy the deepest variable in macroeconomic outcomes.",
      zh: "让货币政策成为宏观经济结果中最深的变量。",
    },
    bio: {
      en: "American economist. Founder of monetarism. Showed empirically and theoretically that the supply of money is the variable that decides whether a society's economic operating system runs cleanly or seizes.",
      zh: "美国经济学家，货币主义奠基人。以经验与理论同时表明：货币供给是决定一个社会经济操作系统平稳运转或卡死的变量。",
    },
  },
  {
    id: "turing",
    en: "Alan Turing",
    zh: "图灵",
    years: "1912–1954",
    birthYear: 1912,
    plane: "tian",
    tagline: {
      en: "Proved that arithmetic on a finite tape is equivalent to thought.",
      zh: "证明有限纸带上的算术等价于思维。",
    },
    bio: {
      en: "British mathematician. The Turing machine, the Turing test, and the breaking of Enigma. The single individual most responsible for making 'cognition is computation' a falsifiable working hypothesis instead of a metaphor.",
      zh: "英国数学家。图灵机、图灵测试、破译 Enigma。一人之力，把『认知即计算』从隐喻变为可证伪的工作假说。",
    },
  },
  {
    id: "witten",
    en: "Edward Witten",
    zh: "爱德华·威滕",
    years: "1951–",
    birthYear: 1951,
    plane: "ziran",
    tagline: {
      en: "Showed the five string theories were one theory in disguise.",
      zh: "证明五种弦论实为同一理论的伪装。",
    },
    bio: {
      en: "American theoretical physicist. The 1995 introduction of M-theory unified the five competing string theories into one eleven-dimensional structure — the most concrete candidate to date for a single mathematical description of reality.",
      zh: "美国理论物理学家。1995 年提出 M 理论，把五种相互竞争的弦论统一为一个十一维结构——迄今为止关于『现实的统一数学描述』最具体的候选。",
    },
  },
];

export function thinker(id: string): Thinker {
  const t = THINKERS.find((x) => x.id === id);
  if (!t) throw new Error("unknown thinker " + id);
  return t;
}

/* ------------------------------------------------------------------ */
/* Wuxing (Five Elements) overlay — the second-order force map        */
/* ------------------------------------------------------------------ */

export interface Wuxing {
  id: string;
  glyph: string;
  en: string;
  pinyin: string;
  color: string;
  forces: Bilingual;
  description: Bilingual;
  generates: string;       // id of element this generates
  destroys: string;        // id of element this destroys
}

export const WUXING: Wuxing[] = [
  {
    id: "jin",
    glyph: "金",
    en: "Metal",
    pinyin: "Jīn",
    color: "#c9a35a",
    forces: {
      en: "Communist Party · Industrialism · Finance",
      zh: "共产党 · 工业党 · 金融业",
    },
    description: {
      en: "The crystallized force. Capital, organization, party discipline — the freezing of value into structures that hold their shape under pressure.",
      zh: "凝结之力。资本、组织、党的纪律——使价值固化为可在压力下保形的结构。",
    },
    generates: "shui",
    destroys: "mu",
  },
  {
    id: "mu",
    glyph: "木",
    en: "Wood",
    pinyin: "Mù",
    color: "#6f9c83",
    forces: {
      en: "AI · What must grow naturally",
      zh: "AI · 需要自然生长的东西",
    },
    description: {
      en: "The growing force. Anything that must mature on its own timetable — saplings, ecologies, AI models that earn their weights one gradient at a time.",
      zh: "生长之力。一切必须按自身节律成熟之物——幼木、生态、靠梯度一次一格挣来权重的 AI 模型。",
    },
    generates: "huo",
    destroys: "tu",
  },
  {
    id: "shui",
    glyph: "水",
    en: "Water",
    pinyin: "Shuǐ",
    color: "#3a4b78",
    forces: {
      en: "Dao De Jing · The Flowing",
      zh: "道德经 · 流动的",
    },
    description: {
      en: "The flowing force. Philosophy, narrative, capital-without-form. Whatever moves around obstacles rather than through them.",
      zh: "流动之力。哲学、叙事、无形之资本。绕过障碍而非穿过障碍之物。",
    },
    generates: "mu",
    destroys: "huo",
  },
  {
    id: "huo",
    glyph: "火",
    en: "Fire",
    pinyin: "Huǒ",
    color: "#c83b2a",
    forces: {
      en: "Mars · Rockets · Promethean technology",
      zh: "火星 · 火箭 · 普罗米修斯式技术",
    },
    description: {
      en: "The Promethean force. The push outward — rockets, frontiers, second planets. The willingness to burn fuel to escape one's gravity well.",
      zh: "普罗米修斯之力。向外推动——火箭、边疆、第二颗行星。愿意焚烧燃料以脱离自身引力井之力。",
    },
    generates: "tu",
    destroys: "jin",
  },
  {
    id: "tu",
    glyph: "土",
    en: "Earth",
    pinyin: "Tǔ",
    color: "#8d6a3e",
    forces: {
      en: "Freemasons · Stonemasons · Land",
      zh: "共济会 · 石匠组织 · 土地",
    },
    description: {
      en: "The grounded force. Land, lineage, deeds, masonry — the slow institutions that outlast every fashion of capital, philosophy, and fire.",
      zh: "扎根之力。土地、谱系、地契、砌石——比一切资本、哲学与烈火之时尚更长寿的慢机构。",
    },
    generates: "jin",
    destroys: "shui",
  },
];

export function wuxing(id: string): Wuxing {
  const w = WUXING.find((x) => x.id === id);
  if (!w) throw new Error("unknown wuxing " + id);
  return w;
}

/* ------------------------------------------------------------------ */
/* Transmission chain — the 4 transitions                             */
/* ------------------------------------------------------------------ */

export const TRANSMISSIONS: { from: PlaneId; to: PlaneId; phrase: Bilingual; gloss: Bilingual }[] = [
  {
    from: "ren",
    to: "di",
    phrase: { en: "Man follows Earth", zh: "人法地" },
    gloss: {
      en: "Human virtue is downstream of the material conditions under which exchange happens.",
      zh: "人的德行，是交换发生的物质条件的下游。",
    },
  },
  {
    from: "di",
    to: "tian",
    phrase: { en: "Earth follows Heaven", zh: "地法天" },
    gloss: {
      en: "Markets are downstream of the mathematics that prices, contracts, and signals obey.",
      zh: "市场是价格、合约与信号所遵循的数学的下游。",
    },
  },
  {
    from: "tian",
    to: "dao",
    phrase: { en: "Heaven follows Tao", zh: "天法道" },
    gloss: {
      en: "Mathematics itself is downstream of the recursive rule — the short procedure that anything generative must obey.",
      zh: "数学本身，是递归规则的下游——任何具有生成性之物都必须服从的那条短程序。",
    },
  },
  {
    from: "dao",
    to: "ziran",
    phrase: { en: "Tao follows Nature", zh: "道法自然" },
    gloss: {
      en: "Even the recursive rule is downstream of nothing further. Nature is the place where the chain terminates — or, depending on your taste, where it loops back to the beginning.",
      zh: "递归规则之下，再无别物。自然是这条链终止之处——或者，按你的口味，是它绕回起点之处。",
    },
  },
];
