import { Kana, Vocabulary, CourseUnit, GrammarPoint, ListeningExercise, ReadingMaterial, Exam, SpeakingLesson } from '../types';

export interface KanaChar extends Kana {
  group: 'seion' | 'dakuon' | 'yoon';
  row?: string;
}

// ... (Existing Kana Data)
const SEION_HIRAGANA: KanaChar[] = [
  { char: 'あ', romaji: 'a', type: 'hiragana', group: 'seion', row: 'a' }, { char: 'い', romaji: 'i', type: 'hiragana', group: 'seion', row: 'a' }, { char: 'う', romaji: 'u', type: 'hiragana', group: 'seion', row: 'a' }, { char: 'え', romaji: 'e', type: 'hiragana', group: 'seion', row: 'a' }, { char: 'お', romaji: 'o', type: 'hiragana', group: 'seion', row: 'a' },
  { char: 'か', romaji: 'ka', type: 'hiragana', group: 'seion', row: 'ka' }, { char: 'き', romaji: 'ki', type: 'hiragana', group: 'seion', row: 'ka' }, { char: 'く', romaji: 'ku', type: 'hiragana', group: 'seion', row: 'ka' }, { char: 'け', romaji: 'ke', type: 'hiragana', group: 'seion', row: 'ka' }, { char: 'こ', romaji: 'ko', type: 'hiragana', group: 'seion', row: 'ka' },
  { char: 'さ', romaji: 'sa', type: 'hiragana', group: 'seion', row: 'sa' }, { char: 'し', romaji: 'shi', type: 'hiragana', group: 'seion', row: 'sa' }, { char: 'す', romaji: 'su', type: 'hiragana', group: 'seion', row: 'sa' }, { char: 'せ', romaji: 'se', type: 'hiragana', group: 'seion', row: 'sa' }, { char: 'そ', romaji: 'so', type: 'hiragana', group: 'seion', row: 'sa' },
  { char: 'た', romaji: 'ta', type: 'hiragana', group: 'seion', row: 'ta' }, { char: 'ち', romaji: 'chi', type: 'hiragana', group: 'seion', row: 'ta' }, { char: 'つ', romaji: 'tsu', type: 'hiragana', group: 'seion', row: 'ta' }, { char: 'て', romaji: 'te', type: 'hiragana', group: 'seion', row: 'ta' }, { char: 'と', romaji: 'to', type: 'hiragana', group: 'seion', row: 'ta' },
  { char: 'な', romaji: 'na', type: 'hiragana', group: 'seion', row: 'na' }, { char: 'に', romaji: 'ni', type: 'hiragana', group: 'seion', row: 'na' }, { char: 'ぬ', romaji: 'nu', type: 'hiragana', group: 'seion', row: 'na' }, { char: 'ね', romaji: 'ne', type: 'hiragana', group: 'seion', row: 'na' }, { char: 'の', romaji: 'no', type: 'hiragana', group: 'seion', row: 'na' },
  { char: 'は', romaji: 'ha', type: 'hiragana', group: 'seion', row: 'ha' }, { char: 'ひ', romaji: 'hi', type: 'hiragana', group: 'seion', row: 'ha' }, { char: 'ふ', romaji: 'fu', type: 'hiragana', group: 'seion', row: 'ha' }, { char: 'へ', romaji: 'he', type: 'hiragana', group: 'seion', row: 'ha' }, { char: 'ほ', romaji: 'ho', type: 'hiragana', group: 'seion', row: 'ha' },
  { char: 'ま', romaji: 'ma', type: 'hiragana', group: 'seion', row: 'ma' }, { char: 'み', romaji: 'mi', type: 'hiragana', group: 'seion', row: 'ma' }, { char: 'む', romaji: 'mu', type: 'hiragana', group: 'seion', row: 'ma' }, { char: 'め', romaji: 'me', type: 'hiragana', group: 'seion', row: 'ma' }, { char: 'も', romaji: 'mo', type: 'hiragana', group: 'seion', row: 'ma' },
  { char: 'や', romaji: 'ya', type: 'hiragana', group: 'seion', row: 'ya' }, { char: '', romaji: '', type: 'hiragana', group: 'seion' }, { char: 'ゆ', romaji: 'yu', type: 'hiragana', group: 'seion', row: 'ya' }, { char: '', romaji: '', type: 'hiragana', group: 'seion' }, { char: 'よ', romaji: 'yo', type: 'hiragana', group: 'seion', row: 'ya' },
  { char: 'ら', romaji: 'ra', type: 'hiragana', group: 'seion', row: 'ra' }, { char: 'り', romaji: 'ri', type: 'hiragana', group: 'seion', row: 'ra' }, { char: 'る', romaji: 'ru', type: 'hiragana', group: 'seion', row: 'ra' }, { char: 'れ', romaji: 're', type: 'hiragana', group: 'seion', row: 'ra' }, { char: 'ろ', romaji: 'ro', type: 'hiragana', group: 'seion', row: 'ra' },
  { char: 'わ', romaji: 'wa', type: 'hiragana', group: 'seion', row: 'wa' }, { char: '', romaji: '', type: 'hiragana', group: 'seion' }, { char: '', romaji: '', type: 'hiragana', group: 'seion' }, { char: '', romaji: '', type: 'hiragana', group: 'seion' }, { char: 'を', romaji: 'wo', type: 'hiragana', group: 'seion', row: 'wa' },
  { char: 'ん', romaji: 'n', type: 'hiragana', group: 'seion', row: 'n' },
];

