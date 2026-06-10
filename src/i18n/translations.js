const en = {
  back: '← Back',

  start: {
    subtitle: 'Place the missing operators to make each equation true!',
    playNow: 'Play Now',
    leaderboard: 'Leaderboard',
  },

  levelSelect: { title: 'Choose a Level' },

  levels: {
    easy:        { label: 'Easy',         desc: '2 numbers · + and −' },
    medium:      { label: 'Medium',       desc: '3 numbers · + − ×' },
    hard:        { label: 'Hard',         desc: '4 numbers · + − × ÷' },
    fractionAdd: { label: 'Fractions +−', desc: '2 fractions · + and −' },
    fractionMul: { label: 'Fractions ×',  desc: '2 fractions · ×' },
    fractionDiv: { label: 'Fractions ÷',  desc: '2 fractions · ÷' },
    custom:      { label: 'Custom',       desc: 'Choose your own rules' },
  },

  customSetup: {
    title:         'Custom Mode',
    valueCount:    'Number of values:',
    operators:     'Available operators:',
    valueType:     'Value type:',
    typeNumbers:   'Numbers',
    typeFractions: 'Fractions',
    typeBoth:      'Both',
    options:       'Options:',
    allowNegative: 'Allow negative answers',
    errorNoOp:     'Please select at least one operator.',
    startGame:     'Start Game →',
  },

  feedback: {
    correct:   'Correct!',
    incorrect: 'Not quite!',
    points:    'points',
    yourAnswer:'Your answer:',
    solution:  'Solution:',
    seeResults:'See Results',
    nextPuzzle:'Next Puzzle →',
  },

  game: {
    menuBtn:        '← Menu',
    instruction:    'Place the operators to reach the target:',
    quitMsg:        'Are you sure you want to quit this game?\nYour progress will be lost.',
    changeLevelMsg: 'Are you sure you want to change the level?\nYour progress will be lost.',
    gameOver:       'Game Over!',
    modeLabel:      '{mode} Mode',
    finalScore:     'Final Score',
    savePrompt:     'Save your score to the leaderboard:',
    namePlaceholder:'Your name',
    saveScore:      'Save Score',
    scoreSaved:     '✓ Score saved!',
    playAgain:      'Play Again',
    leaderboard:    'Leaderboard',
    mainMenu:       'Main Menu',
    clear:          'Clear',
    submit:         'Submit',
  },

  confirm: {
    keepPlaying: 'Keep Playing',
    quit:        'Yes, Quit',
  },

  scoreboard: {
    score:  'Score',
    puzzle: 'Puzzle',
    time:   'Time',
  },

  leaderboard: {
    title:        'Leaderboard ',
    empty1:       'No scores yet.',
    empty2:       'Complete a game to appear here!',
    clearAll:     'Clear All Scores',
    confirmClear: 'Clear all leaderboard scores?',
  },

  operatorPicker: {
    hint: 'Tap an operator to place it in the active slot',
  },
}

const he = {
  back: '→ חזור',

  start: {
    subtitle:    'הנח את האופרטורים החסרים כדי שהמשוואה תהיה נכונה!',
    playNow:     'שחק עכשיו',
    leaderboard: 'טבלת ניקוד',
  },

  levelSelect: { title: 'בחר רמה' },

  levels: {
    easy:        { label: 'קל',           desc: '2 מספרים · + ו−' },
    medium:      { label: 'בינוני',       desc: '3 מספרים · + − ×' },
    hard:        { label: 'קשה',          desc: '4 מספרים · + − × ÷' },
    fractionAdd: { label: 'שברים +−',     desc: '2 שברים · + ו−' },
    fractionMul: { label: 'שברים ×',      desc: '2 שברים · ×' },
    fractionDiv: { label: 'שברים ÷',      desc: '2 שברים · ÷' },
    custom:      { label: 'מותאם אישית',  desc: 'הגדר את הכללים שלך' },
  },

  customSetup: {
    title:         'מצב מותאם',
    valueCount:    ':מספר ערכים',
    operators:     'אופרטורים זמינים:',
    valueType:     ':סוג ערכים',
    typeNumbers:   'מספרים',
    typeFractions: 'שברים',
    typeBoth:      'שניהם',
    options:       'אפשרויות:',
    allowNegative: 'אפשר מספרים שלילים',
    errorNoOp:     '.אנא בחר לפחות אופרטור אחד',
    startGame:     'התחל משחק ←',
  },

  feedback: {
    correct:    'נכון!',
    incorrect:  'לא נכון!',
    points:     'נקודות',
    yourAnswer: 'התשובה שלך:',
    solution:   'הפתרון:',
    seeResults: 'ראה תוצאות',
    nextPuzzle: 'חידה הבאה ←',
  },

  game: {
    menuBtn:        '→ תפריט',
    instruction:    ':הנח את האופרטורים כדי להגיע ליעד',
    quitMsg:        'האם אתה בטוח שברצונך לצאת מהמשחק?\n.ההתקדמות שלך תאבד',
    changeLevelMsg: 'האם אתה בטוח שברצונך לשנות רמה?\n.ההתקדמות שלך תאבד',
    gameOver:       '!המשחק הסתיים',
    modeLabel:      '{mode}',
    finalScore:     'ניקוד סופי',
    savePrompt:     'שמור את הניקוד שלך בטבלה:',
    namePlaceholder:'השם שלך',
    saveScore:      'שמור ניקוד',
    scoreSaved:     'הניקוד נשמר !✓',
    playAgain:      'שחק שוב',
    leaderboard:    'טבלת ניקוד',
    mainMenu:       'תפריט ראשי',
    clear:          'נקה',
    submit:         'שלח',
  },

  confirm: {
    keepPlaying: 'המשך לשחק',
    quit:        'כן, לצאת',
  },

  scoreboard: {
    score:  'ניקוד',
    puzzle: 'חידה',
    time:   'זמן',
  },

  leaderboard: {
    title:        'טבלת מובילים ',
    empty1:       'אין עדיין ניקוד',
    empty2:       'סיים לפחות משחק אחד כדי להופיע כאן!',
    clearAll:     'מחק את כל הלוח',
    confirmClear: 'למחוק את כל הלוח?',
  },

  operatorPicker: {
    hint: 'לחץ על אופרטור כדי למקם אותו בחלון הפעיל',
  },
}

