/**
 * GAME データ
 * 新作を追加するときは、配列の「先頭」に 1 件足すだけで
 *   一覧（/works）・トップの最新作・詳細ページ（/works/<slug>）・前後ナビ
 * がすべて自動で作られます（work-N.astro を個別に作る必要はありません）。
 *
 * 書き方のルール
 * - image は public/ からの絶対パス（"/images/..."）。"public" は書かない。大文字小文字も一致させる。
 * - play.mode … "embed"：ページ内にゲームを埋め込む ／ "link"：サムネイル＋PLAY ボタンで別タブを開く
 * - 項目は分かるものだけでOK（書かなかった欄は表示されません）
 */

export interface Spec {
  label: string; // 例：「移動」
  text: string; // 例：「マウスを左右に動かす」
}
export interface RuleGroup {
  heading?: string;
  items: string[];
  notes?: string[]; // 制作メモ・既知の不具合など
  video?: { youtubeId: string; title?: string }; // YouTube 動画（任意）
  videos?: { youtubeId: string; title?: string }[]; // 動画を複数並べる場合
}
export interface Work {
  no: number;
  slug: string;
  title: string;
  image: string;
  tagline?: string; // キャッチコピー（タイトル下に表示）
  description: string[]; // 作品紹介（段落ごと）
  play: {
    mode: "embed" | "link";
    url: string;
    /** スマホ横画面を推奨するゲームなど、ゲームの上に出す注意書き */
    notice?: string;
    /** ゲームの下に出す補足（フルスクリーンの方法など） */
    hint?: string;
    /** 別タブで開くリンク（スマホ版など） */
    altLink?: { label: string; url: string };
  };
  controls?: { pc?: Spec[]; sp?: Spec[] };
  rules?: RuleGroup[];
  notes?: string[]; // 制作メモ・既知の不具合など
}

