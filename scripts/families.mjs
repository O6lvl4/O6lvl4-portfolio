// What kind of thing each repository is — the families the work actually falls into, and the
// order they are shown in. A repository belongs to the first family that claims it, so the rules
// read top to bottom; anything left over lands in `lab`, which is where the trying-things-out
// repositories belong anyway.
//
// A family is a kind of thing, not a place: `wyve` is a language, so it sits with the language
// work however little Almide there is in it, and a sandbox stays a sandbox however many commits
// it has. The names and the introductions are in three languages; the counts and the figures are
// measured, never typed in.

const named = (p, ...names) => names.includes(p.name);
const starts = (p, ...prefixes) => prefixes.some((x) => p.name.startsWith(x));

/** In order. `test` is given a project and decides whether this family claims it. */
export const FAMILIES = [
  {
    id: "almide",
    short: { ja: "言語", en: "Languages", zh: "语言" },
    name: { ja: "言語をつくる", en: "Making languages", zh: "做语言" },
    intro: {
      ja: "静的型付けの言語 Almide 本体と、その周り。規範的な意味論と適合性コーパス（als）、文法の一元管理（almide-grammar）とそこから作るパーサ（parsegen・tree-sitter-almide）、エディタ支援（vscode-almide）、他言語と WASM への書き出し（almide-bindgen・almide-wasm-bindgen・almide-lander）、ドキュメントと playground、そして生成コードが直されても壊れない率を毎日測る場（almide-dojo）。Almideで書いた証明言語Arlkもここに含みます。WyveはObjective-C風の構文を持ち、LLVMに最適化の契約を伝えるコンパイル言語です。言語仕様（wls）や関連ツールもここに含みます。",
      en: "Almide itself — a statically-typed language — and everything around it: the normative semantics with its conformance corpus (als), one source of truth for the grammar (almide-grammar) and the parsers built from it (parsegen, tree-sitter-almide), editor support (vscode-almide), exports to other languages and to WASM (almide-bindgen, almide-wasm-bindgen, almide-lander), the documentation and the playground, and a ground that measures every day how much generated code survives being modified (almide-dojo). Arlk is a proof language written in Almide that tracks a theorem's assumptions. Wyve is a compiled language with Objective-C syntax that passes checked optimization contracts to LLVM; its specification (wls) and related tools belong here too.",
      zh: "静态类型语言 Almide 本体及其周边：规范语义与一致性语料（als）、统一管理的文法（almide-grammar）与由它生成的解析器（parsegen、tree-sitter-almide）、编辑器支持（vscode-almide）、导出到其他语言与 WASM（almide-bindgen、almide-wasm-bindgen、almide-lander）、文档与 playground，以及每天测量生成代码被改动后存活率的场地（almide-dojo）。Arlk是用Almide编写、追踪定理前提的证明语言。Wyve采用Objective-C语法，将经编译器检查的优化契约传给LLVM；这里也包括语言规范（wls）及相关工具。",
    },
    test: (p) =>
      (p.owner === "almide" && !STDLIB.includes(p.name)) || p.owner === "wyve-lang" ||
      named(p, "tree-sitter-almide", "almide-examples", "almide-dojo", "wyve"),
  },
  {
    id: "stdlib",
    short: { ja: "標準ライブラリ", en: "Stdlib", zh: "标准库" },
    name: { ja: "Almide の標準ライブラリ", en: "Almide's standard library", zh: "Almide 标准库" },
    intro: {
      ja: "言語で書く前に、言語で書けるものを揃える。純 Almide の部品 — 符号化（Base64・CSV・TOML・YAML・SVG）、暗号（AES・RSA・SHA-1）、任意精度整数、正規表現を単一 DFA にまとめるもの、SQLite の窓口。",
      en: "Before writing in the language, the things you write with: pure-Almide parts — encodings (Base64, CSV, TOML, YAML, SVG), ciphers (AES, RSA, SHA-1), arbitrary-precision integers, a set of regular expressions folded into one DFA, and a door to SQLite.",
      zh: "在用这门语言写东西之前，先备好用它写的零件：纯 Almide 实现的编解码（Base64、CSV、TOML、YAML、SVG）、密码学（AES、RSA、SHA-1）、任意精度整数、把多条正则合成单一 DFA 的库，以及 SQLite 接口",
    },
    test: (p) => p.owner === "almide" && STDLIB.includes(p.name),
  },
  {
    id: "agent-tools",
    short: { ja: "エージェントの道具", en: "Agent tools", zh: "智能体工具" },
    name: { ja: "エージェントの道具", en: "Tools for coding agents", zh: "给编码智能体的工具" },
    intro: {
      ja: "モデルがコードを読み、直し、測るための道具。構造で読む hew、構文木をつくる gramide と各言語のパッケージ、質を採点する codopsy、文脈を守る ctxgate、エージェントを閉じ込める porta、渡した権限だけで Wasm を動かす nautra、証拠に基づいて編集する golemide とそれに編集を任せる対話エージェント comide、その道具呼び出しを一つずつ閉じ込める onogoro、主張を出典と照合する emet、複数のエージェントを束ねる ccgrid。どれも自分の作業で毎日使うものから始まっています。",
      en: "What a model needs to read, fix and measure code: hew reads by structure, gramide builds syntax trees with a package per language, codopsy grades quality, ctxgate keeps the context, porta boxes an agent in, nautra runs Wasm with only what it is granted, golemide edits on evidence and comide, a terminal agent, hands its edits to golemide, onogoro confines each of its tool calls, emet checks a claim against its source, ccgrid runs a team of them. Each started as something needed that day.",
      zh: "让模型读代码、改代码、量代码的工具：按结构阅读的 hew、构建语法树的 gramide 及各语言包、给质量评分的 codopsy、守住上下文的 ctxgate、把智能体关进沙箱的 porta、只以所授权限运行 Wasm 的 nautra、依据证据编辑的 golemide 与把编辑交给它的对话智能体 comide、把它的每次工具调用逐一关进沙箱的 onogoro、把主张与出处核对的 emet、把多个智能体编成一队的 ccgrid。每一个都源自当天的实际需要",
    },
    test: (p) =>
      starts(p, "gramide", "codopsy") ||
      named(p, "hew", "ctxgate", "porta", "nautra", "golemide", "comide", "onogoro", "assay", "emet", "ccgrid", "cdev", "ccp", "treesrc", "onomly", "imoduru", "cairn", "onetool"),
  },
  {
    id: "llm",
    short: { ja: "LLM の土台", en: "LLM groundwork", zh: "LLM 基础" },
    name: { ja: "エージェントと LLM の土台", en: "Agents, and groundwork for LLMs", zh: "智能体与 LLM 的基础" },
    intro: {
      ja: "モデルを実際に使うために要るもの。どのプロバイダにも同じ顔で当たる窓口（almai）、Almide で書いたエージェントの実行環境（homullus）と Mac を操作する手（manus）、端末から複数のモデルを同じ口で叩く CLI（llmine）、そしてモデルそのものを純 Almide で書いて WASM で走らせたもの（bonsai-almide）。",
      en: "What it takes to actually use a model: one door to every provider (almai), an agent runtime written in Almide (homullus) with a hand that works a Mac (manus), a CLI that reaches many models through one mouth (llmine), and the model itself written in pure Almide and run as WASM (bonsai-almide).",
      zh: "真正把模型用起来所需要的：对任何供应商都同一张脸的入口（almai）、用 Almide 写的智能体运行时（homullus）与操作 Mac 的手（manus）、在终端用同一个口子调多个模型的 CLI（llmine），以及用纯 Almide 写、跑在 WASM 上的模型本身（bonsai-almide）",
    },
    test: (p) => p.owner === "almide-ai" || named(p, "llmine"),
  },
  {
    id: "mc",
    short: { ja: "Minecraft", en: "Minecraft", zh: "Minecraft" },
    name: { ja: "Minecraft を Almide で", en: "Minecraft, in Almide", zh: "用 Almide 写 Minecraft" },
    intro: {
      ja: "Minecraft のプロトコルを Almide で下から実装した一式（mc-protocol）。認証、チャンク、NBT、レジストリ、物理、経路探索、インベントリ、PvP、プロキシ、サーバー、そしてボット（mc-bot・craftsman）。node-minecraft-protocol や prismarine の各層を、型のある言語で置き換えていく試みです。",
      en: "Minecraft's protocol implemented in Almide from the bottom up (mc-protocol): authentication, chunks, NBT, the registry, physics, pathfinding, inventory, PvP, a proxy, a server, and bots (mc-bot, craftsman) — replacing the layers of node-minecraft-protocol and prismarine in a typed language.",
      zh: "用 Almide 自底向上实现 Minecraft 协议（mc-protocol）：认证、区块、NBT、注册表、物理、寻路、背包、PvP、代理、服务端，以及机器人（mc-bot、craftsman）——把 node-minecraft-protocol 与 prismarine 的各层用带类型的语言重写",
    },
    test: (p) => p.owner === "almd-mc" || named(p, "craftsman"),
  },
  {
    id: "graphics",
    short: { ja: "描画と数学", en: "Drawing", zh: "绘制" },
    name: { ja: "描画と数学", en: "Drawing, and the maths under it", zh: "绘制与其下的数学" },
    intro: {
      ja: "Almide で絵を描くための層。GPU ネイティブの UI（ceangal）とそのアニメーション（ceangal-anime）、Canvas と WebGL を WASM から叩くもの（obsid）、純粋な数学プリミティブ（lumen）、VRM/glTF のキャラクター層（cruth）とファイルそのものの道具箱（nendo）、ニューラルネットの基本部品（nn）、リバースモード autograd の微分可能プログラミング基盤（slabhra）。",
      en: "The layer for drawing in Almide: a GPU-native UI (ceangal) and its animation engine (ceangal-anime), Canvas and WebGL driven from WASM (obsid), pure maths primitives (lumen), a VRM/glTF character layer (cruth) with a toolkit for the files themselves (nendo), neural-network primitives (nn), and a differentiable-programming base with reverse-mode autograd (slabhra).",
      zh: "在 Almide 里作画的那一层：GPU 原生 UI（ceangal）与它的动画引擎（ceangal-anime）、从 WASM 驱动 Canvas 与 WebGL（obsid）、纯数学基元（lumen）、VRM/glTF 角色层（cruth）与文件本身的工具箱（nendo）、神经网络基本部件（nn），以及带反向模式 autograd 的可微编程基础（slabhra）",
    },
    test: (p) => p.owner === "almide-graphics",
  },
  {
    id: "toolchain",
    short: { ja: "ツールチェーン", en: "Toolchains", zh: "工具链" },
    name: { ja: "言語環境をそろえる", en: "Getting a toolchain in place", zh: "把语言环境准备好" },
    intro: {
      ja: "どの言語の処理系も、要るときに要る版だけ手元にある状態にするもの。cd で一つに収束する重ね合わせ（qusp）、uv 並の速さで Go の版を切り替えるもの（gv）とその土台（anyv-core）、apt も brew も Docker も要らない静的 PHP（php-build-standalone）、そして自分の formula 置き場（homebrew-tap）。",
      en: "Having the right version of every language's toolchain at hand, and only when it is needed: a superposition that collapses on cd (qusp), a Go version manager at uv speed (gv) on the substrate the *v managers share (anyv-core), static PHP binaries that need no apt, brew or Docker (php-build-standalone), and my own tap (homebrew-tap).",
      zh: "让每种语言的工具链在需要时才以需要的版本出现在手边：随 cd 坍缩成一个的叠加态（qusp）、达到 uv 速度的 Go 版本管理器（gv）及 *v 系共用的底座（anyv-core）、不需要 apt/brew/Docker 的静态 PHP（php-build-standalone），以及自己的 formula 仓库（homebrew-tap）",
    },
    test: (p) => starts(p, "homebrew-") || named(p, "qusp", "gv", "anyv-core", "php-build-standalone"),
  },
  {
    id: "knowledge",
    short: { ja: "知識をためる", en: "Knowledge", zh: "知识" },
    name: { ja: "知識をためて忘れない", en: "Keeping what is learnt", zh: "把学到的留住" },
    intro: {
      ja: "読んだことを覚えておくための層。Obsidian の保管庫を Git LFS ごとグラフで見るもの（O6lvl4-knowledge）、markdown の保管庫を SM-2 で復習する CLI（awen）、同じことを macOS のアプリでやるもの（memre）、保管庫を静的な知識ベースに変える Astro 統合（graph-garden）。",
      en: "The layer for remembering what has been read: an Obsidian vault, Git LFS and all, seen as a graph (O6lvl4-knowledge); a CLI that revises a markdown vault by SM-2 (awen); the same thing as a macOS app (memre); and an Astro integration that turns a vault into a static knowledge base (graph-garden).",
      zh: "为了记住读过的东西而做的一层：把 Obsidian 保管库连同 Git LFS 一起以图的方式查看（O6lvl4-knowledge）、用 SM-2 复习 markdown 保管库的 CLI（awen）、把同一件事做成 macOS 应用（memre）、把保管库变成静态知识库的 Astro 集成（graph-garden）",
    },
    test: (p) => named(p, "O6lvl4-knowledge", "awen", "memre", "graph-garden"),
  },
  {
    id: "sites",
    short: { ja: "公開ページ", en: "Pages", zh: "公开页面" },
    name: { ja: "見せるためのページ", en: "Pages made to be looked at", zh: "给人看的页面" },
    intro: {
      ja: "ブラウザで開いて、それで完結するもの。作家のポートフォリオ見本（hokusai-portfolio）、半導体と世界情勢のタイムライン（chip-war-chronicle）、エージェントのベンチを一枚の表にしたもの（agent-bench-matrix）、登壇スライド、体の面倒を見る小さなアプリ（gulp-coach・environment-health-viewer・tabi-navi）、そして音で遊ぶもの（pitchy・almide-headset-eq）。",
      en: "Things that open in a browser and are finished there: a sample portfolio for an artist (hokusai-portfolio), a timeline of chips and world affairs (chip-war-chronicle), agent benchmarks gathered into one table (agent-bench-matrix), a talk's slides, small apps that look after a body (gulp-coach, environment-health-viewer, tabi-navi), and two that play with sound (pitchy, almide-headset-eq).",
      zh: "在浏览器里打开、到此为止的东西：画家作品集样例（hokusai-portfolio）、半导体与世界局势的时间线（chip-war-chronicle）、把智能体基准汇成一张表（agent-bench-matrix）、演讲幻灯片、照看身体的小应用（gulp-coach、environment-health-viewer、tabi-navi），以及玩声音的两个（pitchy、almide-headset-eq）",
    },
    test: (p) =>
      starts(p, "O6lvl4-webnight") ||
      named(p,
        "hokusai-portfolio", "chip-war-chronicle", "agent-bench-matrix",
        "gulp-coach", "environment-health-viewer", "tabi-navi", "pitchy", "almide-headset-eq"),
  },
  {
    id: "tools",
    short: { ja: "手元の道具", en: "Tools at hand", zh: "手边的工具" },
    name: { ja: "手元の道具", en: "Tools at hand", zh: "手边的工具" },
    intro: {
      ja: "毎日の作業のために書いた小さな実行ファイル。書類を片づけるもの（keiri・pdf-burger・resepy・capto・gformiac）、環境と機械を見るもの（netcheck・igloc・syncenv・macleap・dns-checker）、アカウントを切り替えるもの（azprofile・chropen）、書いたものを渡せる形にするもの（pagina・premaid・image-catalog-composer）、供給網への攻撃を早く知るもの（tocsin・tocsin-almd）、UI の構造を Layout AST に起こすもの（uimodulay）、そして自分の作業規約とその適合チェッカー（O6lvl4-protocol・O6lvl4-vitals）。",
      en: "The small binaries written for the day's work: getting paperwork out of the way (keiri, pdf-burger, resepy, capto, gformiac), looking at an environment and a machine (netcheck, igloc, syncenv, macleap, dns-checker), switching accounts (azprofile, chropen), turning what is written into something you can hand over (pagina, premaid, image-catalog-composer), hearing about a supply-chain attack early (tocsin, tocsin-almd), lifting a UI's structure into a Layout AST (uimodulay), and my own working protocol with the checker that grades against it (O6lvl4-protocol, O6lvl4-vitals).",
      zh: "为每天的活儿写的小可执行文件：处理文书（keiri、pdf-burger、resepy、capto、gformiac）、查看环境与机器（netcheck、igloc、syncenv、macleap、dns-checker）、切换账号（azprofile、chropen）、把写好的东西变成能交出去的形态（pagina、premaid、image-catalog-composer）、尽早知道供应链攻击（tocsin、tocsin-almd）、把界面结构提成 Layout AST（uimodulay），以及自己的工作规约与对照它的合规检查器（O6lvl4-protocol、O6lvl4-vitals）",
    },
    test: (p) =>
      starts(p, "O6lvl4-") ||
      named(p,
        "gformiac", "tocsin", "tocsin-almd", "uimodulay", "premaid", "pagina", "image-catalog-composer",
        "resepy", "pdf-burger", "keiri", "ytscribe", "grclone", "igloc", "syncenv", "chropen", "azprofile",
        "capto", "netcheck", "ClipStash", "macleap", "dns-checker", "connpass-discord-bot", "zod-to-markdown"),
  },
  {
    id: "other-langs",
    short: { ja: "他の言語で", en: "Other languages", zh: "别的语言" },
    name: { ja: "他の言語で書く", en: "Writing in other languages", zh: "用别的语言写" },
    intro: {
      ja: "自作言語の外で書いたもの。Lean 4 の定理を TypeScript のプロパティテストに落とすもの（lean2ts）、Lean を Rust に落とすバックエンド（lean4-rust-backend）、その手前の証明の練習（hello-lean4・lean-lang-sandbox・lean4-practice・fizzbuzz-lean4-lib・fizzbuzz-lean4-cli）、Zig の型で消えるゼロコスト関数型ツールキット（zfp）、Ruby の並行境界を OpenTelemetry で覗くもの（sashiko）、Terraform の構成に負荷を流して費用と余力を読む Go の道具（archgopher）。",
      en: "Written outside my own language: lean2ts turns Lean 4 theorems into TypeScript property tests, lean4-rust-backend lowers Lean to Rust, and before either of those comes the practice (hello-lean4, lean-lang-sandbox, lean4-practice, fizzbuzz-lean4-lib, fizzbuzz-lean4-cli); zfp is a zero-cost functional toolkit that disappears into Zig's types; sashiko watches Ruby's concurrency boundaries through OpenTelemetry; archgopher, in Go, pushes the expected load through a Terraform architecture and reads its cost and headroom.",
      zh: "在自制语言之外写的东西：把 Lean 4 定理变成 TypeScript 属性测试的 lean2ts、把 Lean 降到 Rust 的后端（lean4-rust-backend）、在这之前的证明练习（hello-lean4、lean-lang-sandbox、lean4-practice、fizzbuzz-lean4-lib、fizzbuzz-lean4-cli）、在 Zig 的类型里消失的零成本函数式工具箱（zfp），用 OpenTelemetry 看 Ruby 并发边界的 sashiko，以及把预期负载灌进 Terraform 架构、读出成本与余量的 Go 工具 archgopher",
    },
    test: (p) => starts(p, "lean", "hello-lean", "fizzbuzz-lean") || named(p, "zfp", "sashiko", "archgopher"),
  },
  {
    id: "lab",
    short: { ja: "試したもの", en: "Tried out", zh: "试过的" },
    name: { ja: "試したもの", en: "Things tried out", zh: "试过的东西" },
    intro: {
      ja: "触って、比べて、置いてあるもの。自作言語で鳴らした音（almide-audio-poc）と書いたトレーシング（almide-otel-demo）、Go の版ごとの書き方くらべ（go1.26-vs-go1.27・go1.27-vs-almide）、そして言語・フレームワークごとの雛形と習作。捨てずに残してあるのは、次に同じ壁に当たったときの記録として役に立つからです。",
      en: "Touched, compared and left standing: sound made with my own language (almide-audio-poc) and tracing written in it (almide-otel-demo), the way Go reads from version to version (go1.26-vs-go1.27, go1.27-vs-almide), and a template or a study per language and per framework. They are kept because the next time the same wall comes up, the record helps.",
      zh: "碰过、比过、留着的东西：用自制语言发出的声音（almide-audio-poc）与用它写的追踪（almide-otel-demo）、Go 各版本写法的对照（go1.26-vs-go1.27、go1.27-vs-almide），以及按语言、按框架留下的模板与练习。留着是因为下次撞到同一面墙时，这些记录有用",
    },
    test: () => true,
  },
];

/** The repositories of `almide` that are its standard library rather than the language itself. */
const STDLIB = ["aes", "base64", "bigint", "csv", "dfa", "rsa", "sha1", "svg", "toml", "yaml", "almide-sqlite"];

/**
 * The two repositories that live under the language's own org but are not the language: a sandbox
 * for agents belongs with the other tools for agents, and a model written in Almide belongs with
 * the rest of the LLM groundwork. Everything else is decided by the rules above, in order.
 */
const ASSIGNED = {
  "O6lvl4/arlk": "almide",
  "almide/porta": "agent-tools",
  "almide/bonsai-almide": "llm",
};

export function familyOf(p) {
  const named = ASSIGNED[p.full];
  if (named) return FAMILIES.find((f) => f.id === named);
  return FAMILIES.find((f) => f.test(p)) ?? FAMILIES[FAMILIES.length - 1];
}