const DAKUON_HIRAGANA: KanaChar[] = [
  { char: 'が', romaji: 'ga', type: 'hiragana', group: 'dakuon' }, { char: 'ぎ', romaji: 'gi', type: 'hiragana', group: 'dakuon' }, { char: 'ぐ', romaji: 'gu', type: 'hiragana', group: 'dakuon' }, { char: 'げ', romaji: 'ge', type: 'hiragana', group: 'dakuon' }, { char: 'ご', romaji: 'go', type: 'hiragana', group: 'dakuon' },
  { char: 'ざ', romaji: 'za', type: 'hiragana', group: 'dakuon' }, { char: 'じ', romaji: 'ji', type: 'hiragana', group: 'dakuon' }, { char: 'ず', romaji: 'zu', type: 'hiragana', group: 'dakuon' }, { char: 'ぜ', romaji: 'ze', type: 'hiragana', group: 'dakuon' }, { char: 'ぞ', romaji: 'zo', type: 'hiragana', group: 'dakuon' },
  { char: 'だ', romaji: 'da', type: 'hiragana', group: 'dakuon' }, { char: 'ぢ', romaji: 'ji', type: 'hiragana', group: 'dakuon' }, { char: 'づ', romaji: 'zu', type: 'hiragana', group: 'dakuon' }, { char: 'で', romaji: 'de', type: 'hiragana', group: 'dakuon' }, { char: 'ど', romaji: 'do', type: 'hiragana', group: 'dakuon' },
  { char: 'ば', romaji: 'ba', type: 'hiragana', group: 'dakuon' }, { char: 'び', romaji: 'bi', type: 'hiragana', group: 'dakuon' }, { char: 'ぶ', romaji: 'bu', type: 'hiragana', group: 'dakuon' }, { char: 'べ', romaji: 'be', type: 'hiragana', group: 'dakuon' }, { char: 'ぼ', romaji: 'bo', type: 'hiragana', group: 'dakuon' },
  { char: 'ぱ', romaji: 'pa', type: 'hiragana', group: 'dakuon' }, { char: 'ぴ', romaji: 'pi', type: 'hiragana', group: 'dakuon' }, { char: 'ぷ', romaji: 'pu', type: 'hiragana', group: 'dakuon' }, { char: 'ぺ', romaji: 'pe', type: 'hiragana', group: 'dakuon' }, { char: 'ぽ', romaji: 'po', type: 'hiragana', group: 'dakuon' },
];

