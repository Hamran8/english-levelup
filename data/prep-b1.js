// ============================================================
// ENGLISH LEVEL-UP: Preparatory B1 (Intermediate) — Ages 12-15
// Students understand main ideas and can write paragraphs
// ============================================================

const BASELINE_TEST = {
  reading: {
    passage: "Social media has changed the way teenagers communicate. Most young people spend several hours a day on platforms like Instagram and TikTok. While social media can help people stay connected, it also has disadvantages. Studies show that spending too much time online can affect sleep and mental health. Experts recommend setting daily time limits and taking regular breaks from screens. Many schools have started teaching students about digital wellbeing as part of their curriculum.",
    questions: [
      { q: "What has social media changed?", options: ["Education", "How teenagers communicate", "The weather", "Sports"], answer: 1, explanation: "The text says social media 'changed the way teenagers communicate.'" },
      { q: "What can too much screen time affect?", options: ["Grades only", "Sleep and mental health", "Appetite", "Height"], answer: 1, explanation: "It 'can affect sleep and mental health.'" },
      { q: "What do experts recommend?", options: ["No social media", "More screen time", "Daily time limits and breaks", "Only using TikTok"], answer: 2, explanation: "Experts recommend 'setting daily time limits and taking regular breaks.'" },
      { q: "What have some schools started teaching?", options: ["Social media marketing", "Digital wellbeing", "How to code", "Video editing"], answer: 1, explanation: "Schools teach 'digital wellbeing as part of their curriculum.'" }
    ]
  },
  grammar: [
    { q: "I have ___ this book before.", options: ["read", "readed", "reading", "reads"], answer: 0, explanation: "Present perfect: have + past participle. Read → read (irregular)." },
    { q: "If I had more time, I ___ learn guitar.", options: ["will", "would", "can", "do"], answer: 1, explanation: "Second conditional: If + past, would + base verb." },
    { q: "She said she ___ tired.", options: ["is", "was", "were", "be"], answer: 1, explanation: "Reported speech: is → was." },
    { q: "He ___ lived here since 2020.", options: ["have", "has", "had", "is"], answer: 1, explanation: "'He' → has + past participle (present perfect)." },
    { q: "I wish I ___ taller.", options: ["am", "was", "were", "be"], answer: 2, explanation: "Wish + were (for unreal present situations)." }
  ],
  vocabulary: [
    { q: "'Recommend' means to ___.", options: ["order someone", "suggest something good", "refuse", "forget"], answer: 1, explanation: "Recommend = suggest as a good option." },
    { q: "'Affect' means to ___ something.", options: ["create", "change or influence", "ignore", "copy"], answer: 1, explanation: "Affect = have an influence on." },
    { q: "A 'disadvantage' is something ___.", options: ["good", "bad or unhelpful", "funny", "expensive"], answer: 1, explanation: "A disadvantage is a negative point." }
  ]
};

