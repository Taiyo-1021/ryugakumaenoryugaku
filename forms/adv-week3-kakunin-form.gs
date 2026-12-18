// アドバンス Week3 確認テストのフォーム（Part1 和文英訳8問）と回答シートを作る。
// Part2（瞬間英作文）と Part3（AI英会話）は録画・録音をSlackで提出するので、フォームには入れない。
// 使い方：script.google.com で新しいプロジェクトを作り、この中身を貼り付けて createAdvWeek3Form を実行する。
// 実行後、「実行ログ」にフォームのURL（生徒用）と回答シートのIDが出る。
// 回答シートのIDは、添削ツール（tensaku-tool.html）の WEEKS["アドバンス Week3"].part1SheetId に入れる。

const PART1 = [
  '以前は英語の会議で話せませんでしたが、今はできます。最近は毎朝、英語のニュースを聞いています。',
  '先月、私は毎日日記を書き始めました。書いている間に、小さな一歩が大切だと気づきました。',
  '成長するためには、人から意見をもらう必要があります。まず上司に聞き、次に同僚に聞きました。',
  '将来、私は自分の会社を始めるかもしれません。でも来年は、まず資格を取るつもりです。',
  '今週の金曜日、私は昔の先生に会うことになっています。先生は私の成長に驚くと思います。',
  '疲れているなら、少し休んだほうがいいよ。散歩してみてもいいかもね。',
  '同僚が相談に来たとき、私はちょうど帰るところでした。明日のこの時間、私はその同僚の資料作りを手伝っているでしょう。',
  '以前は毎晩、寝る前にスマホを見ていましたが、やめました。健康のために、しっかり寝なければなりません。'
];


function createAdvWeek3Form() {
  const form = FormApp.create('アドバンス Week3 確認テスト｜Part1 和文英訳');
  form.setDescription(
    'アドバンス Week3 確認テストの Part1（和文英訳）の解答フォームです。テーマは「仕事・成長・将来・アドバイス・生活のバランス」です。\n' +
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
  const ss = SpreadsheetApp.create('アドバンス Week3 確認テスト｜Part1 和文英訳（回答）');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // フォームと回答シートはマイドライブに置いたままにする。
  // 生徒が見る教材フォルダ（リンクを知っている人は閲覧可）に入れると、全員の名前と回答が見えてしまうため

  Logger.log('生徒用フォームURL：' + form.getPublishedUrl());
  Logger.log('フォーム編集URL：' + form.getEditUrl());
  Logger.log('回答シートID：' + ss.getId());
}
