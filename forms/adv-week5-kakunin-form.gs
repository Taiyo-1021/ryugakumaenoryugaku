// アドバンス Week5 確認テストのフォーム（Part1 和文英訳8問）と回答シートを作る。
// Part2（瞬間英作文）と Part3（AI英会話）は録画・録音をSlackで提出するので、フォームには入れない。
// 使い方：script.google.com で新しいプロジェクトを作り、この中身を貼り付けて createAdvWeek5Form を実行する。
// 実行後、「実行ログ」にフォームのURL（生徒用）と回答シートのIDが出る。
// 回答シートのIDは、添削ツール（tensaku-tool.html）の WEEKS["アドバンス Week5"].part1SheetId に入れる。

const PART1 = [
  '私の地元は東京よりずっと静かです。それに、東京より緑が多いです。',
  '電車は地元のバスより便利です。でも、地元の生活は東京の生活より少しのんびりしています。',
  '私の親友は私より社交的です。そして、彼は私より早く物事を決めます。',
  '私は彼より計画を立てるのが得意ですが、人前で話すのは彼より苦手です。',
  '今は高校のときより宿題が少ないです。でも、大学の授業は思っていたより難しいです。',
  'あれは私の人生で一番幸せな日でした。今まで見た中で一番きれいな花火を見ました。',
  '卒業式の日は、私の一番大切な思い出のひとつです。その日は、他のどの日よりも特別でした。',
  '以前はよく間違いを怖がっていました。今は前より自信を持って話せるようになりました。これからも毎日練習を続けます。'
];


function createAdvWeek5Form() {
  const form = FormApp.create('アドバンス Week5 確認テスト｜Part1 和文英訳');
  form.setDescription(
    'アドバンス Week5 確認テストの Part1（和文英訳）の解答フォームです。テーマは「地元・友達・学校生活・最高の日・自分の成長」です。\n' +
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
  const ss = SpreadsheetApp.create('アドバンス Week5 確認テスト｜Part1 和文英訳（回答）');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // フォームと回答シートはマイドライブに置いたままにする。
  // 生徒が見る教材フォルダ（リンクを知っている人は閲覧可）に入れると、全員の名前と回答が見えてしまうため

  Logger.log('生徒用フォームURL：' + form.getPublishedUrl());
  Logger.log('フォーム編集URL：' + form.getEditUrl());
  Logger.log('回答シートID：' + ss.getId());
}