const DAYS_DATA = [
  // DAY 1
  {
    day: 1, week: 1, title: "Have You Ever...?",
    objective: "Talk about life experiences using present perfect",
    grammarFocus: "Present Perfect — Experience (have/has + past participle)",
    reading: {
      text: `Have you ever tried something new and exciting? Many teenagers around the world have had amazing experiences.\n\nSarah, 14, from London says: "I have visited six countries with my family. We have travelled to France, Spain, Italy, Greece, Turkey, and Egypt. I have learned a few words in each language. My favorite trip was Egypt because I saw the pyramids!"\n\nOmar, 13, from Doha says: "I have never left the Middle East, but I have done many exciting things. I have climbed Jebel Shams in Oman and I have swum with dolphins in the Red Sea. I have also tried camel riding — it was amazing!"\n\nLina, 15, from Dubai says: "I have read over 200 books! I have won two reading competitions at school. I haven't tried skydiving yet, but I really want to. One day, I will!"\n\nEveryone has different experiences. What have you done that makes you proud?`,
      topic: "Life Experiences"
    },
    comprehension: [
      { q: "How many countries has Sarah visited?", type: "mc", options: ["Four", "Five", "Six", "Seven"], answer: 2, explanation: "Sarah says 'I have visited six countries.'" },
      { q: "What was Sarah's favorite trip?", type: "mc", options: ["France", "Spain", "Italy", "Egypt"], answer: 3, explanation: "She says 'My favorite trip was Egypt.'" },
      { q: "Omar has never left the Middle East. True or False?", type: "tf", answer: "true", explanation: "Omar says 'I have never left the Middle East.'" },
      { q: "What has Omar done in Oman?", type: "mc", options: ["Swum with dolphins", "Climbed Jebel Shams", "Tried skydiving", "Read 200 books"], answer: 1, explanation: "He says 'I have climbed Jebel Shams in Oman.'" },
      { q: "How many books has Lina read?", type: "mc", options: ["Over 100", "Over 150", "Over 200", "Over 300"], answer: 2, explanation: "Lina says 'I have read over 200 books!'" },
      { q: "What hasn't Lina tried yet?", type: "mc", options: ["Reading", "Swimming", "Skydiving", "Travelling"], answer: 2, explanation: "She says 'I haven't tried skydiving yet.'" }
    ],
    grammar: {
      explanation: "Present Perfect is used for life experiences (we don't say exactly when).\n\nStructure: have/has + past participle\n\n• I have visited France. (sometime in my life)\n• She has read 200 books.\n• They have never tried sushi.\n\nWith 'ever' (in questions): Have you ever been to London?\nWith 'never' (negative): I have never seen snow.\nWith 'already': She has already finished.\nWith 'yet' (negative/questions): I haven't eaten yet. Have you started yet?\n\nIrregular past participles to remember:\ngo → gone, see → seen, do → done, eat → eaten, swim → swum, read → read, win → won",
      exercises: [
        { q: "I have ___ to Japan twice. (go)", options: ["go", "went", "gone", "going"], answer: 2, explanation: "Present perfect: have + gone (past participle of 'go')." },
        { q: "She has ___ that film already. (see)", options: ["see", "saw", "seen", "seeing"], answer: 2, explanation: "Have + seen (past participle of 'see')." },
        { q: "Have you ever ___ sushi? (eat)", options: ["eat", "ate", "eaten", "eating"], answer: 2, explanation: "Have + eaten (past participle of 'eat')." },
        { q: "They have ___ five competitions. (win)", options: ["win", "won", "winning", "winned"], answer: 1, explanation: "Have + won (irregular: win → won)." },
        { q: "I ___ never been to Africa.", options: ["have", "has", "am", "was"], answer: 0, explanation: "'I' → have. I have never been." }
      ]
    },
    vocabulary: [
      { word: "experiences", meaning: "things that happen to you or things you have done", synonym: "events", example: "Many teenagers have had amazing experiences." },
      { word: "travelled", meaning: "went on a journey to another place", synonym: "journeyed", example: "We have travelled to six countries." },
      { word: "competitions", meaning: "events where people try to win against each other", synonym: "contests", example: "She has won two reading competitions." },
      { word: "proud", meaning: "feeling pleased about something you or someone else has achieved", synonym: "satisfied", example: "What makes you proud?" },
      { word: "exciting", meaning: "causing strong feelings of enthusiasm and eagerness", synonym: "thrilling", example: "Have you tried something new and exciting?" }
    ],
    quiz: [
      { q: "She has ___ three countries. (visit)", options: ["visit", "visited", "visiting"], answer: 1, explanation: "Have/has + past participle: visited." },
      { q: "'Experiences' are things you have ___.", options: ["forgotten", "done", "avoided"], answer: 1, explanation: "Experiences = things that have happened to you." },
      { q: "I have ___ tried Indian food.", options: ["ever", "never", "always"], answer: 1, explanation: "'Never' = not at any time." },
      { q: "'Proud' means feeling ___ about an achievement.", options: ["sad", "pleased", "bored"], answer: 1, explanation: "Proud = pleased and satisfied." }
    ]
  },

  // DAY 2
  {
    day: 2, week: 1, title: "If I Could Change One Thing...",
    objective: "Express unreal situations using the second conditional",
    grammarFocus: "Second Conditional — If + past simple, would + base verb",
    reading: {
      text: `What would you change if you could? Ms Thompson asked her Year 8 students to write about it.\n\nJames wrote: "If I were the headteacher, I would make school start at ten o'clock. Students would be less tired and they would learn better. I would also add more PE lessons because exercise is important."\n\nAisha wrote: "If I had a million pounds, I would build a library in every village in my country. Many children don't have access to books. If they could read more, they would have better opportunities in life."\n\nRyan wrote: "If I could have any superpower, I would choose to speak every language in the world. I would travel everywhere and talk to everyone. If I spoke every language, I would understand different cultures better."\n\nMs Thompson smiled. "These are wonderful ideas," she said. "If everyone thought like you, the world would be a better place."`,
      topic: "Wishes & Unreal Situations"
    },
    comprehension: [
      { q: "What did Ms Thompson ask students to write about?", type: "mc", options: ["Their weekend", "Something they would change", "Their favorite book", "A science experiment"], answer: 1, explanation: "She asked 'What would you change if you could?'" },
      { q: "What time would James start school?", type: "mc", options: ["Eight", "Nine", "Ten", "Eleven"], answer: 2, explanation: "James says 'I would make school start at ten o'clock.'" },
      { q: "Aisha would build hospitals. True or False?", type: "tf", answer: "false", explanation: "She would build libraries, not hospitals." },
      { q: "What superpower would Ryan choose?", type: "mc", options: ["Flying", "Invisibility", "Super strength", "Speaking every language"], answer: 3, explanation: "Ryan would 'choose to speak every language in the world.'" },
      { q: "Why does James want more PE lessons?", type: "mc", options: ["He's bored", "Exercise is important", "He doesn't like maths", "His friends want it"], answer: 1, explanation: "He says 'because exercise is important.'" },
      { q: "What did Ms Thompson think of the ideas?", type: "mc", options: ["They were bad", "They were boring", "They were wonderful", "They were unrealistic"], answer: 2, explanation: "She said 'These are wonderful ideas.'" }
    ],
    grammar: {
      explanation: "Second Conditional — for imaginary/unreal situations:\n\nStructure: If + past simple, would + base verb\n\n• If I were rich, I would travel the world.\n• If she had more time, she would learn piano.\n• If they lived near the sea, they would swim every day.\n\nNote: We often use 'were' instead of 'was' after 'if':\n• If I were the president... (not 'was' — though both are used)\n\nThis is NOT about the past! It's about imaginary present/future:\n• If I had wings, I would fly. (I don't have wings — imaginary!)",
      exercises: [
        { q: "If I ___ more money, I would buy a car.", options: ["have", "had", "has", "having"], answer: 1, explanation: "Second conditional 'if' clause uses past simple: had." },
        { q: "If she studied harder, she ___ pass the exam.", options: ["will", "would", "can", "does"], answer: 1, explanation: "Second conditional result: would + base verb." },
        { q: "If I ___ you, I would apologize.", options: ["am", "was", "were", "be"], answer: 2, explanation: "If I were you... ('were' is preferred in conditionals)." },
        { q: "They would help if they ___ about the problem.", options: ["know", "knew", "known", "knowing"], answer: 1, explanation: "'If' clause: past simple → knew." },
        { q: "If we ___ near the beach, we would surf every day.", options: ["live", "lived", "living", "lives"], answer: 1, explanation: "'If' clause: past simple → lived." }
      ]
    },
    vocabulary: [
      { word: "opportunities", meaning: "chances to do something good or successful", synonym: "chances", example: "They would have better opportunities in life." },
      { word: "access", meaning: "the ability to use or get something", synonym: "availability", example: "Many children don't have access to books." },
      { word: "superpower", meaning: "an amazing ability that normal people don't have", synonym: "special ability", example: "If I could have any superpower..." },
      { word: "cultures", meaning: "the beliefs, customs, and way of life of different groups", synonym: "traditions", example: "I would understand different cultures better." },
      { word: "headteacher", meaning: "the person in charge of a school", synonym: "principal", example: "If I were the headteacher..." }
    ],
    quiz: [
      { q: "If I ___ fly, I would visit every country.", options: ["can", "could", "will"], answer: 1, explanation: "Second conditional: If + past → could." },
      { q: "'Opportunities' means ___.", options: ["problems", "chances", "rules"], answer: 1, explanation: "Opportunities = chances to do something good." },
      { q: "If she ___ here, she would help us.", options: ["is", "were", "will be"], answer: 1, explanation: "Second conditional: were (not 'is')." },
      { q: "'Access' means the ability to ___ something.", options: ["break", "use or get", "forget"], answer: 1, explanation: "Access = being able to reach or use something." }
    ]
  },

  // DAY 3
  {
    day: 3, week: 1, title: "What Did They Say?",
    objective: "Report what people said using reported speech",
    grammarFocus: "Reported Speech — said (that) + tense change",
    reading: {
      text: `At the school council meeting, several students shared their opinions.\n\nAhmed stood up first. "I think we need better Wi-Fi in the library," he said. Later, Ms Davis reported that Ahmed had said that the school needed better Wi-Fi in the library.\n\nSophie said, "The canteen food is too expensive." Ms Davis noted that Sophie had said that the canteen food was too expensive.\n\n"I am organising a charity event next month," announced Khalid. Ms Davis told the headteacher that Khalid was organising a charity event the following month.\n\nEmma added, "We should have more after-school clubs." Ms Davis agreed and said that Emma had suggested having more after-school clubs.\n\nThe headteacher listened carefully and replied, "I will consider all of these suggestions." He promised that he would consider all of the suggestions.`,
      topic: "Reporting & Communication"
    },
    comprehension: [
      { q: "What did Ahmed want?", type: "mc", options: ["Better food", "Better Wi-Fi", "More clubs", "Longer breaks"], answer: 1, explanation: "Ahmed said 'I think we need better Wi-Fi in the library.'" },
      { q: "What did Sophie complain about?", type: "mc", options: ["The uniforms", "The homework", "The canteen food price", "The Wi-Fi"], answer: 2, explanation: "Sophie said 'The canteen food is too expensive.'" },
      { q: "Khalid was organising a sports event. True or False?", type: "tf", answer: "false", explanation: "He was organising a charity event, not sports." },
      { q: "What did Emma suggest?", type: "mc", options: ["Better Wi-Fi", "Cheaper food", "More after-school clubs", "New uniforms"], answer: 2, explanation: "Emma said 'We should have more after-school clubs.'" },
      { q: "What did the headteacher promise?", type: "mc", options: ["To fix the Wi-Fi", "To lower prices", "To consider all suggestions", "To start new clubs"], answer: 2, explanation: "He promised to 'consider all of the suggestions.'" },
      { q: "Who reported the students' opinions?", type: "mc", options: ["The headteacher", "Ms Davis", "Ahmed", "Sophie"], answer: 1, explanation: "Ms Davis reported what each student said." }
    ],
    grammar: {
      explanation: "Reported Speech — when we tell someone what another person said:\n\nDirect: He said, \"I am tired.\"\nReported: He said (that) he was tired.\n\nTense changes (backshift):\n• am/is → was\n• are → were\n• have/has → had\n• will → would\n• can → could\n• present simple → past simple\n\nTime/place changes:\n• today → that day\n• tomorrow → the next day / the following day\n• yesterday → the day before\n• here → there\n• next week → the following week",
      exercises: [
        { q: "\"I am happy.\" → She said she ___ happy.", options: ["is", "was", "were", "be"], answer: 1, explanation: "am → was in reported speech." },
        { q: "\"I will help.\" → He said he ___ help.", options: ["will", "would", "can", "could"], answer: 1, explanation: "will → would in reported speech." },
        { q: "\"I like pizza.\" → She said she ___ pizza.", options: ["like", "likes", "liked", "liking"], answer: 2, explanation: "Present simple → past simple: like → liked." },
        { q: "\"I can swim.\" → He said he ___ swim.", options: ["can", "could", "will", "would"], answer: 1, explanation: "can → could in reported speech." },
        { q: "\"I have finished.\" → She said she ___ finished.", options: ["has", "had", "have", "having"], answer: 1, explanation: "have/has → had in reported speech." }
      ]
    },
    vocabulary: [
      { word: "council", meaning: "a group of people chosen to make decisions", synonym: "committee", example: "The school council meeting was today." },
      { word: "announced", meaning: "told people something important publicly", synonym: "declared", example: "Khalid announced a charity event." },
      { word: "charity", meaning: "an organisation that helps people in need", synonym: "non-profit", example: "He is organising a charity event." },
      { word: "consider", meaning: "to think carefully about something before deciding", synonym: "think about", example: "I will consider all suggestions." },
      { word: "suggestions", meaning: "ideas or plans put forward for others to think about", synonym: "proposals", example: "He promised to consider the suggestions." }
    ],
    quiz: [
      { q: "\"I am studying.\" → She said she ___ studying.", options: ["is", "was", "were"], answer: 1, explanation: "am → was in reported speech." },
      { q: "'Consider' means to ___ carefully.", options: ["forget", "think about", "throw away"], answer: 1, explanation: "Consider = think carefully before deciding." },
      { q: "\"I will come.\" → He said he ___ come.", options: ["will", "would", "can"], answer: 1, explanation: "will → would." },
      { q: "A 'suggestion' is an ___.", options: ["order", "idea", "insult"], answer: 1, explanation: "A suggestion is an idea offered for consideration." }
    ]
  },

  // DAY 4-7 abbreviated for space but with same quality structure
  { day: 4, week: 1, title: "How Long Have You...?", objective: "Use present perfect with 'for' and 'since'", grammarFocus: "Present Perfect with For and Since",
    reading: { text: "Time flies! Let's see how long people have been doing things.\n\nMr Ali has been a teacher for fifteen years. He has worked at our school since 2015. He says he has loved teaching since he was young.\n\nRania has played the violin since she was seven. She has practised every day for six years. She has already performed in three concerts.\n\nThe Hassan family has lived in Qatar since 2018. They have been here for over five years now. They have made many friends since they moved.\n\n\"Since\" is for a point in time (since 2020, since Monday).\n\"For\" is for a period of time (for three years, for two hours).", topic: "Duration & Time" },
    comprehension: [
      { q: "How long has Mr Ali been a teacher?", type: "mc", options: ["Ten years", "Fifteen years", "Twenty years", "Five years"], answer: 1, explanation: "'For fifteen years.'" },
      { q: "When did Mr Ali start at this school?", type: "mc", options: ["2010", "2012", "2015", "2020"], answer: 2, explanation: "'Since 2015.'" },
      { q: "Rania has played the violin for ten years. True or False?", type: "tf", answer: "false", explanation: "She has practised 'for six years,' not ten." },
      { q: "How long has the Hassan family lived in Qatar?", type: "mc", options: ["Since 2015", "Since 2018", "Since 2020", "Since 2022"], answer: 1, explanation: "'Since 2018.'" },
      { q: "How many concerts has Rania performed in?", type: "mc", options: ["One", "Two", "Three", "Four"], answer: 2, explanation: "'Three concerts.'" },
      { q: "We use 'for' with ___.", type: "mc", options: ["A point in time", "A period of time", "A date", "A day of the week"], answer: 1, explanation: "'For' = a period (for 3 years). 'Since' = a point (since 2020)." }
    ],
    grammar: { explanation: "Present Perfect + FOR / SINCE:\n\nFOR + a period of time:\n• for two hours, for three years, for a long time\n\nSINCE + a point in time:\n• since 2020, since Monday, since I was a child\n\nExamples:\n• I have lived here for five years.\n• She has studied English since 2019.\n• They have been friends for a long time.\n• He has worked here since September.",
      exercises: [
        { q: "I have lived here ___ 2019.", options: ["for", "since", "ago"], answer: 1, explanation: "2019 = point in time → since." },
        { q: "She has studied French ___ three years.", options: ["for", "since", "ago"], answer: 0, explanation: "Three years = period → for." },
        { q: "He has been a doctor ___ ten years.", options: ["for", "since", "ago"], answer: 0, explanation: "Ten years = period → for." },
        { q: "We have known each other ___ primary school.", options: ["for", "since", "ago"], answer: 1, explanation: "Primary school = point in time → since." },
        { q: "They have waited ___ two hours.", options: ["for", "since", "ago"], answer: 0, explanation: "Two hours = period → for." }
      ]
    },
    vocabulary: [
      { word: "performed", meaning: "did something in front of an audience (like playing music)", synonym: "played / presented", example: "She has performed in three concerts." },
      { word: "practised", meaning: "did something repeatedly to get better at it", synonym: "trained", example: "She has practised every day." },
      { word: "period", meaning: "a length of time", synonym: "duration", example: "'For' is used with a period of time." },
      { word: "point", meaning: "a specific moment in time", synonym: "moment", example: "'Since' is used with a point in time." },
      { word: "moved", meaning: "went to live in a different place", synonym: "relocated", example: "They have made friends since they moved." }
    ],
    quiz: [
      { q: "I have known her ___ 2018.", options: ["for", "since"], answer: 1, explanation: "2018 = point in time → since." },
      { q: "He has worked here ___ five years.", options: ["for", "since"], answer: 0, explanation: "Five years = period → for." },
      { q: "'Performed' means did something in front of ___.", options: ["nobody", "an audience", "a mirror"], answer: 1, explanation: "Perform = do in front of people." },
      { q: "'Practised' means did something to get ___.", options: ["tired", "better", "worse"], answer: 1, explanation: "Practise = repeat to improve." }
    ]
  },

  { day: 5, week: 1, title: "I Used to...", objective: "Talk about past habits with 'used to'", grammarFocus: "Used to + base verb",
    reading: { text: "People change as they grow up. Here are some things that have changed for Year 9 students.\n\nMaya says: \"I used to be very shy. I didn't use to talk to anyone at school. Now I have many friends and I even do public speaking!\"\n\nTariq says: \"I used to hate reading. I thought books were boring. Now I love reading and I've finished over fifty novels this year.\"\n\nAisha says: \"I used to live in a small town. We didn't use to have many shops or restaurants. Now we live in a big city and there's so much to do.\"\n\nOur teacher, Mr Khan, says: \"I used to be a football player before I became a teacher. I used to train every day. I still love football, but now I watch it instead of playing it.\"", topic: "Past Habits & Changes" },
    comprehension: [
      { q: "What did Maya use to be?", type: "mc", options: ["Loud", "Shy", "Angry", "Lazy"], answer: 1, explanation: "Maya says 'I used to be very shy.'" },
      { q: "What does Maya do now?", type: "mc", options: ["Stays quiet", "Public speaking", "Plays football", "Reads books"], answer: 1, explanation: "She 'even does public speaking!'" },
      { q: "Tariq used to love reading. True or False?", type: "tf", answer: "false", explanation: "He 'used to hate reading.' He loves it now." },
      { q: "Where did Aisha use to live?", type: "mc", options: ["A big city", "Another country", "A small town", "Near the sea"], answer: 2, explanation: "'I used to live in a small town.'" },
      { q: "What did Mr Khan use to be?", type: "mc", options: ["A doctor", "A football player", "A scientist", "A writer"], answer: 1, explanation: "'I used to be a football player.'" },
      { q: "What does Mr Khan do with football now?", type: "mc", options: ["Plays every day", "Watches it", "Coaches", "Nothing"], answer: 1, explanation: "Now he 'watches it instead of playing it.'" }
    ],
    grammar: { explanation: "Used to — for past habits and states that are no longer true:\n\n• I used to play football. (I played regularly before, but not now)\n• She used to live in London. (She lived there before, but not now)\n\nNegative: didn't use to\n• I didn't use to like vegetables.\n\nQuestion: Did you use to...?\n• Did you use to play tennis?\n\nNote: 'used to' only exists in the past. For present habits, use present simple.",
      exercises: [
        { q: "I ___ to be afraid of the dark.", options: ["use", "used", "using"], answer: 1, explanation: "Past habit → 'used to'." },
        { q: "She didn't ___ to like maths.", options: ["use", "used", "using"], answer: 0, explanation: "After 'didn't' → base form: 'use' (not 'used')." },
        { q: "Did you ___ to live in London?", options: ["use", "used", "using"], answer: 0, explanation: "After 'Did' → base form: 'use'." },
        { q: "He ___ to walk to school. Now he takes the bus.", options: ["use", "used", "uses"], answer: 1, explanation: "Past habit that changed → 'used to'." },
        { q: "They ___ to have a dog, but it died last year.", options: ["use", "used", "using"], answer: 1, explanation: "Past state → 'used to'." }
      ]
    },
    vocabulary: [
      { word: "shy", meaning: "nervous or uncomfortable around other people", synonym: "timid", example: "I used to be very shy." },
      { word: "public speaking", meaning: "talking to a group of people, often formally", synonym: "presenting", example: "She does public speaking now." },
      { word: "novels", meaning: "long books that tell fictional stories", synonym: "fiction books", example: "He has finished over fifty novels." },
      { word: "train", meaning: "to practice a sport or skill regularly", synonym: "practice", example: "I used to train every day." },
      { word: "instead of", meaning: "in place of; rather than", synonym: "rather than", example: "He watches football instead of playing it." }
    ],
    quiz: [
      { q: "She ___ to eat meat. Now she's vegetarian.", options: ["use", "used", "uses"], answer: 1, explanation: "Past habit → used to." },
      { q: "'Shy' means feeling ___ around people.", options: ["angry", "nervous", "excited"], answer: 1, explanation: "Shy = uncomfortable or nervous socially." },
      { q: "Did he ___ to live here?", options: ["use", "used", "using"], answer: 0, explanation: "After 'Did' → base form: use." },
      { q: "'Instead of' means ___.", options: ["as well as", "in place of", "because of"], answer: 1, explanation: "Instead of = in place of / rather than." }
    ]
  },

  { day: 6, week: 1, title: "I Wish...", objective: "Express wishes about the present using 'wish + past'", grammarFocus: "Wish + Past Simple (unreal present)",
    reading: { text: "Everyone has wishes. Mrs Park asked her students to share theirs.\n\nDaniel: \"I wish I spoke Chinese. My grandparents live in Beijing and I can't communicate with them properly. If I spoke Chinese, I could visit them and understand everything.\"\n\nNoura: \"I wish I were taller. I love basketball but I'm the shortest person on the team. I wish I could reach the basket more easily.\"\n\nJack: \"I wish I didn't have so much homework. I spend three hours every evening on it. I wish I had more time to play guitar.\"\n\nMrs Park: \"I wish I could read my students' minds! Then I would know exactly how to help each one of you. But since I can't, please always ask questions when you're confused.\"", topic: "Wishes & Regrets" },
    comprehension: [
      { q: "What language does Daniel wish he spoke?", type: "mc", options: ["Arabic", "Spanish", "Chinese", "French"], answer: 2, explanation: "Daniel says 'I wish I spoke Chinese.'" },
      { q: "Where do Daniel's grandparents live?", type: "mc", options: ["Tokyo", "Seoul", "Beijing", "Shanghai"], answer: 2, explanation: "'My grandparents live in Beijing.'" },
      { q: "Noura is the tallest on the team. True or False?", type: "tf", answer: "false", explanation: "She is 'the shortest person on the team.'" },
      { q: "How long does Jack spend on homework?", type: "mc", options: ["One hour", "Two hours", "Three hours", "Four hours"], answer: 2, explanation: "'I spend three hours every evening on it.'" },
      { q: "What instrument does Jack play?", type: "mc", options: ["Piano", "Violin", "Guitar", "Drums"], answer: 2, explanation: "'I wish I had more time to play guitar.'" },
      { q: "What does Mrs Park wish she could do?", type: "mc", options: ["Fly", "Read minds", "Travel in time", "Be invisible"], answer: 1, explanation: "'I wish I could read my students' minds!'" }
    ],
    grammar: { explanation: "Wish + Past Simple — for things we want but are NOT true now:\n\n• I wish I spoke Chinese. (But I don't speak Chinese)\n• I wish I were taller. (But I'm not tall)\n• I wish I had more time. (But I don't have enough time)\n• I wish I didn't have homework. (But I do have homework)\n\nNote: After 'wish', we use 'were' for all subjects:\n• I wish I were...\n• I wish she were...\n• I wish it were...\n\nThis is about NOW, not the past!",
      exercises: [
        { q: "I wish I ___ a car. (have)", options: ["have", "had", "has"], answer: 1, explanation: "Wish + past simple: had (but I don't have one)." },
        { q: "She wishes she ___ taller. (be)", options: ["is", "was", "were"], answer: 2, explanation: "Wish + were (for unreal situations)." },
        { q: "I wish I ___ speak French. (can)", options: ["can", "could", "will"], answer: 1, explanation: "Wish + could (past of 'can')." },
        { q: "He wishes he ___ have so much work.", options: ["don't", "didn't", "doesn't"], answer: 1, explanation: "Wish + past: didn't (but he does have work)." },
        { q: "We wish we ___ near the beach.", options: ["live", "lived", "living"], answer: 1, explanation: "Wish + past: lived (but we don't live there)." }
      ]
    },
    vocabulary: [
      { word: "communicate", meaning: "to share information or ideas with someone", synonym: "talk / connect", example: "I can't communicate with my grandparents." },
      { word: "properly", meaning: "in the correct or right way", synonym: "correctly", example: "I can't communicate with them properly." },
      { word: "confused", meaning: "not able to understand something clearly", synonym: "puzzled", example: "Please ask questions when you're confused." },
      { word: "reach", meaning: "to stretch out and touch or get something", synonym: "get to", example: "I wish I could reach the basket." },
      { word: "exactly", meaning: "in a completely accurate way; precisely", synonym: "precisely", example: "I would know exactly how to help." }
    ],
    quiz: [
      { q: "I wish I ___ fly.", options: ["can", "could", "will"], answer: 1, explanation: "Wish + could (unreal ability)." },
      { q: "'Communicate' means to ___.", options: ["hide", "share ideas", "sleep"], answer: 1, explanation: "Communicate = share information or ideas." },
      { q: "She wishes she ___ more friends.", options: ["has", "had", "have"], answer: 1, explanation: "Wish + past: had." },
      { q: "'Confused' means not able to ___.", options: ["see", "understand", "hear"], answer: 1, explanation: "Confused = can't understand clearly." }
    ]
  },

  // DAY 7 — REVIEW
  { day: 7, week: 1, title: "Week 1 Review & Mini Test", objective: "Review present perfect, second conditional, reported speech, used to, wish", grammarFocus: "Week 1 Review",
    reading: { text: "The Year 9 end-of-term assembly was full of reflections.\n\nThe head girl said that the year had been incredible. She told everyone that the students had achieved amazing things. \"We have raised over two thousand pounds for charity this year,\" she announced.\n\nMr Davies, the history teacher, shared his thoughts. He said he had been teaching for twenty years and that this group of students was one of the best he had ever taught.\n\nSeveral students reflected on how they had changed. \"I used to be terrible at public speaking,\" said Liam. \"But I've improved so much this year. If someone had told me last September that I would speak in front of 500 people, I wouldn't have believed them.\"\n\nThe headteacher concluded: \"I wish every year could be like this one. You have all made me incredibly proud.\"", topic: "Reflections & Review" },
    comprehension: [
      { q: "How much money did students raise?", type: "mc", options: ["£1,000", "£1,500", "£2,000", "£2,500"], answer: 2, explanation: "'Over two thousand pounds.'" },
      { q: "How long has Mr Davies been teaching?", type: "mc", options: ["Ten years", "Fifteen years", "Twenty years", "Twenty-five years"], answer: 2, explanation: "'For twenty years.'" },
      { q: "Liam used to be good at public speaking. True or False?", type: "tf", answer: "false", explanation: "He 'used to be terrible at public speaking.'" },
      { q: "How many people did Liam speak in front of?", type: "mc", options: ["100", "200", "300", "500"], answer: 3, explanation: "'500 people.'" },
      { q: "What did the headteacher wish?", type: "mc", options: ["For more money", "For every year to be like this one", "For more students", "For better weather"], answer: 1, explanation: "'I wish every year could be like this one.'" },
      { q: "How did the headteacher feel?", type: "mc", options: ["Disappointed", "Bored", "Proud", "Angry"], answer: 2, explanation: "'You have all made me incredibly proud.'" }
    ],
    grammar: { explanation: "Week 1 Review:\n\n1. Present Perfect: have/has + past participle (experiences, for/since)\n2. Second Conditional: If + past, would + base verb (imaginary)\n3. Reported Speech: said (that) + tense shift back\n4. Used to: past habits no longer true\n5. Wish + past: unreal present desires",
      exercises: [
        { q: "I have ___ here for five years. (live)", options: ["live", "lived", "living"], answer: 1, explanation: "Present perfect: have + lived." },
        { q: "If I ___ rich, I would travel. (be)", options: ["am", "was", "were"], answer: 2, explanation: "Second conditional: were." },
        { q: "She said she ___ tired. (is → reported)", options: ["is", "was", "were"], answer: 1, explanation: "Reported: is → was." },
        { q: "I ___ to hate maths. (past habit)", options: ["use", "used", "using"], answer: 1, explanation: "Used to = past habit." },
        { q: "I wish I ___ more time. (have)", options: ["have", "had", "has"], answer: 1, explanation: "Wish + past: had." },
        { q: "He has worked here ___ 2019.", options: ["for", "since", "ago"], answer: 1, explanation: "2019 = point → since." }
      ]
    },
    vocabulary: [
      { word: "reflections", meaning: "careful thoughts about something", synonym: "thoughts", example: "The assembly was full of reflections." },
      { word: "achieved", meaning: "successfully completed or reached a goal", synonym: "accomplished", example: "Students have achieved amazing things." },
      { word: "improved", meaning: "got better at something", synonym: "progressed", example: "I've improved so much this year." },
      { word: "concluded", meaning: "finished or ended by saying something", synonym: "finished", example: "The headteacher concluded his speech." },
      { word: "incredibly", meaning: "extremely; to a very great degree", synonym: "extremely", example: "You have made me incredibly proud." }
    ],
    quiz: [
      { q: "She has ___ three books this month.", options: ["read", "readed", "reading"], answer: 0, explanation: "Present perfect: has + read (irregular)." },
      { q: "If I ___ you, I'd study more.", options: ["am", "were", "was"], answer: 1, explanation: "Second conditional: If I were you." },
      { q: "'Achieved' means ___.", options: ["failed", "accomplished", "forgot"], answer: 1, explanation: "Achieved = successfully reached a goal." },
      { q: "He ___ to play guitar. Now he plays piano.", options: ["use", "used", "uses"], answer: 1, explanation: "Past habit → used to." },
      { q: "I wish I ___ fly.", options: ["can", "could", "will"], answer: 1, explanation: "Wish + could." },
      { q: "'Improved' means got ___.", options: ["worse", "better", "lost"], answer: 1, explanation: "Improved = made progress." }
    ]
  }
,
  // ===================== WEEK 2: BUILDING FLUENCY =====================
  { day: 8, week: 2, title: "The Passive Voice", objective: "Describe processes using present and past passive", grammarFocus: "Passive Voice: is/are + PP, was/were + PP",
    reading: { text: "Have you ever wondered how chocolate is made?\n\nFirst, cocoa beans are grown in tropical countries like Ghana and Brazil. The beans are picked by farmers when they are ripe. Then they are dried in the sun for about a week.\n\nAfter that, the beans are shipped to factories in Europe and America. At the factory, they are roasted at high temperatures. The shells are removed and the beans are ground into a paste called cocoa liquor.\n\nSugar and milk are added to the cocoa liquor to make chocolate. The mixture is poured into moulds and cooled. Finally, the chocolate is wrapped and sent to shops.\n\nChocolate was first discovered by the ancient Maya people over 3,000 years ago. It was originally drunk as a bitter drink — very different from the sweet chocolate we enjoy today!", topic: "Processes & History" },
    comprehension: [
      { q: "Where are cocoa beans grown?", type: "mc", options: ["Europe", "Tropical countries", "North America", "Australia"], answer: 1, explanation: "'Cocoa beans are grown in tropical countries.'" },
      { q: "How long are the beans dried?", type: "mc", options: ["Two days", "About a week", "A month", "Two weeks"], answer: 1, explanation: "'Dried in the sun for about a week.'" },
      { q: "The beans are roasted at low temperatures. True or False?", type: "tf", answer: "false", explanation: "'Roasted at high temperatures.' Not low." },
      { q: "What is added to make chocolate sweet?", type: "mc", options: ["Water and salt", "Sugar and milk", "Honey and cream", "Butter and flour"], answer: 1, explanation: "'Sugar and milk are added.'" },
      { q: "Who first discovered chocolate?", type: "mc", options: ["The Romans", "The Egyptians", "The Maya", "The Chinese"], answer: 2, explanation: "'First discovered by the ancient Maya people.'" },
      { q: "How was chocolate originally consumed?", type: "mc", options: ["As a sweet bar", "As a bitter drink", "As a cake", "As ice cream"], answer: 1, explanation: "'Originally drunk as a bitter drink.'" }
    ],
    grammar: { explanation: "Passive Voice — when the action is more important than who does it:\n\nPresent passive: am/is/are + past participle\n• Chocolate is made in factories.\n• The beans are dried in the sun.\n• English is spoken in many countries.\n\nPast passive: was/were + past participle\n• Chocolate was discovered by the Maya.\n• The pyramids were built thousands of years ago.\n• The letter was written yesterday.\n\nActive → Passive:\n• Farmers pick the beans. → The beans are picked by farmers.\n• The Maya discovered chocolate. → Chocolate was discovered by the Maya.", exercises: [
        { q: "English ___ spoken in many countries.", options: ["is", "are", "was"], answer: 0, explanation: "Present passive: English is spoken." },
        { q: "The pyramids ___ built thousands of years ago.", options: ["is", "are", "were"], answer: 2, explanation: "Past passive (plural): were built." },
        { q: "The book ___ written by a famous author.", options: ["is", "was", "were"], answer: 1, explanation: "Past passive (singular): was written." },
        { q: "Cars ___ manufactured in Japan.", options: ["is", "are", "was"], answer: 1, explanation: "Present passive (plural): are manufactured." },
        { q: "The school ___ built in 1990.", options: ["is", "was", "were"], answer: 1, explanation: "Past passive (singular): was built." }
      ]
    },
    vocabulary: [
      { word: "manufactured", meaning: "made in a factory using machines", synonym: "produced", example: "Cars are manufactured in Japan." },
      { word: "roasted", meaning: "cooked using dry heat at high temperature", synonym: "baked", example: "The beans are roasted." },
      { word: "mixture", meaning: "a combination of different things mixed together", synonym: "blend", example: "The mixture is poured into moulds." },
      { word: "originally", meaning: "at first; in the beginning", synonym: "initially", example: "It was originally a bitter drink." },
      { word: "process", meaning: "a series of steps to make or do something", synonym: "procedure", example: "The process of making chocolate." }
    ],
    quiz: [
      { q: "Rice ___ grown in Asia.", options: ["is", "are", "was"], answer: 0, explanation: "Present passive: Rice is grown." },
      { q: "'Manufactured' means ___.", options: ["destroyed", "made in a factory", "sold"], answer: 1, explanation: "Manufactured = produced." },
      { q: "The bridge ___ built last year.", options: ["is", "was", "were"], answer: 1, explanation: "Past passive: was built." },
      { q: "'Originally' means ___.", options: ["finally", "at first", "sometimes"], answer: 1, explanation: "Originally = in the beginning." }
    ]
  },

  { day: 9, week: 2, title: "Giving Advice", objective: "Use should, ought to, had better for different advice levels", grammarFocus: "Should / Ought to / Had better",
    reading: { text: "Dear Problem Page,\n\nI have three problems and I need advice!\n\nProblem 1: I have an exam next week but I can't concentrate. I keep looking at my phone.\nAdvice: You should put your phone in another room when you study. You ought to make a study timetable too. You'd better start reviewing soon — the exam is only a week away!\n\nProblem 2: My best friend is angry with me because I forgot her birthday.\nAdvice: You should apologize as soon as possible. You ought to buy her a small gift to show you care. You'd better not make excuses — just be honest.\n\nProblem 3: I want to get fitter but I hate running.\nAdvice: You don't have to run! You should try a sport you enjoy — maybe swimming or cycling. You ought to exercise at least three times a week. You'd better start slowly so you don't hurt yourself.", topic: "Advice & Problems" },
    comprehension: [
      { q: "What is Problem 1 about?", type: "mc", options: ["Friends", "Studying and exams", "Sports", "Money"], answer: 1, explanation: "'I have an exam but I can't concentrate.'" },
      { q: "What should the person do with their phone?", type: "mc", options: ["Use it more", "Put it in another room", "Turn it off forever", "Give it away"], answer: 1, explanation: "'Put your phone in another room.'" },
      { q: "The friend is angry because of a lie. True or False?", type: "tf", answer: "false", explanation: "Angry because the person 'forgot her birthday.' Not a lie." },
      { q: "What should the person do about the friend?", type: "mc", options: ["Ignore her", "Apologise", "Get angry back", "Move away"], answer: 1, explanation: "'You should apologize as soon as possible.'" },
      { q: "How often should the person exercise?", type: "mc", options: ["Once a week", "Twice a week", "At least three times a week", "Every day"], answer: 2, explanation: "'At least three times a week.'" },
      { q: "Why should they start slowly with exercise?", type: "mc", options: ["To save time", "So they don't hurt themselves", "Because it's boring", "To lose weight faster"], answer: 1, explanation: "'Start slowly so you don't hurt yourself.'" }
    ],
    grammar: { explanation: "Three ways to give advice:\n\nShould (general advice — most common):\n• You should study harder.\n• She shouldn't eat too much sugar.\n\nOught to (similar to should, slightly more formal):\n• You ought to apologize.\n• He ought to see a doctor.\n\nHad better (stronger — warning of consequences):\n• You'd better hurry or you'll miss the bus!\n• She'd better not be late again.\n\nStrength: had better > ought to ≈ should\n\nNegatives:\n• shouldn't, ought not to, had better not", exercises: [
        { q: "You ___ drink more water. (general advice)", options: ["should", "had better", "must"], answer: 0, explanation: "General advice → should." },
        { q: "You ___ leave now or you'll be late! (warning)", options: ["should", "had better", "ought to"], answer: 1, explanation: "Warning with consequence → had better." },
        { q: "He ___ to see a doctor about that cough.", options: ["should", "ought", "had better"], answer: 1, explanation: "Ought TO see a doctor (formal advice)." },
        { q: "You ___ not eat so much junk food.", options: ["should", "had better", "both work"], answer: 2, explanation: "Both 'shouldn't' and 'had better not' work here." },
        { q: "She ___ apologize before it's too late.", options: ["should", "had better", "both work"], answer: 2, explanation: "Both work — 'had better' adds urgency." }
      ]
    },
    vocabulary: [
      { word: "concentrate", meaning: "to focus your attention on something", synonym: "focus", example: "I can't concentrate on studying." },
      { word: "apologize", meaning: "to say sorry for something you did wrong", synonym: "say sorry", example: "You should apologize to your friend." },
      { word: "reviewing", meaning: "studying again to prepare for an exam", synonym: "reviewing", example: "You'd better start reviewing." },
      { word: "excuses", meaning: "reasons you give to explain why you did something wrong", synonym: "justifications", example: "Don't make excuses — be honest." },
      { word: "fitter", meaning: "in better physical shape; healthier", synonym: "healthier", example: "I want to get fitter." }
    ],
    quiz: [
      { q: "You ___ study for the test. (general)", options: ["should", "had better", "must"], answer: 0, explanation: "General advice → should." },
      { q: "'Concentrate' means to ___.", options: ["relax", "focus", "sleep"], answer: 1, explanation: "Concentrate = focus attention." },
      { q: "You ___ hurry or you'll miss the train!", options: ["should", "had better", "ought to"], answer: 1, explanation: "Warning → had better." },
      { q: "'Apologise' means to say ___.", options: ["hello", "sorry", "goodbye"], answer: 1, explanation: "Apologise = say sorry." }
    ]
  },

  { day: 10, week: 2, title: "While I Was Studying...", objective: "Describe interrupted past actions using past continuous", grammarFocus: "Past Continuous: was/were + -ing + when/while",
    reading: { text: "Yesterday was a strange day! Everything kept going wrong.\n\nI was walking to school when it suddenly started raining. I didn't have an umbrella, so I got completely soaked!\n\nWhile the teacher was explaining the maths lesson, the fire alarm went off. We all had to go outside and stand in the rain for twenty minutes.\n\nAt lunchtime, I was eating my sandwich when I bit my tongue. Ouch! While my friends were playing football, I was sitting in the medical room with an ice pack.\n\nAfter school, I was waiting for the bus when my phone fell out of my pocket and cracked the screen. I was so frustrated!\n\nWhen I finally got home, Mum was cooking my favorite meal — pasta with cheese sauce. \"You look like you've had a bad day,\" she said. She was right!", topic: "Interrupted Actions" },
    comprehension: [
      { q: "What happened while the student was walking?", type: "mc", options: ["Sun came out", "It started raining", "A dog chased them", "They found money"], answer: 1, explanation: "'I was walking when it suddenly started raining.'" },
      { q: "What interrupted the maths lesson?", type: "mc", options: ["A visitor", "The bell", "The fire alarm", "A phone call"], answer: 2, explanation: "'The fire alarm went off.'" },
      { q: "The student played football at lunch. True or False?", type: "tf", answer: "false", explanation: "Friends played football; the student was 'sitting in the medical room.'" },
      { q: "What happened to the student's phone?", type: "mc", options: ["It was stolen", "The screen cracked", "The battery died", "It got wet"], answer: 1, explanation: "'Cracked the screen.'" },
      { q: "What was Mum cooking?", type: "mc", options: ["Rice", "Pizza", "Pasta with cheese sauce", "Soup"], answer: 2, explanation: "'Pasta with cheese sauce.'" },
      { q: "How would you describe the student's day?", type: "mc", options: ["Perfect", "Boring", "Bad / unlucky", "Exciting"], answer: 2, explanation: "'Everything kept going wrong' — a bad day." }
    ],
    grammar: { explanation: "Past Continuous = a longer action in the past that was interrupted:\n\nStructure: was/were + verb-ing\n\nWith WHEN (short action interrupts long action):\n• I was walking when it started raining.\n  (walking = long action, raining started = short interruption)\n\nWith WHILE (two long actions happening at the same time):\n• While the teacher was explaining, the alarm went off.\n• While my friends were playing, I was sitting.\n\nKey difference:\n• WHEN + short action (past simple)\n• WHILE + long action (past continuous)", exercises: [
        { q: "I ___ TV when the phone rang.", options: ["watched", "was watching", "am watching"], answer: 1, explanation: "Long action interrupted → was watching." },
        { q: "While she ___ dinner, the doorbell rang.", options: ["cooked", "was cooking", "cooks"], answer: 1, explanation: "While + long action → was cooking." },
        { q: "He ___ when he fell off his bike.", options: ["rode", "was riding", "rides"], answer: 1, explanation: "Long action interrupted → was riding." },
        { q: "While they ___ football, it started snowing.", options: ["played", "were playing", "play"], answer: 1, explanation: "While + were playing (plural)." },
        { q: "I ___ a book when the lights went out.", options: ["read", "was reading", "am reading"], answer: 1, explanation: "Past continuous interrupted → was reading." }
      ]
    },
    vocabulary: [
      { word: "suddenly", meaning: "quickly and without warning", synonym: "unexpectedly", example: "It suddenly started raining." },
      { word: "soaked", meaning: "completely wet", synonym: "drenched", example: "I got completely soaked." },
      { word: "frustrated", meaning: "feeling upset because things aren't going well", synonym: "annoyed", example: "I was so frustrated!" },
      { word: "interrupted", meaning: "stopped something from continuing", synonym: "disturbed", example: "The alarm interrupted the lesson." },
      { word: "cracked", meaning: "broke with a line or split", synonym: "broke", example: "The screen cracked." }
    ],
    quiz: [
      { q: "She ___ when she heard the news.", options: ["studied", "was studying", "studies"], answer: 1, explanation: "Interrupted action → was studying." },
      { q: "'Suddenly' means ___.", options: ["slowly", "without warning", "carefully"], answer: 1, explanation: "Suddenly = unexpectedly." },
      { q: "While I ___, the door opened.", options: ["slept", "was sleeping", "sleep"], answer: 1, explanation: "While + past continuous." },
      { q: "'Frustrated' means feeling ___.", options: ["happy", "upset", "tired"], answer: 1, explanation: "Frustrated = annoyed things aren't working." }
    ]
  },

  { day: 11, week: 2, title: "As Tall As...", objective: "Make equal and unequal comparisons", grammarFocus: "as...as / not as...as / the more...the more",
    reading: { text: "Comparing things in English can be done in many ways.\n\nEqual comparisons — as...as:\nTom is as tall as his father. (They are the same height.)\nEnglish is as important as maths. (Both are equally important.)\n\nUnequal comparisons — not as...as:\nA bicycle is not as fast as a car. (A car is faster.)\nSilver is not as expensive as gold. (Gold costs more.)\n\nProgressive comparisons — the more...the more:\nThe more you practice, the better you become.\nThe harder you study, the higher your marks will be.\nThe more exercise you do, the fitter you get.\n\nThese structures are very useful for essays. Instead of always saying 'bigger' or 'more expensive,' try using these more sophisticated comparisons. Your writing will improve immediately!", topic: "Advanced Comparisons" },
    comprehension: [
      { q: "What does 'as tall as' mean?", type: "mc", options: ["Taller", "Shorter", "The same height", "Different heights"], answer: 2, explanation: "'As tall as' = same height." },
      { q: "Is a bicycle as fast as a car?", type: "mc", options: ["Yes", "No", "Sometimes", "It depends"], answer: 1, explanation: "'A bicycle is not as fast as a car.'" },
      { q: "Gold is cheaper than silver. True or False?", type: "tf", answer: "false", explanation: "'Silver is not as expensive as gold' — gold costs more." },
      { q: "What does 'the more you practice' lead to?", type: "mc", options: ["The worse you get", "Nothing changes", "The better you become", "The more tired you are"], answer: 2, explanation: "'The more you practice, the better you become.'" },
      { q: "These comparisons are useful for ___.", type: "mc", options: ["Sports", "Cooking", "Essays", "Games"], answer: 2, explanation: "'Very useful for essays.'" },
      { q: "Using varied comparisons makes writing ___.", type: "mc", options: ["Worse", "Longer", "Better", "Shorter"], answer: 2, explanation: "'Your writing will improve immediately!'" }
    ],
    grammar: { explanation: "Advanced comparisons:\n\nas + adjective + as (equal):\n• She is as clever as her brother. (= equally clever)\n• This book is as interesting as that one.\n\nnot as + adjective + as (unequal):\n• He is not as tall as his father. (= his father is taller)\n• This film is not as good as the book. (= the book is better)\n\nthe + comparative, the + comparative (progressive):\n• The more you read, the better your English gets.\n• The harder you work, the more you achieve.\n• The less you sleep, the more tired you feel.", exercises: [
        { q: "She is ___ tall ___ her sister. (equal)", options: ["as / as", "more / than", "not / as"], answer: 0, explanation: "Equal → as...as." },
        { q: "This isn't ___ good ___ the original. (unequal)", options: ["as / as", "more / than", "so / that"], answer: 0, explanation: "Unequal → not as good as." },
        { q: "The ___ you study, the better your grades.", options: ["more", "most", "much"], answer: 0, explanation: "Progressive: The more...the better." },
        { q: "A cat is not as ___ as a dog. (big)", options: ["big", "bigger", "biggest"], answer: 0, explanation: "Not as + base adjective + as." },
        { q: "The harder you work, the ___ you earn.", options: ["more", "most", "much"], answer: 0, explanation: "The harder...the more." }
      ]
    },
    vocabulary: [
      { word: "equal", meaning: "the same in size, amount, or value", synonym: "identical", example: "They are of equal height." },
      { word: "progressive", meaning: "happening gradually, step by step", synonym: "gradual", example: "A progressive comparison shows change." },
      { word: "sophisticated", meaning: "complex and refined; showing advanced knowledge", synonym: "advanced", example: "More sophisticated comparisons." },
      { word: "varied", meaning: "including many different types", synonym: "diverse", example: "Use varied sentence structures." },
      { word: "immediately", meaning: "right now; without any delay", synonym: "instantly", example: "Your writing will improve immediately." }
    ],
    quiz: [
      { q: "He runs ___ fast ___ his brother.", options: ["as / as", "more / than", "not / that"], answer: 0, explanation: "Equal → as fast as." },
      { q: "'Equal' means ___.", options: ["different", "the same", "bigger"], answer: 1, explanation: "Equal = the same." },
      { q: "The more you read, the ___ you know.", options: ["less", "more", "worst"], answer: 1, explanation: "The more...the more." },
      { q: "'Immediately' means ___.", options: ["later", "right now", "never"], answer: 1, explanation: "Immediately = without delay." }
    ]
  },

  { day: 12, week: 2, title: "When I Was Walking...", objective: "Practise past continuous vs past simple in stories", grammarFocus: "Past Continuous vs Past Simple in Narratives",
    reading: { text: "Detective Report — The Missing Painting\n\nAt 8 PM last Tuesday, someone stole a valuable painting from the City Art Gallery. Detective Chen interviewed four witnesses.\n\nWitness 1 — The security guard: \"I was checking the east wing when I heard a loud crash. I ran to the main hall but the painting was already gone.\"\n\nWitness 2 — A visitor: \"I was looking at a sculpture when the lights went out. When they came back on, people were shouting.\"\n\nWitness 3 — The receptionist: \"While I was talking to a visitor at the front desk, a tall person in a black coat walked quickly towards the exit.\"\n\nWitness 4 — A taxi driver: \"A person was running out of the gallery while I was waiting outside. They jumped into a white van and drove away.\"\n\nDetective Chen studied the statements carefully. The clues were starting to come together.", topic: "Storytelling & Past Tenses" },
    comprehension: [
      { q: "What was stolen?", type: "mc", options: ["A sculpture", "A painting", "Some jewellery", "Money"], answer: 1, explanation: "'Someone stole a valuable painting.'" },
      { q: "Where did the theft happen?", type: "mc", options: ["A bank", "A museum", "The City Art Gallery", "A shop"], answer: 2, explanation: "'The City Art Gallery.'" },
      { q: "The security guard was in the main hall when it happened. True or False?", type: "tf", answer: "false", explanation: "He 'was checking the east wing' — not the main hall." },
      { q: "What happened when the lights went out?", type: "mc", options: ["Nothing", "People were shouting", "The alarm rang", "Everyone left"], answer: 1, explanation: "'People were shouting.'" },
      { q: "What did the receptionist see?", type: "mc", options: ["A dog", "A tall person in black walking to the exit", "A child running", "Nothing"], answer: 1, explanation: "'A tall person in a black coat walked towards the exit.'" },
      { q: "How did the suspect escape?", type: "mc", options: ["By bus", "By taxi", "In a white van", "On foot"], answer: 2, explanation: "'They jumped into a white van.'" }
    ],
    grammar: { explanation: "Past Continuous vs Past Simple in stories:\n\nPast Continuous (background / longer action):\n• I was checking the east wing.\n• She was talking to a visitor.\n\nPast Simple (main event / shorter action):\n• I heard a loud crash.\n• The lights went out.\n\nCombined:\n• I was walking (background) when I heard a noise (event).\n• While she was sleeping (background), the phone rang (event).\n\nBoth past continuous (two simultaneous actions):\n• While I was waiting, a person was running out.", exercises: [
        { q: "I ___ (walk) when I ___ (see) the accident.", options: ["was walking / saw", "walked / was seeing", "was walking / was seeing"], answer: 0, explanation: "Background (was walking) + event (saw)." },
        { q: "While she ___ (cook), the smoke alarm ___ (go off).", options: ["cooked / went", "was cooking / went", "was cooking / was going"], answer: 1, explanation: "While + past continuous, past simple event." },
        { q: "They ___ (play) tennis when it ___ (start) raining.", options: ["played / started", "were playing / started", "were playing / was starting"], answer: 1, explanation: "Were playing (background) + started (event)." },
        { q: "He ___ (read) while she ___ (watch) TV.", options: ["read / watched", "was reading / was watching", "was reading / watched"], answer: 1, explanation: "Two simultaneous actions → both past continuous." },
        { q: "The phone ___ (ring) while I ___ (have) a shower.", options: ["rang / was having", "was ringing / had", "rang / had"], answer: 0, explanation: "Event (rang) + while + background (was having)." }
      ]
    },
    vocabulary: [
      { word: "witness", meaning: "a person who sees something happen", synonym: "observer", example: "Detective Chen interviewed four witnesses." },
      { word: "valuable", meaning: "worth a lot of money", synonym: "precious", example: "A valuable painting was stolen." },
      { word: "exit", meaning: "the way out of a building", synonym: "way out", example: "Walked quickly towards the exit." },
      { word: "suspect", meaning: "a person thought to have committed a crime", synonym: "accused", example: "The suspect escaped in a van." },
      { word: "clues", meaning: "pieces of information that help solve a mystery", synonym: "evidence", example: "The clues were coming together." }
    ],
    quiz: [
      { q: "She ___ (sleep) when the alarm ___.", options: ["was sleeping / rang", "slept / was ringing", "was sleeping / was ringing"], answer: 0, explanation: "Background + event." },
      { q: "'Witness' means someone who ___.", options: ["commits a crime", "sees something happen", "solves a case"], answer: 1, explanation: "Witness = observer." },
      { q: "While I ___ (study), my friend ___ (call).", options: ["studied / called", "was studying / called", "was studying / was calling"], answer: 1, explanation: "While + past cont. + past simple." },
      { q: "'Valuable' means worth a lot of ___.", options: ["time", "money", "space"], answer: 1, explanation: "Valuable = expensive / precious." }
    ]
  },

  { day: 13, week: 2, title: "I Think... I Agree... I Disagree...", objective: "Express opinions using linking words", grammarFocus: "Opinion Phrases + Linking Words",
    reading: { text: "Should students wear school uniforms? Here are some opinions from Year 9.\n\nFatima says: \"In my opinion, uniforms are a good idea. Firstly, they save time in the morning because you don't have to choose what to wear. Secondly, they make everyone look equal, so nobody feels left out. However, I think students should be allowed to wear their own clothes on Fridays.\"\n\nJake says: \"I disagree with uniforms. I believe that students should be free to express themselves through their clothes. Moreover, uniforms can be expensive for families. On the other hand, I understand that uniforms can reduce bullying about clothing.\"\n\nMs Park says: \"Both sides make valid points. Personally, I think a compromise is best — a basic dress code with some freedom of choice.\"", topic: "Opinions & Debate" },
    comprehension: [
      { q: "What topic are they discussing?", type: "mc", options: ["Homework", "School uniforms", "Sports", "Technology"], answer: 1, explanation: "The question is 'Should students wear school uniforms?'" },
      { q: "Why does Fatima like uniforms?", type: "mc", options: ["They are cheap", "They save time and make everyone equal", "They are fashionable", "They are comfortable"], answer: 1, explanation: "'Save time' and 'make everyone look equal.'" },
      { q: "Jake agrees with uniforms. True or False?", type: "tf", answer: "false", explanation: "'I disagree with uniforms.'" },
      { q: "What does Jake say uniforms can be?", type: "mc", options: ["Cheap", "Beautiful", "Expensive", "Comfortable"], answer: 2, explanation: "'Uniforms can be expensive for families.'" },
      { q: "What does Ms Park suggest?", type: "mc", options: ["No uniforms", "Strict uniforms", "A compromise", "Students decide"], answer: 2, explanation: "'A compromise is best.'" },
      { q: "What does Jake admit about uniforms?", type: "mc", options: ["They look nice", "They can reduce bullying", "They are comfortable", "They are cheap"], answer: 1, explanation: "'Uniforms can reduce bullying about clothing.'" }
    ],
    grammar: { explanation: "Expressing opinions:\n\nGiving your opinion:\n• In my opinion, ...\n• I think (that)...\n• I believe (that)...\n• Personally, I think...\n\nAgreeing and disagreeing:\n• I agree with...\n• I disagree with...\n• I see your point, but...\n\nLinking words for arguments:\nAdding points: Firstly, Secondly, Moreover, In addition, Also\nContrast: However, On the other hand, Although, But\nResult: Therefore, As a result, Consequently\nConcluding: In conclusion, To sum up, Overall", exercises: [
        { q: "___ my opinion, homework is important.", options: ["At", "In", "On"], answer: 1, explanation: "In my opinion..." },
        { q: "Uniforms save time. ___, they reduce bullying.", options: ["However", "Moreover", "But"], answer: 1, explanation: "Adding another point → Moreover." },
        { q: "I like the idea. ___, it might be expensive.", options: ["Moreover", "However", "Also"], answer: 1, explanation: "Contrast → However." },
        { q: "I ___ that exercise is important.", options: ["think", "believe", "both work"], answer: 2, explanation: "Both 'think' and 'believe' express opinions." },
        { q: "___, I think both sides have good points.", options: ["Firstly", "However", "In conclusion"], answer: 2, explanation: "Summing up → In conclusion." }
      ]
    },
    vocabulary: [
      { word: "opinion", meaning: "what you think or believe about something", synonym: "view", example: "In my opinion, uniforms are good." },
      { word: "moreover", meaning: "in addition to what has been said", synonym: "furthermore", example: "Moreover, uniforms can be expensive." },
      { word: "however", meaning: "but; despite this", synonym: "nevertheless", example: "However, I think there should be some freedom." },
      { word: "compromise", meaning: "an agreement where both sides give up something", synonym: "middle ground", example: "A compromise is best." },
      { word: "valid", meaning: "logical and well-reasoned", synonym: "reasonable", example: "Both sides make valid points." }
    ],
    quiz: [
      { q: "___ my opinion, sports are important.", options: ["At", "In", "On"], answer: 1, explanation: "In my opinion." },
      { q: "'However' means ___.", options: ["and also", "but", "because"], answer: 1, explanation: "However = but / despite this." },
      { q: "I agree. ___, the cost is a problem.", options: ["Moreover", "However", "Firstly"], answer: 1, explanation: "Contrast → However." },
      { q: "'Compromise' means both sides ___.", options: ["win everything", "give up something", "disagree"], answer: 1, explanation: "Compromise = meeting in the middle." }
    ]
  },

  // DAY 14 — REVIEW
  { day: 14, week: 2, title: "Week 2 Review!", objective: "Review passive voice, advice modals, past continuous, comparisons, opinions", grammarFocus: "Week 2 Review",
    reading: { text: "A school newspaper report:\n\nThis week at Westfield Academy, many exciting things happened. The new science lab was opened by the headteacher on Monday. It was built over the summer and is equipped with modern technology.\n\nStudents were asked about the new lab. \"It's as good as a university lab!\" said Year 9 student Amira. \"The more experiments we do, the more we learn.\"\n\nMeanwhile, while Year 8 students were preparing for their drama performance, the stage lights broke. \"We were rehearsing our final scene when the lights suddenly went out,\" said actor Tom. The school should fix the stage lighting soon — the performance is next week!\n\nIn my opinion, this has been a great week. However, the school ought to invest more in the arts department. Both science and arts are equally important for students' development.", topic: "School News Review" },
    comprehension: [
      { q: "What was opened on Monday?", type: "mc", options: ["A gym", "A library", "A science lab", "A cafeteria"], answer: 2, explanation: "'The new science lab was opened.'" },
      { q: "What did Amira compare the lab to?", type: "mc", options: ["A hospital", "A university lab", "A factory", "A museum"], answer: 1, explanation: "'As good as a university lab!'" },
      { q: "The stage lights worked perfectly. True or False?", type: "tf", answer: "false", explanation: "'The stage lights broke.'" },
      { q: "What were Year 8 students doing when the lights broke?", type: "mc", options: ["Studying", "Eating", "Rehearsing", "Sleeping"], answer: 2, explanation: "'Were rehearsing their final scene.'" },
      { q: "What does the writer think the school should invest in?", type: "mc", options: ["Sports", "Technology", "The arts department", "The canteen"], answer: 2, explanation: "'The school ought to invest more in the arts department.'" },
      { q: "What is the writer's overall view of the week?", type: "mc", options: ["Terrible", "Boring", "Great", "Average"], answer: 2, explanation: "'This has been a great week.'" }
    ],
    grammar: { explanation: "Week 2 Review:\n\n1. Passive Voice: is/are + PP (present) / was/were + PP (past)\n   The lab was opened. English is spoken.\n\n2. Advice: should (general), ought to (formal), had better (warning)\n\n3. Past Continuous: was/were + -ing (background action)\n   I was walking when it started raining.\n\n4. Comparisons: as...as, not as...as, the more...the more\n\n5. Opinions: In my opinion, I believe, However, Moreover", exercises: [
        { q: "The school ___ built in 2010.", options: ["is", "was", "were"], answer: 1, explanation: "Past passive: was built." },
        { q: "You ___ revise for the exam.", options: ["should", "shouldn't", "mustn't"], answer: 0, explanation: "Advice → should." },
        { q: "I ___ reading when the bell rang.", options: ["am", "was", "were"], answer: 1, explanation: "Past continuous: was reading." },
        { q: "She's ___ smart ___ her sister.", options: ["as / as", "more / than", "most / of"], answer: 0, explanation: "Equal → as...as." },
        { q: "___ my opinion, sports are important.", options: ["At", "In", "On"], answer: 1, explanation: "In my opinion." },
        { q: "The more you practice, the ___ you get.", options: ["good", "better", "best"], answer: 1, explanation: "The more...the better." }
      ]
    },
    vocabulary: [
      { word: "equipped", meaning: "provided with the necessary tools or items", synonym: "fitted", example: "Equipped with modern technology." },
      { word: "rehearsing", meaning: "practicing a performance before the real event", synonym: "practicing", example: "They were rehearsing their scene." },
      { word: "invest", meaning: "to put money or effort into something for future benefit", synonym: "fund", example: "The school should invest in arts." },
      { word: "development", meaning: "the process of growing or improving", synonym: "growth", example: "Important for students' development." },
      { word: "equally", meaning: "to the same degree; in the same way", synonym: "just as", example: "Both are equally important." }
    ],
    quiz: [
      { q: "English ___ spoken worldwide.", options: ["is", "was", "were"], answer: 0, explanation: "Present passive: is spoken." },
      { q: "You ___ to see a doctor.", options: ["should", "ought", "had better"], answer: 1, explanation: "Ought TO (formal advice)." },
      { q: "While I ___ studying, the phone rang.", options: ["am", "was", "were"], answer: 1, explanation: "Past cont: was studying." },
      { q: "'Equipped' means provided with ___.", options: ["nothing", "tools", "problems"], answer: 1, explanation: "Equipped = fitted with tools." },
      { q: "___, I agree with the plan.", options: ["However", "Personally", "Moreover"], answer: 1, explanation: "Personal view → Personally." },
      { q: "The ___ you sleep, the more tired you are.", options: ["more", "less", "most"], answer: 1, explanation: "The less sleep → more tired." }
    ]
  },
  // ===================== WEEK 3: EXPANDING FLUENCY =====================
  { day: 15, week: 3, title: "The Person Who...", objective: "Use relative clauses to add information", grammarFocus: "Defining Relative Clauses: who, which, that, where",
    reading: { text: "Relative clauses help us describe people, things, and places without starting a new sentence.\n\nPeople — who/that:\n• The teacher who teaches us English is from Ireland.\n• The student that won the competition is my friend.\n\nThings — which/that:\n• The book which I borrowed was excellent.\n• The phone that I bought last week is already broken!\n\nPlaces — where:\n• The school where I study is very modern.\n• The park where we play football is near my house.\n\nTime — when:\n• I remember the day when we first met.\n• Summer is the time when most people travel.\n\nUsing relative clauses makes your writing more detailed and interesting. Instead of two short sentences, you can combine them into one.", topic: "Relative Clauses" },
    comprehension: [
      { q: "For people, we use ___ or 'that'.", type: "mc", options: ["which", "where", "who", "when"], answer: 2, explanation: "People → who/that." },
      { q: "For things, we use ___ or 'that'.", type: "mc", options: ["who", "where", "which", "when"], answer: 2, explanation: "Things → which/that." },
      { q: "For places, we use 'who'. True or False?", type: "tf", answer: "false", explanation: "Places → 'where,' not 'who.'" },
      { q: "Where is the teacher from?", type: "mc", options: ["England", "Scotland", "Ireland", "Wales"], answer: 2, explanation: "'From Ireland.'" },
      { q: "What happened to the phone?", type: "mc", options: ["It was lost", "It was stolen", "It broke", "It was expensive"], answer: 2, explanation: "'Already broken!'" },
      { q: "Why should you use relative clauses?", type: "mc", options: ["To write less", "To make writing more detailed", "To confuse people", "To save time"], answer: 1, explanation: "'Makes your writing more detailed and interesting.'" }
    ],
    grammar: { explanation: "Defining Relative Clauses add essential information:\n\nWHO/THAT = people:\n• The girl who sits next to me is kind.\n• The man that helped us was a teacher.\n\nWHICH/THAT = things:\n• The film which we watched was boring.\n• The cake that she made was delicious.\n\nWHERE = places:\n• The café where we met is closing.\n• The city where I was born is very old.\n\nWHEN = time:\n• I remember the year when I started school.\n\nNote: In defining clauses, 'that' can replace 'who' or 'which.'", exercises: [
        { q: "The boy ___ won the race is my cousin.", options: ["which", "who", "where"], answer: 1, explanation: "Person → who." },
        { q: "The book ___ I read was interesting.", options: ["who", "which", "where"], answer: 1, explanation: "Thing → which." },
        { q: "The school ___ I study is near the park.", options: ["who", "which", "where"], answer: 2, explanation: "Place → where." },
        { q: "The teacher ___ helped me was very kind.", options: ["which", "who", "where"], answer: 1, explanation: "Person → who." },
        { q: "The film ___ we watched was funny.", options: ["who", "that", "where"], answer: 1, explanation: "Thing → that (or which)." }
      ]
    },
    vocabulary: [
      { word: "relative clause", meaning: "a part of a sentence that gives more information about a noun", synonym: "descriptive clause", example: "The book which I read was good." },
      { word: "essential", meaning: "absolutely necessary; very important", synonym: "vital", example: "Relative clauses add essential information." },
      { word: "detailed", meaning: "including lots of information", synonym: "thorough", example: "Makes your writing more detailed." },
      { word: "combine", meaning: "to join two or more things together", synonym: "merge", example: "Combine two sentences into one." },
      { word: "borrowed", meaning: "took something with permission and will return it", synonym: "took temporarily", example: "The book which I borrowed." }
    ],
    quiz: [
      { q: "The woman ___ lives next door is a doctor.", options: ["which", "who", "where"], answer: 1, explanation: "Person → who." },
      { q: "'Essential' means very ___.", options: ["boring", "important", "cheap"], answer: 1, explanation: "Essential = necessary." },
      { q: "The house ___ I grew up is in London.", options: ["who", "which", "where"], answer: 2, explanation: "Place → where." },
      { q: "'Combine' means to ___ together.", options: ["break", "join", "hide"], answer: 1, explanation: "Combine = join." }
    ]
  },

  { day: 16, week: 3, title: "Real or Imaginary?", objective: "Compare first and second conditionals", grammarFocus: "First vs Second Conditional",
    reading: { text: "What's the difference between 'If I pass the exam' and 'If I won the lottery'? One is possible, the other is imaginary!\n\nFirst Conditional — real/possible situations:\n• If it rains tomorrow, I will take an umbrella. (It might rain — possible!)\n• If you study hard, you will pass the exam.\n• If she arrives early, we will go to the cinema.\n\nSecond Conditional — imaginary/unreal situations:\n• If I won the lottery, I would buy a big house. (I probably won't win — imaginary!)\n• If I could fly, I would visit every country.\n• If I were the president, I would make education free.\n\nFirst conditional = if + present, will + base verb (real)\nSecond conditional = if + past, would + base verb (unreal)\n\nChoose the right one based on how likely the situation is!", topic: "Conditionals" },
    comprehension: [
      { q: "First conditional is for ___ situations.", type: "mc", options: ["Imaginary", "Impossible", "Real/possible", "Past"], answer: 2, explanation: "First conditional = real, possible." },
      { q: "Second conditional is for ___ situations.", type: "mc", options: ["Real", "Future", "Imaginary/unreal", "Past"], answer: 2, explanation: "Second conditional = imaginary." },
      { q: "'If it rains' is second conditional. True or False?", type: "tf", answer: "false", explanation: "'If it rains' = first conditional (possible)." },
      { q: "In first conditional, after 'if' we use ___.", options: ["past simple", "present simple", "would"], answer: 1, explanation: "First: if + present simple." },
      { q: "In second conditional, after 'if' we use ___.", options: ["present simple", "past simple", "will"], answer: 1, explanation: "Second: if + past simple." },
      { q: "Which sentence is imaginary?", type: "mc", options: ["If I study, I will pass.", "If I could fly, I would travel.", "If it snows, I will stay home.", "If she calls, I will answer."], answer: 1, explanation: "'If I could fly' = impossible/imaginary." }
    ],
    grammar: { explanation: "First Conditional (real possibility):\nIf + present simple, will + base verb\n• If you help me, I will help you.\n• If the weather is nice, we will go out.\n\nSecond Conditional (imaginary):\nIf + past simple, would + base verb\n• If I had more money, I would travel.\n• If she were here, she would know what to do.\n\nHow to choose:\n• Real/possible → First conditional\n• Imaginary/unreal → Second conditional\n\nExample:\n• If I see her (possible), I will tell her.\n• If I saw a ghost (unlikely), I would scream.", exercises: [
        { q: "If it rains, I ___ stay home. (possible)", options: ["will", "would"], answer: 0, explanation: "Possible → first conditional: will." },
        { q: "If I ___ rich, I would buy a yacht. (imaginary)", options: ["am", "were", "will be"], answer: 1, explanation: "Imaginary → second: were." },
        { q: "If she studies, she ___ pass. (likely)", options: ["will", "would"], answer: 0, explanation: "Likely → first: will." },
        { q: "If I ___ fly, I would go everywhere. (imaginary)", options: ["can", "could", "will"], answer: 1, explanation: "Imaginary → could." },
        { q: "If he ___ harder, he will succeed. (real advice)", options: ["works", "worked", "would work"], answer: 0, explanation: "First conditional: if + present → works." }
      ]
    },
    vocabulary: [
      { word: "imaginary", meaning: "not real; existing only in your mind", synonym: "unreal", example: "Winning the lottery is imaginary for most." },
      { word: "possible", meaning: "able to happen; not impossible", synonym: "likely", example: "Rain tomorrow is possible." },
      { word: "unlikely", meaning: "probably won't happen", synonym: "improbable", example: "Seeing a ghost is unlikely." },
      { word: "lottery", meaning: "a game where you can win money by luck", synonym: "—", example: "If I won the lottery..." },
      { word: "situation", meaning: "the conditions or circumstances at a particular time", synonym: "circumstance", example: "Choose based on the situation." }
    ],
    quiz: [
      { q: "If it snows, I ___ build a snowman. (possible)", options: ["will", "would"], answer: 0, explanation: "Possible → will." },
      { q: "'Imaginary' means ___.", options: ["real", "not real", "old"], answer: 1, explanation: "Imaginary = not real." },
      { q: "If I ___ you, I would apologize.", options: ["am", "were", "will be"], answer: 1, explanation: "Imaginary → were." },
      { q: "'Unlikely' means probably ___ happen.", options: ["will", "won't", "might"], answer: 1, explanation: "Unlikely = probably won't." }
    ]
  },

  { day: 17, week: 3, title: "You Must / You Don't Have To", objective: "Distinguish between obligation, no obligation, and prohibition", grammarFocus: "Must / Have to / Don't have to / Mustn't",
    reading: { text: "Different rules have different levels of strength:\n\nMust / Have to — obligation (you need to do this):\n• You must wear a seatbelt in a car. (It's the law!)\n• Students have to wear a uniform at this school.\n• I have to finish my homework before I go out.\n\nMustn't — prohibition (you are NOT allowed):\n• You mustn't use your phone during the exam.\n• You mustn't park here — it's a fire exit.\n\nDon't have to — no obligation (it's your choice):\n• You don't have to wear a tie on Fridays. (You can if you want.)\n• We don't have to bring lunch — the school provides it.\n\nBe careful! 'Mustn't' and 'don't have to' are very different:\n• You mustn't run = You are NOT allowed to run.\n• You don't have to run = You can walk. Running is not necessary.", topic: "Rules & Obligations" },
    comprehension: [
      { q: "'Must' expresses ___.", type: "mc", options: ["Advice", "Obligation", "Permission", "Choice"], answer: 1, explanation: "Must = you need to do it." },
      { q: "'Mustn't' means you ___.", type: "mc", options: ["Should try", "Are not allowed", "Don't need to", "Can if you want"], answer: 1, explanation: "Mustn't = NOT allowed." },
      { q: "'Don't have to' means it's obligatory. True or False?", type: "tf", answer: "false", explanation: "'Don't have to' = it's your choice, not obligatory." },
      { q: "You ___ wear a seatbelt.", type: "mc", options: ["don't have to", "mustn't", "must"], answer: 2, explanation: "It's the law → must." },
      { q: "You ___ use your phone in the exam.", type: "mc", options: ["must", "don't have to", "mustn't"], answer: 2, explanation: "Not allowed → mustn't." },
      { q: "You ___ wear a tie on Friday.", type: "mc", options: ["must", "don't have to", "mustn't"], answer: 1, explanation: "It's optional → don't have to." }
    ],
    grammar: { explanation: "Must = strong obligation (often rules/laws):\n• You must be quiet in the library.\n\nHave to = obligation (often external rules):\n• I have to wear a uniform. (school rule)\n• She has to work on Saturdays. (boss says)\n\nMustn't = prohibition (NOT allowed):\n• You mustn't smoke here.\n• We mustn't be late.\n\nDon't have to = no obligation (optional):\n• You don't have to come. (It's your choice.)\n• She doesn't have to work tomorrow. (It's her day off.)\n\nKey: mustn't ≠ don't have to!\nMustn't = forbidden\nDon't have to = not necessary", exercises: [
        { q: "You ___ drive without a license. (forbidden)", options: ["must", "mustn't", "don't have to"], answer: 1, explanation: "Forbidden → mustn't." },
        { q: "You ___ bring a pen to the exam. (necessary)", options: ["must", "mustn't", "don't have to"], answer: 0, explanation: "Necessary → must." },
        { q: "You ___ buy a gift. It's optional.", options: ["must", "mustn't", "don't have to"], answer: 2, explanation: "Optional → don't have to." },
        { q: "She ___ to finish by Friday. (obligation)", options: ["must", "has", "doesn't have"], answer: 1, explanation: "Has to = obligation." },
        { q: "You ___ touch that! It's dangerous.", options: ["must", "mustn't", "don't have to"], answer: 1, explanation: "Dangerous/forbidden → mustn't." }
      ]
    },
    vocabulary: [
      { word: "obligation", meaning: "something you must do; a duty", synonym: "duty", example: "Wearing a seatbelt is an obligation." },
      { word: "prohibition", meaning: "a rule that stops you from doing something", synonym: "ban", example: "Phone use in exams is a prohibition." },
      { word: "optional", meaning: "you can choose to do it or not", synonym: "voluntary", example: "Wearing a tie is optional." },
      { word: "necessary", meaning: "needed; you must have or do it", synonym: "required", example: "A pen is necessary for the exam." },
      { word: "forbidden", meaning: "not allowed; banned", synonym: "prohibited", example: "Smoking here is forbidden." }
    ],
    quiz: [
      { q: "You ___ cheat in exams. (not allowed)", options: ["must", "mustn't", "don't have to"], answer: 1, explanation: "Not allowed → mustn't." },
      { q: "'Optional' means your ___.", options: ["duty", "choice", "problem"], answer: 1, explanation: "Optional = you choose." },
      { q: "You ___ attend. It's up to you.", options: ["must", "mustn't", "don't have to"], answer: 2, explanation: "Your choice → don't have to." },
      { q: "'Forbidden' means not ___.", options: ["expensive", "allowed", "important"], answer: 1, explanation: "Forbidden = not allowed." }
    ]
  },

  { day: 18, week: 3, title: "Have You Seen vs Did You See?", objective: "Distinguish present perfect from past simple", grammarFocus: "Present Perfect vs Past Simple",
    reading: { text: "When do we use present perfect and when do we use past simple?\n\nPast Simple — finished time (we know WHEN):\n• I visited Paris last summer. (When? Last summer.)\n• She graduated in 2022. (When? In 2022.)\n• We moved here three years ago.\n\nPresent Perfect — unfinished time or no specific time:\n• I have visited Paris. (Sometime in my life — we don't say when.)\n• She has graduated from university. (The result matters now.)\n• Have you ever been to Japan?\n\nCompare:\n• I saw that film yesterday. (past simple — specific time)\n• I have seen that film. (present perfect — sometime before now)\n\n• He lived in London for five years. (He doesn't live there now.)\n• He has lived in London for five years. (He still lives there now.)", topic: "Tense Comparison" },
    comprehension: [
      { q: "Past simple is for ___ time.", type: "mc", options: ["Unknown", "Finished/specific", "Unfinished", "Future"], answer: 1, explanation: "Past simple = finished, specific time." },
      { q: "Present perfect is for ___ time.", type: "mc", options: ["Specific", "Yesterday", "Unfinished or no specific time", "Tomorrow"], answer: 2, explanation: "Present perfect = no specific time or still relevant." },
      { q: "'I visited Paris last year' uses present perfect. True or False?", type: "tf", answer: "false", explanation: "'Last year' = specific time → past simple." },
      { q: "'He has lived in London for 5 years' means he ___.", type: "mc", options: ["Left London", "Still lives there", "Will move soon", "Visited once"], answer: 1, explanation: "Has lived (present perfect) = still there now." },
      { q: "'He lived in London for 5 years' means he ___.", type: "mc", options: ["Still lives there", "Doesn't live there now", "Just arrived", "Will go"], answer: 1, explanation: "Lived (past simple) = doesn't live there anymore." },
      { q: "Which is correct: 'I have seen it ___'?", type: "mc", options: ["yesterday", "last week", "(no time word)", "in 2020"], answer: 2, explanation: "Present perfect doesn't use specific past time." }
    ],
    grammar: { explanation: "Past Simple → specific finished time:\nTime words: yesterday, last week, in 2020, ago, when I was young\n• I went to Egypt in 2019.\n• Did you see the match last night?\n\nPresent Perfect → no specific time OR still relevant now:\nTime words: ever, never, already, yet, just, for, since\n• I have been to Egypt. (sometime — don't say when)\n• Have you ever tried sushi?\n• She has just arrived.\n\nRule: If you say WHEN → past simple\nIf you DON'T say when → present perfect", exercises: [
        { q: "I ___ that film last night.", options: ["have seen", "saw", "see"], answer: 1, explanation: "'Last night' = specific → past simple: saw." },
        { q: "She ___ to Japan three times.", options: ["went", "has been", "goes"], answer: 1, explanation: "No specific time → present perfect: has been." },
        { q: "We ___ here in 2020.", options: ["have moved", "moved", "move"], answer: 1, explanation: "'In 2020' = specific → past simple: moved." },
        { q: "I ___ already finished my homework.", options: ["have", "had", "did"], answer: 0, explanation: "'Already' → present perfect: have finished." },
        { q: "___ you ever eaten Indian food?", options: ["Did", "Have", "Do"], answer: 1, explanation: "'Ever' → present perfect: Have you ever." }
      ]
    },
    vocabulary: [
      { word: "specific", meaning: "clear and exact; not general", synonym: "particular", example: "A specific time like 'yesterday.'" },
      { word: "relevant", meaning: "connected to what is happening now", synonym: "related", example: "The result is still relevant now." },
      { word: "graduated", meaning: "completed school or university and got a qualification", synonym: "finished school", example: "She graduated in 2022." },
      { word: "distinguish", meaning: "to recognize the difference between two things", synonym: "tell apart", example: "Distinguish present perfect from past simple." },
      { word: "unfinished", meaning: "not yet complete", synonym: "ongoing", example: "An unfinished time period." }
    ],
    quiz: [
      { q: "I ___ her yesterday.", options: ["have seen", "saw"], answer: 1, explanation: "'Yesterday' → past simple." },
      { q: "___ you ever been to London?", options: ["Did", "Have"], answer: 1, explanation: "'Ever' → present perfect." },
      { q: "'Specific' means ___.", options: ["vague", "exact", "unknown"], answer: 1, explanation: "Specific = clear and exact." },
      { q: "She ___ just left.", options: ["has", "did", "was"], answer: 0, explanation: "'Just' → present perfect: has left." }
    ]
  },

  { day: 19, week: 3, title: "Writing a Book Review", objective: "Write structured opinions about books and films", grammarFocus: "Review Writing: opinion adjectives + structure",
    reading: { text: "Book Review: 'Wonder' by R.J. Palacio\n\nIntroduction:\n'Wonder' is a novel about a boy called August who has a facial difference. The story follows his first year at a mainstream school.\n\nSummary:\nAugust, or 'Auggie,' has been homeschooled all his life. When he starts Year 5, he faces staring, bullying, and loneliness. However, he also finds true friendship and shows incredible courage.\n\nOpinion:\nI found this book deeply moving. The characters are well-developed and realistic. The story is told from different perspectives, which makes it more interesting. I particularly enjoyed the chapters from Auggie's sister's point of view.\n\nRecommendation:\nI would highly recommend this book to anyone aged 10 and above. It teaches important lessons about kindness, acceptance, and being yourself. Overall, it is one of the best books I have ever read.", topic: "Writing Reviews" },
    comprehension: [
      { q: "What is 'Wonder' about?", type: "mc", options: ["A scientist", "A boy with a facial difference", "A detective", "An athlete"], answer: 1, explanation: "'A boy called August who has a facial difference.'" },
      { q: "What does August face at school?", type: "mc", options: ["Only fun", "Staring and bullying", "Easy friendships", "Boredom"], answer: 1, explanation: "'Staring, bullying, and loneliness.'" },
      { q: "The story is told from only one perspective. True or False?", type: "tf", answer: "false", explanation: "'Told from different perspectives.'" },
      { q: "The reviewer found the book ___.", type: "mc", options: ["Boring", "Confusing", "Deeply moving", "Too long"], answer: 2, explanation: "'I found this book deeply moving.'" },
      { q: "Who would the reviewer recommend it to?", type: "mc", options: ["Only adults", "Anyone aged 10+", "Only girls", "Only teachers"], answer: 1, explanation: "'Anyone aged 10 and above.'" },
      { q: "What does the book teach about?", type: "mc", options: ["Science", "Kindness and acceptance", "History", "Sports"], answer: 1, explanation: "'Kindness, acceptance, and being yourself.'" }
    ],
    grammar: { explanation: "Review structure:\n\n1. Introduction: Title, author, what it's about\n• 'Wonder' is a novel about...\n\n2. Summary: Brief plot without spoilers\n• The story follows...\n\n3. Opinion: What you thought\n• I found it... / I thought it was... / I particularly enjoyed...\n\n4. Recommendation: Who should read/watch it\n• I would recommend it to... / Overall, it is...\n\nUseful opinion adjectives:\nPositive: fascinating, moving, gripping, hilarious, thought-provoking\nNegative: dull, predictable, disappointing, confusing, slow\nNeutral: interesting, unusual, average, acceptable", exercises: [
        { q: "I ___ this film very entertaining.", options: ["found", "made", "did"], answer: 0, explanation: "I found it + adjective (opinion)." },
        { q: "I would ___ recommend this book.", options: ["high", "highly", "higher"], answer: 1, explanation: "Highly recommend (adverb)." },
        { q: "'The characters are well-___.'", options: ["developed", "developing", "develop"], answer: 0, explanation: "Well-developed = detailed characters." },
        { q: "The film was ___. I couldn't stop watching.", options: ["boring", "gripping", "slow"], answer: 1, explanation: "Gripping = couldn't stop watching." },
        { q: "___, it was an excellent book.", options: ["Firstly", "Overall", "However"], answer: 1, explanation: "Overall = in general (conclusion)." }
      ]
    },
    vocabulary: [
      { word: "moving", meaning: "causing strong emotions; touching", synonym: "touching", example: "A deeply moving story." },
      { word: "perspectives", meaning: "different people's points of view", synonym: "viewpoints", example: "Told from different perspectives." },
      { word: "recommend", meaning: "to suggest that someone should try something", synonym: "suggest", example: "I would recommend this book." },
      { word: "realistic", meaning: "seeming like real life", synonym: "true to life", example: "The characters are realistic." },
      { word: "acceptance", meaning: "agreeing that something or someone is OK as they are", synonym: "tolerance", example: "It teaches acceptance." }
    ],
    quiz: [
      { q: "I ___ the film very boring.", options: ["found", "made", "took"], answer: 0, explanation: "I found it + adjective." },
      { q: "'Moving' means causing strong ___.", options: ["pain", "emotions", "laughter"], answer: 1, explanation: "Moving = emotionally touching." },
      { q: "I would ___ recommend it.", options: ["high", "highly", "higher"], answer: 1, explanation: "Adverb: highly." },
      { q: "'Realistic' means like ___.", options: ["fantasy", "real life", "a cartoon"], answer: 1, explanation: "Realistic = true to life." }
    ]
  },

  { day: 20, week: 3, title: "Global Issues in the News", objective: "Read about world issues and use passive voice in context", grammarFocus: "Passive Voice in News Reports",
    reading: { text: "Here are today's top stories from around the world:\n\nClimate: A new report was published by the United Nations yesterday. It is estimated that global temperatures will rise by 1.5°C by 2030. Action must be taken immediately, scientists say.\n\nTechnology: A new app has been developed by students in South Korea. The app is designed to help elderly people use smartphones more easily. It has already been downloaded over one million times.\n\nHealth: A new hospital is being built in rural India. The hospital, which is funded by an international charity, will serve over 200,000 people. It is expected to be completed by next year.\n\nEducation: Over 100 schools in Africa have been given free internet access through a new program. The project was launched by a tech company and is supported by several governments.", topic: "World News" },
    comprehension: [
      { q: "Who published the climate report?", type: "mc", options: ["BBC", "The United Nations", "A university", "NASA"], answer: 1, explanation: "'Published by the United Nations.'" },
      { q: "What was developed in South Korea?", type: "mc", options: ["A robot", "An app for elderly people", "A car", "A game"], answer: 1, explanation: "'A new app to help elderly people.'" },
      { q: "The hospital in India is already finished. True or False?", type: "tf", answer: "false", explanation: "'Is being built' — still under construction." },
      { q: "How many times has the app been downloaded?", type: "mc", options: ["100,000", "500,000", "Over 1 million", "10 million"], answer: 2, explanation: "'Over one million times.'" },
      { q: "How many schools received free internet?", type: "mc", options: ["50", "Over 100", "200", "500"], answer: 1, explanation: "'Over 100 schools.'" },
      { q: "Who launched the internet program?", type: "mc", options: ["A charity", "A government", "A tech company", "A school"], answer: 2, explanation: "'Launched by a tech company.'" }
    ],
    grammar: { explanation: "Passive voice is very common in news reports:\n\nPresent passive: is/are + PP\n• The app is designed to help people.\n• Action must be taken.\n\nPast passive: was/were + PP\n• The report was published yesterday.\n• The project was launched.\n\nPresent perfect passive: has/have been + PP\n• The app has been downloaded a million times.\n• Schools have been given free internet.\n\nPresent continuous passive: is/are being + PP\n• A hospital is being built.\n• New rules are being introduced.\n\nWhy passive in news? The ACTION and RESULT are more important than who did it.", exercises: [
        { q: "The school ___ built last year.", options: ["is", "was", "has been"], answer: 1, explanation: "'Last year' = past passive: was built." },
        { q: "The app ___ already been downloaded.", options: ["is", "was", "has"], answer: 2, explanation: "Present perfect passive: has been downloaded." },
        { q: "A new bridge ___ being built right now.", options: ["is", "was", "has"], answer: 0, explanation: "Right now → present continuous passive: is being built." },
        { q: "Over 100 books ___ donated to the library.", options: ["was", "were", "is"], answer: 1, explanation: "100 books (plural, past) → were donated." },
        { q: "The results ___ published next week.", options: ["will be", "were", "are being"], answer: 0, explanation: "Next week → future passive: will be published." }
      ]
    },
    vocabulary: [
      { word: "estimated", meaning: "calculated roughly; not exact", synonym: "approximately calculated", example: "It is estimated that temperatures will rise." },
      { word: "launched", meaning: "started or introduced for the first time", synonym: "introduced", example: "The project was launched." },
      { word: "funded", meaning: "provided with money for a purpose", synonym: "financed", example: "Funded by an international charity." },
      { word: "elderly", meaning: "old people", synonym: "senior / aged", example: "Help elderly people use smartphones." },
      { word: "rural", meaning: "in the countryside, not the city", synonym: "countryside", example: "A hospital in rural India." }
    ],
    quiz: [
      { q: "The program ___ launched last month.", options: ["is", "was", "has been"], answer: 1, explanation: "'Last month' → past passive: was." },
      { q: "'Launched' means ___.", options: ["ended", "started", "cancelled"], answer: 1, explanation: "Launched = introduced/started." },
      { q: "A new park ___ being built.", options: ["is", "was", "has"], answer: 0, explanation: "Now → is being built." },
      { q: "'Rural' means in the ___.", options: ["city", "countryside", "sea"], answer: 1, explanation: "Rural = countryside." }
    ]
  },

  // DAY 21 — REVIEW
  { day: 21, week: 3, title: "Week 3 Review!", objective: "Review relative clauses, conditionals, modals, tense comparison, reviews, news passive", grammarFocus: "Week 3 Review",
    reading: { text: "End of Term Report — Year 9 English\n\nThis term, students have made excellent progress. The class, which started the term with basic essay skills, has developed sophisticated writing techniques.\n\nIf students continue working at this level, they will achieve great results in the summer exams. However, they must revise regularly — they mustn't leave everything to the last minute. They don't have to study every night, but they should create a revision timetable.\n\nA new reading program was introduced this term. Over 200 books have been borrowed from the library since September. The program has been very popular with students.\n\nOne student said: \"The teacher who taught us essay writing was amazing. I found the lessons incredibly useful. I would highly recommend this course to next year's students.\"\n\nOverall, this has been a productive and enjoyable term.", topic: "Term Report" },
    comprehension: [
      { q: "What have students developed?", type: "mc", options: ["Sports skills", "Writing techniques", "Art skills", "Music ability"], answer: 1, explanation: "'Developed sophisticated writing techniques.'" },
      { q: "What must students do?", type: "mc", options: ["Study every night", "Revise regularly", "Read 50 books", "Write essays daily"], answer: 1, explanation: "'They must revise regularly.'" },
      { q: "Students have to study every night. True or False?", type: "tf", answer: "false", explanation: "'They don't have to study every night.' It's not required." },
      { q: "How many books have been borrowed?", type: "mc", options: ["Over 100", "Over 200", "Over 300", "Over 500"], answer: 1, explanation: "'Over 200 books have been borrowed.'" },
      { q: "What did the student find 'incredibly useful'?", type: "mc", options: ["Sports lessons", "Essay writing lessons", "Art classes", "Science experiments"], answer: 1, explanation: "'The lessons incredibly useful.'" },
      { q: "How is the term described overall?", type: "mc", options: ["Boring", "Difficult", "Productive and enjoyable", "Average"], answer: 2, explanation: "'A productive and enjoyable term.'" }
    ],
    grammar: { explanation: "Week 3 Review:\n\n1. Relative Clauses: who (people), which (things), where (places)\n2. First vs Second Conditional:\n   Real: If + present, will | Imaginary: If + past, would\n3. Modals: must (obligation), mustn't (forbidden), don't have to (optional)\n4. Present Perfect vs Past Simple:\n   Specific time → past simple | No time / still relevant → present perfect\n5. Review Writing: Introduction → Summary → Opinion → Recommendation\n6. News Passive: was published, has been downloaded, is being built", exercises: [
        { q: "The teacher ___ helped me was great.", options: ["which", "who", "where"], answer: 1, explanation: "Person → who." },
        { q: "If it rains, I ___ stay home.", options: ["will", "would"], answer: 0, explanation: "Possible → first conditional: will." },
        { q: "You ___ cheat in exams.", options: ["must", "mustn't", "don't have to"], answer: 1, explanation: "Forbidden → mustn't." },
        { q: "I ___ her yesterday.", options: ["have seen", "saw", "see"], answer: 1, explanation: "'Yesterday' → past simple: saw." },
        { q: "The school ___ built in 1995.", options: ["is", "was", "has been"], answer: 1, explanation: "1995 = specific past → was built." },
        { q: "I ___ the film very entertaining.", options: ["found", "made", "took"], answer: 0, explanation: "I found it + adjective." }
      ]
    },
    vocabulary: [
      { word: "productive", meaning: "achieving a lot; making good progress", synonym: "effective", example: "A productive term." },
      { word: "techniques", meaning: "methods or ways of doing something skillfully", synonym: "methods", example: "Developed writing techniques." },
      { word: "regularly", meaning: "at consistent intervals; often", synonym: "consistently", example: "Revise regularly." },
      { word: "introduced", meaning: "brought in for the first time", synonym: "launched", example: "A new program was introduced." },
      { word: "incredibly", meaning: "to a very great degree; extremely", synonym: "extremely", example: "Incredibly useful." }
    ],
    quiz: [
      { q: "The café ___ we met is closed.", options: ["who", "which", "where"], answer: 2, explanation: "Place → where." },
      { q: "If I ___ rich, I would travel.", options: ["am", "were", "will be"], answer: 1, explanation: "Imaginary → were." },
      { q: "You ___ come. It's optional.", options: ["must", "mustn't", "don't have to"], answer: 2, explanation: "Optional → don't have to." },
      { q: "___ you ever been to Paris?", options: ["Did", "Have", "Are"], answer: 1, explanation: "'Ever' → present perfect." },
      { q: "'Productive' means achieving ___.", options: ["nothing", "a lot", "problems"], answer: 1, explanation: "Productive = effective." },
      { q: "The bridge ___ being repaired now.", options: ["is", "was", "has"], answer: 0, explanation: "Now → present continuous passive." }
    ]
  },

  // ===================== WEEK 4: MASTERY & ASSESSMENT =====================
  { day: 22, week: 4, title: "Making Plans", objective: "Compare going to vs will for plans and predictions", grammarFocus: "Going to vs Will",
    reading: { text: "What's the difference between 'going to' and 'will'?\n\nGoing to — plans already decided:\n• I'm going to study medicine at university. (I've already decided.)\n• We're going to visit our grandparents this weekend. (It's planned.)\n• Look at those clouds! It's going to rain. (Evidence now → prediction.)\n\nWill — decisions made now / predictions without evidence:\n• \"The phone's ringing.\" \"I'll answer it.\" (Decision made right now.)\n• I think robots will replace many jobs in the future. (General prediction.)\n• Don't worry — I'll help you with your homework. (Offer/promise.)\n\nBoth are about the future, but they're used differently. Choose 'going to' for plans and evidence-based predictions. Choose 'will' for instant decisions, offers, and general predictions.", topic: "Future Plans" },
    comprehension: [
      { q: "'Going to' is for ___.", type: "mc", options: ["Past events", "Plans already decided", "Instant decisions", "Habits"], answer: 1, explanation: "Going to = plans already made." },
      { q: "'Will' is used for instant ___.", type: "mc", options: ["Plans", "Memories", "Decisions", "Regrets"], answer: 2, explanation: "Will = decisions made at the moment." },
      { q: "'Look at those clouds! It's going to rain' uses evidence. True or False?", type: "tf", answer: "true", explanation: "You can SEE the clouds → evidence-based prediction → going to." },
      { q: "\"I'll answer it\" is a ___.", type: "mc", options: ["Plan", "Promise", "Decision made now", "Past event"], answer: 2, explanation: "Phone rings → decision right now → will." },
      { q: "For offers, we use ___.", type: "mc", options: ["going to", "will", "past simple"], answer: 1, explanation: "Offers: I'll help you = will." },
      { q: "For evidence-based predictions, we use ___.", type: "mc", options: ["will", "going to", "past simple"], answer: 1, explanation: "Evidence now → going to." }
    ],
    grammar: { explanation: "Going to — pre-planned:\n• I'm going to start a new course. (decided before)\n• She's going to move to London. (plan exists)\n• It's going to snow. (I can see dark clouds — evidence)\n\nWill — spontaneous/general:\n• I'll have the chicken, please. (deciding now)\n• I'll call you later. (promise)\n• I think she'll win. (general prediction)\n• Shall I help? / I'll carry that for you. (offer)\n\nKey test: Was it decided BEFORE this moment?\nYes → going to | No → will", exercises: [
        { q: "I've decided. I ___ study law.", options: ["will", "am going to"], answer: 1, explanation: "Already decided → going to." },
        { q: "\"It's cold.\" \"I ___ close the window.\"", options: ["will", "am going to"], answer: 0, explanation: "Decision now → will." },
        { q: "Look! The bus ___ leave without us!", options: ["will", "is going to"], answer: 1, explanation: "Evidence (you can see) → going to." },
        { q: "I think it ___ be sunny tomorrow.", options: ["will", "is going to"], answer: 0, explanation: "General prediction → will." },
        { q: "We ___ have a party next Saturday. It's all planned.", options: ["will", "are going to"], answer: 1, explanation: "Pre-planned → going to." }
      ]
    },
    vocabulary: [
      { word: "spontaneous", meaning: "done without planning; on impulse", synonym: "unplanned", example: "Will is for spontaneous decisions." },
      { word: "evidence", meaning: "signs or proof that something is true", synonym: "proof", example: "Dark clouds are evidence of rain." },
      { word: "prediction", meaning: "saying what you think will happen in the future", synonym: "forecast", example: "A prediction about the weather." },
      { word: "instant", meaning: "happening right now; immediate", synonym: "immediate", example: "An instant decision." },
      { word: "replace", meaning: "to take the place of something", synonym: "substitute", example: "Robots will replace many jobs." }
    ],
    quiz: [
      { q: "\"Need help?\" \"I ___ carry it.\"", options: ["will", "am going to"], answer: 0, explanation: "Offer now → will." },
      { q: "'Spontaneous' means ___.", options: ["planned", "unplanned", "delayed"], answer: 1, explanation: "Spontaneous = on impulse." },
      { q: "We ___ fly to Paris next month. (booked)", options: ["will", "are going to"], answer: 1, explanation: "Already booked → going to." },
      { q: "I think she ___ pass the exam.", options: ["will", "is going to"], answer: 0, explanation: "General prediction → will." }
    ]
  },

  { day: 23, week: 4, title: "Writing a Formal Email", objective: "Write polite formal emails with correct register", grammarFocus: "Formal Register + Polite Requests",
    reading: { text: "Formal emails are used for teachers, employers, and organisations.\n\nExample:\n\nSubject: Request for Information — Summer Program\n\nDear Mr Henderson,\n\nI am writing to enquire about the Summer Science Program at your institution. I am a Year 9 student at Greenfield Academy and I am very interested in applying.\n\nI would be grateful if you could send me information about the application deadline, the program dates, and the cost. I would also like to know whether accommodation is provided.\n\nThank you for your time. I look forward to hearing from you.\n\nYours sincerely,\nAisha Mohammed\n\nNotice the formal language: 'I am writing to enquire' (not 'I want to know'), 'I would be grateful if you could' (not 'Can you'), 'Yours sincerely' (not 'Bye').", topic: "Formal Writing" },
    comprehension: [
      { q: "Who is the email for?", type: "mc", options: ["A friend", "A teacher/employer", "A family member", "A classmate"], answer: 1, explanation: "Formal emails are for teachers, employers, organisations." },
      { q: "What does Aisha want?", type: "mc", options: ["A job", "Information about a program", "Help with homework", "A recommendation"], answer: 1, explanation: "'Enquire about the Summer Science Program.'" },
      { q: "Aisha writes 'Can you send me info?' True or False?", type: "tf", answer: "false", explanation: "She writes formally: 'I would be grateful if you could send me information.'" },
      { q: "How does the email end?", type: "mc", options: ["Bye", "See ya", "Yours sincerely", "Love"], answer: 2, explanation: "'Yours sincerely' is the formal closing." },
      { q: "What information does Aisha ask for?", type: "mc", options: ["Only the cost", "Deadline, dates, cost, accommodation", "Only the dates", "Only accommodation"], answer: 1, explanation: "She asks about deadline, dates, cost, and accommodation." },
      { q: "'I look forward to hearing from you' means ___.", type: "mc", options: ["I don't want a reply", "Please reply", "Goodbye forever", "I'm bored"], answer: 1, explanation: "It's a polite way of asking for a reply." }
    ],
    grammar: { explanation: "Formal email structure:\n\n1. Subject line: Clear and specific\n2. Greeting: Dear Mr/Ms + surname (Dear Mr Henderson)\n3. Opening: State your purpose\n   • I am writing to enquire about...\n   • I am writing to apply for...\n   • I am writing with regard to...\n4. Body: Details and requests\n   • I would be grateful if you could...\n   • Could you please inform me...\n   • I would also like to know...\n5. Closing: Thank and sign off\n   • Thank you for your time.\n   • I look forward to hearing from you.\n   • Yours sincerely, (if you know the name)\n   • Yours faithfully, (if you don't know the name)", exercises: [
        { q: "I am ___ to enquire about the job.", options: ["writing", "telling", "saying"], answer: 0, explanation: "Formal: I am writing to enquire." },
        { q: "I would be ___ if you could help.", options: ["happy", "grateful", "glad"], answer: 1, explanation: "Formal: I would be grateful." },
        { q: "If you know the person's name, end with 'Yours ___.'", options: ["faithfully", "sincerely", "truly"], answer: 1, explanation: "Know name → Yours sincerely." },
        { q: "I look forward to ___ from you.", options: ["hear", "hearing", "heard"], answer: 1, explanation: "Look forward to + verb-ing." },
        { q: "Start with 'Dear Mr ___.'", options: ["first name", "surname", "nickname"], answer: 1, explanation: "Formal: Dear Mr + surname." }
      ]
    },
    vocabulary: [
      { word: "enquire", meaning: "to ask for information formally", synonym: "ask about", example: "I am writing to enquire about..." },
      { word: "institution", meaning: "an organisation such as a school, university, or company", synonym: "organisation", example: "At your institution." },
      { word: "deadline", meaning: "the last date by which something must be done", synonym: "due date", example: "The application deadline." },
      { word: "accommodation", meaning: "a place to stay (room, hotel, etc.)", synonym: "lodging", example: "Is accommodation provided?" },
      { word: "sincerely", meaning: "in a genuine and honest way (used in formal letters)", synonym: "truly", example: "Yours sincerely." }
    ],
    quiz: [
      { q: "Formal: 'I am writing to ___ about...'", options: ["ask", "enquire", "know"], answer: 1, explanation: "Formal → enquire." },
      { q: "'Deadline' means the ___ date.", options: ["first", "middle", "last"], answer: 2, explanation: "Deadline = final date." },
      { q: "I would be ___ if you could reply.", options: ["angry", "grateful", "bored"], answer: 1, explanation: "Polite: grateful." },
      { q: "'Accommodation' means a place to ___.", options: ["eat", "stay", "work"], answer: 1, explanation: "Accommodation = lodging." }
    ]
  },

  { day: 24, week: 4, title: "Although... Despite... However...", objective: "Use concessive linking words in essays", grammarFocus: "Concession: Although / Despite / However / Even though",
    reading: { text: "Concessive linking words show contrast — you admit one thing but argue another.\n\nAlthough + clause:\n• Although the test was difficult, most students passed.\n• I enjoyed the film although it was very long.\n\nEven though + clause (stronger than although):\n• Even though she studied all night, she failed the exam.\n\nDespite + noun/-ing:\n• Despite the rain, we went to the park.\n• Despite being tired, he continued working.\n\nIn spite of + noun/-ing:\n• In spite of his age, he runs every day.\n\nHowever + new sentence:\n• The food was cold. However, it was still delicious.\n\nNevertheless (formal):\n• The project was risky. Nevertheless, they decided to go ahead.", topic: "Concession & Contrast" },
    comprehension: [
      { q: "'Although' is followed by ___.", type: "mc", options: ["A noun", "A clause (subject + verb)", "An adjective", "A number"], answer: 1, explanation: "Although + clause: Although it was difficult..." },
      { q: "'Despite' is followed by ___.", type: "mc", options: ["A clause", "A noun or -ing", "A full sentence", "Nothing"], answer: 1, explanation: "Despite + noun/-ing: Despite the rain..." },
      { q: "'Even though' is weaker than 'although'. True or False?", type: "tf", answer: "false", explanation: "'Even though' is STRONGER than 'although.'" },
      { q: "'However' starts a ___ sentence.", type: "mc", options: ["Same", "New", "Long", "Short"], answer: 1, explanation: "However starts a new sentence." },
      { q: "Which is correct?", type: "mc", options: ["Despite she was tired...", "Despite being tired...", "Despite was tired..."], answer: 1, explanation: "Despite + -ing: Despite being tired." },
      { q: "'Nevertheless' is ___.", type: "mc", options: ["Informal", "Formal", "Slang", "Incorrect"], answer: 1, explanation: "Nevertheless is a formal alternative to 'however.'" }
    ],
    grammar: { explanation: "Although / Even though + CLAUSE:\n• Although it rained, we had fun.\n• Even though he's young, he's very mature.\n\nDespite / In spite of + NOUN / -ING:\n• Despite the cost, they bought it.\n• In spite of feeling ill, she went to work.\n\nHowever / Nevertheless + NEW SENTENCE:\n• It was expensive. However, it was worth it.\n\nCommon mistake:\n✗ Despite it was raining... (WRONG — clause after despite)\n✓ Despite the rain... (RIGHT — noun)\n✓ Although it was raining... (RIGHT — clause after although)", exercises: [
        { q: "___ the weather was bad, we enjoyed the trip.", options: ["Despite", "Although", "However"], answer: 1, explanation: "Clause follows → Although." },
        { q: "___ the bad weather, we enjoyed the trip.", options: ["Despite", "Although", "However"], answer: 0, explanation: "Noun follows → Despite." },
        { q: "The hotel was small. ___, it was comfortable.", options: ["Although", "Despite", "However"], answer: 2, explanation: "New sentence → However." },
        { q: "___ being expensive, the course was popular.", options: ["Although", "Despite", "However"], answer: 1, explanation: "-ing follows → Despite." },
        { q: "___ she tried hard, she didn't win.", options: ["Despite", "Even though", "However"], answer: 1, explanation: "Clause + stronger → Even though." }
      ]
    },
    vocabulary: [
      { word: "concession", meaning: "admitting something is true before making a contrasting point", synonym: "admission", example: "Although shows concession." },
      { word: "contrast", meaning: "a clear difference between two things", synonym: "difference", example: "These words show contrast." },
      { word: "nevertheless", meaning: "despite what has just been said (formal)", synonym: "however", example: "It was risky. Nevertheless, they continued." },
      { word: "mature", meaning: "behaving like an adult; grown-up", synonym: "grown-up", example: "Even though he's young, he's mature." },
      { word: "admit", meaning: "to accept that something is true", synonym: "acknowledge", example: "You admit one thing but argue another." }
    ],
    quiz: [
      { q: "___ it was cold, she went swimming.", options: ["Despite", "Although", "However"], answer: 1, explanation: "Clause → Although." },
      { q: "___ the noise, I fell asleep.", options: ["Although", "Despite", "However"], answer: 1, explanation: "Noun → Despite." },
      { q: "'Nevertheless' means ___.", options: ["therefore", "however (formal)", "because"], answer: 1, explanation: "Nevertheless = however (formal)." },
      { q: "It was late. ___, she kept working.", options: ["Although", "Despite", "However"], answer: 2, explanation: "New sentence → However." }
    ]
  },

  { day: 25, week: 4, title: "Reading Between the Lines", objective: "Make inferences from texts", grammarFocus: "Inference Skills: what the text implies",
    reading: { text: "Sometimes writers don't tell you everything directly. You need to 'read between the lines' — work out what they mean from clues.\n\nText: \"Sara looked at her watch for the third time. She tapped her foot and sighed loudly. The restaurant was getting emptier.\"\n\nWhat can we infer?\n• Sara is waiting for someone. (She keeps checking the time.)\n• She is annoyed or frustrated. (She taps her foot and sighs.)\n• The person is late. (The restaurant is emptying — time has passed.)\n\nText: \"Tom put on his coat, grabbed his umbrella, and looked out the window with a frown.\"\n\nWhat can we infer?\n• It's raining or about to rain. (coat + umbrella)\n• Tom doesn't want to go out. (frown = unhappy)\n\nMaking inferences is a key reading skill. Look for clues in actions, descriptions, and dialogue.", topic: "Inference & Deduction" },
    comprehension: [
      { q: "'Reading between the lines' means ___.", type: "mc", options: ["Reading slowly", "Understanding hidden meaning", "Reading aloud", "Skipping lines"], answer: 1, explanation: "It means understanding what the text implies." },
      { q: "Why does Sara keep looking at her watch?", type: "mc", options: ["She likes watches", "She's waiting for someone", "She's bored", "She's hungry"], answer: 1, explanation: "Checking the time repeatedly = waiting." },
      { q: "Sara is happy and relaxed. True or False?", type: "tf", answer: "false", explanation: "Tapping foot and sighing = annoyed/frustrated." },
      { q: "What does Tom's umbrella suggest?", type: "mc", options: ["It's sunny", "It's raining or will rain", "He likes umbrellas", "He's going swimming"], answer: 1, explanation: "Umbrella = expects rain." },
      { q: "What does Tom's frown suggest?", type: "mc", options: ["He's happy", "He's excited", "He doesn't want to go out", "He's confused"], answer: 2, explanation: "Frown = unhappy → doesn't want to go." },
      { q: "Inference skills require looking for ___.", type: "mc", options: ["Dates", "Clues", "Numbers", "Names"], answer: 1, explanation: "'Look for clues in actions, descriptions, and dialogue.'" }
    ],
    grammar: { explanation: "Making inferences — useful language:\n\nStating what you can infer:\n• This suggests that...\n• We can infer that...\n• This implies that...\n• It seems like...\n• The evidence indicates that...\n\nSupporting your inference:\n• Because the text says '...'\n• The fact that [X] suggests [Y].\n• Based on the description, we can tell that...\n\nExample:\n'Sara sighed loudly.' → This suggests that she is frustrated.\nBecause sighing loudly usually shows annoyance.", exercises: [
        { q: "\"He slammed the door.\" This ___ he is angry.", options: ["suggests", "proves", "denies"], answer: 0, explanation: "Slamming → suggests anger." },
        { q: "We can ___ that she is tired from the description.", options: ["infer", "forget", "ignore"], answer: 0, explanation: "Infer = work out from clues." },
        { q: "\"She smiled widely.\" This ___ she is happy.", options: ["denies", "implies", "refuses"], answer: 1, explanation: "Smiling → implies happiness." },
        { q: "The text says she was yawning. This ___ she is tired.", options: ["suggests", "denies", "prevents"], answer: 0, explanation: "Yawning → suggests tiredness." },
        { q: "\"Tears rolled down his face.\" We can ___ he is sad.", options: ["deny", "infer", "forget"], answer: 1, explanation: "Tears → infer sadness." }
      ]
    },
    vocabulary: [
      { word: "inference", meaning: "a conclusion you reach based on evidence and reasoning", synonym: "deduction", example: "Making inferences is important." },
      { word: "imply", meaning: "to suggest something without saying it directly", synonym: "suggest", example: "The text implies he is angry." },
      { word: "clues", meaning: "pieces of information that help you understand something", synonym: "hints", example: "Look for clues in the text." },
      { word: "frustrated", meaning: "feeling upset because you can't achieve something", synonym: "annoyed", example: "Sara seems frustrated." },
      { word: "frown", meaning: "to make an unhappy face by pulling eyebrows together", synonym: "scowl", example: "Tom looked out with a frown." }
    ],
    quiz: [
      { q: "'She slammed her book shut.' This suggests she is ___.", options: ["happy", "angry", "sleepy"], answer: 1, explanation: "Slamming = angry/frustrated." },
      { q: "'Infer' means to work out from ___.", options: ["nothing", "clues", "instructions"], answer: 1, explanation: "Infer = deduce from evidence." },
      { q: "'Imply' means to suggest ___.", options: ["directly", "without saying directly", "loudly"], answer: 1, explanation: "Imply = hint at." },
      { q: "\"He was yawning.\" He is probably ___.", options: ["excited", "tired", "angry"], answer: 1, explanation: "Yawning → tired." }
    ]
  },

  { day: 26, week: 4, title: "My Learning Journey", objective: "Reflect on progress using present perfect", grammarFocus: "Present Perfect + Reflection Vocabulary",
    reading: { text: "It's nearly the end of the program! Let's reflect on what you have achieved.\n\nYou have studied many grammar topics: present perfect, second conditional, reported speech, passive voice, relative clauses, and more.\n\nYou have read texts about science, the environment, technology, history, and global issues. You have answered hundreds of questions and learned dozens of new vocabulary words.\n\nYou have practised key skills: making inferences, writing reviews, composing formal emails, expressing opinions, and giving advice.\n\nHave you noticed how much you have improved? At the start, some of these topics seemed difficult. Now you can use them with confidence.\n\nRemember: the more you practice, the better you become. Learning English is a lifelong journey, not a destination.", topic: "Reflection" },
    comprehension: [
      { q: "What grammar topics have been studied?", type: "mc", options: ["Only basic grammar", "Many topics including conditionals and passive", "Only present tense", "Only past tense"], answer: 1, explanation: "Many topics: 'present perfect, second conditional, reported speech...'" },
      { q: "What skills have been practised?", type: "mc", options: ["Only reading", "Inferences, reviews, emails, opinions, advice", "Only writing", "Only listening"], answer: 1, explanation: "Multiple skills listed in the text." },
      { q: "Some topics were easy from the start. True or False?", type: "tf", answer: "false", explanation: "'Some of these topics seemed difficult' at first." },
      { q: "What does the text compare learning English to?", type: "mc", options: ["A race", "A test", "A lifelong journey", "A game"], answer: 2, explanation: "'A lifelong journey, not a destination.'" },
      { q: "How can students keep improving?", type: "mc", options: ["Stop practicing", "Practise more", "Only read books", "Forget everything"], answer: 1, explanation: "'The more you practice, the better you become.'" },
      { q: "What should students feel?", type: "mc", options: ["Worried", "Confident", "Bored", "Confused"], answer: 1, explanation: "'Use them with confidence.'" }
    ],
    grammar: { explanation: "Present Perfect for reflecting on achievements:\n\n• I have learned many new words.\n• She has improved her writing.\n• We have studied six grammar topics.\n• They have read texts about global issues.\n\nReflection phrases:\n• I have noticed that...\n• I have found that... is easier now.\n• The most useful thing I have learned is...\n• I have improved my... skills.\n• I still need to work on...\n• Looking back, I have made great progress.", exercises: [
        { q: "I have ___ a lot this term. (learn)", options: ["learn", "learned", "learning"], answer: 1, explanation: "Have + past participle: learned." },
        { q: "She has ___ her grammar skills. (improve)", options: ["improve", "improved", "improving"], answer: 1, explanation: "Has + improved." },
        { q: "We have ___ many texts this month. (read)", options: ["read", "readed", "reading"], answer: 0, explanation: "Read → read (irregular, same form)." },
        { q: "I have ___ that English is fun. (discover)", options: ["discover", "discovered", "discovering"], answer: 1, explanation: "Have + discovered." },
        { q: "They have ___ great progress. (make)", options: ["make", "made", "making"], answer: 1, explanation: "Have + made (irregular)." }
      ]
    },
    vocabulary: [
      { word: "reflect", meaning: "to think carefully about past experiences", synonym: "look back", example: "Let's reflect on what you've achieved." },
      { word: "confidence", meaning: "the feeling of being sure about your abilities", synonym: "self-assurance", example: "Use them with confidence." },
      { word: "destination", meaning: "the place where you are going", synonym: "end point", example: "Not a destination — a journey." },
      { word: "dozens", meaning: "many; lots of (literally groups of 12)", synonym: "many", example: "Dozens of new vocabulary words." },
      { word: "lifelong", meaning: "lasting for the whole of your life", synonym: "forever", example: "A lifelong journey." }
    ],
    quiz: [
      { q: "I have ___ so much. (learn)", options: ["learn", "learned", "learning"], answer: 1, explanation: "Have + learned." },
      { q: "'Reflect' means to ___.", options: ["forget", "think carefully about", "run away"], answer: 1, explanation: "Reflect = look back and think." },
      { q: "She has ___ great progress.", options: ["make", "made", "making"], answer: 1, explanation: "Has + made." },
      { q: "'Confidence' means feeling ___ about yourself.", options: ["unsure", "sure", "scared"], answer: 1, explanation: "Confidence = self-assurance." }
    ]
  },

  { day: 27, week: 4, title: "Practice Test — Mixed Grammar", objective: "Complete a comprehensive mixed grammar test", grammarFocus: "All B1 Grammar — Test Practice",
    reading: { text: "Here are ten sentences. Each one tests a different grammar point you've learned.\n\n1. She has lived here since 2019. (present perfect + since)\n2. If I were taller, I would play basketball. (second conditional)\n3. He said that he was feeling better. (reported speech)\n4. I used to walk to school when I was young. (used to)\n5. I wish I could speak Japanese. (wish + past)\n6. The bridge was built in 1900. (passive voice)\n7. You should eat more vegetables. (advice — should)\n8. The teacher who helped me was great. (relative clause)\n9. Although it was raining, we went outside. (concession)\n10. I was watching TV when the doorbell rang. (past continuous)\n\nCan you identify each grammar point? Understanding what each structure does is as important as knowing how to form it.", topic: "Grammar Test" },
    comprehension: [
      { q: "Sentence 1 tests ___.", type: "mc", options: ["Past simple", "Present perfect", "Future tense", "Passive"], answer: 1, explanation: "'Has lived since' = present perfect." },
      { q: "Sentence 2 tests ___.", type: "mc", options: ["First conditional", "Second conditional", "Third conditional", "Past simple"], answer: 1, explanation: "'If I were...I would' = second conditional." },
      { q: "Sentence 6 tests reported speech. True or False?", type: "tf", answer: "false", explanation: "Sentence 6 ('was built') tests passive voice, not reported speech." },
      { q: "Sentence 7 uses 'should' for ___.", type: "mc", options: ["Obligation", "Advice", "Prohibition", "Ability"], answer: 1, explanation: "Should = advice." },
      { q: "Sentence 10 tests ___.", type: "mc", options: ["Present simple", "Past simple", "Past continuous", "Future"], answer: 2, explanation: "'Was watching when' = past continuous." },
      { q: "How many grammar points are tested?", type: "mc", options: ["Five", "Eight", "Ten", "Twelve"], answer: 2, explanation: "Ten sentences, ten grammar points." }
    ],
    grammar: { explanation: "B1 Grammar Checklist:\n\n✓ Present Perfect (have/has + PP) + for/since\n✓ Second Conditional (If + past, would + base)\n✓ Reported Speech (said that + backshift)\n✓ Used to (past habits)\n✓ Wish + past (unreal present)\n✓ Passive Voice (is/was + PP)\n✓ Should / Ought to / Had better (advice)\n✓ Must / Have to / Don't have to / Mustn't\n✓ Relative Clauses (who/which/where)\n✓ First vs Second Conditional\n✓ Past Continuous (was/were + -ing)\n✓ as...as / not as...as\n✓ Although / Despite / However\n✓ Going to vs Will\n✓ Present Perfect vs Past Simple\n✓ Opinion language", exercises: [
        { q: "She ___ here for ten years.", options: ["lives", "has lived", "lived"], answer: 1, explanation: "'For ten years' (still now) → has lived." },
        { q: "If I ___ you, I'd study more.", options: ["am", "were", "was"], answer: 1, explanation: "Second conditional: were." },
        { q: "He said he ___ tired.", options: ["is", "was", "were"], answer: 1, explanation: "Reported: is → was." },
        { q: "The school ___ in 1960.", options: ["is built", "was built", "has been built"], answer: 1, explanation: "1960 = past passive: was built." },
        { q: "___ the rain, we went out.", options: ["Although", "Despite", "However"], answer: 1, explanation: "Noun follows → Despite." },
        { q: "I ___ TV when she called.", options: ["watch", "watched", "was watching"], answer: 2, explanation: "Interrupted → was watching." }
      ]
    },
    vocabulary: [
      { word: "identify", meaning: "to recognize and name something", synonym: "recognize", example: "Can you identify each grammar point?" },
      { word: "structure", meaning: "the way something is organized or built", synonym: "form", example: "Understanding what each structure does." },
      { word: "comprehensive", meaning: "covering everything; complete", synonym: "thorough", example: "A comprehensive grammar test." },
      { word: "form", meaning: "to create or make; the shape/pattern of something", synonym: "create", example: "Knowing how to form it." },
      { word: "checklist", meaning: "a list of things to check or complete", synonym: "list", example: "Grammar checklist." }
    ],
    quiz: [
      { q: "I wish I ___ drive.", options: ["can", "could", "will"], answer: 1, explanation: "Wish + past: could." },
      { q: "'Identify' means to ___.", options: ["forget", "recognize", "hide"], answer: 1, explanation: "Identify = recognize." },
      { q: "She ___ to play piano. Now she plays guitar.", options: ["use", "used", "uses"], answer: 1, explanation: "Past habit → used to." },
      { q: "'Comprehensive' means ___.", options: ["short", "complete", "simple"], answer: 1, explanation: "Comprehensive = covering everything." }
    ]
  },

  { day: 28, week: 4, title: "Exam Strategies", objective: "Learn techniques for reading and grammar exams", grammarFocus: "Exam Question Types and Approaches",
    reading: { text: "Exam day is coming! Here are strategies to help you succeed.\n\nReading comprehension:\n• Read the questions BEFORE reading the text. This helps you know what to look for.\n• Underline key words in both the questions and the text.\n• Don't panic if you don't understand every word — focus on the main ideas.\n• For True/False questions, find the exact sentence in the text that proves your answer.\n\nGrammar exercises:\n• Read the whole sentence before choosing an answer.\n• Look for clue words: 'yesterday' = past, 'since' = present perfect, 'if' = conditional.\n• Check your answer makes sense by reading the complete sentence aloud in your head.\n\nGeneral tips:\n• Manage your time — don't spend too long on one question.\n• Answer every question — even if you're not sure, make your best guess.\n• Review your answers if you have time at the end.\n\nYou've prepared well. Trust yourself!", topic: "Exam Preparation" },
    comprehension: [
      { q: "When should you read the questions?", type: "mc", options: ["After reading the text", "Before reading the text", "During the text", "Never"], answer: 1, explanation: "'Read the questions BEFORE reading the text.'" },
      { q: "What should you do with key words?", type: "mc", options: ["Ignore them", "Underline them", "Cross them out", "Memorise them"], answer: 1, explanation: "'Underline key words.'" },
      { q: "You should panic if you don't know a word. True or False?", type: "tf", answer: "false", explanation: "'Don't panic' — focus on main ideas." },
      { q: "What clue word suggests past tense?", type: "mc", options: ["Since", "Yesterday", "If", "Will"], answer: 1, explanation: "'Yesterday' = past." },
      { q: "What should you do if you're unsure?", type: "mc", options: ["Leave it blank", "Make your best guess", "Ask the teacher", "Copy someone"], answer: 1, explanation: "'Make your best guess.'" },
      { q: "What should you do with extra time?", type: "mc", options: ["Sleep", "Leave early", "Review answers", "Start over"], answer: 2, explanation: "'Review your answers.'" }
    ],
    grammar: { explanation: "Grammar clue words:\n\nyesterday / last week / ago → Past Simple\nsince / for / ever / never / already / just / yet → Present Perfect\nif + present → First Conditional (will)\nif + past → Second Conditional (would)\nwas/were + -ing + when → Past Continuous\nis/are/was/were + past participle → Passive Voice\nshould / ought to → Advice\nmust / mustn't / have to / don't have to → Obligation\nwho / which / where / that → Relative Clause\nalthough / despite / however → Concession", exercises: [
        { q: "'Since 2020' signals ___.", options: ["past simple", "present perfect", "future"], answer: 1, explanation: "'Since' → present perfect." },
        { q: "'If I were...' signals ___.", options: ["first conditional", "second conditional", "past simple"], answer: 1, explanation: "'If + were' → second conditional." },
        { q: "'Yesterday' signals ___.", options: ["present perfect", "past simple", "present simple"], answer: 1, explanation: "'Yesterday' → past simple." },
        { q: "'Was built' is ___.", options: ["active voice", "passive voice", "continuous tense"], answer: 1, explanation: "Was + PP → passive voice." },
        { q: "'Although' introduces ___.", options: ["A result", "A concession", "A question"], answer: 1, explanation: "Although → concession." }
      ]
    },
    vocabulary: [
      { word: "strategies", meaning: "plans or methods for achieving a goal", synonym: "techniques", example: "Exam strategies." },
      { word: "underline", meaning: "to draw a line under a word", synonym: "highlight", example: "Underline key words." },
      { word: "panic", meaning: "to feel sudden strong fear", synonym: "freak out", example: "Don't panic!" },
      { word: "manage", meaning: "to handle or control", synonym: "handle", example: "Manage your time." },
      { word: "review", meaning: "to look at again to check", synonym: "go over", example: "Review your answers." }
    ],
    quiz: [
      { q: "'For three years' signals ___.", options: ["past simple", "present perfect", "future"], answer: 1, explanation: "'For' duration → present perfect." },
      { q: "'Strategies' are ___ for achieving goals.", options: ["problems", "plans", "excuses"], answer: 1, explanation: "Strategies = methods/plans." },
      { q: "'Ago' signals ___.", options: ["present perfect", "past simple", "future"], answer: 1, explanation: "'Ago' → past simple." },
      { q: "'Manage' means to ___.", options: ["forget", "control", "destroy"], answer: 1, explanation: "Manage = handle/control." }
    ]
  },

  { day: 29, week: 4, title: "Full Review Day", objective: "Complete review of all B1 grammar and skills", grammarFocus: "Comprehensive B1 Review",
    reading: { text: "Congratulations on reaching Day 29! You have made incredible progress.\n\nYou started with present perfect and second conditionals, then moved through reported speech, passive voice, and relative clauses. You've learned how to compare first and second conditionals, distinguish past simple from present perfect, and use modals for different purposes.\n\nYou have also developed important writing skills — formal emails, book reviews, and opinion essays using linking words like 'however,' 'although,' and 'despite.'\n\nInference skills have helped you read between the lines, and exam strategies will help you perform your best in any test.\n\nThe journey doesn't end here. Keep reading, keep writing, keep speaking English whenever you can. The skills you have built over these 30 days are a strong foundation for everything that comes next.\n\nYou should be incredibly proud of yourself.", topic: "Final Review" },
    comprehension: [
      { q: "What did students start with?", type: "mc", options: ["Basic verbs", "Present perfect and second conditionals", "The alphabet", "Vocabulary"], answer: 1, explanation: "'Started with present perfect and second conditionals.'" },
      { q: "What writing skills were learned?", type: "mc", options: ["Only essays", "Emails, reviews, and opinion essays", "Only letters", "Only stories"], answer: 1, explanation: "Formal emails, book reviews, and opinion essays." },
      { q: "The journey ends after Day 30. True or False?", type: "tf", answer: "false", explanation: "'The journey doesn't end here.' Keep learning!" },
      { q: "What should students keep doing?", type: "mc", options: ["Only reading", "Reading, writing, and speaking English", "Only grammar", "Nothing"], answer: 1, explanation: "'Keep reading, keep writing, keep speaking.'" },
      { q: "The 30-day skills are a ___ for the future.", type: "mc", options: ["Problem", "Foundation", "End", "Limit"], answer: 1, explanation: "'A strong foundation for everything that comes next.'" },
      { q: "How should students feel?", type: "mc", options: ["Ashamed", "Indifferent", "Incredibly proud", "Worried"], answer: 2, explanation: "'You should be incredibly proud.'" }
    ],
    grammar: { explanation: "COMPLETE B1 GRAMMAR REVIEW:\n\n1. Present Perfect: have + PP (for, since, ever, never, already, yet, just)\n2. Second Conditional: If + past, would + base (imaginary)\n3. Reported Speech: said (that) + backshift\n4. Used to: past habits no longer true\n5. Wish + past: unreal present\n6. Passive Voice: am/is/are/was/were + PP\n7. Should / Ought to / Had better: advice\n8. Must / Have to / Mustn't / Don't have to: obligation\n9. Relative Clauses: who/which/where/that\n10. First vs Second Conditional\n11. Past Continuous: was/were + -ing\n12. as...as / not as...as / the more...the more\n13. Although / Despite / However / Even though\n14. Going to vs Will\n15. Present Perfect vs Past Simple\n16. Opinion & formal language\n17. Inference skills", exercises: [
        { q: "She has ___ here since 2020.", options: ["live", "lived", "living"], answer: 1, explanation: "Present perfect: has lived." },
        { q: "If I ___ rich, I would travel.", options: ["am", "were", "will be"], answer: 1, explanation: "Second conditional: were." },
        { q: "He said he ___ tired.", options: ["is", "was", "were"], answer: 1, explanation: "Reported: was." },
        { q: "English ___ spoken worldwide.", options: ["is", "was", "are"], answer: 0, explanation: "Present passive: is spoken." },
        { q: "The boy ___ won is my friend.", options: ["which", "who", "where"], answer: 1, explanation: "Person → who." },
        { q: "___ the cost, they bought it.", options: ["Although", "Despite", "However"], answer: 1, explanation: "Noun → Despite." }
      ]
    },
    vocabulary: [
      { word: "foundation", meaning: "the base on which something is built", synonym: "base", example: "A strong foundation." },
      { word: "incredible", meaning: "amazingly good; hard to believe", synonym: "amazing", example: "Incredible progress." },
      { word: "distinguish", meaning: "to tell the difference between things", synonym: "differentiate", example: "Distinguish past simple from present perfect." },
      { word: "perform", meaning: "to do something, especially in a test or on stage", synonym: "carry out", example: "Perform your best." },
      { word: "whenever", meaning: "at any time that; every time", synonym: "any time", example: "Speak English whenever you can." }
    ],
    quiz: [
      { q: "I ___ to like football. Now I prefer tennis.", options: ["use", "used", "using"], answer: 1, explanation: "Used to → past habit." },
      { q: "'Foundation' means ___.", options: ["roof", "base", "window"], answer: 1, explanation: "Foundation = base." },
      { q: "I wish I ___ speak Arabic.", options: ["can", "could", "will"], answer: 1, explanation: "Wish + past: could." },
      { q: "I ___ TV when she arrived.", options: ["watch", "watched", "was watching"], answer: 2, explanation: "Interrupted → was watching." },
      { q: "'Incredible' means ___.", options: ["terrible", "amazing", "average"], answer: 1, explanation: "Incredible = amazing." },
      { q: "You ___ come. It's optional.", options: ["must", "mustn't", "don't have to"], answer: 2, explanation: "Optional → don't have to." }
    ]
  },

  // DAY 30 — FINAL
  { day: 30, week: 4, title: "Final Assessment", objective: "Complete the final B1 assessment", grammarFocus: "Final Test",
    reading: { text: "Welcome to your final assessment. Over the past 30 days, you have transformed your English skills from elementary to intermediate level.\n\nYou have learned 16 major grammar structures, read over 30 texts on diverse topics, answered hundreds of questions, and built a vocabulary of over 150 new words.\n\nThis test will cover everything you have studied. Don't rush — read each question carefully and think before you answer.\n\nRemember the exam strategies you learned: look for clue words, read the full sentence, and make your best guess if unsure.\n\nWhatever your score today, you should be proud. You have shown dedication, persistence, and a genuine desire to improve. These qualities will take you far — not just in English, but in everything you do.\n\nGood luck! You've earned this moment.", topic: "Final" },
    comprehension: [
      { q: "How many grammar structures were learned?", type: "mc", options: ["10", "16", "20", "30"], answer: 1, explanation: "'16 major grammar structures.'" },
      { q: "How many new vocabulary words?", type: "mc", options: ["Over 50", "Over 100", "Over 150", "Over 200"], answer: 2, explanation: "'Over 150 new words.'" },
      { q: "Students should rush through the test. True or False?", type: "tf", answer: "false", explanation: "'Don't rush — read carefully.'" },
      { q: "What qualities has the student shown?", type: "mc", options: ["Laziness", "Dedication and persistence", "Fear", "Confusion"], answer: 1, explanation: "'Dedication, persistence, and genuine desire to improve.'" },
      { q: "These qualities will help in ___.", type: "mc", options: ["Only English", "Only school", "Everything", "Nothing"], answer: 2, explanation: "'Not just in English, but in everything you do.'" },
      { q: "How should students feel?", type: "mc", options: ["Ashamed", "Proud", "Bored", "Worried"], answer: 1, explanation: "'You should be proud.'" }
    ],
    grammar: { explanation: "Final assessment — show everything you've learned! Good luck! 🌟", exercises: [
        { q: "She ___ here since January.", options: ["lives", "has lived", "lived"], answer: 1, explanation: "'Since' → present perfect." },
        { q: "If I ___ you, I'd apologize.", options: ["am", "were", "will be"], answer: 1, explanation: "Second conditional: were." },
        { q: "The book ___ written by a famous author.", options: ["is", "was", "were"], answer: 1, explanation: "Past passive: was written." },
        { q: "The woman ___ helped me was kind.", options: ["which", "who", "where"], answer: 1, explanation: "Person → who." },
        { q: "You ___ park here. It's forbidden.", options: ["must", "mustn't", "don't have to"], answer: 1, explanation: "Forbidden → mustn't." },
        { q: "___ the bad weather, we had fun.", options: ["Although", "Despite", "However"], answer: 1, explanation: "Noun → Despite." }
      ]
    },
    vocabulary: [
      { word: "transformed", meaning: "changed completely", synonym: "changed dramatically", example: "You have transformed your skills." },
      { word: "dedication", meaning: "the quality of being committed to a task", synonym: "commitment", example: "You have shown dedication." },
      { word: "persistence", meaning: "continuing to try even when it's difficult", synonym: "determination", example: "Persistence is key to success." },
      { word: "genuine", meaning: "real and honest; not fake", synonym: "sincere", example: "A genuine desire to improve." },
      { word: "earned", meaning: "deserved through hard work", synonym: "deserved", example: "You've earned this moment." }
    ],
    quiz: [
      { q: "I ___ studying when the alarm rang.", options: ["am", "was", "were"], answer: 1, explanation: "Past continuous: was studying." },
      { q: "'Persistence' means ___.", options: ["giving up", "continuing to try", "sleeping"], answer: 1, explanation: "Persistence = keep going." },
      { q: "I ___ to eat meat. Now I'm vegetarian.", options: ["use", "used", "using"], answer: 1, explanation: "Past habit → used to." },
      { q: "The project ___ completed last month.", options: ["is", "was", "has been"], answer: 1, explanation: "'Last month' → past passive: was." },
      { q: "___ it was expensive, I bought it.", options: ["Despite", "Although", "However"], answer: 1, explanation: "Clause → Although." },
      { q: "'Genuine' means ___.", options: ["fake", "real", "strange"], answer: 1, explanation: "Genuine = real and honest." }
    ]
  }

];

