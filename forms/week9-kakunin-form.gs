// Week9 確認テストのフォーム（Part1 和文英訳24問）と回答シートを作る。
// Part3② はリピート（録画をSlackで提出）になったので、フォームには入れない。
// 使い方：script.google.com で新しいプロジェクトを作り、この中身を貼り付けて createWeek9Form を実行する。
// 実行後、「実行ログ」にフォームのURL（生徒用）と回答シートのIDが出る。

const PART1 = [
  '私は今でもその旅行をはっきり覚えています。',
  '私たちの電車は午前9時に出発します。',
  '駅に着いたら、あなたに電話します。',
  'あなたが戻ってくるまで、私はここで待ちます。',
  '私は空港の近くで道に迷ってしまいました。',
  '私はクラスメートに笑われました。',
  '私はチームメートに応援されました。',
  '私はその知らせに驚きました。',
  '私は日本の歴史に興味があります。',
  '私たちは新しい部屋に満足しています。',
  '私は明日までにはレポートを終えているでしょう。',
  '来年で、私はここに5年住んでいることになります。',
  'あなたが帰ってくる頃には、私は夕食を作り終えているでしょう。',
  'あなたは来週までにその本を読み終えているでしょうか？',
  '私は、笑顔がすてきな先生を知っています。',
  '私は昔、内気でした。',
  '私は昔、授業中に緊張していました。',
  '私は授業中、よく静かにしていました。',
  '私は毎朝30分早く起きることにしました。',
  '私はなんとかその仕事を終えました。',
  'その映画はとてもわくわくするものでした。',
  '私はそのスピーチに感動しました。',
  'そのイベントは面白くて、私は刺激を受けました。',
  '宿題を終えたら、あなたに電話します。'
];


function createWeek9Form() {
  const form = FormApp.create('Week9 確認テスト｜Part1 和文英訳');
  form.setDescription(
    'Week9 確認テストの Part1（和文英訳）の解答フォームです。\n' +
    'わからない問題も調べずに、自分の知識の範囲内で英文を組み立てましょう。');
  form.setCollectEmail(false);
  form.setShowLinkToRespondAgain(false);

  form.addTextItem()
    .setTitle('お名前（漢字・フルネーム）')
    .setHelpText('毎週同じ書き方で入力してください（例：山田花子）。')
    .setRequired(true);

  form.addPageBreakItem()
    .setTitle('PART1｜文法チェック（和文英訳）')
    .setHelpText('次の日本語を英語にしてください。1問ずつ、思いついた表現で大丈夫です。わからない場合も、書けるところまで書いてください。');
  PART1.forEach(function (jp, i) {
    form.addTextItem().setTitle('Q' + (i + 1) + '. ' + jp);
  });

  // 回答シート（名前に「確認テスト」を含むことが、添削ツールで読み込む条件）
  const ss = SpreadsheetApp.create('Week9 確認テスト｜Part1 和文英訳（回答）');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // フォームと回答シートはマイドライブに置いたままにする。
  // 生徒が見る教材フォルダ（リンクを知っている人は閲覧可）に入れると、全員の名前と回答が見えてしまうため

  Logger.log('生徒用フォームURL：' + form.getPublishedUrl());
  Logger.log('フォーム編集URL：' + form.getEditUrl());
  Logger.log('回答シートID：' + ss.getId());
}