const YOON_HIRAGANA: KanaChar[] = [
  { char: 'きゃ', romaji: 'kya', type: 'hiragana', group: 'yoon' }, { char: 'きゅ', romaji: 'kyu', type: 'hiragana', group: 'yoon' }, { char: 'きょ', romaji: 'kyo', type: 'hiragana', group: 'yoon' },
  { char: 'しゃ', romaji: 'sha', type: 'hiragana', group: 'yoon' }, { char: 'しゅ', romaji: 'shu', type: 'hiragana', group: 'yoon' }, { char: 'しょ', romaji: 'sho', type: 'hiragana', group: 'yoon' },
  { char: 'ちゃ', romaji: 'cha', type: 'hiragana', group: 'yoon' }, { char: 'ちゅ', romaji: 'chu', type: 'hiragana', group: 'yoon' }, { char: 'ちょ', romaji: 'cho', type: 'hiragana', group: 'yoon' },
  { char: 'にゃ', romaji: 'nya', type: 'hiragana', group: 'yoon' }, { char: 'にゅ', romaji: 'nyu', type: 'hiragana', group: 'yoon' }, { char: 'にょ', romaji: 'nyo', type: 'hiragana', group: 'yoon' },
  { char: 'ひゃ', romaji: 'hya', type: 'hiragana', group: 'yoon' }, { char: 'ひゅ', romaji: 'hyu', type: 'hiragana', group: 'yoon' }, { char: 'ひょ', romaji: 'hyo', type: 'hiragana', group: 'yoon' },
  { char: 'みゃ', romaji: 'mya', type: 'hiragana', group: 'yoon' }, { char: 'みゅ', romaji: 'myu', type: 'hiragana', group: 'yoon' }, { char: 'みょ', romaji: 'myo', type: 'hiragana', group: 'yoon' },
  { char: 'りゃ', romaji: 'rya', type: 'hiragana', group: 'yoon' }, { char: 'りゅ', romaji: 'ryu', type: 'hiragana', group: 'yoon' }, { char: 'りょ', romaji: 'ryo', type: 'hiragana', group: 'yoon' },
  { char: 'ぎゃ', romaji: 'gya', type: 'hiragana', group: 'yoon' }, { char: 'ぎゅ', romaji: 'gyu', type: 'hiragana', group: 'yoon' }, { char: 'ぎょ', romaji: 'gyo', type: 'hiragana', group: 'yoon' },
  { char: 'じゃ', romaji: 'ja', type: 'hiragana', group: 'yoon' }, { char: 'じゅ', romaji: 'ju', type: 'hiragana', group: 'yoon' }, { char: 'じょ', romaji: 'jo', type: 'hiragana', group: 'yoon' },
  { char: 'びゃ', romaji: 'bya', type: 'hiragana', group: 'yoon' }, { char: 'びゅ', romaji: 'byu', type: 'hiragana', group: 'yoon' }, { char: 'びょ', romaji: 'byo', type: 'hiragana', group: 'yoon' },
  { char: 'ぴゃ', romaji: 'pya', type: 'hiragana', group: 'yoon' }, { char: 'ぴゅ', romaji: 'pyu', type: 'hiragana', group: 'yoon' }, { char: 'ぴょ', romaji: 'pyo', type: 'hiragana', group: 'yoon' },
];

