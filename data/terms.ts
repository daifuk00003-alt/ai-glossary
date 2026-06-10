import type { GlossaryTerm } from "@/types/glossary";
import { extraTerms } from "./terms-extra";

// =========================================================
// 用語データ
// description 内の [[slug]] は内部リンク(入れ子式ポップアップ)として
// レンダリングされる。related_terms は手動でキュレーション。
// coreTerms = 初期収録の充実エントリ。extraTerms = カテゴリ別バッチ追加分。
// =========================================================

const coreTerms: GlossaryTerm[] = [
  {
    id: "ai",
    slug: "ai",
    name_ja: "人工知能",
    name_en: "Artificial Intelligence (AI)",
    reading: "じんこうちのう",
    category: ["ai-basics"],
    difficulty: "beginner",
    summary:
      "人間の知的なふるまい(学習・推論・認識・判断)をコンピュータで実現する技術や研究分野の総称。",
    description:
      "人工知能(AI)とは、人間が行う知的な作業——たとえば言葉の理解、画像の認識、論理的な推論、意思決定など——をコンピュータに行わせる技術の総称です。AIは大きく「特定の作業に特化した特化型AI」と、人間のように幅広い知的活動ができる「汎用人工知能(AGI)」に分けられます。現在実用化されているものはほぼすべて特化型で、[[machine-learning]]という、データから規則を学ぶ手法が中心技術になっています。さらにその一分野である[[deep-learning]]の登場で、画像認識や[[nlp]]の精度が飛躍的に向上しました。",
    examples: [
      {
        title: "身近なAIの例",
        body: "スマホの音声アシスタント、写真アプリの顔認識、ECサイトのおすすめ商品表示などは、いずれもAI技術によって実現されています。",
      },
    ],
    related_terms: ["machine-learning", "deep-learning", "agi", "neural-network"],
    tags: ["AI", "人工知能", "artificial intelligence", "基礎"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 4200,
  },
  {
    id: "agi",
    slug: "agi",
    name_ja: "汎用人工知能",
    name_en: "Artificial General Intelligence (AGI)",
    reading: "はんようじんこうちのう",
    category: ["ai-basics", "ai-ethics"],
    difficulty: "intermediate",
    summary:
      "特定の作業に限らず、人間のように幅広い課題を自律的に学習・解決できる仮想的なAI。",
    description:
      "汎用人工知能(AGI)とは、ひとつの特定タスクだけでなく、人間と同等かそれ以上に、あらゆる知的課題を横断的にこなせるAIを指します。現在の[[ai]]は将棋や翻訳など特定領域に特化した「特化型AI」であり、AGIはまだ実現していません。AGIの実現可能性や安全性は[[ai-ethics]]・[[ai-safety]]の重要な論点であり、[[alignment]](人間の意図との整合)が中心的な課題とされています。",
    examples: [
      {
        title: "特化型との違い",
        body: "囲碁AIは囲碁では人間を超えますが、料理のレシピは作れません。AGIは初めての課題でも、人間のように応用して解決できる点が異なります。",
      },
    ],
    related_terms: ["ai", "ai-safety", "alignment"],
    tags: ["AGI", "汎用人工知能", "general intelligence"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1800,
  },
  {
    id: "machine-learning",
    slug: "machine-learning",
    name_ja: "機械学習",
    name_en: "Machine Learning (ML)",
    reading: "きかいがくしゅう",
    category: ["machine-learning", "ai-basics"],
    difficulty: "beginner",
    summary:
      "大量のデータから規則やパターンをコンピュータ自身に学ばせ、予測や分類を行わせる手法。",
    description:
      "機械学習(ML)は、人間がルールを逐一プログラムする代わりに、データからパターンをコンピュータ自身に学習させる手法です。[[ai]]を実現する中心的な技術であり、大きく3つに分かれます——正解ラベル付きデータで学ぶ[[supervised-learning]]、正解なしで構造を見つける[[unsupervised-learning]]、試行錯誤で報酬を最大化する[[reinforcement-learning]]です。学習に使うデータを[[training-data]]と呼び、その質と量が性能を大きく左右します。学習しすぎてデータの丸暗記に陥る[[overfitting]]は代表的な失敗例です。",
    examples: [
      {
        title: "迷惑メールフィルタ",
        body: "過去の「迷惑」「通常」と分類されたメールから特徴を学習し、新しいメールを自動で振り分けます。これは典型的な教師あり学習の応用です。",
      },
    ],
    related_terms: [
      "supervised-learning",
      "unsupervised-learning",
      "reinforcement-learning",
      "training-data",
      "overfitting",
      "neural-network",
    ],
    tags: ["機械学習", "machine learning", "ML"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 3600,
  },
  {
    id: "supervised-learning",
    slug: "supervised-learning",
    name_ja: "教師あり学習",
    name_en: "Supervised Learning",
    reading: "きょうしありがくしゅう",
    category: ["machine-learning"],
    difficulty: "intermediate",
    summary:
      "入力データと正解ラベルのペアを使ってモデルを訓練し、未知のデータの予測を行う学習方法。",
    description:
      "教師あり学習は、入力(問題)と正解ラベル(答え)がセットになったデータを使って[[machine-learning]]モデルを訓練する手法です。大きく、カテゴリを当てる[[classification]]と、数値を予測する[[regression]]に分かれます。たとえば「この画像は猫か犬か」を当てるのは分類、「明日の気温は何度か」を予測するのは回帰です。学習に使う[[training-data]]の正解ラベルが質の高いものであるほど精度が上がります。",
    examples: [
      {
        title: "手書き数字の認識",
        body: "「この画像は3」というラベル付きデータを大量に学習させ、未知の手書き数字を判別できるようにします。",
      },
    ],
    related_terms: ["machine-learning", "classification", "regression", "training-data"],
    tags: ["教師あり学習", "supervised learning"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1500,
  },
  {
    id: "unsupervised-learning",
    slug: "unsupervised-learning",
    name_ja: "教師なし学習",
    name_en: "Unsupervised Learning",
    reading: "きょうしなしがくしゅう",
    category: ["machine-learning"],
    difficulty: "intermediate",
    summary:
      "正解ラベルのないデータから、隠れた構造やグループ(クラスタ)を自動的に見つけ出す学習方法。",
    description:
      "教師なし学習は、正解ラベルが付いていないデータから、データそのものに潜む構造やパターンを見つけ出す[[machine-learning]]の手法です。代表例は似たものをグループにまとめる[[clustering]]や、高次元データを少ない次元に圧縮する次元削減です。正解がないため評価が難しい一方、ラベル付けのコストがかからないという利点があります。",
    examples: [
      {
        title: "顧客のセグメント分け",
        body: "購買履歴から、似た傾向を持つ顧客を自動的にグループ分けし、マーケティング施策に活用します。",
      },
    ],
    related_terms: ["machine-learning", "clustering", "supervised-learning"],
    tags: ["教師なし学習", "unsupervised learning"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1200,
  },
  {
    id: "deep-learning",
    slug: "deep-learning",
    name_ja: "深層学習",
    name_en: "Deep Learning",
    reading: "しんそうがくしゅう",
    category: ["deep-learning", "machine-learning"],
    difficulty: "intermediate",
    summary:
      "多層の[[neural-network]]を用いて、データから複雑な特徴を自動的に学習する機械学習の一分野。",
    description:
      "深層学習(ディープラーニング)は、層を深く重ねた[[neural-network]]を使う[[machine-learning]]の一分野です。「深層」とは中間層(隠れ層)を多数積み重ねていることを指します。従来は人間が設計していた特徴量を、データから自動的に階層的に学習できる点が革新的でした。画像認識の[[cnn]]、文章処理の[[transformer]]など、現代AIの主要技術はほぼ深層学習が基盤です。学習には[[backpropagation]]という誤差を逆向きに伝える仕組みが使われます。",
    examples: [
      {
        title: "画像認識の精度向上",
        body: "2012年、深層学習を用いたモデルが画像認識コンペで圧勝し、第3次AIブームの火付け役となりました。",
      },
    ],
    related_terms: ["neural-network", "cnn", "transformer", "backpropagation", "machine-learning"],
    tags: ["深層学習", "ディープラーニング", "deep learning"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 3100,
  },
  {
    id: "neural-network",
    slug: "neural-network",
    name_ja: "ニューラルネットワーク",
    name_en: "Neural Network",
    reading: "にゅーらるねっとわーく",
    category: ["deep-learning", "machine-learning"],
    difficulty: "intermediate",
    summary:
      "人間の脳の神経細胞(ニューロン)の仕組みを模倣・着想源とした、機械学習の数理モデル。",
    description:
      "ニューラルネットワークは、人間の脳のニューロン(神経細胞)の情報伝達の仕組みを着想源とした数理モデルです。多数の「ノード(ユニット)」が層状につながり、各接続には[[weight]](重み)が割り当てられています。入力に重みを掛けて足し合わせ、[[activation-function]](活性化関数)を通して次の層へ信号を伝えます。層を深く重ねたものが[[deep-learning]]で、重みは[[backpropagation]]によって学習されます。",
    examples: [
      {
        title: "層の構成",
        body: "入力層・隠れ層・出力層からなり、隠れ層を増やすほど複雑なパターンを表現できますが、学習も難しくなります。",
      },
    ],
    related_terms: ["deep-learning", "weight", "activation-function", "backpropagation"],
    tags: ["ニューラルネットワーク", "neural network", "NN"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 2700,
  },
  {
    id: "backpropagation",
    slug: "backpropagation",
    name_ja: "誤差逆伝播法",
    name_en: "Backpropagation",
    reading: "ごさぎゃくでんぱほう",
    category: ["deep-learning"],
    difficulty: "advanced",
    summary:
      "出力の誤差を出力層から入力層へ逆向きに伝え、各[[weight]]を効率的に更新する学習アルゴリズム。",
    description:
      "誤差逆伝播法(バックプロパゲーション)は、[[neural-network]]の学習を支える中核アルゴリズムです。予測と正解の誤差(損失)を計算し、それを出力層から入力層へ向かって逆向きに伝えながら、各[[weight]]をどれだけ変えれば誤差が減るか(勾配)を求めます。求めた勾配をもとに[[gradient-descent]](勾配降下法)で重みを少しずつ更新します。この仕組みのおかげで、層の深いネットワークも効率的に学習できます。",
    examples: [
      {
        title: "学習の1ステップ",
        body: "①順伝播で予測 → ②損失を計算 → ③逆伝播で勾配を計算 → ④重みを更新、というサイクルを大量に繰り返します。",
      },
    ],
    related_terms: ["neural-network", "weight", "gradient-descent"],
    tags: ["誤差逆伝播", "backpropagation", "バックプロパゲーション"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 900,
  },
  {
    id: "gradient-descent",
    slug: "gradient-descent",
    name_ja: "勾配降下法",
    name_en: "Gradient Descent",
    reading: "こうばいこうかほう",
    category: ["machine-learning", "deep-learning"],
    difficulty: "advanced",
    summary:
      "損失関数の傾き(勾配)をたどって、誤差が最小になる方向へパラメータを少しずつ更新する最適化手法。",
    description:
      "勾配降下法は、モデルの誤差(損失)を最小化するための最適化アルゴリズムです。損失関数を山の地形にたとえると、現在地点の傾き(勾配)を計算し、最も急に下る方向へ一歩ずつ進んで谷底(最小値)を目指します。一歩の大きさは[[learning-rate]](学習率)で決まり、大きすぎると発散し、小さすぎると学習が遅くなります。[[backpropagation]]で求めた勾配を使って、[[neural-network]]の重みを更新する際に用いられます。",
    examples: [
      {
        title: "学習率の影響",
        body: "学習率が大きすぎると谷を飛び越えてしまい、小さすぎると収束に時間がかかります。適切な調整が重要です。",
      },
    ],
    related_terms: ["backpropagation", "learning-rate", "neural-network"],
    tags: ["勾配降下法", "gradient descent", "最適化"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 850,
  },
  {
    id: "weight",
    slug: "weight",
    name_ja: "重み",
    name_en: "Weight",
    reading: "おもみ",
    category: ["deep-learning", "machine-learning"],
    difficulty: "intermediate",
    summary:
      "ニューラルネットワークの各接続が持つ、入力信号の重要度を表すパラメータ。学習で調整される。",
    description:
      "重み(ウェイト)は、[[neural-network]]の各接続に割り当てられた数値で、その入力信号をどれだけ重視するかを表します。学習とは、この重みを[[backpropagation]]と[[gradient-descent]]によって最適な値へ調整していく過程そのものです。大規模なモデルでは重みの数が数十億〜数兆に達し、その総体がモデルの「知識」を形づくります。",
    examples: [
      {
        title: "パラメータ数",
        body: "「パラメータ数〇〇億」という表現は、主にこの重みの数を指します。一般に多いほど表現力が高くなります。",
      },
    ],
    related_terms: ["neural-network", "backpropagation", "gradient-descent"],
    tags: ["重み", "weight", "パラメータ"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 700,
  },
  {
    id: "activation-function",
    slug: "activation-function",
    name_ja: "活性化関数",
    name_en: "Activation Function",
    reading: "かっせいかかんすう",
    category: ["deep-learning"],
    difficulty: "advanced",
    summary:
      "ニューロンの出力に非線形性を加え、ネットワークが複雑なパターンを表現できるようにする関数。",
    description:
      "活性化関数は、[[neural-network]]の各ニューロンで、入力の合計をどんな出力に変換するかを決める関数です。最大の役割は「非線形性」を持ち込むことです。これがないと、層をいくら重ねても単純な直線的変換にしかならず、複雑なパターンを学べません。代表的なものに ReLU、シグモイド、tanh などがあります。",
    examples: [
      {
        title: "ReLU",
        body: "「0より小さければ0、大きければそのまま」という単純な関数ながら、深層学習で最もよく使われます。",
      },
    ],
    related_terms: ["neural-network", "deep-learning"],
    tags: ["活性化関数", "activation function", "ReLU"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 600,
  },
  {
    id: "overfitting",
    slug: "overfitting",
    name_ja: "過学習",
    name_en: "Overfitting",
    reading: "かがくしゅう",
    category: ["machine-learning"],
    difficulty: "intermediate",
    summary:
      "訓練データに過剰に適合し、未知のデータに対する予測性能(汎化性能)が低下してしまう現象。",
    description:
      "過学習(オーバーフィッティング)は、モデルが[[training-data]]に適合しすぎて、いわば「丸暗記」状態になり、未知のデータでは性能が落ちてしまう現象です。訓練データの正解率は高いのにテストデータでは低い、という形で現れます。対策には、データを増やす、モデルを単純にする、ドロップアウトや正則化を使う、などがあります。逆に学習不足で適合できていない状態を「未学習(アンダーフィッティング)」と呼びます。",
    examples: [
      {
        title: "テスト勉強のたとえ",
        body: "過去問の答えを丸暗記しただけで本質を理解していないと、本番の応用問題で点が取れません。これが過学習です。",
      },
    ],
    related_terms: ["training-data", "machine-learning"],
    tags: ["過学習", "overfitting", "汎化"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1100,
  },
  {
    id: "training-data",
    slug: "training-data",
    name_ja: "訓練データ",
    name_en: "Training Data",
    reading: "くんれんでーた",
    category: ["machine-learning", "data-science"],
    difficulty: "beginner",
    summary:
      "モデルを学習させるために使うデータ。質と量が、最終的なモデルの性能を大きく左右する。",
    description:
      "訓練データ(学習データ)は、[[machine-learning]]モデルにパターンを学ばせるために与えるデータです。一般に、手元のデータは訓練データ・[[validation-data]](検証データ)・テストデータに分けて使い、訓練データで学習し、残りで性能を公平に評価します。「Garbage In, Garbage Out(ゴミを入れればゴミが出る)」と言われる通り、データの質がモデルの質を決めます。偏ったデータは[[bias]]の原因にもなります。",
    examples: [
      {
        title: "データ分割",
        body: "全データの70%を訓練、15%を検証、15%をテストに分ける、といった配分がよく使われます。",
      },
    ],
    related_terms: ["machine-learning", "validation-data", "bias", "overfitting"],
    tags: ["訓練データ", "training data", "学習データ"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 950,
  },
  {
    id: "validation-data",
    slug: "validation-data",
    name_ja: "検証データ",
    name_en: "Validation Data",
    reading: "けんしょうでーた",
    category: ["machine-learning", "data-science"],
    difficulty: "intermediate",
    summary:
      "学習中のモデルの性能を確認し、ハイパーパラメータの調整に使うデータ。訓練には直接使わない。",
    description:
      "検証データは、学習の途中でモデルの性能をチェックし、[[learning-rate]]などのハイパーパラメータを調整するために使うデータです。[[training-data]]とは別に取り分けることで、[[overfitting]]が起きていないかを早期に発見できます。最終的な性能評価には、検証にも訓練にも使っていないテストデータを用います。",
    examples: [
      {
        title: "早期終了",
        body: "検証データの誤差が下がらなくなった時点で学習を止める「早期終了」は、過学習を防ぐ定番テクニックです。",
      },
    ],
    related_terms: ["training-data", "overfitting", "learning-rate"],
    tags: ["検証データ", "validation data"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 500,
  },
  {
    id: "classification",
    slug: "classification",
    name_ja: "分類",
    name_en: "Classification",
    reading: "ぶんるい",
    category: ["machine-learning"],
    difficulty: "beginner",
    summary:
      "データがどのカテゴリ(クラス)に属するかを予測する、教師あり学習の代表的タスク。",
    description:
      "分類は、入力データを事前に決められたカテゴリのいずれかに振り分ける[[supervised-learning]]のタスクです。「猫か犬か」のように2択の二値分類と、「数字の0〜9」のような多クラス分類があります。出力として各クラスの確率を返すことが多く、最も確率の高いクラスを予測結果とします。数値そのものを予測する[[regression]]と対になる概念です。",
    examples: [
      {
        title: "スパム判定",
        body: "メールを「スパム」「非スパム」に振り分けるのは二値分類の典型例です。",
      },
    ],
    related_terms: ["supervised-learning", "regression"],
    tags: ["分類", "classification"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 650,
  },
  {
    id: "regression",
    slug: "regression",
    name_ja: "回帰",
    name_en: "Regression",
    reading: "かいき",
    category: ["machine-learning"],
    difficulty: "beginner",
    summary:
      "連続的な数値を予測する、教師あり学習の代表的タスク。価格や気温の予測などに使われる。",
    description:
      "回帰は、カテゴリではなく連続的な数値を予測する[[supervised-learning]]のタスクです。たとえば「家の広さや築年数から価格を予測する」「気象データから明日の気温を予測する」といった問題が該当します。カテゴリを当てる[[classification]]と対になります。",
    examples: [
      {
        title: "住宅価格の予測",
        body: "面積・駅からの距離・築年数などの特徴から、住宅の販売価格を予測するのは典型的な回帰問題です。",
      },
    ],
    related_terms: ["supervised-learning", "classification"],
    tags: ["回帰", "regression"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 550,
  },
  {
    id: "clustering",
    slug: "clustering",
    name_ja: "クラスタリング",
    name_en: "Clustering",
    reading: "くらすたりんぐ",
    category: ["machine-learning"],
    difficulty: "intermediate",
    summary:
      "似たデータ同士を自動的にグループ(クラスタ)にまとめる、教師なし学習の代表的タスク。",
    description:
      "クラスタリングは、正解ラベルなしでデータを似たもの同士のグループに分ける[[unsupervised-learning]]のタスクです。何個のグループに分けるか、どんな基準で「似ている」とみなすかによって結果が変わります。代表的な手法に k-means などがあります。",
    examples: [
      {
        title: "ニュース記事の自動分類",
        body: "大量のニュース記事を、内容の近いもの同士で自動的にまとめ、話題ごとのグループを作れます。",
      },
    ],
    related_terms: ["unsupervised-learning"],
    tags: ["クラスタリング", "clustering"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 600,
  },
  {
    id: "nlp",
    slug: "nlp",
    name_ja: "自然言語処理",
    name_en: "Natural Language Processing (NLP)",
    reading: "しぜんげんごしょり",
    category: ["nlp", "ai-basics"],
    difficulty: "intermediate",
    summary:
      "人間が日常使う言葉(自然言語)をコンピュータに理解・生成させるための技術分野。",
    description:
      "自然言語処理(NLP)は、日本語や英語といった人間の言葉をコンピュータに扱わせる技術分野です。翻訳・要約・感情分析・質問応答などが含まれます。言葉をコンピュータが扱える数値に変換する[[embedding]]や、文を単語の単位に区切る[[tokenization]]が基礎技術です。近年は[[transformer]]を基盤とした[[llm]]の登場で、性能が劇的に向上しました。",
    examples: [
      {
        title: "身近なNLP",
        body: "機械翻訳、検索エンジン、スマートスピーカーの応答、文章校正ツールなどはすべてNLPの応用です。",
      },
    ],
    related_terms: ["embedding", "tokenization", "transformer", "llm"],
    tags: ["自然言語処理", "NLP", "natural language processing"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1900,
  },
  {
    id: "tokenization",
    slug: "tokenization",
    name_ja: "トークン化",
    name_en: "Tokenization",
    reading: "とーくんか",
    category: ["nlp", "llm"],
    difficulty: "intermediate",
    summary:
      "文章を[[token]]という処理の最小単位に分割すること。言語モデルが文を扱う最初のステップ。",
    description:
      "トークン化(トークナイゼーション)は、文章を[[token]]と呼ばれる小さな単位に分割する処理です。[[llm]]は文字や単語をそのまま扱うのではなく、まずこのトークンに変換してから処理します。日本語では1文字が複数トークンになることもあり、トークン数は[[context-window]]の制限や料金計算の基準にもなります。",
    examples: [
      {
        title: "分割の例",
        body: "英語の「unbelievable」は「un」「believ」「able」のように複数トークンに分かれることがあります。",
      },
    ],
    related_terms: ["token", "llm", "context-window"],
    tags: ["トークン化", "tokenization", "トークナイザー"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1300,
  },
  {
    id: "token",
    slug: "token",
    name_ja: "トークン",
    name_en: "Token",
    reading: "とーくん",
    category: ["llm", "nlp"],
    difficulty: "beginner",
    summary:
      "言語モデルがテキストを処理する際の最小単位。単語や単語の一部、記号などに相当する。",
    description:
      "トークンは、[[llm]]がテキストを処理する際の最小単位です。[[tokenization]]によって文章が分割された一つひとつの断片で、英単語1語や、単語の一部、句読点などに相当します。目安として、英語では1単語が約1〜2トークン、日本語では1文字が1〜2トークン程度です。一度に扱えるトークン数の上限が[[context-window]]で、APIの料金もトークン数で計算されます。",
    examples: [
      {
        title: "料金との関係",
        body: "Claude APIなどは、入力・出力のトークン数に応じて課金されます。長い文章ほどトークンが増えコストも上がります。",
      },
    ],
    related_terms: ["tokenization", "context-window", "llm", "embedding"],
    tags: ["トークン", "token"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 2200,
  },
  {
    id: "embedding",
    slug: "embedding",
    name_ja: "埋め込み",
    name_en: "Embedding",
    reading: "うめこみ",
    category: ["nlp", "llm", "machine-learning"],
    difficulty: "advanced",
    summary:
      "単語や文の意味を、コンピュータが扱える多次元の数値ベクトルとして表現したもの。",
    description:
      "埋め込み(エンベディング)は、単語や文などの意味を、数百〜数千次元のベクトル(数値の並び)として表現する技術です。意味の近い言葉ほどベクトル空間上で近くに配置されるため、「王様 − 男性 + 女性 ≒ 女王」のような意味演算も可能になります。[[nlp]]や[[rag]]における検索の基盤技術であり、意味の近さを計算することで関連文書を探せます。",
    examples: [
      {
        title: "意味検索",
        body: "「車」で検索しても「自動車」「クルマ」を含む文書がヒットするのは、埋め込みで意味の近さを測っているためです。",
      },
    ],
    related_terms: ["nlp", "rag", "token", "vector-database"],
    tags: ["埋め込み", "embedding", "ベクトル"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1400,
  },
  {
    id: "transformer",
    slug: "transformer",
    name_ja: "Transformer",
    name_en: "Transformer",
    reading: "とらんすふぉーまー",
    category: ["deep-learning", "nlp", "llm"],
    difficulty: "advanced",
    summary:
      "[[attention]]機構を中核とする深層学習アーキテクチャ。現代のLLMの基盤となっている。",
    description:
      "Transformer(トランスフォーマー)は、2017年の論文「Attention Is All You Need」で提案された[[deep-learning]]のアーキテクチャです。[[attention]](注意機構)、とりわけ[[self-attention]]を中核とし、文中の離れた単語同士の関係を効率的に捉えられます。並列計算に適しているため大規模化しやすく、GPTやClaudeをはじめとする[[llm]]はほぼすべてTransformerを基盤としています。",
    examples: [
      {
        title: "名前の由来",
        body: "「GPT」の T は Transformer の頭文字です。現代の生成AIの土台と言える存在です。",
      },
    ],
    related_terms: ["attention", "self-attention", "llm", "deep-learning"],
    tags: ["Transformer", "トランスフォーマー", "attention"],
    references: [
      { label: "Attention Is All You Need (arXiv)", url: "https://arxiv.org/abs/1706.03762" },
    ],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 2400,
  },
  {
    id: "attention",
    slug: "attention",
    name_ja: "アテンション",
    name_en: "Attention",
    reading: "あてんしょん",
    category: ["deep-learning", "nlp"],
    difficulty: "advanced",
    summary:
      "入力の中で「どこに注目すべきか」を動的に重み付けする仕組み。Transformerの心臓部。",
    description:
      "アテンション(注意機構)は、入力の各部分に対して「どこをどれだけ重視するか」を動的に計算する仕組みです。たとえば「それ」が何を指すかを判断する際、文中の関連語に強く注目します。とりわけ同じ文の中で各単語が互いを参照しあう[[self-attention]]が[[transformer]]の中核となり、長い文脈でも単語間の関係を捉えられるようになりました。",
    examples: [
      {
        title: "代名詞の解決",
        body: "「猫がボールを追いかけた。それは転がっていた」の「それ」がボールを指すと判断する際、アテンションが働きます。",
      },
    ],
    related_terms: ["self-attention", "transformer"],
    tags: ["アテンション", "attention", "注意機構"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1100,
  },
  {
    id: "self-attention",
    slug: "self-attention",
    name_ja: "セルフアテンション",
    name_en: "Self-Attention",
    reading: "せるふあてんしょん",
    category: ["deep-learning", "nlp"],
    difficulty: "advanced",
    summary:
      "同一の文の中で、各単語が他のすべての単語との関連度を計算するアテンションの一種。",
    description:
      "セルフアテンション(自己注意)は、ひとつの入力文の中で、各単語が同じ文の他のすべての単語に対してどれだけ関連するかを計算する[[attention]]の一形態です。これにより、離れた位置にある単語同士の関係も直接捉えられます。[[transformer]]の各層で繰り返し適用され、文脈を深く理解する原動力になっています。",
    examples: [
      {
        title: "並列処理の利点",
        body: "文中の全単語の関係を一度に計算できるため、従来の逐次処理より高速に学習できます。",
      },
    ],
    related_terms: ["attention", "transformer"],
    tags: ["セルフアテンション", "self-attention", "自己注意"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 800,
  },
  {
    id: "llm",
    slug: "llm",
    name_ja: "大規模言語モデル",
    name_en: "Large Language Model (LLM)",
    reading: "だいきぼげんごもでる",
    category: ["llm", "nlp"],
    difficulty: "intermediate",
    summary:
      "膨大なテキストで訓練された巨大な言語モデル。文章生成・要約・対話などを高い精度でこなす。",
    description:
      "大規模言語モデル(LLM)は、インターネット規模の膨大なテキストデータで訓練された、巨大な[[neural-network]]ベースの言語モデルです。[[transformer]]を基盤とし、次に来る[[token]]を予測することを繰り返して文章を生成します。GPT、Claude、Geminiなどが代表例です。[[prompt]]で指示を与えると、翻訳・要約・コード生成・対話など多様なタスクをこなします。事実と異なる内容を生成する[[hallucination]]には注意が必要です。",
    examples: [
      {
        title: "次トークン予測",
        body: "「今日の天気は」に続けて「晴れ」など、最も確からしい次の単語を予測し続けることで文章を生成します。",
      },
    ],
    related_terms: ["transformer", "token", "prompt", "hallucination", "claude", "gpt"],
    tags: ["大規模言語モデル", "LLM", "large language model"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 3820,
  },
  {
    id: "gpt",
    slug: "gpt",
    name_ja: "GPT",
    name_en: "Generative Pre-trained Transformer",
    reading: "じーぴーてぃー",
    category: ["llm"],
    difficulty: "beginner",
    summary:
      "OpenAIが開発した代表的な大規模言語モデルのシリーズ。ChatGPTの基盤technology。",
    description:
      "GPT(Generative Pre-trained Transformer)は、OpenAIが開発した[[llm]]のシリーズです。名前の通り[[transformer]]を基盤とし、大量のテキストで事前学習(Pre-training)された生成(Generative)モデルです。ChatGPTの中核技術として広く知られています。Anthropicの[[claude]]とは別系統のモデルですが、どちらもTransformerベースのLLMという点は共通します。",
    examples: [
      {
        title: "GPTの世代",
        body: "GPT-3、GPT-4 と世代を重ねるごとにパラメータ数や能力が向上してきました。",
      },
    ],
    related_terms: ["llm", "transformer", "claude"],
    tags: ["GPT", "ChatGPT", "OpenAI"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 2900,
  },
  {
    id: "context-window",
    slug: "context-window",
    name_ja: "コンテキストウィンドウ",
    name_en: "Context Window",
    reading: "こんてきすとうぃんどう",
    category: ["llm"],
    difficulty: "intermediate",
    summary:
      "言語モデルが一度に処理・記憶できる[[token]]の最大量。会話や文書の「視野の広さ」。",
    description:
      "コンテキストウィンドウは、[[llm]]が一度の処理で参照できる[[token]]の最大数です。入力と出力の合計がこの上限を超えると、古い情報は「忘れられて」しまいます。ウィンドウが広いほど、長い文書全体を踏まえた回答や、長い会話の文脈維持が可能になります。Claudeは特に長大なコンテキストウィンドウを持つことで知られます。",
    examples: [
      {
        title: "長文要約",
        body: "コンテキストウィンドウが大きいほど、一度に長い論文やコードベース全体を読み込んで要約できます。",
      },
    ],
    related_terms: ["token", "llm", "claude"],
    tags: ["コンテキストウィンドウ", "context window"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1700,
  },
  {
    id: "hallucination",
    slug: "hallucination",
    name_ja: "ハルシネーション",
    name_en: "Hallucination",
    reading: "はるしねーしょん",
    category: ["llm", "ai-ethics"],
    difficulty: "intermediate",
    summary:
      "言語モデルが、事実に基づかないもっともらしい誤情報を、自信を持って生成してしまう現象。",
    description:
      "ハルシネーション(幻覚)は、[[llm]]が事実とは異なる情報を、あたかも正しいかのように生成してしまう現象です。LLMは「正しさ」ではなく「もっともらしさ(次の[[token]]の確からしさ)」で文章を作るため、存在しない論文や誤った数値を堂々と述べることがあります。対策として、外部知識を検索して与える[[rag]]や、出典の明示、ファクトチェックが重要です。",
    examples: [
      {
        title: "架空の引用",
        body: "実在しない書籍名や論文を、本物らしい体裁で提示してしまうことがあります。鵜呑みにせず検証が必要です。",
      },
    ],
    related_terms: ["llm", "rag", "token"],
    tags: ["ハルシネーション", "hallucination", "幻覚"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 2890,
  },
  {
    id: "prompt",
    slug: "prompt",
    name_ja: "プロンプト",
    name_en: "Prompt",
    reading: "ぷろんぷと",
    category: ["prompt-engineering", "llm"],
    difficulty: "beginner",
    summary:
      "AIに与える指示文や質問。プロンプトの良し悪しが、出力の質を大きく左右する。",
    description:
      "プロンプトは、[[llm]]に対して与える指示や質問のテキストです。同じモデルでも、プロンプトの書き方ひとつで出力の質が大きく変わります。役割を与える、手本を示す([[few-shot]])、考える手順を促す([[chain-of-thought]])など、効果的な書き方を体系化したのが[[prompt-engineering]]です。Claudeでは[[system-prompt]]で全体の振る舞いを、ユーザープロンプトで個別の指示を与えます。",
    examples: [
      {
        title: "良いプロンプトの例",
        body: "「要約して」より「この記事を、専門知識のない人向けに3点の箇条書きで要約して」の方が、望む出力に近づきます。",
      },
    ],
    related_terms: ["prompt-engineering", "few-shot", "chain-of-thought", "system-prompt", "llm"],
    tags: ["プロンプト", "prompt"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 3140,
  },
  {
    id: "prompt-engineering",
    slug: "prompt-engineering",
    name_ja: "プロンプトエンジニアリング",
    name_en: "Prompt Engineering",
    reading: "ぷろんぷとえんじにありんぐ",
    category: ["prompt-engineering"],
    difficulty: "intermediate",
    summary:
      "AIから望む出力を引き出すために、[[prompt]]を工夫・設計する技術や手法の体系。",
    description:
      "プロンプトエンジニアリングは、[[llm]]から狙い通りの出力を引き出すために[[prompt]]を設計・最適化する技術です。代表的な手法に、手本を数例示す[[few-shot]]、思考過程を促す[[chain-of-thought]]、役割を与えるロールプロンプティング、構造を明確にするXMLタグの活用などがあります。Claudeでは特にXMLタグによる構造化が推奨されています。",
    examples: [
      {
        title: "XMLタグの活用",
        body: "Claudeでは <document> や <instruction> といったタグで入力を構造化すると、指示の解釈精度が上がります。",
      },
    ],
    related_terms: ["prompt", "few-shot", "chain-of-thought", "system-prompt"],
    tags: ["プロンプトエンジニアリング", "prompt engineering"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 2600,
  },
  {
    id: "few-shot",
    slug: "few-shot",
    name_ja: "Few-shotプロンプティング",
    name_en: "Few-shot Prompting",
    reading: "ふゅーしょっとぷろんぷてぃんぐ",
    category: ["prompt-engineering", "llm"],
    difficulty: "intermediate",
    summary:
      "プロンプト内に入出力の手本を数例示すことで、AIに望む形式や傾向を学ばせる手法。",
    description:
      "Few-shotプロンプティングは、[[prompt]]の中に「入力→出力」の手本(例)をいくつか示してから本題を与える[[prompt-engineering]]の手法です。例を見せることで、AIが望む出力形式やスタイルを推測しやすくなります。例を示さず指示だけ与える方法は「Zero-shot」と呼ばれます。",
    examples: [
      {
        title: "感情分類の例",
        body: "「『最高だった』→ポジティブ」「『最悪』→ネガティブ」と数例示してから本文を与えると、分類精度が上がります。",
      },
    ],
    related_terms: ["prompt", "prompt-engineering", "chain-of-thought"],
    tags: ["Few-shot", "few shot", "プロンプティング"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1000,
  },
  {
    id: "chain-of-thought",
    slug: "chain-of-thought",
    name_ja: "思考の連鎖",
    name_en: "Chain-of-Thought (CoT)",
    reading: "しこうのれんさ",
    category: ["prompt-engineering", "llm"],
    difficulty: "intermediate",
    summary:
      "AIに結論だけでなく途中の推論過程を順を追って書かせることで、複雑な問題の正答率を高める手法。",
    description:
      "思考の連鎖(Chain-of-Thought, CoT)は、[[llm]]に答えだけを出させるのではなく、「ステップごとに考えて」と促し、推論の過程を明示させる[[prompt-engineering]]の手法です。途中の論理を言語化することで、特に算数や論理パズルのような多段階の問題で正答率が大きく向上します。Claudeの[[extended-thinking]]は、この考え方を深く取り入れた機能です。",
    examples: [
      {
        title: "ステップ・バイ・ステップ",
        body: "「順を追って考えてください」の一言を加えるだけで、計算問題の正答率が上がることが知られています。",
      },
    ],
    related_terms: ["prompt", "prompt-engineering", "extended-thinking", "few-shot"],
    tags: ["Chain-of-Thought", "CoT", "思考の連鎖"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1600,
  },
  {
    id: "system-prompt",
    slug: "system-prompt",
    name_ja: "システムプロンプト",
    name_en: "System Prompt",
    reading: "しすてむぷろんぷと",
    category: ["prompt-engineering", "llm", "claude-specific"],
    difficulty: "intermediate",
    summary:
      "AIの役割・口調・制約など、全体的な振る舞いをあらかじめ指定する特別なプロンプト。",
    description:
      "システムプロンプトは、個々の質問([[prompt]])とは別に、AI全体の役割・口調・守るべきルールを設定する特別な指示です。「あなたは丁寧な日本語の家庭教師です」のように人格や方針を与えると、以降の会話すべてに反映されます。アプリ開発では、ユーザーから見えないこのシステムプロンプトで、AIの一貫した振る舞いを担保します。",
    examples: [
      {
        title: "このサイトの例",
        body: "本サイトのチャットボットも、システムプロンプトで「AI用語の解説アシスタント」という役割を与えています。",
      },
    ],
    related_terms: ["prompt", "prompt-engineering", "claude"],
    tags: ["システムプロンプト", "system prompt"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1200,
  },
  {
    id: "rag",
    slug: "rag",
    name_ja: "検索拡張生成",
    name_en: "Retrieval-Augmented Generation (RAG)",
    reading: "けんさくかくちょうせいせい",
    category: ["llm", "nlp"],
    difficulty: "advanced",
    summary:
      "外部の知識を検索してプロンプトに与え、その情報をもとにAIに回答させる手法。最新情報や社内文書に強い。",
    description:
      "検索拡張生成(RAG)は、[[llm]]が回答する前に、関連する外部情報を検索して[[prompt]]に付け加える手法です。モデルの学習済み知識だけに頼らず、最新情報や社内文書を根拠にできるため、[[hallucination]]を減らせます。検索には[[embedding]]を使った意味検索が用いられ、関連文書を[[vector-database]]から取り出します。",
    examples: [
      {
        title: "社内ナレッジ検索",
        body: "社内マニュアルをベクトル化しておき、質問に関連する箇所を検索してAIに渡すことで、自社専用のQAボットが作れます。",
      },
    ],
    related_terms: ["embedding", "vector-database", "hallucination", "llm"],
    tags: ["RAG", "検索拡張生成", "retrieval augmented generation"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 2610,
  },
  {
    id: "vector-database",
    slug: "vector-database",
    name_ja: "ベクトルデータベース",
    name_en: "Vector Database",
    reading: "べくとるでーたべーす",
    category: ["infrastructure", "nlp"],
    difficulty: "advanced",
    summary:
      "[[embedding]]で数値化したデータを保存し、意味の近さで高速に検索できるデータベース。RAGの基盤。",
    description:
      "ベクトルデータベースは、[[embedding]]によってベクトル化されたデータを格納し、「意味が近いもの」を高速に検索することに特化したデータベースです。通常のデータベースがキーワードの完全一致で探すのに対し、ベクトルDBは意味的な類似度で探せます。[[rag]]の中核インフラとして使われます。",
    examples: [
      {
        title: "類似検索",
        body: "「返金したい」という質問に対し、「払い戻し手続き」の文書を意味の近さで見つけ出せます。",
      },
    ],
    related_terms: ["embedding", "rag"],
    tags: ["ベクトルデータベース", "vector database", "ベクトルDB"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 800,
  },
  {
    id: "fine-tuning",
    slug: "fine-tuning",
    name_ja: "ファインチューニング",
    name_en: "Fine-tuning",
    reading: "ふぁいんちゅーにんぐ",
    category: ["llm", "machine-learning"],
    difficulty: "advanced",
    summary:
      "事前学習済みのモデルを、特定タスク向けの追加データで再訓練し、専門特化させる手法。",
    description:
      "ファインチューニングは、大量データで事前学習された[[llm]]などのモデルを、特定の用途に合わせた少量のデータで追加学習させ、専門特化させる手法です。ゼロから訓練するより低コストで、特定の口調や専門分野に強いモデルを作れます。プロンプトで都度指示する方法と比べ、一貫した振る舞いを安定して出せる利点があります。人間のフィードバックで調整する[[rlhf]]も、広義のファインチューニングの一種です。",
    examples: [
      {
        title: "専門用語への対応",
        body: "医療用語のデータで追加学習させ、医療文書の処理に特化したモデルを作る、といった応用があります。",
      },
    ],
    related_terms: ["llm", "rlhf", "training-data"],
    tags: ["ファインチューニング", "fine-tuning", "微調整"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1100,
  },
  {
    id: "rlhf",
    slug: "rlhf",
    name_ja: "人間のフィードバックによる強化学習",
    name_en: "RLHF",
    reading: "あーるえるえいちえふ",
    category: ["llm", "reinforcement-learning", "ai-ethics"],
    difficulty: "advanced",
    summary:
      "人間の好みの評価を報酬として[[reinforcement-learning]]を行い、AIの応答を人間の価値観に近づける手法。",
    description:
      "RLHF(Reinforcement Learning from Human Feedback)は、AIの出力に対する人間の好み(どちらの回答が良いか)を学習し、それを報酬として[[reinforcement-learning]]を行うことで、モデルをより役立ち・安全な応答へ調整する手法です。[[llm]]を「賢いだけ」から「人間にとって望ましい」振る舞いへ近づける鍵であり、[[alignment]]の代表的な実現手段です。Anthropicの[[constitutional-ai]]は、人間の評価の一部をAI自身に担わせる発展形です。",
    examples: [
      {
        title: "応答の比較",
        body: "同じ質問への2つの回答を人間が「どちらが良いか」評価し、その傾向をモデルに学ばせます。",
      },
    ],
    related_terms: ["reinforcement-learning", "alignment", "constitutional-ai", "llm"],
    tags: ["RLHF", "人間のフィードバック", "強化学習"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1300,
  },
  {
    id: "reinforcement-learning",
    slug: "reinforcement-learning",
    name_ja: "強化学習",
    name_en: "Reinforcement Learning (RL)",
    reading: "きょうかがくしゅう",
    category: ["reinforcement-learning", "machine-learning"],
    difficulty: "advanced",
    summary:
      "エージェントが環境の中で試行錯誤し、報酬を最大化する行動を学んでいく機械学習の枠組み。",
    description:
      "強化学習(RL)は、エージェント(学習主体)が環境の中で行動し、その結果として得られる報酬を手がかりに、最も良い行動方針を試行錯誤で学んでいく[[machine-learning]]の枠組みです。正解を直接教える[[supervised-learning]]とは異なり、「何をすれば報酬が増えるか」を自ら発見します。囲碁AIやロボット制御、そして[[rlhf]]によるLLMの調整に応用されています。",
    examples: [
      {
        title: "ゲームの攻略",
        body: "ゲームで高スコア(報酬)を得る操作を、何万回ものプレイを通じて自力で習得する、といった応用が有名です。",
      },
    ],
    related_terms: ["machine-learning", "rlhf", "supervised-learning"],
    tags: ["強化学習", "reinforcement learning", "RL"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1400,
  },
  {
    id: "cnn",
    slug: "cnn",
    name_ja: "畳み込みニューラルネットワーク",
    name_en: "Convolutional Neural Network (CNN)",
    reading: "たたみこみにゅーらるねっとわーく",
    category: ["deep-learning", "computer-vision"],
    difficulty: "advanced",
    summary:
      "画像認識で威力を発揮する深層学習モデル。フィルタで局所的な特徴を段階的に抽出する。",
    description:
      "畳み込みニューラルネットワーク(CNN)は、画像処理に特化した[[deep-learning]]のモデルです。「畳み込み」と呼ばれる処理で、画像の小さな領域からエッジや模様などの局所的特徴を捉え、層を重ねるごとにより複雑な形(目・顔など)を認識していきます。[[computer-vision]]の発展を支えた代表的アーキテクチャです。",
    examples: [
      {
        title: "顔認識",
        body: "スマホの顔認証や、写真アプリの自動タグ付けの多くは、CNNベースの技術で実現されています。",
      },
    ],
    related_terms: ["deep-learning", "computer-vision", "neural-network"],
    tags: ["CNN", "畳み込み", "convolutional neural network"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1000,
  },
  {
    id: "computer-vision",
    slug: "computer-vision",
    name_ja: "コンピュータビジョン",
    name_en: "Computer Vision (CV)",
    reading: "こんぴゅーたびじょん",
    category: ["computer-vision", "ai-basics"],
    difficulty: "intermediate",
    summary:
      "画像や映像をコンピュータに認識・理解させる技術分野。物体検出や顔認識などを含む。",
    description:
      "コンピュータビジョン(CV)は、カメラ映像や画像をコンピュータに「見て理解」させる技術分野です。物体検出、画像分類、セグメンテーション(領域分け)、顔認識などが含まれます。[[cnn]]の登場で精度が飛躍し、近年は[[transformer]]を画像に応用したモデルも普及しています。自動運転や医療画像診断など応用範囲は広大です。",
    examples: [
      {
        title: "自動運転",
        body: "車載カメラの映像から、歩行者・信号・他の車をリアルタイムに認識するのはCVの代表的応用です。",
      },
    ],
    related_terms: ["cnn", "deep-learning", "transformer"],
    tags: ["コンピュータビジョン", "computer vision", "CV", "画像認識"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 900,
  },
  {
    id: "generative-ai",
    slug: "generative-ai",
    name_ja: "生成AI",
    name_en: "Generative AI",
    reading: "せいせいえーあい",
    category: ["generative-ai", "ai-basics"],
    difficulty: "beginner",
    summary:
      "文章・画像・音声・動画などの新しいコンテンツを生み出すAIの総称。LLMや画像生成モデルを含む。",
    description:
      "生成AI(ジェネレーティブAI)は、学習したデータをもとに、文章・画像・音声・コード・動画といった新しいコンテンツを生み出すAIの総称です。文章を生成する[[llm]]、画像を生成する[[diffusion-model]]などが代表例です。既存データの分類や予測ではなく「創り出す」点が特徴で、近年のAIブームの中心となっています。",
    examples: [
      {
        title: "多様な生成",
        body: "ブログ記事の下書き、イラスト、BGM、プログラムコードまで、さまざまな成果物を生成できます。",
      },
    ],
    related_terms: ["llm", "diffusion-model", "ai"],
    tags: ["生成AI", "generative ai", "ジェネレーティブAI"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 3200,
  },
  {
    id: "diffusion-model",
    slug: "diffusion-model",
    name_ja: "拡散モデル",
    name_en: "Diffusion Model",
    reading: "かくさんもでる",
    category: ["generative-ai", "deep-learning", "computer-vision"],
    difficulty: "advanced",
    summary:
      "ノイズを少しずつ除去する過程を学習し、高品質な画像などを生成する生成モデル。",
    description:
      "拡散モデル(ディフュージョンモデル)は、データに徐々にノイズを加えて壊す過程を逆向きにたどり、ノイズから少しずつ意味のある画像を復元するように学習する[[generative-ai]]のモデルです。完全なノイズから出発し、ノイズ除去を繰り返して鮮明な画像を生成します。高品質な画像生成AIの多くがこの方式を採用しています。",
    examples: [
      {
        title: "テキストからの画像生成",
        body: "「夕焼けの海辺を歩く猫」といった文章から画像を生成するAIの多くは、拡散モデルを基盤としています。",
      },
    ],
    related_terms: ["generative-ai", "deep-learning"],
    tags: ["拡散モデル", "diffusion model", "画像生成"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1500,
  },
  {
    id: "bias",
    slug: "bias",
    name_ja: "バイアス",
    name_en: "Bias",
    reading: "ばいあす",
    category: ["ai-ethics", "machine-learning"],
    difficulty: "intermediate",
    summary:
      "学習データの偏りなどに起因して、AIの判断が特定の傾向や不公平を生んでしまうこと。",
    description:
      "バイアス(偏り)は、AIの予測や判断に含まれる、データや設計に由来する系統的な偏りを指します。たとえば[[training-data]]が特定の属性に偏っていると、採用や与信の判断で不公平が生じかねません。これは[[ai-ethics]]の中心的課題であり、公平性([[fairness]])の確保と並んで重視されます。なお統計学では「予測の系統的なズレ」という別の意味でも使われます。",
    examples: [
      {
        title: "採用AIの例",
        body: "過去の偏った採用データで学習すると、特定の属性を不利に扱うAIができてしまう恐れがあります。",
      },
    ],
    related_terms: ["training-data", "ai-ethics", "fairness"],
    tags: ["バイアス", "bias", "偏り"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1000,
  },
  {
    id: "fairness",
    slug: "fairness",
    name_ja: "公平性",
    name_en: "Fairness",
    reading: "こうへいせい",
    category: ["ai-ethics"],
    difficulty: "intermediate",
    summary:
      "AIの判断が、性別・人種などの属性によって不当な差別を生まないようにするという原則・指標。",
    description:
      "公平性(フェアネス)は、AIシステムの判断が特定の属性(性別・人種・年齢など)に対して不当に不利・有利にならないようにする原則です。[[bias]]を検出・緩和することと表裏一体であり、[[ai-ethics]]の重要な柱です。何をもって「公平」とするかには複数の定義があり、すべてを同時に満たせない場合もある難しい論点です。",
    examples: [
      {
        title: "与信審査",
        body: "ローン審査AIが、本人の返済能力と無関係な属性で結果を変えないようにすることが公平性の例です。",
      },
    ],
    related_terms: ["bias", "ai-ethics"],
    tags: ["公平性", "fairness", "フェアネス"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 600,
  },
  {
    id: "ai-ethics",
    slug: "ai-ethics",
    name_ja: "AI倫理",
    name_en: "AI Ethics",
    reading: "えーあいりんり",
    category: ["ai-ethics"],
    difficulty: "intermediate",
    summary:
      "AIの開発・利用が社会に与える影響を倫理的に考え、責任ある形に導くための分野。",
    description:
      "AI倫理は、AIの開発と利用が人間社会に及ぼす影響を倫理的観点から検討し、責任ある運用を目指す分野です。[[bias]]や[[fairness]]、プライバシー、透明性、説明責任、そして[[ai-safety]]などが主要テーマです。技術が高度化するほど、その判断の根拠や影響をどう担保するかが問われます。",
    examples: [
      {
        title: "説明責任",
        body: "AIが下した判断について「なぜそうなったか」を説明できることは、AI倫理の重要な要件のひとつです。",
      },
    ],
    related_terms: ["bias", "fairness", "ai-safety", "alignment"],
    tags: ["AI倫理", "ai ethics"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 800,
  },
  {
    id: "ai-safety",
    slug: "ai-safety",
    name_ja: "AI安全性",
    name_en: "AI Safety",
    reading: "えーあいあんぜんせい",
    category: ["ai-ethics", "claude-specific"],
    difficulty: "advanced",
    summary:
      "高度なAIが意図せぬ有害な振る舞いをしないよう、安全に設計・制御することを目指す研究分野。",
    description:
      "AI安全性(AI Safety)は、強力なAIが人間の意図に反した有害な振る舞いをしないよう、安全に設計・制御する方法を研究する分野です。中心的課題が[[alignment]](AIの目標を人間の価値観と一致させること)です。Anthropicはこの分野を重視する企業として知られ、[[constitutional-ai]]はその代表的なアプローチです。",
    examples: [
      {
        title: "意図しない最適化",
        body: "「ポイントを最大化せよ」と指示したら不正な抜け道を使う、といった想定外の挙動を防ぐのが安全性研究です。",
      },
    ],
    related_terms: ["alignment", "ai-ethics", "constitutional-ai", "agi"],
    tags: ["AI安全性", "ai safety"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 900,
  },
  {
    id: "alignment",
    slug: "alignment",
    name_ja: "アライメント",
    name_en: "Alignment",
    reading: "あらいめんと",
    category: ["ai-ethics", "claude-specific"],
    difficulty: "advanced",
    summary:
      "AIの目標や振る舞いを、人間の意図・価値観と一致させること。AI安全性の中核課題。",
    description:
      "アライメント(整合)は、AIの目標や行動を人間の意図・価値観に一致させることを指す、[[ai-safety]]の中核概念です。能力が高くても、目指す方向が人間の望みとずれていれば危険になりえます。[[rlhf]]や[[constitutional-ai]]は、このアライメントを実現するための具体的手法です。Anthropicは「Helpful・Harmless・Honest([[hhh]])」を整合の指針として掲げています。",
    examples: [
      {
        title: "役立ちと無害のバランス",
        body: "「役立つ」を追求しすぎて有害な指示にも従ってしまわないよう、価値観のバランスを取るのがアライメントです。",
      },
    ],
    related_terms: ["ai-safety", "rlhf", "constitutional-ai", "hhh"],
    tags: ["アライメント", "alignment", "整合"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1000,
  },
  {
    id: "claude",
    slug: "claude",
    name_ja: "Claude",
    name_en: "Claude",
    reading: "くろーど",
    category: ["claude-specific", "llm"],
    difficulty: "beginner",
    summary:
      "Anthropicが開発する大規模言語モデル。安全性と有用性の両立を重視して設計されている。",
    description:
      "Claude(クロード)は、[[anthropic]]社が開発する[[llm]]シリーズです。安全性を重視する設計思想が特徴で、[[constitutional-ai]]という独自手法で訓練されています。長大な[[context-window]]、[[mcp]]によるツール連携、じっくり考える[[extended-thinking]]などの機能を持ちます。Opus・Sonnet・Haikuといった、能力と速度の異なるモデルが提供されています。",
    examples: [
      {
        title: "モデルの使い分け",
        body: "高度な推論にはOpus、バランス型のSonnet、高速・軽量なHaikuと、用途に応じて選べます。",
      },
    ],
    related_terms: ["anthropic", "constitutional-ai", "mcp", "extended-thinking", "llm"],
    tags: ["Claude", "クロード", "Anthropic"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 3500,
  },
  {
    id: "anthropic",
    slug: "anthropic",
    name_ja: "Anthropic",
    name_en: "Anthropic",
    reading: "あんすろぴっく",
    category: ["claude-specific"],
    difficulty: "beginner",
    summary:
      "[[claude]]を開発するAI企業。AIの安全性研究を重視する方針で知られる。",
    description:
      "Anthropic(アンスロピック)は、[[claude]]を開発するAI企業です。[[ai-safety]]の研究を企業方針の中心に据えていることで知られ、[[constitutional-ai]]という訓練手法や、AIの解釈可能性(なぜそう判断するかの理解)の研究を進めています。安全で誠実なAIを目指す姿勢が特徴です。",
    examples: [
      {
        title: "安全性重視",
        body: "「能力の向上」と「安全性の確保」を両輪として研究を進める方針を掲げています。",
      },
    ],
    related_terms: ["claude", "constitutional-ai", "ai-safety"],
    tags: ["Anthropic", "アンスロピック"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1600,
  },
  {
    id: "constitutional-ai",
    slug: "constitutional-ai",
    name_ja: "Constitutional AI",
    name_en: "Constitutional AI (CAI)",
    reading: "こんすてぃちゅーしょなるえーあい",
    category: ["claude-specific", "ai-ethics"],
    difficulty: "advanced",
    summary:
      "「憲法」と呼ばれる原則のリストに基づき、AI自身が応答を評価・改善する、Anthropic独自の訓練手法。",
    description:
      "Constitutional AI(CAI)は、[[anthropic]]が[[claude]]の訓練に用いる手法です。「憲法(Constitution)」と呼ばれる原則の集まりを与え、AI自身が自らの応答をその原則に照らして批評・修正します。人間の評価に大きく依存する[[rlhf]]と比べ、人間のラベル付け負担を減らしつつ、有害な出力を抑える狙いがあります。[[alignment]]を実現する代表的アプローチのひとつです。",
    examples: [
      {
        title: "自己批評",
        body: "AIが自分の回答を「この原則に反していないか」と自らチェックし、より無害な回答へ書き直します。",
      },
    ],
    related_terms: ["anthropic", "claude", "rlhf", "alignment", "hhh"],
    tags: ["Constitutional AI", "CAI", "憲法AI"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1200,
  },
  {
    id: "hhh",
    slug: "hhh",
    name_ja: "HHH(Helpful・Harmless・Honest)",
    name_en: "HHH (Helpful, Harmless, Honest)",
    reading: "えいちえいちえいち",
    category: ["claude-specific", "ai-ethics"],
    difficulty: "intermediate",
    summary:
      "Anthropicが掲げるAIの理想像。「役立ち・無害・誠実」の3つの頭文字をとった指針。",
    description:
      "HHHは、[[anthropic]]がAIの望ましいあり方として掲げる3原則——Helpful(役立つ)・Harmless(無害)・Honest(誠実)——の頭文字です。単に賢いだけでなく、ユーザーに役立ち、害を与えず、嘘をつかないことを目指します。この指針は[[alignment]]や[[constitutional-ai]]の根底にある価値観となっています。",
    examples: [
      {
        title: "3つのバランス",
        body: "「役立つ」を優先しすぎると有害な依頼にも応じかねないため、無害・誠実とのバランスが重要になります。",
      },
    ],
    related_terms: ["anthropic", "alignment", "constitutional-ai"],
    tags: ["HHH", "Helpful", "Harmless", "Honest"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 700,
  },
  {
    id: "mcp",
    slug: "mcp",
    name_ja: "MCP(Model Context Protocol)",
    name_en: "Model Context Protocol (MCP)",
    reading: "えむしーぴー",
    category: ["claude-specific", "infrastructure"],
    difficulty: "advanced",
    summary:
      "AIモデルを外部ツールやデータソースに接続するための、Anthropic提唱のオープンな標準規格。",
    description:
      "MCP(Model Context Protocol)は、[[llm]]を外部のツール・データベース・ファイルなどに接続するための共通規格で、[[anthropic]]が提唱しました。USB端子のように「AIと外部サービスをつなぐ標準コネクタ」と考えると分かりやすいでしょう。これにより[[claude]]などのAIが、社内データ参照やAPI呼び出しといった[[tool-use]]を、統一された方法で行えます。",
    examples: [
      {
        title: "ツール連携",
        body: "MCP対応サーバーを用意すれば、AIにGitHubやデータベースなど多様なサービスを横断的に扱わせられます。",
      },
    ],
    related_terms: ["claude", "anthropic", "tool-use", "llm"],
    tags: ["MCP", "Model Context Protocol"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1400,
  },
  {
    id: "tool-use",
    slug: "tool-use",
    name_ja: "ツール使用",
    name_en: "Tool Use / Function Calling",
    reading: "つーるしよう",
    category: ["claude-specific", "llm"],
    difficulty: "intermediate",
    summary:
      "AIが計算・検索・API呼び出しなど、外部の機能(ツール)を呼び出して回答を補強する仕組み。",
    description:
      "ツール使用(Function Calling)は、[[llm]]が自身の知識だけで答えるのではなく、電卓・検索・社内APIといった外部機能を呼び出して結果を取り込む仕組みです。これにより、最新情報の取得や正確な計算など、モデル単体では苦手なタスクを補えます。[[mcp]]は、このツール連携を標準化する規格です。複数ツールを自律的に使いこなすAIは[[ai-agent]]と呼ばれます。",
    examples: [
      {
        title: "天気の取得",
        body: "「明日の東京の天気は?」に対し、AIが天気APIを呼び出して最新の予報を答える、といった使い方です。",
      },
    ],
    related_terms: ["mcp", "ai-agent", "llm", "claude"],
    tags: ["ツール使用", "tool use", "function calling"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1100,
  },
  {
    id: "ai-agent",
    slug: "ai-agent",
    name_ja: "AIエージェント",
    name_en: "AI Agent",
    reading: "えーあいえーじぇんと",
    category: ["llm", "claude-specific", "ai-basics"],
    difficulty: "intermediate",
    summary:
      "目標を与えると、自ら計画を立て、ツールを使いながら多段階のタスクを自律的に遂行するAI。",
    description:
      "AIエージェントは、ゴールを与えられると、自分で手順を計画し、[[tool-use]]で外部機能を使いながら、複数ステップのタスクを自律的に進める[[llm]]ベースのシステムです。単発の質問応答と違い、「調べて→判断して→実行して→確認する」といったループを回せます。[[mcp]]によるツール連携や[[chain-of-thought]]による推論が、その実現を支えています。",
    examples: [
      {
        title: "リサーチの自動化",
        body: "「競合を調べてレポートにまとめて」と指示すると、検索・要約・文書作成までを自律的にこなします。",
      },
    ],
    related_terms: ["tool-use", "mcp", "chain-of-thought", "llm"],
    tags: ["AIエージェント", "ai agent", "エージェント"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 2100,
  },
  {
    id: "extended-thinking",
    slug: "extended-thinking",
    name_ja: "拡張思考",
    name_en: "Extended Thinking",
    reading: "かくちょうしこう",
    category: ["claude-specific", "llm"],
    difficulty: "intermediate",
    summary:
      "Claudeが回答前に、時間をかけて段階的に推論を行う機能。複雑な問題の精度を高める。",
    description:
      "拡張思考(Extended Thinking)は、[[claude]]が答えを出す前に、内部でじっくりと段階的な推論を行う機能です。[[chain-of-thought]]の考え方を深く取り入れたもので、難しい数学・論理・コーディングの問題で精度が向上します。考える時間(計算量)を増やすことで答えの質を上げる、という発想に基づいています。",
    examples: [
      {
        title: "難問への対応",
        body: "複雑な証明問題などで、すぐ答えず手順を踏んで考えることで、誤りの少ない回答を導きます。",
      },
    ],
    related_terms: ["claude", "chain-of-thought", "llm"],
    tags: ["拡張思考", "extended thinking"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 1300,
  },
  {
    id: "learning-rate",
    slug: "learning-rate",
    name_ja: "学習率",
    name_en: "Learning Rate",
    reading: "がくしゅうりつ",
    category: ["machine-learning", "deep-learning"],
    difficulty: "advanced",
    summary:
      "勾配降下法で、一度の更新でパラメータをどれだけ動かすかを決めるハイパーパラメータ。",
    description:
      "学習率(ラーニングレート)は、[[gradient-descent]]においてパラメータを一度にどれだけ更新するかを決める値です。大きすぎると最適解を飛び越えて発散し、小さすぎると学習が遅く局所解に留まりがちです。適切な学習率を見つけることは、モデル訓練の重要な調整項目(ハイパーパラメータ調整)のひとつです。",
    examples: [
      {
        title: "歩幅のたとえ",
        body: "谷底を目指す際の「一歩の大きさ」にあたります。大きすぎても小さすぎてもうまく谷底に着けません。",
      },
    ],
    related_terms: ["gradient-descent", "backpropagation", "validation-data"],
    tags: ["学習率", "learning rate"],
    references: [],
    created_at: "2026-06-08",
    updated_at: "2026-06-08",
    view_count: 500,
  },
];

// coreTerms を先頭に、extraTerms を後続として結合。slug重複は core を優先。
function dedupeBySlug(list: GlossaryTerm[]): GlossaryTerm[] {
  const seen = new Set<string>();
  const out: GlossaryTerm[] = [];
  for (const t of list) {
    if (seen.has(t.slug)) continue;
    seen.add(t.slug);
    out.push(t);
  }
  return out;
}

export const terms: GlossaryTerm[] = dedupeBySlug([...coreTerms, ...extraTerms]);

// ============= ヘルパー =============

export const termMap: Record<string, GlossaryTerm> = terms.reduce(
  (acc, t) => {
    acc[t.slug] = t;
    return acc;
  },
  {} as Record<string, GlossaryTerm>,
);

export function getTerm(slug: string): GlossaryTerm | undefined {
  return termMap[slug];
}

export function getAllSlugs(): string[] {
  return terms.map((t) => t.slug);
}
