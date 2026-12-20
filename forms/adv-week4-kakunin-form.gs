// アドバンス Week4 確認テストのフォーム（Part1 和文英訳8問）と回答シートを作る。
// Part2（瞬間英作文）と Part3（AI英会話）は録画・録音をSlackで提出するので、フォームには入れない。
// 使い方：script.google.com で新しいプロジェクトを作り、この中身を貼り付けて createAdvWeek4Form を実行する。
// 実行後、「実行ログ」にフォームのURL（生徒用）と回答シートのIDが出る。
// 回答シートのIDは、添削ツール（tensaku-tool.html）の WEEKS["アドバンス Week4"].part1SheetId に入れる。

const PART1 = [
  '昨日は仕事が多かったけれど、なんとか全部終えることができました。来年には、もっと早く仕事ができるようになるでしょう。',
  '毎朝練習したので、今は英語で自己紹介ができます。前は緊張して話せませんでした。',
  '先週末は夜更かしをしたので、とても疲れました。早く寝るべきだし、夜にコーヒーを飲むべきではありませんね。',
  '明日は大事な会議があるので、早めに家を出たほうがいいです。私は9時に資料を出すことになっています。',
  '一番の思い出は、去年友達と行った沖縄旅行です。来年もみんなで行くつもりで、今度は石垣島にも行くかもしれません。',
  '家族旅行では、朝6時に起きなければなりませんでした。でも休みの日だったので、仕事のメールを確認する必要はありませんでした。',
  'その美術館の中では、写真を撮ってはいけません。また行くなら、前もって予約しなければなりません。',
  '最近、新しいアプリで英語の勉強を始めました。あなたも試してみてもいいかもね。毎日長い時間やる必要はないよ。'
];


function createAdvWeek4Form() {
  const form = FormApp.create('アドバンス Week4 確認テスト｜Part1 和文英訳');
  form.setDescription(
    'アドバンス Week4 確認テストの Part1（和文英訳）の解答フォームです。テーマは「昨日・週末・思い出・家族旅行・最近学んだこと」です。\n' +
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
  const ss = SpreadsheetApp.create('アドバンス Week4 確認テスト｜Part1 和文英訳（回答）');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // フォームと回答シートはマイドライブに置いたままにする。
  // 生徒が見る教材フォルダ（リンクを知っている人は閲覧可）に入れると、全員の名前と回答が見えてしまうため

  Logger.log('生徒用フォームURL：' + form.getPublishedUrl());
  Logger.log('フォーム編集URL：' + form.getEditUrl());
  Logger.log('回答シートID：' + ss.getId());
}