const toKatakana = (h: string): string => {
  const map: Record<string, string> = {
    'あ': 'ア', 'い': 'イ', 'う': 'ウ', 'え': 'エ', 'お': 'オ',
    'か': 'カ', 'き': 'キ', 'く': 'ク', 'け': 'ケ', 'こ': 'コ',
    'さ': 'サ', 'し': 'シ', 'す': 'ス', 'せ': 'セ', 'そ': 'ソ',
    'た': 'タ', 'ち': 'チ', 'つ': 'ツ', 'て': 'テ', 'と': 'ト',
    'な': 'ナ', 'に': 'ニ', 'ぬ': 'ヌ', 'ね': 'ネ', 'の': 'ノ',
    'は': 'ハ', 'ひ': 'ヒ', 'ふ': 'フ', 'へ': 'ヘ', 'ほ': 'ホ',
    'ま': 'マ', 'み': 'ミ', 'む': 'ム', 'め': 'メ', 'も': 'モ',
    'や': 'ヤ', 'ゆ': 'ユ', 'よ': 'ヨ',
    'ら': 'ラ', 'り': 'リ', 'る': 'ル', 'れ': 'レ', 'ろ': 'ロ',
    'わ': 'ワ', 'を': 'ヲ', 'ん': 'ン',
    'が': 'ガ', 'ぎ': 'ギ', 'ぐ': 'グ', 'げ': 'ゲ', 'ご': 'ゴ',
    'ざ': 'ザ', 'じ': 'ジ', 'ず': 'ズ', 'ぜ': 'ゼ', 'ぞ': 'ゾ',
    'だ': 'ダ', 'ぢ': 'ヂ', 'づ': 'ヅ', 'で': 'デ', 'ど': 'ド',
    'ば': 'バ', 'び': 'ビ', 'ぶ': 'ブ', 'べ': 'ベ', 'ぼ': 'ボ',
    'ぱ': 'パ', 'ぴ': 'ピ', 'ぷ': 'プ', 'ぺ': 'ペ', 'ぽ': 'ポ',
    'ゃ': 'ャ', 'ゅ': 'ュ', 'ょ': 'ョ'
  };
  return h.split('').map(c => map[c] || c).join('');
};

const SEION_KATAKANA: KanaChar[] = SEION_HIRAGANA.map(k => ({ ...k, char: toKatakana(k.char), type: 'katakana' }));
const DAKUON_KATAKANA: KanaChar[] = DAKUON_HIRAGANA.map(k => ({ ...k, char: toKatakana(k.char), type: 'katakana' }));
const YOON_KATAKANA: KanaChar[] = YOON_HIRAGANA.map(k => ({ ...k, char: toKatakana(k.char), type: 'katakana' }));

export const ALL_KANA: KanaChar[] = [
  ...SEION_HIRAGANA,
  ...DAKUON_HIRAGANA,
  ...YOON_HIRAGANA,
  ...SEION_KATAKANA,
  ...DAKUON_KATAKANA,
  ...YOON_KATAKANA,
];

export const HIRAGANA = SEION_HIRAGANA;

export const VOCABULARY_SAMPLE: Vocabulary[] = [
  { id: '1', word: '猫', kana: 'ねこ', romaji: 'neko', meaning: 'Cat', level: 'N5', exampleSentence: '猫が好きです。', exampleTranslation: 'I like cats.' },
  { id: '2', word: '食べる', kana: 'たべる', romaji: 'taberu', meaning: 'To eat', level: 'N5', exampleSentence: '寿司を食べる。', exampleTranslation: 'Eat sushi.' },
  { id: '3', word: '図書館', kana: 'としょかん', romaji: 'toshokan', meaning: 'Library', level: 'N5', exampleSentence: '図書館で勉強します。', exampleTranslation: 'I study at the library.' },
  { id: '4', word: '難しい', kana: 'むずかしい', romaji: 'muzukashii', meaning: 'Difficult', level: 'N4', exampleSentence: '日本語は難しいです。', exampleTranslation: 'Japanese is difficult.' },
  { id: '5', word: '経験', kana: 'けいけん', romaji: 'keiken', meaning: 'Experience', level: 'N3', exampleSentence: '良い経験になりました。', exampleTranslation: 'It was a good experience.' },
];

