// アドバンス Week9 確認テストのフォーム（Part1 和文英訳8問）と回答シートを作る。
// Part2（瞬間英作文）と Part3（AI英会話）は録画・録音をSlackで提出するので、フォームには入れない。
// 使い方：script.google.com で新しいプロジェクトを作り、この中身を貼り付けて createAdvWeek9Form を実行する。
// 実行後、「実行ログ」にフォームのURL（生徒用）と回答シートのIDが出る。
// 回答シートのIDは、添削ツール（tensaku-tool.html）の WEEKS["アドバンス Week9"].part1SheetId に入れる。

const PART1 = [
  '初めての海外旅行で、私は空港で道に迷いました。次の旅行に行く前に、もっと英語を勉強するつもりです。',
  '私は駅で、知らない人に英語で話しかけられました。最初は、その人が話す速さに驚きました。',
  '私は新しい挑戦にわくわくしていましたが、結果にはがっかりしました。それでも、いい経験だったと今も思っています。',
  '来年の春までに、私は大学を卒業しているでしょう。卒業式では、笑顔でいつも私を励ましてくれた先生にお礼を言いたいです。',
  '私は昔、人前で話すのが苦手でした。子どものころは、よく一人で本を読んでいました。',
  '去年、私は毎日日記を書くことにしました。そして、なんとか1年間続けることができました。',
  '卒業式のスピーチはとても感動的でした。私は伝統的な踊りにも感動しました。',
  'その本を読み終えたら、あなたに貸します。宿題が終わっていたら、お祭りに行ってもいいですよ。'
];


function createAdvWeek9Form() {
  const form = FormApp.create('アドバンス Week9 確認テスト｜Part1 和文英訳');
  form.setDescription(
    'アドバンス Week9 確認テストの Part1（和文英訳）の解答フォームです。テーマは「これまでの経験」です。\n' +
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
  const ss = SpreadsheetApp.create('アドバンス Week9 確認テスト｜Part1 和文英訳（回答）');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // フォームと回答シートはマイドライブに置いたままにする。
  // 生徒が見る教材フォルダ（リンクを知っている人は閲覧可）に入れると、全員の名前と回答が見えてしまうため

  Logger.log('生徒用フォームURL：' + form.getPublishedUrl());
  Logger.log('フォーム編集URL：' + form.getEditUrl());
  Logger.log('回答シートID：' + ss.getId());
}
