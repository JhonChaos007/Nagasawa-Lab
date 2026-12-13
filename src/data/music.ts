/**
 * MUSIC データ
 * - 一覧の表示順 = この配列の順番（新しい曲を先頭に）
 * - listed: false の曲は、一覧には出さずページ（/music/<slug>）だけ公開されます。
 *   現行サイトと同じく、一覧に出ているのは「Late night vibes」「On That Love Vibe」の 2 曲です。
 *   Melancholy / Goodbye on Repeat を一覧に出したい場合は listed を true に変えるだけでOK。
 * - image は public/images のファイル名と大文字小文字まで一致させる（Music-1.jpg の M は大文字）
 */
export interface Track {
  slug: string;
  title: string;
  image: string;
  vimeoId: string;
  listed: boolean;
  description: string[]; // 段落ごと
}

export const tracks: Track[] = [
  {
    slug: "music-4",
    title: "Late night vibes",
    image: "/images/Music-4.jpg",
    vimeoId: "1150125986",
    listed: true,
    description: [
      "この楽曲は、都会の深夜に漂う切なさと刹那的な輝きを、日本語と英語が織りなすリリックと都会的なビートで表現したナイト・トラックです。冷めたようでいてどこか熱い感情、自堕落でありながら甘美な夜の時間が、疾走感のある流れの中で描かれています。",
      "過去から光へと向かう決意が、モダンでスタイリッシュなサウンドに乗せて紡がれています。",
    ],
  },
  {
    slug: "music-1",
    title: "On That Love Vibe",
    image: "/images/Music-1.jpg",
    vimeoId: "1150125845",
    listed: true,
    description: [
      "街の夜景と儚い恋心を、日本語と英語の詩的な歌詞で紡ぐ楽曲。花火やネオン、夜明けまでのコーヒーなど、ふたりだけの特別な時間と、切ないほどの愛の「雰囲気」が、叙情的なサウンドにのせて描かれています。",
    ],
  },
  {
    slug: "music-2",
    title: "Melancholy",
    image: "/images/Music-2.jpg",
    vimeoId: "1150126138",
    listed: false,
    description: [
      "雨に濡れた都会の隙間で、二人だけが共有する曖昧な距離と切ない心情を描いた楽曲。メランコリーな日常と土砂降りの日曜日を背景に、言葉にならない感情がビートと雨音に溶け込み、静かで濃密なコミュニケーションが紡がれていきます。",
      "夜明けまでの儚い時間が、詩的なリリックと、しっとりとしたグルーヴに乗せて表現されています。",
    ],
  },
  {
    slug: "music-3",
    title: "Goodbye on Repeat",
    image: "/images/Music-3.jpg",
    vimeoId: "1150126181",
    listed: false,
    description: [
      "「仮初めのさよなら」がいつしか永遠の距離へと変わってしまう切なさを、繰り返し紡がれるリフレインと、静かに積み重なる情感の詩で綴った楽曲。",
      "儚い希望と確かな虚無が交錯する中で、変わらない温度と滲む記憶が、孤独でいてどこか美しいハーモニーを奏でています。別れの先にある、変奏する日々の静かなる情景が胸に迫ります。",
    ],
  },
];

export const listedTracks = tracks.filter((t) => t.listed);