const FINAL_TEST = {
  reading: {
    passage: "Climate change is one of the biggest challenges facing humanity today. Global temperatures have risen by over one degree Celsius since pre-industrial times. Scientists have warned that if we don't reduce carbon emissions, temperatures could rise by three degrees or more by 2100. This would cause devastating effects including rising sea levels, extreme weather events, and loss of biodiversity. Young people around the world have been taking action. Many schools have introduced environmental programs, and student-led protests have raised awareness globally. Experts say that if governments invested more in renewable energy, we could significantly slow the rate of warming.",
    questions: [
      { q: "How much have global temperatures risen?", options: ["Half a degree", "One degree", "Two degrees", "Three degrees"], answer: 1, explanation: "'Over one degree Celsius.'" },
      { q: "What could happen by 2100?", options: ["Temperatures drop", "Rise by 3+ degrees", "No change", "Ice age"], answer: 1, explanation: "'Temperatures could rise by three degrees or more by 2100.'" },
      { q: "What have young people been doing?", options: ["Nothing", "Taking action", "Ignoring the problem", "Moving away"], answer: 1, explanation: "'Young people have been taking action.'" },
      { q: "What do experts recommend?", options: ["More factories", "More investment in renewable energy", "Ignoring warnings", "Using more oil"], answer: 1, explanation: "'If governments invested more in renewable energy...'" }
    ]
  },
  grammar: [
    { q: "She has ___ here since 2020.", options: ["live", "lived", "living"], answer: 1, explanation: "Present perfect: has + lived." },
    { q: "If I ___ more time, I would read more.", options: ["have", "had", "has"], answer: 1, explanation: "Second conditional: If + had." },
    { q: "He said he ___ tired.", options: ["is", "was", "were"], answer: 1, explanation: "Reported speech: is → was." },
    { q: "I ___ to play tennis. Now I play football.", options: ["use", "used", "using"], answer: 1, explanation: "Used to + base verb." },
    { q: "I wish I ___ drive.", options: ["can", "could", "will"], answer: 1, explanation: "Wish + could." }
  ],
  vocabulary: [
    { q: "'Achieved' means ___.", options: ["failed", "accomplished", "forgot"], answer: 1, explanation: "Achieved = accomplished." },
    { q: "'Opportunity' means a ___.", options: ["problem", "chance", "rule"], answer: 1, explanation: "Opportunity = chance." },
    { q: "'Consider' means to ___ carefully.", options: ["forget", "think about", "throw"], answer: 1, explanation: "Consider = think carefully." }
  ]
};