export const works: Work[] = [
  {
    no: 12,
    slug: "work-12",
    title: "ぴよっと！ボクとヒヨコの大冒険",
    image: "/images/work-12.jpg",
    tagline: "ヒヨコといっしょに すすめ！ 親子で遊べる横スクロール・アドベンチャー",
    description: [
      "「ボク」がヒヨコといっしょに冒険する、小さな子どもでも遊べるアクションゲームです。ジャンプしたり、ヒヨコにエサをあげたり、すわらせたり、なげたりしながらステージを進みます。",
      "写真を撮って「ボク」の顔を自分の顔にできる「かおを いれる」機能つき。写真は遊んでいる端末の中だけで使い、外へは送りません。",
      "ゲーム内の「まなびランドへ」から、姉妹作「ぴよっと まなびランド」でも遊べます。",
    ],
    play: {
      mode: "link",
      url: "https://jhonchaos007.github.io/piyotto/",
      notice: "スマホは横向きでプレイしてください",
      hint: "iPhone / iPad は Safari の共有ボタン →「ホーム画面に追加」から開くと、アドレスバーなしの全画面で遊べます。",
    },
    videos: [
      { youtubeId: "R4pwMSqPieA", title: "ぴよっと！ボクとヒヨコの大冒険" },
      { youtubeId: "8g4Gx38Vy5Y", title: "ぴよっと まなびランド" },
    ],
    controls: {
      pc: [
        { label: "移動", text: "← → キー または A / D キー" },
        { label: "ジャンプ", text: "Space／↑／W キー" },
        { label: "すわって ⇔ たって", text: "Z キー" },
        { label: "エサ", text: "X キー" },
        { label: "なげて", text: "C キー（F キーでも可）" },
        { label: "ぺっ", text: "V キー（G キーでも可）" },
        { label: "やりなおし", text: "R キー：最後の中間ポイントから／Shift + R：やりなおしメニュー" },
        { label: "ポーズ", text: "P キー または Esc" },
        { label: "ステージ選択・スタート", text: "タイトル画面で ← → で選んで Enter／Space" },
        { label: "まなびランドへ", text: "タイトル画面で ↑ を押して選び、Enter／Space" },
        { label: "BGM・言語", text: "M キー：BGM 切り替え／L キー：日本語・English 切り替え（タイトル画面）" },
        { label: "シェア", text: "クリア画面で S キー" },
        { label: "コントローラー", text: "対応（メニューは十字キー／スティックで選び、Ⓐ で決定・Ⓑ で戻る）" },
      ],
      sp: [
        { label: "移動", text: "◀ ▶ ボタン" },
        { label: "アクション", text: "画面のボタン（ジャンプ／エサ／すわって／なげて／ぺっ）をタップ" },
        { label: "ステージ選択", text: "タイトル画面で ◀ ▶ をタップ、または画面を横にスワイプ" },
        { label: "やりなおし・ポーズ", text: "画面左上のボタン（長押しでステージの最初から）" },
      ],
    },
    rules: [
      {
        heading: "きろくちょう（★の集め方）",
        items: [
          "★1：ステージをクリア",
          "★2：タネをぜんぶ集める",
          "★3：目標タイム以内にクリア",
          "記録は遊んでいる端末のブラウザに保存されます（プライベートモードでは残りません）。記録の書き出し・読み込みもできます。",
        ],
      },
      {
        heading: "あそびのモード・設定",
        items: [
          "タイムアタック：ステージを速くクリアすることに挑戦できます。",
          "おしゃれ：「ボク」の見た目を着せかえできます。",
          "むずかしさ・おんがく・がめんの切り替え、日本語／English の切り替えができます。",
        ],
      },
      {
        heading: "かおを いれる",
        items: [
          "撮影するか写真を選んで、丸い枠に頭が入るように位置と大きさを合わせます。",
          "「もとの ぼくに もどす」でいつでも元の姿に戻せます。",
        ],
      },
      {
        heading: "きろくを シェア",
        items: ["記録を画像つきで X（旧Twitter）に投稿できます。シェア画像の「ボク」は、顔写真を使わない元の姿で表示されます。"],
      },
    ],
  },
  {
    no: 11,
    slug: "work-11",
    title: "HELLFRONT",
    image: "/images/work-11.jpg",
    tagline: "地獄の門が開いた。悪魔を撃ち抜き、出口へ到達せよ ― レトロスタイルの一人称シューティング",
    description: [
      "地獄に堕ちた戦場を舞台に、悪魔の群れを撃ち倒しながら各ステージの出口（EXIT）を目指す、一人称視点のアクションシューティングです。",
      "ピストル・ショットガン・チェインガン・ロケット・チェーンソーの5種の武器を使い分け、罠やエリート敵、3面ごとに現れるボスを突破していきます。15階の最深部で待つ地獄の支配者「ヘルロード」を倒すとエンディング。クリア後は敵が強化された周回にも挑戦できます。",
      "毎日ルールが変わるデイリーチャレンジ、実績で解放される装備、自分で難易度を上げる「ヒート」、敵や武器を記録する図鑑など、繰り返し遊べる要素も用意しました。PC（キーボード・マウス／コントローラー）とスマートフォンに対応し、日本語・英語を切り替えられます。",
    ],
    play: {
      mode: "link",
      url: "https://jhonchaos007.github.io/HELLFRONT/", //
      notice: "スマホは横向きでプレイしてください（全画面になります）",
    },
    video: { youtubeId: "Fz-F5ySbcK8", title: "HELLFRONT プレイ動画" },
    controls: {
      pc: [
        { label: "移動", text: "WASD（Shift でダッシュ移動）" },
        { label: "視点", text: "マウス（画面クリックでマウスをロック／Esc で解除）" },
        { label: "射撃", text: "左クリック または Space" },
        { label: "エイム", text: "右クリック長押し（ズームして散らばりが小さくなる）" },
        { label: "回避ダッシュ", text: "C キー（短い無敵つき）" },
        { label: "とどめ", text: "E キー（金色に光った敵に近づいて押す）" },
        { label: "武器切替", text: "1〜5 キー／マウスホイール／Q" },
        { label: "マップ・BGM・ポーズ", text: "Tab／M／P または Esc" },
        { label: "コントローラー", text: "左スティック：移動、右スティック：視点、LT：エイム、A：ダッシュ、B または R3：とどめ、Start：ポーズ" },
      ],
      sp: [
        { label: "移動", text: "左スティック（端まで倒すとダッシュ移動）" },
        { label: "視点", text: "画面右側をドラッグ（ダブルタップで180度振り向き）" },
        { label: "射撃", text: "FIRE ボタン（押したままドラッグで狙える）" },
        { label: "回避・とどめ", text: "DASH ボタン／敵が光ると出る GLORY ボタン" },
        { label: "武器切替", text: "右端の数字、または FIRE 横の ◀ ▶" },
        { label: "マップ", text: "MAP をタップ（小 → 大 → OFF）" },
      ],
    },
    rules: [
      {
        heading: "目標",
        items: [
          "敵を倒しながら出口（EXIT）へ向かうとステージクリアです。",
          "色付きの扉は同じ色のカードキーで、灰色の扉は赤いランプのスイッチを撃つと開きます。",
          "3面ごとのボス階では、ボスを倒すまで出口が封印されます。",
        ],
      },
      {
        heading: "ダッシュとグローリーキル",
        items: [
          "ダッシュ中は約0.2秒間無敵になります。敵の弾をすり抜けると「DODGE」でボーナスが入ります。",
          "体力が減った敵は金色に光ります。近づいてとどめを刺すと、体力と弾薬が出ます（チェーンソーで斬っても発動）。",
        ],
      },
      {
        heading: "罠とギミック",
        items: [
          "溶岩・酸・針・火炎・氷・ベルトコンベア・感圧板などの罠があります。罠は敵にも効き、敵を巻き込むと「TRAP KILL」のボーナスが入ります。",
          "属性樽：炎は燃え広がり、氷は周囲を凍結（凍った敵は被ダメージ1.5倍）、電撃は連鎖、毒はガスを出します。",
          "ひび割れた壁は壊せます。奥に隠し部屋があることも。",
        ],
      },
      {
        heading: "リスクと報酬",
        items: [
          "エリート敵：盾持ち・爆発・再生・瞬間移動・吸血の5タイプ。得点2倍で、アイテムを必ず落とします。",
          "祭壇：体力を捧げて、強化・弾薬・パワーアップと交換できます（1つの祭壇で1回）。",
          "ルート選択：クリア後に次の道を選びます。危険な道ほど得点倍率と報酬が大きくなります。",
          "クリア報酬の強化：金色は次の面だけ、青色はずっと有効です。",
        ],
      },
      {
        heading: "スコア",
        items: [
          "連続で敵を倒すとコンボ倍率が上がります（ダメージを受けると途切れます）。",
          "ランキングとデイリーの記録は、遊んでいる端末のブラウザ内に保存されます。",
        ],
      },
    ],
    notes: [
      "ステージ開始時にオートセーブされ、途中で閉じても「つづきから」で再開できます。",
      "キー配置は、ゲーム内の設定から変更できます。",
    ],
  },
  {
    no: 10,
    slug: "work-10",
    title: "人事道",
    image: "/images/work-10.jpg",
    tagline: "ベンチャーで何でも屋の人事責任者として組織を導く経営シミュレーション",
    description: [
      "知り合いのベンチャー人事の愚痴から作成したゲーム。内容をぼやかし、誇張気味でゲームにしてみました。",
      "詳しくはゲーム内の「遊び方・マニュアル」をクリックしてください。",
    ],
    play: {
      mode: "link",
      url: "https://jhonchaos007.github.io/HR-MANAGEMENT-SIMULATION-JINJI-DO/",
    },
    video: { youtubeId: "TdqHAgckB30", title: "人事道 紹介動画" },
  },
  {
    no: 9,
    slug: "work-9",
    title: "カルガモ親子の旅",
    image: "/images/work-9.jpg",
    tagline: "都会の喧騒を舞台に、親ガモを操作して8羽の子ガモたちを無事に導く3Dアクションゲーム",
    description: ["子ガモを連れて、都会の道路をできるだけ遠くまで進みます。進んだ距離に応じてプレイヤーの「称号（ランク）」が上がっていきます。"],
    play: {
      mode: "embed",
      url: "https://jhonchaos007.github.io/KARUGAMO/",
      altLink: { label: "フルスクリーン／スマホ版はこちら", url: "https://jhonchaos007.github.io/KARUGAMO/" },
    },
    controls: {
      pc: [{ label: "左右への移動", text: "左右矢印キー（← / →）、A / D キー、マウスドラッグ" }],
      sp: [{ label: "左右への移動", text: "画面スワイプ / ドラッグ" }],
    },
    rules: [
      { heading: "ゲームオーバー条件", items: ["障害物や天敵に接触し、8羽すべての子ガモを失うとゲーム終了です。"] },
      {
        heading: "障害物とギミック",
        items: [
          "岩（静止障害物）：序盤に配置されています。接触すると子ガモが1羽脱落します。",
          "カラス（空の天敵）：上空から子ガモを狙って急降下してきます。赤いターゲットマークを避けて回避してください。",
          "川（水場イベント）：道路を遮る水場です。入ると移動速度が大幅にアップしますが、操作が難しくなります。",
          "車両・自転車（1000m以降）：1000mを超えると道路がクリアになり、代わりに高速で走る車や自転車が反対車線から迫ってきます。",
        ],
      },
      {
        heading: "ランクシステム（走行距離で称号が変化）",
        items: [
          "0m〜：お散歩デビュー",
          "200m〜：ご近所のアイドル",
          "500m〜：街の冒険家",
          "1000m〜：奇跡の行進",
          "2000m〜：生ける伝説",
          "5000m〜：神の使い",
        ],
      },
    ],
  },
  {
    no: 8,
    slug: "work-8",
    title: "Home Run Derby",
    image: "/images/work-8.jpg",
    tagline: "タイミング一つで伝説へ",
    description: [],
    play: {
      mode: "embed",
      url: "https://jhonchaos007.github.io/Home-Run-Derby/",
      altLink: { label: "スマホ版はこちら", url: "https://jhonchaos007.github.io/Home-Run-Derby/" },
    },
    controls: {
      pc: [{ label: "スイング／開始／リトライ", text: "Space キー または クリック" }],
      sp: [{ label: "スイング／開始／リトライ", text: "画面タップ" }],
    },
    rules: [
      { heading: "全10球（UFOでボーナス増加あり）", items: ["タイミングにより HOMERUN / HIT / FOUL / STRIKE / BALL が決定します。"] },
      { heading: "3連続ホームラン", items: ["ZONE MODE（フィーバー）が発動します。"] },
      { heading: "ゲーム終了後", items: ["合計ホームラン数と最大飛距離を表示します。"] },
    ],
  },
  {
    no: 7,
    slug: "work-7",
    title: "居合道（IAI-DO）",
    image: "/images/work-7.jpg",
    tagline: "反射神経測定ゲーム",
    description: [],
    play: {
      mode: "embed",
      url: "https://jhonchaos007.github.io/Iaidou/",
      notice: "スマホの場合は横画面でプレイしてください",
    },
    controls: {
      pc: [{ label: "開始する・斬る・再挑戦", text: "クリック" }],
      sp: [
        { label: "画面の向き", text: "横画面でのプレイを推奨（縦画面時は案内が表示されます）" },
        { label: "開始する・斬る・再挑戦", text: "タップ" },
      ],
    },
    rules: [
      { heading: "精神統一（カウントダウン）", items: ["ゲーム開始後、3秒間のカウントダウンが始まります。"] },
      { heading: "刹那の反応", items: ["画面に大きく「斬」が表示された瞬間に、素早く反応してください。表示から反応までの時間が「あなたの記録」となります。"] },
      { heading: "無作法（フライング）厳禁", items: ["「斬」が表示される前にクリック・タップをしてしまうと、修行不足（フライング）となりタイトル画面へ戻されます。"] },
      { heading: "神速を目指せ", items: ["反応速度に応じてランク付けされます。150ms（0.15秒）を切ることができれば、まさに「神速」の達人です。"] },
    ],
  },
  {
    no: 6,
    slug: "work-6",
    title: "Neon Horizon",
    image: "/images/work-6.jpg",
    tagline: "システムの限界を超え、光の地平線を駆け抜けろ",
    description: [
      "無限に続くサイバーパンクな夜の街を駆け抜ける、ハイスピード・ランアクションゲーム。",
      "迫りくる敵ドロイドやトラップを回避し、最速・最長の記録（ディスタンス）を目指せ。",
    ],
    play: {
      mode: "embed",
      url: "https://jhonchaos007.github.io/Neon-Horizon/",
      notice: "このゲームは横画面でプレイしてください",
    },
    controls: {
      pc: [
        { label: "ジャンプ", text: "SPACE キー（空中でもう一度押すと2段ジャンプ）" },
        { label: "クロノ・バースト", text: "SHIFT キー または SPACE 長押し。エネルギーを消費して時間の流れを遅くし、精密な回避が可能" },
      ],
      sp: [
        { label: "ジャンプ", text: "画面をタップ（2段ジャンプ対応）" },
        { label: "クロノ・バースト", text: "画面を長押し" },
      ],
    },
    rules: [
      { heading: "ライフシステム", items: ["画面左上の「▲」がライフです。敵への接触や落下で減少します。", "全てのライフを失うとシステム・フェイラー（ゲームオーバー）となります。"] },
      { heading: "クロノ・エネルギー", items: ["時間を遅くする「クロノ・バースト」を使用するとエネルギーを消費します。", "地上を走ることでエネルギーは自動回復します。"] },
      { heading: "マルチレイヤー・ゾーン", items: ["走行距離が1000mを超えると、足場が上下に広がる「垂直セクター」へ突入。難易度が劇的に上昇します。"] },
      { heading: "スコアボーナス", items: ["通常時はハイスピードでスコアが加算されますが、バースト（減速）中はスコア加算率が50%に低下します。安全を取るか、ハイスコアを狙うかの戦略が鍵となります。"] },
    ],
  },
  {
    no: 5,
    slug: "work-5",
    title: "Cosmic Collector",
    image: "/images/work-5.jpg",
    tagline: "無限に広がる宇宙を舞台に、UFOを操って星を集める爽快アクションゲーム",
    description: ["PC・スマホどちらからでも手軽にプレイいただけます。"],
    play: { mode: "embed", url: "https://jhonchaos007.github.io/cosmic-collector/" },
    controls: {
      pc: [
        { label: "移動", text: "マウスを左右に動かすとUFOが追従します" },
        { label: "画面", text: "マウスカーソルの位置に合わせてスピーディーに回避・収集が可能です" },
      ],
      sp: [
        { label: "移動", text: "画面を指でタッチしてスライド（ドラッグ）" },
        { label: "フルスクリーン", text: "「START GAME」をタップすると自動的に全画面モードになり、縦画面に固定されます" },
        { label: "オフセット操作", text: "指で自機が隠れないよう、タッチ位置の少し上にUFOが表示されます" },
      ],
    },
    rules: [
      { heading: "基本ルール", items: ["黄色い星を集めるとスコアアップ。灰色の隕石に当たるとゲームオーバーです。星を集めるごとに少しずつゲームのスピードが上がります。"] },
      { heading: "スコアを稼ぐ", items: ["画面上部から流れてくる「星」を拾うとスコアが加算されます。", "連続で星を拾うと「COMBO（コンボ）」が発生。コンボ数に応じて獲得スコアが倍増します。"] },
      { heading: "障害物を回避", items: ["隕石：衝突するとゲームオーバーです。", "敵UFO：左右に動きながら弾を撃ってきます。本体や弾に当たらないよう注意しましょう。"] },
      {
        heading: "パワーアップアイテム",
        items: ["シールド：障害物のダメージを一度だけ無効化します。", "マグネット：周囲の星を自動的に引き寄せます。", "スローモーション：一定時間、宇宙の流れがゆっくりになり回避しやすくなります。"],
      },
      {
        heading: "難易度の変化",
        items: ["スコアが上がるにつれて、隕石の落下速度や敵の攻撃が激しくなります。", "スマホ版特別調整：操作画面が狭いスマホ向けに、当たり判定がわずかに甘く（小さく）設定されています。"],
      },
    ],
  },
  {
    no: 4,
    slug: "work-4",
    title: "Jugring Boy",
    image: "/images/work-4.jpg",
    description: ["1分間ジャグリングし続けるゲーム。時間切れまで、ポイントの高いアイテムをジャグリングしよう。"],
    play: { mode: "embed", url: "https://jhonchaos007.github.io/Jugring/" },
    controls: {
      pc: [{ label: "横移動", text: "クリックしながらマウスを動かす" }],
      sp: [{ label: "横移動", text: "スワイプ" }],
    },
    rules: [{ heading: "アイテムの得点", items: ["爆弾：-1点", "リンゴ：+1点", "札束：+3点"] }],
    notes: ["PCでプレイするとゲーム画面が右寄りになります（修正できませんでした）。"],
  },
  {
    no: 3,
    slug: "work-3",
    title: "LEAP BEYOND",
    image: "/images/work-3.jpg",
    description: ["ハードルをひたすらジャンプするゲーム。徐々にスピードが上がっていきます。"],
    play: {
      mode: "embed",
      url: "https://jhonchaos007.github.io/Run-game/",
      hint: "Start を押した後、ゲーム画面をクリックするとフルスクリーンになります。",
    },
    controls: {
      pc: [{ label: "ジャンプ", text: "Space キー" }],
      sp: [{ label: "ジャンプ", text: "タップ" }],
    },
    notes: ["Game Over 後にスピードが戻らないことに、ビルド後に気づきました……。"],
  },
  {
    no: 2,
    slug: "work-2",
    title: "CREEPY BIRD NAGASAWA",
    image: "/images/work-2.jpg",
    description: ["ひたすら飛び交う Nagasawa を叩き潰すゲーム。", "冷静に、自分で制作していてもキモかった。"],
    play: {
      mode: "embed",
      url: "https://jhonchaos007.github.io/Creepybird/",
      hint: "ゲーム画面をクリックするとフルスクリーンになります。",
    },
    controls: {
      pc: [{ label: "叩く", text: "Space キー" }],
      sp: [{ label: "叩く", text: "タップ" }],
    },
  },
  {
    no: 1,
    slug: "work-1",
    title: "飛べ！ナガサワ・アホウドリ",
    image: "/images/work-1.jpg",
    description: ["右も左も分からず、初めて制作したゲーム。", "当時3歳の息子のために作成しました。"],
    play: {
      mode: "embed",
      url: "https://jhonchaos007.github.io/Albatros/",
      hint: "ゲーム画面をクリックするとフルスクリーンになります。",
    },
    controls: {
      pc: [{ label: "飛ぶ", text: "Space キー" }],
      sp: [{ label: "飛ぶ", text: "タップ" }],
    },
  },
];

export const pad = (n: number) => String(n).padStart(2, "0");

export function getNeighbors(slug: string) {
  const i = works.findIndex((w) => w.slug === slug);
  return {
    newer: i > 0 ? works[i - 1] : undefined,
    older: i >= 0 && i < works.length - 1 ? works[i + 1] : undefined,
  };
}