export const COURSES: CourseUnit[] = [
  { id: 'u1', title: 'Unit 1: Introductions', description: 'Learn to say hello and introduce yourself.', level: 'N5', lessons: 5, completed: 5, status: 'completed' },
  { id: 'u2', title: 'Unit 2: Shopping', description: 'Buying items and asking for prices.', level: 'N5', lessons: 5, completed: 2, status: 'available' },
  { id: 'u3', title: 'Unit 3: Daily Routine', description: 'Talking about time and daily activities.', level: 'N5', lessons: 6, completed: 0, status: 'locked' },
  { id: 'u4', title: 'Unit 4: Travel', description: 'Asking for directions and taking trains.', level: 'N4', lessons: 8, completed: 0, status: 'locked' },
  { id: 'u5', title: 'Unit 5: Casual Talk', description: 'Using casual form with friends.', level: 'N4', lessons: 5, completed: 0, status: 'locked' },
];

export const GRAMMAR_POINTS: GrammarPoint[] = [
  { id: 'g1', title: '〜は〜です (A is B)', structure: 'Noun A + は + Noun B + です', explanation: 'Basic sentence structure for identifying things.', level: 'N5', example: '私は学生です。 (I am a student.)' },
  { id: 'g2', title: '〜か (Question)', structure: 'Sentence + か', explanation: 'Turning a sentence into a question.', level: 'N5', example: '学生ですか？ (Are you a student?)' },
  { id: 'g3', title: '〜の (Possession)', structure: 'Noun A + の + Noun B', explanation: 'Indicates possession or category.', level: 'N5', example: '私の本 (My book)' },
  { id: 'g4', title: '〜てはいけません (Prohibition)', structure: 'Verb (Te-form) + は + いけません', explanation: 'Used to say that something is not allowed.', level: 'N4', example: 'ここで写真を撮ってはいけません。 (You must not take photos here.)' },
];

export const LISTENING_EXERCISES: ListeningExercise[] = [
  {
    id: 'l1',
    title: 'Basic Greetings',
    level: 'N5',
    description: 'Listen to the conversation between two colleagues meeting in the morning.',
    transcript: '田中：おはようございます、佐藤さん。　佐藤：あ、田中さん、おはようございます。今日はいい天気ですね。　田中：そうですね。',
    questions: [
      {
        id: 'q1',
        text: 'What time of day is it?',
        options: ['Morning', 'Afternoon', 'Evening', 'Night'],
        correctAnswer: 0
      },
      {
        id: 'q2',
        text: 'How is the weather?',
        options: ['Raining', 'Good/Sunny', 'Snowing', 'Cloudy'],
        correctAnswer: 1
      }
    ]
  },
  {
    id: 'l2',
    title: 'Asking for Price',
    level: 'N5',
    description: 'A customer is asking about the price of an umbrella.',
    transcript: '客：すみません、この傘はいくらですか？　店員：その傘は二千円です。　客：じゃあ、これをください。',
    questions: [
      {
        id: 'q1',
        text: 'How much is the umbrella?',
        options: ['1000 yen', '1500 yen', '2000 yen', '3000 yen'],
        correctAnswer: 2
      }
    ]
  }
];

