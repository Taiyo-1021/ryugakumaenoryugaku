// アドバンス Week8 確認テストのフォーム（Part1 和文英訳8問）と回答シートを作る。
// Part2（瞬間英作文）と Part3（AI英会話）は録画・録音をSlackで提出するので、フォームには入れない。
// 使い方：script.google.com で新しいプロジェクトを作り、この中身を貼り付けて createAdvWeek8Form を実行する。
// 実行後、「実行ログ」にフォームのURL（生徒用）と回答シートのIDが出る。
// 回答シートのIDは、添削ツール（tensaku-tool.html）の WEEKS["アドバンス Week8"].part1SheetId に入れる。

const PART1 = [
  '私には、何度も私を助けてくれた友達がいます。彼は私が一番信頼している人です。',
  '私は、授業が楽しい先生を知っています。彼女は私が頼れる人です。',
  'ここは私がリラックスできる場所です。私はそこに何度も行ったことがあります。',
  '私は、初めてその公園に行った日を覚えています。そこは私の気持ちを落ち着かせてくれる場所です。',
  '私が毎日使っているものはスマホです。私はそれを5年間使っています。',
  '私は、彼がどうやってストレスに対処しているのかを学びました。それが、私が彼を尊敬している理由です。',
  'これは、夢を追いかける少年の話です。私はこの本を3回読んだことがあります。',
  'どこへ行っても、私はこの本を持っていきます。それ以来、私は新しいことに挑戦してきました。'
];


function createAdvWeek8Form() {
  const form = FormApp.create('アドバンス Week8 確認テスト｜Part1 和文英訳');
  form.setDescription(
    'アドバンス Week8 確認テストの Part1（和文英訳）の解答フォームです。テーマは「影響を受けた人・好きな場所・毎日使う物・助けてくれる友達・人生を変えた本」です。\n' +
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
  const ss = SpreadsheetApp.create('アドバンス Week8 確認テスト｜Part1 和文英訳（回答）');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // フォームと回答シートはマイドライブに置いたままにする。
  // 生徒が見る教材フォルダ（リンクを知っている人は閲覧可）に入れると、全員の名前と回答が見えてしまうため

  Logger.log('生徒用フォームURL：' + form.getPublishedUrl());
  Logger.log('フォーム編集URL：' + form.getEditUrl());
  Logger.log('回答シートID：' + ss.getId());
}
