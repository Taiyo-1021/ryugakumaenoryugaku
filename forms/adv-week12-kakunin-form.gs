// アドバンス Week12 確認テストのフォーム（Part1 和文英訳8問）と回答シートを作る。
// Part2（瞬間英作文）と Part3（AI英会話）は録画・録音をSlackで提出するので、フォームには入れない。
// 使い方：script.google.com で新しいプロジェクトを作り、この中身を貼り付けて createAdvWeek12Form を実行する。
// 実行後、「実行ログ」にフォームのURL（生徒用）と回答シートのIDが出る。
// 回答シートのIDは、添削ツール（tensaku-tool.html）の WEEKS["アドバンス Week12"].part1SheetId に入れる。

const PART1 = [
  '視野を広げるために、必ずしも留学しなくてもいいです。でも、海外で暮らすと考え方が変わるかもしれません。',
  '留学するなら、出発前にお金の計画を立てておいたほうがいいです。海外では、新しい環境に慣れなければなりません。',
  '学習アプリは、本ほど役に立つとは限りません。スマホを使う時間が長いほど、子どもは本を読まなくなります。',
  '夜遅くのスマホは、親が思うより有害です。でも、スマホは最も便利な学習ツールの一つにもなりえます。',
  '生徒の気持ちを理解できる先生が必要です。生徒が本当に必要としているのは、励ましです。',
  'AIがうまく使われている学校では、先生が生徒と話す時間が増えます。私たちは、技術の大きな進歩を見てきました。',
  '不平等は、長い間ずっと存在しています。私たちは、まだその問題を解決していません。',
  '英語の勉強を続ければ、将来もっと選択肢が増えるでしょう。もし海外で働いたら、視野が広がるだろうに。'
];


function createAdvWeek12Form() {
  const form = FormApp.create('アドバンス Week12 確認テスト｜Part1 和文英訳');
  form.setDescription(
    'アドバンス Week12 確認テストの Part1（和文英訳）の解答フォームです。テーマは「学びと社会、将来」です。\n' +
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
  const ss = SpreadsheetApp.create('アドバンス Week12 確認テスト｜Part1 和文英訳（回答）');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  // フォームと回答シートはマイドライブに置いたままにする。
  // 生徒が見る教材フォルダ（リンクを知っている人は閲覧可）に入れると、全員の名前と回答が見えてしまうため

  Logger.log('生徒用フォームURL：' + form.getPublishedUrl());
  Logger.log('フォーム編集URL：' + form.getEditUrl());
  Logger.log('回答シートID：' + ss.getId());
}
