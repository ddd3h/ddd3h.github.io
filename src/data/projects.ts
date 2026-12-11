// ===== PROJECT DATA =====
// Curated software projects and open-source work, grouped for /projects/.
// Each entry carries English and Japanese copy; `repo` points at GitHub and
// `links` holds demos, docs, or articles that live elsewhere.

export type ProjectCategory = 'software' | 'contribute' | 'other';

export type ProjectLink = {
  label: { en: string; ja: string };
  url: string;
};

export type Project = {
  name: string;
  en: string;
  ja: string;
  tags: string[];
  repo?: string;
  /** Primary site when the project is not a repository. */
  url?: string;
  /** Local 16:9 screenshot. Projects without one get a generated cover. */
  thumb?: string;
  links?: ProjectLink[];
  category: ProjectCategory;
};

export const projects: Project[] = [
  // ---------- Software ----------
  {
    name: 'ignisyeet',
    en: 'Rocket flight simulator built from STL geometry: Barrowman and panel-method aerodynamics, 6-DoF trajectory propagation, Monte Carlo landing dispersion over a wind grid, and KML export. Rust core with a Python front end.',
    ja: 'STL形状から空力特性を解析するロケット飛翔シミュレータ。Barrowman法・パネル法による空力、6自由度の軌道計算、風グリッドを用いたモンテカルロ着地分散、KML出力に対応。Rust製コアとPythonフロントエンド。',
    tags: ['Rust', 'Python', 'Simulation', 'Aerodynamics'],
    repo: 'https://github.com/ddd3h/ignisyeet',
    thumb: '/projects/ignisyeet.webp',
    links: [{ label: { en: 'Docs', ja: 'ドキュメント' }, url: 'https://www.ddd3h.com/ignisyeet/' }],
    category: 'software',
  },
  {
    name: 'eiken-vocab-test-maker',
    en: 'Web tool that turns Eiken vocabulary lists into practice tests, with a generated quiz view for self-checking.',
    ja: '英検の単語リストから確認テストを生成するWebツール。単語帳をもとにしたクイズ画面で自己採点できる。',
    tags: ['Python', 'Web', 'Education'],
    repo: 'https://github.com/ddd3h/eiken-vocab-test-maker',
    thumb: '/projects/eiken-vocab-test-maker.webp',
    links: [{ label: { en: 'Website', ja: 'サイト' }, url: 'https://www.ddd3h.com/eiken-vocab-test-maker/' }],
    category: 'software',
  },
  {
    name: 'enles',
    en: 'A Word Wolf party game for English vocabulary. The minority player secretly receives a semantically similar word chosen with sentence embeddings, and the group argues over who has the odd word. The word list swaps out through a single CSV.',
    ja: '英単語版ワードウルフのパーティーゲーム。少数派（人狼）にだけ、Embeddingモデルで選んだ意味の近い別単語が配られ、議論から人狼を推理する。単語帳はCSV1枚で差し替え可能。',
    tags: ['JavaScript', 'Embeddings', 'NLP', 'Game'],
    repo: 'https://github.com/ddd3h/enles',
    links: [{ label: { en: 'Article', ja: '解説記事' }, url: 'https://zenn.dev/ddd3h/articles/a37be0976c4e7b' }],
    category: 'software',
  },
  {
    name: 'ScopeFind',
    en: 'Lightweight TUI code search tool built with Python and Textual. Search a codebase interactively without leaving the terminal.',
    ja: 'PythonとTextualで作った軽量なTUIコード検索ツール。ターミナルから離れずに対話的にコードベースを検索できる。',
    tags: ['Python', 'TUI', 'Developer Tools'],
    repo: 'https://github.com/ddd3h/ScopeFind',
    thumb: '/projects/scopefind.webp',
    category: 'software',
  },
  {
    name: 'tawhiri-downloader-jp',
    en: 'Downloads only the Japan region of NOAA GFS 0.25° data through the NOMADS Grib Filter, cutting bandwidth for balloon trajectory prediction workflows.',
    ja: 'NOMADSのGrib Filterを使い、NOAA GFS 0.25°データのうち日本領域だけを取得するダウンローダ。気球の軌道予測に必要な帯域を大幅に削減する。',
    tags: ['Python', 'Weather', 'Balloon'],
    repo: 'https://github.com/ddd3h/tawhiri-downloader-jp',
    category: 'software',
  },
  {
    name: 'PrivateMediaVault',
    en: 'A local-only photo and video manager for macOS, rewritten in Rust with egui. The library is encrypted, and there is no cloud account, telemetry, or playback history.',
    ja: 'macOS向けのローカル専用フォト・動画管理アプリ。Rust + eguiで書き直し、ライブラリは暗号化され、クラウドアカウント・テレメトリ・再生履歴を一切持たない。',
    tags: ['Rust', 'macOS', 'Encryption'],
    repo: 'https://github.com/ddd3h/PrivateMediaVault',
    thumb: '/projects/private-media-vault.webp',
    category: 'software',
  },
  {
    name: 'shared-webmail-app',
    en: 'Internal shared-mailbox operations system. One team account is split into threads with assignees, statuses, replies, AI-assisted drafts, and Mattermost notifications. Next.js, TypeScript, PostgreSQL, and Prisma.',
    ja: '社内向け共有メール運用システム。1つのアカウントを受信スレッドに分け、担当者・ステータス・返信を一元管理する。AI返信支援やMattermost連携も備える。Next.js + TypeScript + PostgreSQL。',
    tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'Web'],
    repo: 'https://github.com/ddd3h/shared-webmail-app',
    thumb: '/projects/shared-webmail-app.webp',
    category: 'software',
  },
  {
    name: 'GrandGUI',
    en: 'Local web app that renders UART telemetry in real time with map, chart, and status widgets. A config-driven packet format makes it easy to retarget between balloon payloads.',
    ja: 'UARTテレメトリをリアルタイムでブラウザ表示するローカルWebアプリ。地図・グラフ・ステータスウィジェットを備え、設定駆動のパケット定義で気球ペイロードごとに切り替えられる。',
    tags: ['Python', 'TypeScript', 'Telemetry', 'Balloon'],
    repo: 'https://github.com/ddd3h/GrandGUI',
    thumb: '/projects/grandgui.webp',
    category: 'software',
  },
  {
    name: 'AetherLink',
    en: 'A modern ground-station GUI for space telemetry visualization, built with Vite, React, TypeScript, Tailwind CSS, shadcn/ui, and Tauri.',
    ja: '宇宙テレメトリの可視化を目的とした次世代の地上局GUI。Vite + React + TypeScript + Tailwind CSS + shadcn/ui + Tauriで構築。',
    tags: ['TypeScript', 'React', 'Tauri', 'Telemetry'],
    repo: 'https://github.com/ddd3h/AetherLink',
    category: 'software',
  },
  {
    name: 'opencompute',
    en: 'A peer-to-peer distributed-compute framework in Rust. A server splits large jobs into tasks, and machines on the network compute and return the results.',
    ja: '複数のマシンのCPUをネットワークでつなぎ、大きな計算を分担するRust製P2P分散計算フレームワーク。サーバーがジョブをタスクに分割し、参加クライアントが計算結果を返す。',
    tags: ['Rust', 'Distributed Systems', 'P2P'],
    repo: 'https://github.com/ddd3h/opencompute',
    thumb: '/projects/opencompute.webp',
    category: 'software',
  },
  {
    name: 'iruinai',
    en: 'A simple web app for sharing who is in a room and when. Run the server on one machine in the LAN and everyone edits the same calendar from a browser.',
    ja: '部屋に誰がいつ居るかをみんなで共有するシンプルなWebアプリ。LAN内の1台でサーバーを起動すれば、全員がブラウザから同じカレンダーを編集できる。',
    tags: ['JavaScript', 'Web', 'LAN'],
    repo: 'https://github.com/ddd3h/iruinai',
    thumb: '/projects/iruinai.webp',
    category: 'software',
  },
  {
    name: 'osaka-restaurant',
    en: 'A static site for showing recommended Osaka restaurants on a map with tags. No backend: all data lives in one JSON file. Vite, React, TypeScript, and MapLibre GL JS.',
    ja: '紹介したい大阪のお店を地図とタグで見せる静的サイト。バックエンドなしで、データはJSON1枚。Vite + React + TypeScript + MapLibre GL JS。',
    tags: ['TypeScript', 'React', 'MapLibre', 'Static Site'],
    repo: 'https://github.com/ddd3h/osaka-restaurant',
    thumb: '/projects/osaka-restaurant.webp',
    links: [{ label: { en: 'Website', ja: 'サイト' }, url: 'https://www.ddd3h.com/osaka-restaurant/' }],
    category: 'software',
  },
  {
    name: 'Falling-position-simulator2026',
    en: 'High-altitude balloon landing prediction and probability simulator built on the CUSF/SondeHub Tawhiri API. Includes Monte Carlo landing ellipses, sensitivity charts, balloon sizing, and launch-condition optimization.',
    ja: 'CUSF/SondeHubのTawhiri APIをベースにした高高度気球の着地位置予測・確率分布シミュレーター。モンテカルロの着地楕円、感度分析、気球計算、発射条件最適化を備える。',
    tags: ['TypeScript', 'React', 'Monte Carlo', 'Balloon'],
    repo: 'https://github.com/ddd3h/Falling-position-simulator2026',
    category: 'software',
  },
  {
    name: 'ff-room',
    en: 'A CFD tool that visualizes room airflow in 3D when a fan is placed in it. Fan position, direction, and flow rate can be varied, with reproducibility in mind for research use.',
    ja: '部屋に扇風機を置いたときの気流を3Dで可視化するCFDツール。扇風機の位置・向き・風量を変えながら流れを比較でき、研究用途向けに再現性を重視している。',
    tags: ['C++', 'CFD', 'Visualization'],
    repo: 'https://github.com/ddd3h/ff-room',
    thumb: '/projects/ff-room.webp',
    category: 'software',
  },

  // ---------- Contribute ----------
  {
    name: 'python-docs-ja',
    en: 'Japanese translation of the official Python documentation. I contribute translation and review work to the Japanese edition published at docs.python.org/ja.',
    ja: 'Python公式ドキュメントの日本語訳プロジェクト。docs.python.org/ja で公開されている日本語版に向けて、翻訳・レビューに参加している。',
    tags: ['Python', 'Documentation', 'Translation'],
    repo: 'https://github.com/python/python-docs-ja',
    thumb: '/projects/python-docs-ja.webp',
    links: [{ label: { en: 'Japanese docs', ja: '日本語版ドキュメント' }, url: 'https://docs.python.org/ja/' }],
    category: 'contribute',
  },
  {
    name: 'typst-jp',
    en: 'Japanese edition of the official Typst documentation, maintained by the Typst Japanese Community. I contribute translation work to the Japanese site.',
    ja: 'Typst Japanese Communityが維持する、Typst公式ドキュメントの日本語版。日本語サイトの翻訳に参加している。',
    tags: ['Typst', 'Documentation', 'Translation'],
    repo: 'https://github.com/typst-jp/docs',
    thumb: '/projects/typst-jp.webp',
    links: [{ label: { en: 'Japanese docs', ja: '日本語版ドキュメント' }, url: 'https://typst-jp.github.io/docs/' }],
    category: 'contribute',
  },
  {
    name: 'TeXShop',
    en: 'Fork of the native macOS TeX editor and PDF previewer, tracked for local builds and the texshop.app site.',
    ja: 'macOSネイティブのTeXエディタ兼PDFプレビューアTeXShopのフォーク。ローカルビルドとtexshop.appサイト用に追跡している。',
    tags: ['macOS', 'TeX', 'Fork'],
    repo: 'https://github.com/ddd3h/TeXShop',
    thumb: '/projects/texshop.webp',
    links: [{ label: { en: 'Upstream site', ja: '上流サイト' }, url: 'https://texshop.app' }],
    category: 'contribute',
  },

  // ---------- Other ----------
  {
    name: 'kurawaku',
    en: 'Website for KURAWAKU (Kraftwerk Kyojima), a nagaya-style makerspace in Sumida, Tokyo, covering facility information, events, activity reports, and member features.',
    ja: '東京・墨田区京島の長屋型メイカースペース「くらわく（クラフトワーク京島）」の公式サイト。施設案内、イベント・活動報告、会員向け機能を掲載。',
    tags: ['Web', 'Community'],
    url: 'https://www.kurawaku.com',
    thumb: '/projects/kurawaku.webp',
    category: 'other',
  },
];