const nl = {
  back: '← Terug',

  start: {
    subtitle:    'Zet de ontbrekende operatoren om de vergelijking kloppend te maken!',
    playNow:     'Speel nu',
    leaderboard: 'Klassement',
  },

  levelSelect: { title: 'Kies een niveau' },

  levels: {
    easy:        { label: 'Makkelijk',   desc: '2 getallen · + en −' },
    medium:      { label: 'Gemiddeld',   desc: '3 getallen · + − ×' },
    hard:        { label: 'Moeilijk',    desc: '4 getallen · + − × ÷' },
    fractionAdd: { label: 'Breuken +−',  desc: '2 breuken · + en −' },
    fractionMul: { label: 'Breuken ×',   desc: '2 breuken · ×' },
    fractionDiv: { label: 'Breuken ÷',   desc: '2 breuken · ÷' },
    custom:      { label: 'Aangepast',   desc: 'Kies je eigen regels' },
  },

  customSetup: {
    title:         'Aangepaste modus',
    valueCount:    'Aantal getallen:',
    operators:     'Beschikbare operatoren:',
    valueType:     'Type waarden:',
    typeNumbers:   'Getallen',
    typeFractions: 'Breuken',
    typeBoth:      'Beide',
    options:       'Opties:',
    allowNegative: 'Negatieve antwoorden toestaan',
    errorNoOp:     'Selecteer minimaal één operator.',
    startGame:     'Start spel →',
  },

  feedback: {
    correct:    'Goed zo!',
    incorrect:  'Niet helemaal!',
    points:     'punten',
    yourAnswer: 'Jouw antwoord:',
    solution:   'Oplossing:',
    seeResults: 'Zie resultaten',
    nextPuzzle: 'Volgende puzzel →',
  },

  game: {
    menuBtn:        '← Menu',
    instruction:    'Zet de operatoren om het doel te bereiken:',
    quitMsg:        'Weet je zeker dat je wilt stoppen?\nJe voortgang gaat verloren.',
    changeLevelMsg: 'Weet je zeker dat je van niveau wilt wisselen?\nJe voortgang gaat verloren.',
    gameOver:       'Spel voorbij!',
    modeLabel:      '{mode} modus',
    finalScore:     'Eindscore',
    savePrompt:     'Sla je score op in het klassement:',
    namePlaceholder:'Jouw naam',
    saveScore:      'Score opslaan',
    scoreSaved:     '✓ Score opgeslagen!',
    playAgain:      'Opnieuw spelen',
    leaderboard:    'Klassement',
    mainMenu:       'Hoofdmenu',
    clear:          'Wissen',
    submit:         'Bevestigen',
  },

  confirm: {
    keepPlaying: 'Blijf spelen',
    quit:        'Ja, stoppen',
  },

  scoreboard: {
    score:  'Score',
    puzzle: 'Puzzel',
    time:   'Tijd',
  },

  leaderboard: {
    title:        'Klassement ',
    empty1:       'Nog geen scores.',
    empty2:       'Voltooi een spel om hier te verschijnen!',
    clearAll:     'Alle scores wissen',
    confirmClear: 'Alle scores wissen?',
  },

  operatorPicker: {
    hint: 'Tik een operator om hem in het actieve vak te plaatsen',
  },
}

export const translations = { en, he, nl }
