// アドバンス Week11 確認テストのフォーム（Part1 和文英訳8問）と回答シートを作る。
// Part2（瞬間英作文）と Part3（AI英会話）は録画・録音をSlackで提出するので、フォームには入れない。
// 使い方：script.google.com で新しいプロジェクトを作り、この中身を貼り付けて createAdvWeek11Form を実行する。
// 実行後、「実行ログ」にフォームのURL（生徒用）と回答シートのIDが出る。
// 回答シートのIDは、添削ツール（tensaku-tool.html）の WEEKS["アドバンス Week11"].part1SheetId に入れる。

const PART1 = [
  '留学できたらいいのにと思います。でも、何を準備すればいいのかわかりません。',
  '生徒はアルバイトをしてもいいけど、成績は保たなければなりません。このバイトがなければ、私はスマホ代を払えないでしょう。',
  'アルバイトは時間を決めてやるべきです。そうしないと、勉強する時間がなくなります。もっと自由な時間があればなあ。',
  '制服は私服ほど快適ではありません。それに、制服はTシャツの3倍の値段がします。',
  '田舎の生活は都会の生活と同じくらい楽しいです。田舎では、まるで時間がゆっくり流れているように感じます。',
  '東京は日本の他のどの都市よりもにぎやかです。問題は、あなたがそこに住みたいかどうかです。',
  '私は3年間ずっとテニスを練習しています。もっと早く始めていればよかったです。',
  'スポーツがすべての生徒に必要かどうかはわかりません。でも、スポーツがなかったら、私はこんなに友達を作れなかったでしょう。'
];


function createAdvWeek11Form() {
  const form = FormApp.create('アドバンス Week11 確認テスト｜Part1 和文英訳');
  form.setDescription(
    'アドバンス Week11 確認テストの Part1（和文英訳）の解答フォームです。テーマは「学校や暮らしの選択」です。\n' +
    'これまでに習った文法を使って、日本語の意味がすべて伝わるように英語にしましょう。わからない問題も調べずに、自分の知識の範囲内で英文を組み立てましょう。');
  form.setCollectEmail(false);
  form.setShowLinkToRespondAgain(false);

  form.addTextItem()
    .setTitle('お名前（漢字・フルネーム）')
    .setHelpText('毎週同じ書き方で入力してください（例：山田花子）。')
    .setRequired(true);

  form.addPageBreakItem()
    .setTitle('PART1｜文法チェック（和文英訳）')
    .setHelpText('次の日本語を英語にしてください。1問が長めなので、文ごとに区切らず、1つの欄にまとめて書いてください。わからない場合も、書けるところまで書いてください。');
  PART1.forEach(function (jp, i) {
    form.addParagraphTextItem().setTitle('Q' + (i + 1) + '. ' + jp);
  });

  // 回答シート（名前に「確認テスト」を含むことが、添削ツールで読み込む条件）
  const ss = SpreadsheetApp.create('アドバンス Week11 確認テスト｜Part1 和文英訳（回答）');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // フォームと回答シートはマイドライブに置いたままにする。
  // 生徒が見る教材フォルダ（リンクを知っている人は閲覧可）に入れると、全員の名前と回答が見えてしまうため

  Logger.log('生徒用フォームURL：' + form.getPublishedUrl());
  Logger.log('フォーム編集URL：' + form.getEditUrl());
  Logger.log('回答シートID：' + ss.getId());
}
