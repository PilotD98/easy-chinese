/* Japanese interface strings. Keys mirror en.js; any missing key falls back to English.
   {n} etc. are parameters (same names as en.js); Japanese has no plural markers. */
export default {
  app_name: 'Easy Chinese',
  nav_home: 'ホーム', nav_today: '今日', nav_learn: '学ぶ', nav_review: '復習', nav_speak: '話す', nav_read: '読む', nav_progress: '進捗', nav_settings: '設定',
  skip_to_content: '本文へ', offline: 'オフライン', quick_lookup: 'クイック検索', quick_lookup_label: 'クイック検索（スラッシュキー）', brand_home: 'Easy Chinese ホーム',
  update_ready: 'Easy Chinese の新しいバージョンが利用できます。', reload: '再読み込み',

  /* generic */
  back: '戻る', continue: '続ける', begin: '始める', start: '開始', open: '開く', close: '閉じる', cancel: 'キャンセル', confirm: '確認', save: '保存', done: '完了', next: '次へ', skip: 'スキップ', exit: '終了', yes: 'はい', no: 'いいえ', check: 'チェック', reset: 'リセット', undo: '元に戻す', clear: '消去', guide: 'ガイド', test: 'テスト', import: 'インポート', again: 'もう一度', try_again: 'もう一度やってみる', take_again: 'もう一度受ける', listen: '聞く', slow: 'ゆっくり', natural: '自然な速さ', stop: '停止', record: '録音', dismiss: '閉じる', details: '詳細', practice: '練習', practise_out_loud: '声に出して練習', not_now: '今はしない', revisit: '見直す', locked: 'ロック中', passed: '合格', complete: '完了', not_yet: 'まだ', not_this_time: '今回は不合格', ready: '準備完了', missing: '不足', extra: '余分', online: 'オンライン', active: '使用中', switch: '切り替え', name: '名前', item: '項目', word: '単語', pinyin: 'ピンイン', radical: '部首', tones: '声調', characters: '漢字', examples: '例', questions: '問題', results: '結果', answers: '解答', pieces: 'ピース', pass: '合格', fail: '不合格', incomplete: '未完了', readings: '読み物', listening_drills: 'リスニング練習', reviews: '復習', backup: 'バックアップ', exam: '試験', lesson: 'レッスン', unit: 'ユニット', placement: 'レベル判定', about: 'このアプリについて', mock_exam: '模擬試験', not_found: '見つかりません', realworld: '実践中国語',
  fmt_min: '{n}分', fmt_h: '{h}時間', fmt_h_min: '{h}時間{m}分', about_n_min: '約{n}分', n_minutes: '{n}分', n_questions: '{n}問', n_items: '{n}項目', n_lines: '{n}行', n_results: '{n}件', n_missed: '{n}問ミス', n_of_total_correct: '{total}問中{n}問正解', version_x: 'バージョン {v}', unit_n: 'ユニット{n}', unit_n_of: 'ユニット{n} / {total}', group_n_of: 'グループ{n} / {total}', next_colon: '次：{x}', back_to_x: '{x}に戻る', section_x: 'セクション {x}', saved_x: '{x}を保存しました', listen_to: '{x}を聞く', heard_x: '{x}と聞こえました', look_up_x: '{x}：調べる', six_min: '6分',

  /* home */
  greet_night: 'おやすみなさい', greet_morning: 'おはようございます', greet_afternoon: 'こんにちは', greet_evening: 'こんばんは', greet_name: '{greet}、{name}さん。',
  todays_plan: '今日の予定', streak_note: '一日休んでも、何も失われません。', streak_days: '{n}日連続', no_streak: '連続記録はまだありません',
  reviews_due: '復習の予定', new_items_left: '残りの新規項目', studied_today: '今日の学習', start_reviews: '復習を始める', start_reviews_n: '復習を始める（{n}）', continue_learning: '学習を続ける', nothing_due: '今、復習が必要な項目はありません。',
  goal_eased: '最近の正答率が{acc}%なので、今日の新規項目の目標を{n}に減らしました。復習を優先しましょう。', goal_normal: '1日の目標は新規{n}項目と、期限の来た復習すべてです。設定で変更できます。', capped_note: 'あと{n}件の復習は明日に持ち越されます（1日の上限）。',
  already_know_some: 'すでに中国語を少し知っていますか？', placement_blurb: '短いレベル判定を受けると、ピンインやHSKのレベル全体をスキップできます。任意です。既定ではゼロから始めます。', take_placement: 'レベル判定を受ける',
  get_set_up: '準備をする', install_blurb: 'Easy Chinese をインストールすると、全画面でオフライン学習ができます。', install: 'インストール', install_app: 'アプリをインストール', installed_toast: 'インストールしました。ホーム画面またはアプリ一覧から開けます。', install_ios: 'iPhone / iPad にインストール：Safari の共有ボタンをタップし、「ホーム画面に追加」を選びます。', install_menu: 'ブラウザのメニューからアプリをインストールすると（「アプリをインストール」または「ホーム画面に追加」）、全画面でオフライン学習ができます。', installed_as_app: 'この端末にアプリとしてインストール済みです。',
  setup_language: '表示言語（English または 日本語）、文字サイズ、中国語フォントを選びます。', setup_voice: 'この端末で中国語を読み上げられるか確認します。レッスンでは音声を使います。', setup_backup: '学習記録はこの端末に保存されます。いつでも JSON ファイルとしてバックアップできます。',

  /* learn path */
  learning_path: '学習パス', learning_path_lede: 'ゼロから上級の読解・会話まで、HSK 1 → 6 を基準に進みます。前の段階に合格すると次の段階が開きます。', index_failed_long: 'コンテンツの索引を読み込めませんでした。オフラインの場合は、一度接続してキャッシュしてください。', index_failed: 'コンテンツの索引を読み込めませんでした。',
  not_in_build: 'このバージョンには未収録', lock_prev_stage: '前の段階に合格すると開きます', lock_prev_group: '前のグループに合格すると開きます', lock_prev_unit: '前のユニットに合格すると開きます', lock_prev_level: '前のレベルの全ユニットに合格すると、この段階が開きます。',
  groups_passed_of: '{total}グループ中{n}グループ合格', groups_passed: '合格したグループ', units_passed_of: '{total}ユニット中{n}ユニット合格', units_passed: '合格したユニット', exam_pct: '試験 {pct}%', target_chars: '約{n}字', target_words: '約{n}語', target_grammar: '約{n}の文法項目',
  stage_pinyin_short: 'ピンイン', next_orientation: '「中国語のしくみ」から始める', next_orientation_sub: '6分の理論、それから発音へ', next_pinyin_exam: 'ピンイン試験を受ける', next_pinyin_exam_sub: 'HSK 1 が開きます', level_complete_keep: '{level} 完了：復習を続けましょう', level_unlocks_when: '{prev} の全ユニットに合格すると {next} が開きます', unlock_hsk1_hint: 'ピンイン試験に合格すると HSK 1 が開きます。', next_level_later: '次のレベルは今後のリリースで追加されます',

  /* orientation */
  orientation_title: '中国語のしくみ', orientation_lede: 'ステージ0 · 約{min}分 · 一度読めば十分です。いつでも戻って来られます。', orientation_done: 'すでに読み終えています。', orientation_end: '今必要な理論はこれだけです。あとは実際にやりながら身につけます。', start_pinyin: 'ピンインと声調を始める', mark_as_read: '読了にする', orientation_card_blurb: '漢字、ピンイン、声調、量詞、そしてHSKの各レベルの意味。最初の発音の前に6分だけ。', read_first: 'まず読む',
  role_subject: '主語', role_verb: '動詞', role_object: '目的語', role_particle: '助詞', role_measure: '量詞', role_tone1: '第一声', role_tone2: '第二声', role_tone3: '第三声', role_tone4: '第四声', role_tone0: '軽声',

  /* pinyin stage + lesson */
  sounds_learned_of: '{total}音中{n}音を学習済み', sounds_and_words: '{s}音・{w}語', pinyin_exam: 'ピンイン試験', passed_pct: '{pct}%で合格', pinyin_exam_blurb: 'すべての音と単語から{n}問。{pct}%以上で合格し、HSK 1 が開きます。', unlocks_after_groups: '{n}グループすべてに合格すると開きます。', take_exam: '試験を受ける',
  lesson_not_found: 'レッスンが見つかりません', lesson_progress: 'レッスンの進み具合', in_this_group: 'このグループの内容', group_intro_blurb: '各音ごとに、聞ける見本の漢字、発音のコツ、覚え方を紹介します。次に、学んだ音だけでできた実際の単語を{n}語、最後に短いクイズがあります。', how_to_say: '発音のコツ：', remember: '覚え方：', words_you_can_say: 'もう言える実際の単語', words_card_blurb: 'どの単語も学んだ音だけでできています。スピーカーをタップする前に声に出して言い、声調に耳を澄ませましょう。', start_quiz: 'クイズを始める', group_check: '{g} チェック', added_to_reviews: '{n}項目を復習に追加しました。', to_look_at_again: '見直す項目', missed_colon: 'ミス：', group_passed_blurb: '{s}音と{w}語すべてが間隔反復の復習キューに入りました。約10分後に最初の復習が来て、その後は間隔が延びていきます。', need_pct_to_pass: '合格には{pct}%が必要です。ミスした項目を見直して、もう一度挑戦しましょう。何も失われません。', review_the_sounds: '音を見直す', retry_quiz: 'クイズをやり直す', back_to_list: '一覧に戻る',
  exam_lede: '{n}問 · 合格ライン {pct}% · HSK 1 が開きます', pinyin_exam_intro: 'すべてのグループからの、リスニング、声調、ピンイン入力、意味の問題です。制限時間はなく、何度でも受け直せます。', passed_on: '{date}に{pct}%で合格しました。', pass_all_groups_first: 'まず{n}グループすべてに合格してください。', items_missed: '項目をミス', hsk1_unlocked: 'HSK 1 が開きました。', pinyin_exam_passed_blurb: 'HSK 1 が開きました。これからは復習がすべての音を忘れないようにしてくれます。', exam_failed_blurb: '{pct}%が必要です。ミスした項目を見直し、毎日の復習を続けて、また挑戦してください。',

  /* hsk stage + unit */
  chars_of: '{total}字中{n}字', words_of: '{total}語中{n}語', known_lc: '既知', grammar_points_n: '{n}の文法項目', hsk_stage_blurb: '各ユニットでは、数個の漢字、それを使う単語、2〜3の文法項目を学び、数ユニットごとに既習の内容だけで書かれた読み物があります。', unit_counts: '漢字{c} · 単語{w} · 文法{g}', reading_lc: '読解', listening_lc: 'リスニング', mock_hsk: '模擬 {level}', last_score: '前回：{total} / {max}', mock_blurb: '本番と同じ形式の時間制セクション：リスニング、読解、HSK 3 からは書写。いつでも受けられますが、ユニットの半分を終えた頃が最も役立ちます。', take_mock: '模擬試験を受ける', read_and_listen: '読む・聞く', read_unlock_blurb: '読み物とリスニング練習は、対応するユニットに合格すると開きます。', open_reading_library: '読み物ライブラリを開く',
  unit_not_found: 'ユニットが見つかりません', unit_progress: 'ユニットの進み具合', in_this_unit: 'このユニットの内容', unit_intro_blurb: '{w}語（これらの漢字で書く単語）、続いて{g}の文法項目：{titles}。', unit_intro_reading: '最後に短い読み物でユニットを締めくくります。', pinyin_fade_note: '単語を覚えるまで、各漢字の上にピンインが表示されます。4回連続で正解すると消え、タップすると再表示されます。', vocab_range: '語彙 {a}〜{b} / {total}', vocab_card_blurb: '各単語を声に出して読み、スピーカーをタップして比べましょう。声調に注意。', strokes_n: '{n}画', traditional_colon: '繁体字：', replay_strokes: '筆順をもう一度', origin: '成り立ち：', words_with: 'この字を使う単語', trace_it: 'なぞる', common_mistakes: 'よくある間違い', try_it: 'やってみる', reading_colon: '読み物：', reading_card_blurb: '既習の単語と文法だけで書かれています。単語をタップするとピンインと意味が表示されます。', open_passage: '読み物を開く', come_back_for_quiz: 'ここに戻ってクイズでユニットを終えましょう。', go_to_quiz: 'クイズへ', unit_check: 'ユニット{n} チェック', unit_passed_blurb: 'このユニットの内容すべてが復習キューに入りました（{n}項目。既知にした{k}項目は軽めに復習します）。', review_the_cards: 'カードを見直す', next_unit_n: '次：ユニット{n}', back_to_level: 'レベルに戻る', unit_list: 'ユニット一覧',
  pos_n: '名詞', pos_v: '動詞', pos_a: '形容詞', pos_d: '副詞', pos_r: '代詞', pos_m: '数詞', pos_q: '量詞', pos_p: '介詞', pos_c: '接続詞', pos_u: '助詞', pos_t: '時間詞', pos_f: '方位詞', pos_vn: '動詞 / 名詞', pos_an: '形容詞 / 名詞', pos_ad: '形容詞 / 副詞', pos_e: '感嘆詞', pos_y: '語気助詞', pos_nr: '人名', pos_ns: '地名', pos_s: '場所', pos_l: 'フレーズ', pos_b: '区別詞', pos_g: '語素', pos_z: '状態詞', pos_o: '擬声語', pos_k: '接尾辞',

  /* known marks */
  already_know: 'もう知っている', known_undo: '既知 · 取り消す', known_badge: '既知', known_marked: '既知にしました。レッスンではスキップされ、軽めに復習します。', known_removed: '既知マークを外しました。', already_know_some_q: 'すでに知っているものはありますか？（{n}項目を既知に）', known_explain: 'すでに知っているものにマークをつけましょう。既知の項目はこのレッスンでスキップされ、ユニットのクイズから除かれ、新規項目ではなく長い間隔で復習に入ります。マークはいつでも取り消せます。', mark_all_known: 'すべて既知にする', mark_all_known_q: 'このユニットのすべてを既知にしますか？', mark_all_known_body: '{c}字と{w}語すべてがスキップされ、軽めに復習されます。文法項目は通常どおり学びます。項目ごと、または設定 → 学習プランで取り消せます。', n_marked_known: '{n}項目を既知にしました。', marked_known: '既知', known_marks: '既知マーク', known_count_hint: '現在{n}項目が既知になっています。', reset_known: '既知マークをリセット', reset_known_q: 'すべての既知マークをリセットしますか？', reset_known_body: '{n}項目が通常どおり学ぶ状態に戻ります。マークしただけで学習していない項目は復習から外れ、学習済みの項目は履歴を保ちます。', reset_known_done: '{n}件の既知マークをリセットしました。', known_stat_note: '既知：すでに知っているとアプリに伝えた項目。軽めに復習され、ここで学んだものとは別に数えられます。',

  /* review */
  review_lede: '学んだものはすべて間隔反復のキューに入ります。復習は1日の上限内で分散されるので、未消化が積み上がることはありません。', focused_items: '重点項目', due_now: '今すぐ復習', items_in_queue: 'キュー内の項目', capped_review_note: 'あと{n}件が期限ですが、明日に持ち越されます（1日の上限）。今日やりたい場合は設定で上限を上げてください。', practice_these: 'これらを練習', all_reviews: 'すべての復習', nothing_to_review_yet: 'まだ復習する項目はありません。レッスンで学ぶと、このキューに入ります。', go_to_path: '学習パスへ', mastery_stages: '習得段階', nothing_due_now: '今は復習の予定がありません。その間に新しいグループを学びましょう。', next_due_at: '次の復習は{when}です。',
  focused_practice: '重点練習', end_session: 'セッションを終える', session_complete: 'セッション完了', correct_lc: '正解', study_time: '学習時間', keep_learning: '学習を続ける', grade_again: 'もう一度', grade_hard: '難しい', grade_good: '普通', grade_easy: '簡単', grade_prompt: 'どのくらい覚えていましたか？Enter で提案を選びます。',
  stage_new: '新規', stage_learning: '学習中', stage_familiar: '定着中', stage_mastered: '習得', stage_burned: '完全習得',
  type_sound: '音', type_hanzi: '漢字', type_vocab: '語彙', type_grammar: '文法', type_reading: '読解', type_sentence: '文',

  /* quiz */
  q_hint_which_pinyin: 'どのピンインが聞こえましたか？', q_hint_which_tones: 'どの声調？', q_hint_type_pinyin: '声調番号つきのピンインを入力（ni3 hao3）', q_hint_meaning: 'どういう意味？', q_hint_which_sound: 'どの音が聞こえましたか？', q_hint_draw: '書いてみましょう', q_hint_which_char: 'どの漢字？', q_hint_type_chinese: '中国語を入力（漢字、または声調番号つきのピンイン）', q_hint_which_word: 'どの単語が聞こえましたか？', q_hint_order: 'ピースを順番にタップ',
  q_why_heard: '聞こえたのは {zh}（{py}）：{m}。', q_why_tones: '{zh} は {py}：{m}。声調の形をもう一度聞いてみましょう。', q_why_pinyin: '{zh} は {py}（入力：{num}）。', q_why_means: '{zh}（{py}）は「{m}」という意味です。', q_why_sound: '{zh} は {py}：音は {sound}（{label}）。', q_why_draw: '{py} は {zh} と書きます。', q_why_recall: '「{m}」は {zh}（{py}）です。',
  play_again: 'もう一度再生', correct: '正解', correct_typo: '正解（小さなミス）', almost_typo: '惜しい。声調か入力ミスですか？', yes_typo: 'はい、ミスです', no_mark_wrong: 'いいえ、不正解にする', your_answer: 'あなたの答え', dont_know: 'わからない', typing_hint: '声調番号つきのピンイン（ni3 hao3、nv3）か漢字で入力してください。', answer_colon: '答え：', did_you_get_it: '正解できましたか？', show_answer: '答えを見る', quiz: 'クイズ', not_quite: '不正解',
  stroke_order: '筆順', stroke_order_for: '{ch} の筆順', trace_pad_label: '書き取りパッド：漢字をなぞる', strokes_n_of: '{n} / {total}画', trace_draw_first: 'まず漢字を書いてください。', trace_fewer: 'ここまでは良いですが、{n}画のところ{drawn}画しか書いていません。', trace_more: '{n}画で書きましょう。{drawn}画書いています。ペンを離すのは画と画の間だけにします。', trace_good: '形も画数も正しいです。', trace_ok: '画数は正しいです。灰色のガイドにもっと沿って書きましょう。', trace_poor: '画数は正しいですが、形がずれています。筆順を再生して、もう一度試しましょう。',
  tap_to_show_pinyin: '{ch}、タップしてピンイン {py} を表示',
  tone_name_0: '軽声', tone_name_1: '第一声（高く平らに）', tone_name_2: '第二声（上がる）', tone_name_3: '第三声（低く抑える）', tone_name_4: '第四声（下がる）',

  /* speaking */
  speak_lede: '声に出して言ってみましょう。アプリが聞き取り、音節ごとに比べて、どの声母・韻母・声調を直せばよいかを具体的に示します。', no_zh_voice: '中国語の音声がインストールされていないため、例文を再生できません。下の設定手順を参照してください。', no_sr: 'このブラウザには音声認識がないため、「録音して比べる」方式で練習します。自分の声を録音し、ネイティブの音声と並べて再生して、自分で評価します。',
  mode_situations: '実際の場面', mode_situations_blurb: '空港、地下鉄、Didi、WeChat Pay、レストラン、ホテル、薬局、友人や同僚：ロールプレイ、自然な話し方のシャドーイング、そして実際に聞かれる質問。', mode_repeat: 'リピート', mode_repeat_blurb: '聞いてから、言ってみる。音節と声調のフィードバックで、何が決まったかがわかります。', mode_shadow: 'シャドーイング', mode_shadow_blurb: '音声に合わせて話します。まずゆっくり、次に自然な速さで。', mode_question: '質問に答える', mode_question_blurb: '質問を聞き、声に出して答えて、模範解答と比べます。', mode_roleplay: 'ロールプレイ', mode_roleplay_blurb: '短い会話：初対面、注文、道案内。相手役はアプリが務めます。',
  spk_from_pinyin: 'ピンイン段階から', spk_from_level: '{level} から', unlocks_with_level: '対応するレベルで開きます', no_sets_yet: 'セットはまだありません。', browser_supports_all: 'このブラウザはすべてに対応しています', what_browser_supports: 'このブラウザの対応状況', cap_voice: '中国語の音声（読み上げ）', cap_voice_installed: '{n}件インストール済み：{names}', cap_voice_none: '中国語の音声がインストールされていません。', cap_no_synthesis: 'このブラウザには音声合成がありません。', cap_sr: '音声認識（zh-CN）', cap_sr_ok: '対応しています。多くのブラウザではネットワーク接続が必要です。', cap_sr_no: '非対応です。代わりに「録音して比べる」方式を使います。', cap_rec: '録音（自己チェック）', cap_rec_ok: '対応しています。録音はこの端末のメモリ上にのみ保持されます。', cap_rec_no: 'このブラウザでは非対応です。', test_voice: '中国語の音声をテスト', plays_at: '{rate}倍速で再生：', voice_failed: '音声を再生できませんでした。もう一度試すか、システム設定で別の音声を選んでください。', ios_sr_note: 'iPhone と iPad では、音声認識は Safari で動作し、インターネット接続が必要です。読み上げと録音はオフラインでも使えます。',
  install_zh_voice: '中国語の音声をインストールする', voice_privacy_note: '例文の音声はすべて端末内蔵の中国語音声を使うため、オフラインで動作し、どこにも何も送信しません。',
  os_ios: 'iPhone / iPad', os_android: 'Android', os_windows: 'Windows', os_macos: 'macOS', os_linux: 'Linux', os_other: 'お使いの端末',
  voice_steps_ios_1: '設定 → アクセシビリティ → 読み上げコンテンツ → 声 を開きます。', voice_steps_ios_2: '中国語（標準中国語）を選び、音声をダウンロードします（例：Tingting の拡張版またはプレミアム版）。', voice_steps_ios_3: 'Easy Chinese に戻り、このページを再読み込みします。',
  voice_steps_android_1: '設定 → システム → 言語と入力 → テキスト読み上げの出力 を開きます（メーカーによって場所が異なります）。', voice_steps_android_2: '音声エンジン（通常は Google の音声サービス）の設定を開き → 音声データをインストール → 中国語（標準中国語）を選びます。', voice_steps_android_3: 'このページを再読み込みします。',
  voice_steps_windows_1: '設定 → 時刻と言語 → 言語と地域 → 言語の追加 → 中文 (简体, 中国) を選びます。', voice_steps_windows_2: 'オプションの言語機能で「テキスト読み上げ」にチェックを入れてインストールします。', voice_steps_windows_3: 'ブラウザを再起動します。Microsoft Edge には自然なオンライン中国語音声（Xiaoxiao、Yunxi）もあります。',
  voice_steps_macos_1: 'システム設定 → アクセシビリティ → 読み上げコンテンツ → システムの声 → 声を管理 を開きます。', voice_steps_macos_2: '中国語（中国本土）を選び、音声をダウンロードします（例：Tingting のプレミアム版）。', voice_steps_macos_3: 'このページを再読み込みします。',
  voice_steps_linux_1: 'お使いの音声エンジン用の中国語音声をインストールします（例：中国語データ付きの espeak-ng、または音声を内蔵したブラウザ）。', voice_steps_linux_2: 'このページを再読み込みします。',
  voice_steps_other_1: 'OS に中国語の読み上げ音声をインストールしてから、このページを再読み込みしてください。',
  set_not_found: 'セットが見つかりません', back_to_speak: '「話す」に戻る', you_talk_with: '{who}と話します', before_you_start: '始める前に', good_to_know: '知っておくと便利', roleplay_howto: '指示のある箇所では{who}が先に話します。あなたのセリフには「あなた：」と表示されます。聞いてから、そのセリフを言いましょう。', repeat_howto: '聞いてから、合わせて言います。ゆっくりの後に自然な速さで行います。', the_other_person: '相手', partner: '相手', partner_says: '{who}：', your_turn: 'あなたの番', speak_btn: '話す', shadow_btn: 'シャドーイング（音声＋マイク）', nothing_heard: '何も聞き取れませんでした。もう一度試してください。', listening_shadow: '聞き取り中… 音声に合わせて話してください。', listening_say: '聞き取り中… フレーズを言ってください。', your_recording: 'あなたの録音（{s}秒）。再生し、次にネイティブの音声を再生して、声調を比べましょう。', play_mine: '自分の声を再生', play_native: 'ネイティブを再生', recording_tap_stop: '録音中… 終わったら「停止」をタップ。', how_close: 'どのくらい近かったですか？', way_off: 'かなり違う', close_lc: '近い', spot_on: 'ぴったり', syllable_result: '音節ごとの結果', grade_excellent: '素晴らしい', grade_good_lc: '良い', grade_getting_there: 'もう少し', heard_colon: '聞き取り：', unknown_chars_note: '一部がアプリの知らない漢字として返ってきたため、その音節は比較できませんでした。', every_syllable_landed: 'すべての音節と声調が決まりました。', answer_may_differ: 'あなたの答えが模範解答と異なるのは当然ありえます。スコアは重なる部分だけを比べています。', question_colon: '質問：', show_model_answer: '模範解答を見る', you_say: 'あなた：', no_sr_no_rec: 'ここでは音声認識も録音も使えないので、声に出して言ってから続けてください。', no_zh_voice_short: '中国語の音声がありません。', natural_speed: '自然 1.0倍', slow_speed: 'ゆっくり 0.7倍', set_complete: 'セット完了', average_match: '平均一致率', self_rated: '自己評価', no_lines_attempted: '挑戦したセリフなし', of_n_lines_attempted: '{n}行中', worth_another_go: 'もう一度やる価値あり：', all_sets: 'すべてのセット',
  sr_not_allowed: 'マイクへのアクセスがブロックされました。このサイトにマイクを許可して、もう一度試してください。', sr_service_not_allowed: 'このブラウザ環境では音声認識が許可されていません。', sr_no_speech: '音声が聞き取れませんでした。もう少しマイクに近づいて、もう一度試してください。', sr_audio_capture: 'マイクが見つかりませんでした。', sr_network: 'このブラウザの音声認識にはネットワーク接続が必要です。', sr_aborted: '聞き取りをキャンセルしました。', sr_language: 'このブラウザには中国語の認識モデルがありません。', sr_error: '音声認識エラー：{code}', sr_start_failed: '聞き取りを開始できませんでした。',
  tone_tip_1: '第一声：高いまま平らに保ちます。歌の音を伸ばすように、最後が下がらないように。', tone_tip_2: '第二声：中くらいの高さから一気に上げます。「えっ？」と聞き返すときの調子です。', tone_tip_3: '第三声：低く始めてさらに低く抑えます。後ろに音節が続くときは低いままにし、単独か文末のときだけ最後を上げます。', tone_tip_4: '第四声：高く始めて一気に落とします。きっぱりと「だめ！」と言うときの調子です。', tone_tip_0: '軽声：短く軽く、決まった形はありません。前の音節から転がり落ちるように添えます。',
  syl_tip_missing: '音節 {syl} が抜けていました。どの音節にも一拍分の長さを与えましょう。', syl_tip_extra: '余分な音節 {syl}：フレーズの音節だけを言いましょう。', syl_tip_retroflex: '{a} と {b} は舌の位置が違います。zh/ch/sh/r は舌先を上あごの方へ反らせ、z/c/s は舌先を歯の裏で平らに保ちます。', syl_tip_palatal: '{a} は舌面音です。舌先を下の歯の裏につけ、舌の前の面を硬口蓋に広く近づけ、唇は横に引きます。', syl_tip_aspiration: '{a} と {b} の違いは息の出し方だけです。{asp} は強く息を出し（手を口の前にかざして確かめましょう）、もう一方は出しません。', syl_tip_n_l: 'n と l：n は息が鼻から抜け、l は舌先を歯ぐきにつけて息が舌の両脇を通ります。', syl_tip_r: '中国語の r：舌先を反らせ、唇は丸めず、軽くうなるような音です。英語の r と「measure」の s の中間くらいです。', syl_tip_h: 'h はのどの奥で出す音で、日本語の「ハ」より摩擦が強く、軽く痰を切るような音です。', syl_tip_initial: '{a} が {b} と聞こえました。最初の子音を確認しましょう。', syl_tip_ng: '{a} と {b}：-ng は舌の奥を軟口蓋につけて口は開けたまま（「案外」の「ん」）、-n は舌先を歯の裏につけます（「案内」の「ん」）。', syl_tip_umlaut: 'ü：「イ」と言いながら、舌を動かさずに唇だけをしっかりすぼめます。', syl_tip_e: 'e：唇を丸めずに横に引いたまま、のどの奥で「オ」と「ウ」の間のような音を出します。日本語の「エ」ではありません。', syl_tip_buzz_i: 'z/c/s と zh/ch/sh/r の後の i は「イ」ではありません。舌を子音の位置に置いたまま、声を響かせます。', syl_tip_final: '{a} が {b} と聞こえました。母音と語尾を確認しましょう。',

  /* read */
  read_lede: '既習の単語と文法だけで書かれた段階別の読み物とリスニング練習です。単語をタップするとピンインと意味が表示されます。', readings_unlock_with_hsk1: '読み物はピンイン試験の後、HSK 1 で開きます。', level_readings: '{level} の読み物', level_listening: '{level} のリスニング', read: '読む', pass_unit_to_unlock: 'ユニット{n}に合格すると開きます', ltype_dictation: 'ディクテーション', ltype_comprehension: '聴解', ltype_shadow: 'シャドーイング', reading_library: '読み物ライブラリ', tap_word_lookup: '単語をタップして調べる', listen_sentence: 'この文を聞く', read_aloud: '読み上げ', show_translation: '訳を表示', hide_translation: '訳を隠す', comprehension: '内容理解', in_your_reviews: '復習に入っています', added: '追加済み', added_to_your_reviews: '復習に追加しました。', add_to_reviews: '復習に追加', drill_needs_voice: 'この練習には中国語の音声が必要です。「話す」ページでインストール方法を確認してください。', type_what_you_hear: '聞こえたものを入力（漢字またはピンイン）', listen_then_answer: '聞いてから答える', shadow_howto: '各行を再生して合わせて話します。まずゆっくり、次に自然な速さで。採点つきのフィードバックは「話す」タブで。',

  /* progress */
  progress_lede: '正直な数字、プレッシャーなし。推定はあくまで推定です。', working_toward: '{level} を目指して', skill_hanzi: '漢字', skill_vocab: '語彙', skill_grammar: '文法', skill_reading: '読解', skill_listening: 'リスニング', bars_note: '濃いバー：習得済みまたは既知。薄いバー：これまでに学んだ分。読解とリスニングは、読み物と練習が復習に入るにつれて増えます。', no_level_data: 'レベルのデータなし', no_level_loaded: 'HSK レベルが読み込まれていません。', estimate_pending: '推定待ち', estimate_pending_text: '到達度を推定するには学習データがまだ足りません。約50回の復習に答えると推定が表示されます。これまでに {level} の{pct}%を学び始めています。', approx_ready: '≈ {level} 合格圏', approx_ready_text: 'カバー率（習得または既知が{cov}%）と正答率（{acc}%）から、おおよそ {level} に合格できる水準です。これは推定であり保証ではありません。模擬試験でより正確に確認できます。', halfway_to: '≈ {level} まで半分', halfway_text: '{level} の約{cov}%を正答率{acc}%で習得しています。続けましょう。復習の間隔が延びるにつれて習得度は上がります。', early_level: '{level} の初期', early_text: '{level} の{intro}%を学び始め、{cov}%を習得、正答率{acc}%。到達には項目数だけでなく、復習の間隔を置いた時間が必要です。', accuracy: '正答率', no_answers_yet: 'まだ解答なし', pct_overall: '全体 {pct}%', by_item_type: '項目の種類別', by_level: 'レベル別', accuracy_appears_later: '種類別・レベル別の正答率は、最初の復習セッションの後に表示されます。', mock_exams: '模擬試験', take_one: '受ける', total_study_time: '合計学習時間', active_days: '学習した日数', reviews_answered: '復習の解答数', items_learned_8w: '学んだ項目（直近8週間）', items_in_queue_total: 'ここで学んだ{n}項目と、既知にした{k}項目。', most_missed: 'よく間違える項目', no_misses_yet: 'まだ間違いはありません。',

  /* settings */
  settings_lede: 'ここの設定はすべてこの端末にのみ保存されます。', sg_language: '言語', sg_appearance: '外観', sg_script: '文字の表示', sg_study: '学習プラン', sg_app: 'アプリ', sg_profiles: 'プロフィール', sg_data: 'データ', sg_help: 'ヘルプ',
  language: '表示言語', language_hint: 'メニュー、説明、単語の意味が日本語になり、日本語話者向けの「注意」（同じ漢字でも意味が違う語）が表示されます。', theme: 'テーマ', text_size: '文字サイズ', text_size_hint: '中国語は常に他の文字より少し大きく表示されます。', zh_font: '中国語フォント', sample_colon: 'サンプル：', zh_font_hint: '— いろいろな書体で漢字を見分けられることが大切なので、両方試してみましょう。', motion: 'アニメーション', motion_hint: '「控えめ」にするとアニメーションがオフになります。',
  opt_system: 'システムに従う', opt_light: 'ライト', opt_dark: 'ダーク', opt_small: '小', opt_medium: '中', opt_large: '大', opt_xlarge: '特大', opt_font_sans: 'ゴシック（Noto Sans SC）', opt_font_serif: '宋体・教科書風の明朝（Noto Serif SC）', opt_reduced: '控えめ', opt_full: '通常', opt_pinyin_auto: '自動（推奨）', opt_pinyin_always: '常にピンインを表示', opt_pinyin_never: 'ピンインを表示しない（漢字のみ）', opt_rate_slow: '0.7倍（ゆっくり）', opt_rate_natural: '1.0倍（自然）',
  pinyin_hint: '「自動」では、各単語を習得するまで漢字の上にピンインを表示し、その後は隠します（タップで表示）。', show_traditional: '繁体字を表示', traditional_hint: '単語一覧とカードで、簡体字の横に繁体字（繁體）を表示します。',
  new_per_day: '1日の新規項目数', new_per_day_hint: '正答率が下がると自動的に減らします。', review_cap: '1日の復習上限', review_cap_hint: '上限を超えた復習は翌日以降に分散されます。', audio_speed: '音声の速さ', autoplay_audio: '音声を自動再生', zh_voice: '中国語の音声', voice_auto: '自動', voice_auto_named: '自動（{name}）', n_voices_installed: '中国語の音声が{n}件インストールされています。', no_zh_voice_installed: '中国語の音声がインストールされていません。',
  voice_better_ios: 'iPhone / iPad で声を追加するには：設定 → アクセシビリティ → 読み上げコンテンツ → 声 → 中国語 で好きな声（Tingting、Lili、Yu-shu、Meijia、Sinji など。拡張版・プレミアム版が自然です）をダウンロードし、このアプリを閉じて開き直してください。ダウンロードした声はすべて上の一覧に表示されます。', voice_silent_switch: '音が出ない場合は、着信/サイレントスイッチがサイレントになっていないか確認してください。サイレント中は Web アプリの読み上げ音声が鳴りません。', ios_voice_default: 'iPhone 内蔵の中国語音声を使用しています。', voice_group_cn: '中国語（中国大陸）', voice_group_tw: '中国語（台湾）・その他', voice_group_yue: '広東語', voice_group_other: 'その他の言語（中国語を読めない場合があります）', voice_better_android: 'Android でもっと自然な音声にするには：設定 → システム → 言語と入力 → テキスト読み上げの出力 で Google の音声サービスを開き、中国語（標準中国語）の音声データをインストールしてください。', voice_better_macos: 'Mac でもっと自然な音声にするには：システム設定 → アクセシビリティ → 読み上げコンテンツ → システムの声 → 声を管理 で Tingting（プレミアム版）をダウンロードしてください。', voice_better_windows: 'Windows では：設定 → 時刻と言語 → 音声認識 → 音声を追加する → 中国語（簡体字）。Microsoft Edge には自然なオンライン音声（Xiaoxiao、Yunxi）もあります。', voice_better_linux: 'もっと自然な音声にするには、お使いの音声エンジン用の中国語音声をインストールしてください。', voice_better_other: '音声の品質はこの端末にインストールされている音声によります。もっと自然な音声にするには、システム設定で中国語の音声をインストールしてください。',
  offline_available: 'オフライン対応：利用可能', offline_unavailable: 'オフライン対応：このブラウザでは利用できません', choose_backup_file: 'バックアップファイルを選択', storage_local_mode: 'ここでは IndexedDB が使えないため、データは localStorage に保存されます（容量は小さいですが動作します）。', storage_using: '利用可能な {quota} のうち {used} を使用中。', persist_ok: 'ストレージが不足してもブラウザはデータを保持します。', persist_declined: 'ブラウザに拒否されました。アプリをインストールすると通常は自動的に許可されます。', keep_persistent: 'データを永続化する', records_and_days: '{n}件の学習記録、{d}日分の学習日。', storage_persistent: 'ストレージは永続化されています。', export_backup: 'バックアップを書き出す', import_backup: 'バックアップを読み込む', clear_all_blurb: 'この端末からすべての進捗、学習履歴、設定を削除します。', clear_all_data: 'すべてのデータを消去',
  profile_name: 'プロフィール名', profiles_blurb: '各プロフィールは、この端末上で独自の進捗、設定、バックアップを持ちます。切り替えるとアプリが再読み込みされます。プロフィール間で共有されるものはなく、端末の外に出るものもありません。', rename_x: '{x}の名前を変更', rename_profile: 'プロフィール名を変更', delete_x: '{x}を削除', delete_x_q: '{x}を削除しますか？', delete_profile_body: 'そのプロフィールの進捗、学習履歴、設定をこの端末から削除します。元に戻せません。', delete_profile: 'プロフィールを削除', deleted_x: '{x}を削除しました。', new_profile: '新しいプロフィール', added_profile: '{x}を追加しました。この一覧から切り替えられます。', add_profile: 'プロフィールを追加',
  offline_unsupported: 'このブラウザはオフライン用にコンテンツを保存できません。', offline_all_stored: '{n}個のコンテンツファイルすべてがこの端末に保存されています。', offline_partial: '{total}個中{n}個のコンテンツファイルを保存済み。ピンインと HSK 1 は常に保持されます。上のレベルは最初に開いたときに保存されるか、ここで一括保存できます（約8 MB）。', downloading_n_of: 'ダウンロード中… {n} / {total}', download_all_levels: '全レベルをダウンロード', download_failed_n: '{n}個のファイルをダウンロードできませんでした。オンラインのときにもう一度試してください。', download_done: 'すべてのレベルがオフラインで使えるようになりました。', download_error: 'ダウンロードに失敗しました：{msg}', offline_content: 'オフラインのコンテンツ',
  cannot_import: 'このファイルは読み込めません', backup_summary: '{date}のバックアップ（アプリ {v}）：学習記録{p}件、学習日{d}日、設定{st}件。', import_mode: '読み込み方法', replace_device_data: '端末のデータを置き換える', merge_keep_newest: '統合する（新しい方を残す）', import_mode_hint: '「置き換える」は、まずこの端末のデータを削除します。「統合する」は項目ごとに新しい記録を残し、1日の合計は大きい方を採用します。', imported_n: '{n}件の記録を読み込みました（{mode}）。', import_failed: '読み込みに失敗しました：{msg}', clear_all_q: 'すべてのデータを消去しますか？', clear_all_body: 'すべての学習記録、学習履歴、設定をこの端末から削除します。元に戻せません。', export_first: 'データを後で戻したい可能性がある場合は、先にバックアップを書き出してください。', delete_everything: 'すべて削除', all_data_cleared: 'すべてのデータを消去しました。',
  imp_not_object: 'ファイルが JSON オブジェクトではありません。', imp_not_backup: 'Easy Chinese のバックアップではありません（アプリの識別子がありません）。', imp_no_schema: 'スキーマ番号がありません。', imp_newer_schema: 'バックアップのスキーマ {have} は、このアプリが対応する {mine} より新しいです。先にアプリを更新してください。', imp_bad_list: '「{field}」はリストである必要があります。', imp_bad_settings: '「settings」はオブジェクトである必要があります。', imp_record_no_id: 'id のない学習記録があります。', imp_bad_day: '学習日の行に無効な日付 id があります。', imp_too_large: 'ファイルが大きすぎて Easy Chinese のバックアップとは考えられません。', imp_invalid_json: 'ファイルが有効な JSON ではありません。',
  placement_test: 'レベル判定テスト', keyboard_shortcuts: 'キーボードショートカット', about_credits: 'このアプリについて・クレジット', decrease_x: '{x}を小さく', increase_x: '{x}を大きく',
  sc_lookup: 'クイック検索', sc_list: 'この一覧', sc_close: 'シートやダイアログを閉じる', sc_reveal: '答えを表示（復習）', sc_grade: '復習を評価：もう一度・難しい・普通・簡単', sc_continue: '続ける',

  /* search */
  search_placeholder: '漢字、単語、ピンイン、文法…', search_label: 'カリキュラムを検索', type_to_search: '入力して検索します。', no_content_yet: 'このバージョンにはまだカリキュラムの内容が含まれていません。', no_matches: '該当なし。',

  /* about */
  about_app: 'Easy Chinese について', about_tagline: '落ち着いて、本気で中国語を学ぶためのツール。', what_it_is: 'このアプリとは', about_what_1: '落ち着いて本気で中国語（普通話）を学ぶためのツールです。最初のピンインの音節から上級の読解・会話まで、HSK 1 → 6 を基準に進捗を測ります。何を復習するかは間隔反復が決め、漢字の上のピンインは単語ごとに習得に応じて消え、すでに知っているものは既知にしてスキップできます。', about_what_2: 'アカウントなし、サーバーなし、アナリティクスなし。すべては端末に保存され、JSON ファイルとして書き出せます。インターフェースとすべての語義は英語と日本語で利用できます。', content_sources: 'コンテンツの出典とライセンス', sources_note: '単語リストは HSK 2.0（2012年）に基づきます。ピンイン、繁体字、英語の語義は CC-CEDICT から取り、一語ずつ確認しています。日本語の語義、覚え方、文法解説、読み物、スピーキングセットはオリジナルです。市販の教科書やアプリからの転載はありません。', src_fonts: '中国語書体', src_cedict: 'ピンイン、繁体字、英語の語義', src_hsk: 'HSK 2.0 単語リスト', src_mmah: '部首、構成要素、字源のヒント', src_hwd: '筆順データ（輪郭と中心線）', privacy: 'プライバシー', about_privacy: 'Easy Chinese は、自身のファイル、オープンライセンスのカリキュラムデータ、フォントの読み込み以外にネットワーク通信を行いません。音声合成と音声認識にはブラウザ内蔵のエンジンを使います。一部のプラットフォーム（Chrome、Safari）では、「話す」機能の使用中に認識のための音声がブラウザ提供元のサービスへ送られます。録音はこの端末のメモリ上にのみ保持され、ページを離れると破棄されます。', code_license: 'アプリケーションのコードは MIT ライセンスで公開されています。',

  /* mock */
  mock_lede: '本番の試験と同じ形式の時間制セクションです。終わるまでフィードバックはありません。スコアは HSK のスケールでの推定であり、本番の結果を予測するものではありません。', unlock_level_first: 'まず {level} を開いてください。', exam_sec_listening: 'リスニング（听力）', exam_sec_reading: '読解（阅读）', exam_sec_writing: '書写（书写）', mock_no_voice: '中国語の音声がないため、リスニングセクションは省略され、推定は読解（と書写）のみに基づきます。', mock_rules: '各セクションには制限時間があり、時間切れになるとそのまま提出されます。早めに提出することもできます。合格ライン（推定）：{max}点中{pass}点。', previous_attempts: '過去の受験', submit_section: 'セクションを提出', result_incomplete: '結果（未完了）', estimated_pass: '推定：合格', estimated_fail: '推定：不合格', of_max_overall: '/ {max}点（合格 ≥ {pass}）', mock_scaled_note: '各セクションの正答率から換算しています。本番の HSK は問題数が多く、独自の換算を使います。目安として受け止め、断定しないでください。', by_question_type: '問題の種類別', weak_areas: '弱点', no_weak_areas: '70%未満の弱点はありません。復習を続けましょう。',
  sub_listen_word: 'リスニング：単語', sub_listen_comp: 'リスニング：内容理解', sub_read_pinyin: '読解：ピンイン', sub_read_context: '文脈の中の単語', sub_read_grammar: '文の文法', sub_read_passage: '読解：内容理解', sub_write_compose: '文の並べ替え', sub_write_char: '漢字の書き取り',

  /* placement */
  where_to_start: 'どこから始めますか？', placement_lede: '任意です。すでに中国語を少し知っているなら、短いチェックで知っている部分をスキップできます。スキップした項目は既知になり、軽めに復習キューに入るので、何も失われません。', placed_on: '{date}にレベル判定を受けました（{level}）。もう一度受けることもできます。開く範囲が増えることはあっても、減ることはありません。', placement_adds_only: 'すでに学習記録があります。レベル判定は、その上に開く範囲と既知の項目を追加するだけで、何も削除しません。', what_do_you_know: 'すでに知っていることは？', pl_none: 'まだ何も', pl_none_sub: '「中国語のしくみ」と声調から始めます。', pl_pinyin: 'ピンインと声調', pl_pinyin_sub: 'ピンインが読めて、四つの声調が聞き分けられます。', pl_hsk1_sub: '我是学生 のような基本的な文と、約150語を知っています。', pl_hsk2_sub: '約300語、了/过/着、比 を使った比較。', pl_hsk3_sub: '約600語、補語、把 と 被。', pl_hsk4_sub: 'HSK 4 以上：1,200語以上。チェックはレベルごとに進みます。', placement_check_blurb: '短いチェックです：約2〜6分。正直に答えてください。当てずっぽうでは間違った位置に置かれるだけです。', pinyin_check: 'ピンインのチェック', level_check: '{level} のチェック', pl_pinyin_weak: 'ピンインと声調がまだ固まっていないため、最初から始めます。すでに知っている部分は速く進みます。', pl_hsk1_half: 'HSK 1 のかなりの部分を知っています。前半を既知にしたので、そこから続けましょう。', pl_stop_at: '{level} が取り組むべきところなので、そこから始めます。', setting_up: '準備中…', placed_colon: '判定：', n_added_known: '{n}項目を既知として復習に追加しました。', pl_label_none: 'ゼロから', pl_label_pinyin: 'ピンインは既知', pl_label_hsk1_half: 'HSK 1 の半分は既知', pl_label_level: '{level} は既知',

  /* guides */
  practise_in_speak: '場面ごとの表現を声に出して練習：', speak_situations_link: '話す → 実際の場面', hide_meanings: '意味を隠す', show_meanings: '意味を表示', hide_meanings_hint: '自分でテスト：意味を隠し、行をタップして聞いてから、表示します。', all_guides: 'すべてのガイド',

  /* item */
  item_not_in_build: 'この項目は、まだアプリに含まれていない段階のものです。', item_not_found: '項目が見つかりません', not_learned_yet: 'まだ学んでいません。', open_its_lesson: 'レッスンを開く', mastery_stage: '習得段階', next_review: '次の復習', reviews_lapses: '復習 · 忘却{n}回', pinyin_hidden: 'ピンイン非表示', pinyin_shown: 'ピンイン表示', display_level: '表示レベル', practice_now: '今すぐ練習', verified_cedict: 'ピンインと意味は CC-CEDICT で確認済み',

  /* not found */
  something_wrong: '問題が発生しました', page_not_found: 'ページが見つかりません', screen_load_failed: 'この画面を読み込めませんでした。オフラインの場合、まだキャッシュされていない可能性があります。一度接続して、もう一度試してください。', no_page_at: '「{hash}」にページはありません。', go_home: 'ホームへ',
  /* friend streaks */
  fr_title: 'フレンド',
  fr_lede: '友だちと同じ日に勉強して、一緒に連続記録を伸ばしましょう。相手は Easy Chinese で中国語を、Easy Nihongo で日本語を学んでいても大丈夫です。',
  fr_not_setup: 'このバージョンのアプリでは、フレンド連続記録が設定されていません。',
  fr_how_title: 'フレンド連続記録のしくみ',
  fr_how_1: '友だちに表示されるニックネームを決めます。',
  fr_how_2: '招待コードを友だちに送るか、友だちのコードを入力します。',
  fr_how_3: '二人とも勉強した日ごとに、共通の連続記録が1日ずつ伸びます。',
  fr_privacy: '友だちと共有されるのは、ニックネーム、使っているアプリ、勉強した日付だけです。レッスン内容・解答・スコアがこの端末の外に出ることはありません。',
  fr_nickname: 'ニックネーム',
  fr_nickname_hint: '友だちに表示されます。24文字まで。',
  fr_turn_on: 'フレンド連続記録をオンにする',
  fr_your_friends: 'あなたのフレンド',
  fr_refresh: '更新',
  fr_loading: '読み込み中…',
  fr_none: 'まだフレンドがいません。下から招待しましょう。',
  fr_learning_ja: '日本語を学習中',
  fr_learning_zh: '中国語を学習中',
  fr_day_short: '日',
  fr_days_short: '日',
  fr_streak: 'フレンド連続記録 {n}日',
  fr_no_streak: 'フレンド連続記録はまだありません',
  fr_best: '最高記録：{n}日',
  fr_both_done: '今日は二人とも勉強しました。',
  fr_wait_them: '今日は勉強済みです。{name}さんを待っています。',
  fr_wait_me: '{name}さんは今日勉強しました。あなたの番です。',
  fr_neither: '今日はまだ二人とも勉強していません。',
  fr_week_label: '過去7日間',
  fr_both: '二人とも',
  fr_you: 'あなた',
  fr_remove: '削除',
  fr_remove_q: '{name}さんを削除しますか？',
  fr_remove_body: '{name}さんとのフレンド連続記録は、二人とも終了します。',
  fr_invite_title: '友だちを招待',
  fr_invite_blurb: 'コードを取得して友だちに送ってください。どちらのアプリでも「フレンド」から入力できます。',
  fr_make_code: '招待コードを取得',
  fr_new_code: '新しいコード',
  fr_code_label: 'あなたの招待コード',
  fr_invite_expiry: '1回だけ使えて、48時間で期限切れになります。',
  fr_share: '共有',
  fr_copy: 'コピー',
  fr_copied: 'コピーしました。',
  fr_share_text: '一緒に勉強の連続記録を続けませんか？Easy Nihongo（{link}）か Easy Chinese（{link2}）で「フレンド」を開いて、このコードを入力してね：{code}',
  fr_have_code: 'コードをお持ちですか？',
  fr_add: 'フレンドを追加',
  fr_added: '{name}さんとフレンドになりました。',
  fr_already: '{name}さんとはすでにフレンドです。',
  fr_settings: 'フレンド連続記録の設定',
  fr_shown_as: '友だちへの表示名：',
  fr_rename: 'ニックネームを変更',
  fr_save: '保存',
  fr_cancel: 'キャンセル',
  fr_leave: 'フレンド連続記録をオフにする',
  fr_leave_q: 'フレンド連続記録をオフにしますか？',
  fr_leave_body: 'フレンドサービスから、ニックネーム・フレンド・共有した勉強日が削除されます。この端末の学習進度には影響しません。',
  fr_offline: 'フレンドサービスに接続できませんでした。接続を確認して、もう一度お試しください。',
  fr_err_code: 'そのコードは見つからないか、期限切れです。',
  fr_err_own: 'それはあなた自身のコードです。友だちに送ってください。',
  fr_err_full: 'フレンドの上限（30人）に達しました。',
  fr_err_signed_out: 'この端末はフレンド連続記録に登録されていません。',
  fr_err_clock: 'この端末の日付が正しくないようです。日付と時刻の設定を確認してください。',
  fr_err_generic: '問題が発生しました（{code}）。',
  fr_home_title: 'フレンド連続記録',
  fr_home_all: 'すべてのフレンド',
  fr_home_more: '他{n}人',
  nav_friends: 'フレンド'
};
