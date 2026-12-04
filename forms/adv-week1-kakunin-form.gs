// アドバンス Week1 確認テストのフォーム（Part1 和文英訳8問）と回答シートを作る。
// Part2（瞬間英作文）と Part3（AI英会話）は録画・録音をSlackで提出するので、フォームには入れない。
// 使い方：script.google.com で新しいプロジェクトを作り、この中身を貼り付けて createAdvWeek1Form を実行する。
// 実行後、「実行ログ」にフォームのURL（生徒用）と回答シートのIDが出る。
// 回答シートのIDは、添削ツール（tensaku-tool.html）の WEEKS["アドバンス Week1"].part1SheetId に入れる。

const PART1 = [
  '私は仕事のあと、たいてい疲れています。でも、音楽を聴くと気分が落ち着きます。',
  '昨日は疲れていたので家にいましたが、今日は友達に会います。明日はたぶん家でゆっくりします。',
  '以前より通勤時間が短いので、家族と過ごす時間が増えました。',
  '日曜日に雨が降ったら、出かける代わりに家で映画を見るつもりです。',
  '私はこの町に5年間住んでいます。いちばん好きな場所は、毎朝散歩する川沿いの道です。',
  '以前はよく夜ふかしをしていましたが、今は早く寝るようにしています。健康のために、もっと野菜を食べるべきだと思っています。',
  '私には、毎週末いっしょにテニスをする友達がいます。彼は、私にもっと練習してほしいと思っています。',
  'もしもっと時間があれば、毎日料理をするのに。でも、料理教室には一度も行ったことがありません。'
];


function createAdvWeek1Form() {
  const form = FormApp.create('アドバンス Week1 確認テスト｜Part1 和文英訳');
  form.setDescription(
    'アドバンス Week1 確認テストの Part1（和文英訳）の解答フォームです。テーマは「マイライフスタイル」です。\n' +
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
  const ss = SpreadsheetApp.create('アドバンス Week1 確認テスト｜Part1 和文英訳（回答）');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // フォームと回答シートはマイドライブに置いたままにする。
  // 生徒が見る教材フォルダ（リンクを知っている人は閲覧可）に入れると、全員の名前と回答が見えてしまうため

  Logger.log('生徒用フォームURL：' + form.getPublishedUrl());
  Logger.log('フォーム編集URL：' + form.getEditUrl());
  Logger.log('回答シートID：' + ss.getId());
}
