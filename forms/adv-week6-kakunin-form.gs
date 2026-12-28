// アドバンス Week6 確認テストのフォーム（Part1 和文英訳8問）と回答シートを作る。
// Part2（瞬間英作文）と Part3（AI英会話）は録画・録音をSlackで提出するので、フォームには入れない。
// 使い方：script.google.com で新しいプロジェクトを作り、この中身を貼り付けて createAdvWeek6Form を実行する。
// 実行後、「実行ログ」にフォームのURL（生徒用）と回答シートのIDが出る。
// 回答シートのIDは、添削ツール（tensaku-tool.html）の WEEKS["アドバンス Week6"].part1SheetId に入れる。

const PART1 = [
  'もし今週末に時間があれば、新しいカフェに行きます。もし疲れていたら、家で映画を見るつもりです。',
  'もっと自由な時間があったら、ギターを習うのに。毎日練習できるかもしれません。',
  'もし私がお金持ちなら、両親に家を買うのに。もし今年ボーナスをもらったら、両親を旅行に連れて行きます。',
  'もしどこでも旅行できるなら、カナダに行きます。そこで大自然の中を歩くかもしれません。',
  'もし未来の自分に会ったら、仕事について聞くでしょう。きっと緊張すると思います。',
  'その状況なら、私はアドバイスを求めるでしょう。もし彼がアドバイスをくれたら、それに従います。',
  '雨が降ると、電車はいつも混みます。だから、もし明日雨が降ったら、早めに家を出ます。',
  'もし明日天気が悪ければ、買い物の予定をキャンセルするつもりです。もし晴れていたら、海に行くのに。'
];


function createAdvWeek6Form() {
  const form = FormApp.create('アドバンス Week6 確認テスト｜Part1 和文英訳');
  form.setDescription(
    'アドバンス Week6 確認テストの Part1（和文英訳）の解答フォームです。テーマは「自由時間・お金持ちだったら・どこでも旅行できたら・未来の自分・明日の天気」です。\n' +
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
  const ss = SpreadsheetApp.create('アドバンス Week6 確認テスト｜Part1 和文英訳（回答）');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // フォームと回答シートはマイドライブに置いたままにする。
  // 生徒が見る教材フォルダ（リンクを知っている人は閲覧可）に入れると、全員の名前と回答が見えてしまうため

  Logger.log('生徒用フォームURL：' + form.getPublishedUrl());
  Logger.log('フォーム編集URL：' + form.getEditUrl());
  Logger.log('回答シートID：' + ss.getId());
}