export const READING_ARTICLES: ReadingMaterial[] = [
  {
    id: 'r1',
    title: '私の趣味 (My Hobbies)',
    level: 'N5',
    content: '私の名前は田中です。私の趣味は映画を見ることです。週末はたいてい家で映画を見ます。時々映画館へ行きます。日本の映画が大好きですが、アメリカの映画もよく見ます。来週の日曜日は友達と新しいアニメ映画を見に行く予定です。とても楽しみです。',
    translation: 'My name is Tanaka. My hobby is watching movies. On weekends, I usually watch movies at home. Sometimes I go to the movie theater. I love Japanese movies, but I also watch American movies often. Next Sunday, I plan to go watch a new anime movie with my friend. I am really looking forward to it.',
    questions: [
      {
        id: 'q1',
        text: 'What is Tanaka-san\'s hobby?',
        options: ['Reading books', 'Watching movies', 'Playing sports', 'Cooking'],
        correctAnswer: 1
      },
      {
        id: 'q2',
        text: 'What will he do next Sunday?',
        options: ['Stay at home', 'Go to work', 'Watch an anime movie with a friend', 'Go to America'],
        correctAnswer: 2
      }
    ]
  },
  {
    id: 'r2',
    title: '日本のコンビニ (Japanese Convenience Stores)',
    level: 'N4',
    content: '日本のコンビニはとても便利です。24時間開いていますから、いつでも買い物ができます。お弁当や飲み物だけでなく、コンサートのチケットを買ったり、荷物を送ったりすることもできます。また、ATMでお金を下ろすこともできます。私は毎日学校の帰りにコンビニに寄ります。',
    questions: [
      {
        id: 'q1',
        text: 'Why are Japanese convenience stores convenient according to the text?',
        options: ['They are cheap', 'They are open 24 hours', 'They are big', 'They sell clothes'],
        correctAnswer: 1
      },
      {
        id: 'q2',
        text: 'Which of the following can you NOT do at a convenience store mentioned in the text?',
        options: ['Buy concert tickets', 'Send packages', 'Withdraw money', 'Buy a car'],
        correctAnswer: 3
      }
    ]
  }
];

export const MOCK_EXAM: Exam = {
  id: 'e1',
  title: 'JLPT N5 Mock Exam',
  level: 'N5',
  durationMinutes: 45,
  sections: [
    {
      name: 'Vocabulary',
      questions: [
        { id: 'v1', text: 'Select the correct reading for: 学生', options: ['がくせい', 'せんせい', 'かいしゃいん', 'いしゃ'], correctAnswer: 0 },
        { id: 'v2', text: 'Select the correct kanji for: たべる', options: ['飲む', '見る', '食べる', '会う'], correctAnswer: 2 }
      ]
    },
    {
      name: 'Grammar',
      questions: [
        { id: 'g1', text: '私はコーヒー＿飲みます。', options: ['が', 'を', 'に', 'で'], correctAnswer: 1 },
        { id: 'g2', text: '図書館＿勉強します。', options: ['で', 'に', 'を', 'へ'], correctAnswer: 0 }
      ]
    },
    {
      name: 'Reading',
      questions: [
        { id: 'r1', text: 'Read the sentence: "日曜日は行きません。" When does the person NOT go?', options: ['Monday', 'Saturday', 'Sunday', 'Every day'], correctAnswer: 2 }
      ]
    }
  ]
};

// --- New Data for Phase 4 ---

export const SPEAKING_LESSONS: SpeakingLesson[] = [
  {
    id: 's1',
    title: 'Self Introduction',
    level: 'N5',
    sentences: [
      { id: 's1-1', japanese: 'はじめまして。', romaji: 'Hajimemashite.', english: 'Nice to meet you.' },
      { id: 's1-2', japanese: '私の名前は田中です。', romaji: 'Watashi no namae wa Tanaka desu.', english: 'My name is Tanaka.' },
      { id: 's1-3', japanese: 'よろしくお願いします。', romaji: 'Yoroshiku onegaishimasu.', english: 'Pleased to meet you.' }
    ]
  },
  {
    id: 's2',
    title: 'At the Station',
    level: 'N5',
    sentences: [
      { id: 's2-1', japanese: 'すみません、トイレはどこですか？', romaji: 'Sumimasen, toire wa doko desu ka?', english: 'Excuse me, where is the toilet?' },
      { id: 's2-2', japanese: 'この電車は東京に行きますか？', romaji: 'Kono densha wa Toukyou ni ikimasu ka?', english: 'Does this train go to Tokyo?' }
    ]
  }
];
