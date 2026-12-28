// アドバンス Week7 確認テストのフォーム（Part1 和文英訳8問）と回答シートを作る。
// Part2（瞬間英作文）と Part3（AI英会話）は録画・録音をSlackで提出するので、フォームには入れない。
// 使い方：script.google.com で新しいプロジェクトを作り、この中身を貼り付けて createAdvWeek7Form を実行する。
// 実行後、「実行ログ」にフォームのURL（生徒用）と回答シートのIDが出る。
// 回答シートのIDは、添削ツール（tensaku-tool.html）の WEEKS["アドバンス Week7"].part1SheetId に入れる。

const PART1 = [
  '私は英語の映画を字幕なしで見たことがあります。もっと深く文化を理解したいので、英語を勉強しています。',
  '英語はどこでも役に立つので、毎日練習しています。だから、英語の勉強を続けています。',
  '私は3年前にこの街に引っ越してきました。駅に近いので、生活しやすいです。',
  '私はその公園に何度も行ったことがあります。ひとつの理由は、景色がきれいなことです。',
  '私は彼女を10年間知っています。彼女のやさしさのおかげで、前向きになれました。',
  '私たちは中学で出会って以来、ずっと友達です。彼はいつも私の話を聞いてくれるので、尊敬しています。',
  '私は今週もう3回走りました。運動を始めてから、よく眠れるようになりました。',
  'それは私が今までにもらった中で一番うれしい言葉でした。だから、私も人を助けたいと思っています。'
];


function createAdvWeek7Form() {
  const form = FormApp.create('アドバンス Week7 確認テスト｜Part1 和文英訳');
  form.setDescription(
    'アドバンス Week7 確認テストの Part1（和文英訳）の解答フォームです。テーマは「英語を勉強する理由・自分の街・尊敬する友達・運動・人を助けること」です。\n' +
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
  const ss = SpreadsheetApp.create('アドバンス Week7 確認テスト｜Part1 和文英訳（回答）');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // フォームと回答シートはマイドライブに置いたままにする。
  // 生徒が見る教材フォルダ（リンクを知っている人は閲覧可）に入れると、全員の名前と回答が見えてしまうため

  Logger.log('生徒用フォームURL：' + form.getPublishedUrl());
  Logger.log('フォーム編集URL：' + form.getEditUrl());
  Logger.log('回答シートID：' + ss.getId());
}
