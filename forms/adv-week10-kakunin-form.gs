// アドバンス Week10 確認テストのフォーム（Part1 和文英訳8問）と回答シートを作る。
// Part2（瞬間英作文）と Part3（AI英会話）は録画・録音をSlackで提出するので、フォームには入れない。
// 使い方：script.google.com で新しいプロジェクトを作り、この中身を貼り付けて createAdvWeek10Form を実行する。
// 実行後、「実行ログ」にフォームのURL（生徒用）と回答シートのIDが出る。
// 回答シートのIDは、添削ツール（tensaku-tool.html）の WEEKS["アドバンス Week10"].part1SheetId に入れる。

const PART1 = [
  'スマホを使えば使うほど、本を読む時間が減ると思います。それに、小さい子どもはSNSを安全に使うには幼すぎます。',
  'オンライン授業は、忙しい人には便利かもしれません。でも、学校はもっと対面の授業を増やすべきだと思います。',
  'あなたがふだんどうやって英語を勉強しているか、教えてもらえますか。上達するには、毎日練習し続けなければならないと思います。',
  '子どもにスマホが必要かどうか、私にはわかりません。でも、持たせるなら、親は使う時間を決めたほうがいいです。',
  '生徒は授業中にスマホを使ってはいけないことになっています。どうせ使えないなら、家に置いてきたほうがいいくらいです。',
  '人は1日にどれくらいSNSを使っていると思いますか。返信はすぐにしなくてもいいけど、パスワードは絶対に人に教えてはいけません。',
  'AIは私たちの働き方を大きく変えるでしょう。私なら、AIは危険なものではなく便利な道具だと言います。',
  'このレポートは、だれかがAIを使って書いたのかもしれません。今のAIは、自然な英語を書けるほど賢いです。'
];


function createAdvWeek10Form() {
  const form = FormApp.create('アドバンス Week10 確認テスト｜Part1 和文英訳');
  form.setDescription(
    'アドバンス Week10 確認テストの Part1（和文英訳）の解答フォームです。テーマは「身近な社会の話題」です。\n' +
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
  const ss = SpreadsheetApp.create('アドバンス Week10 確認テスト｜Part1 和文英訳（回答）');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // フォームと回答シートはマイドライブに置いたままにする。
  // 生徒が見る教材フォルダ（リンクを知っている人は閲覧可）に入れると、全員の名前と回答が見えてしまうため

  Logger.log('生徒用フォームURL：' + form.getPublishedUrl());
  Logger.log('フォーム編集URL：' + form.getEditUrl());
  Logger.log('回答シートID：' + ss.getId());
}
