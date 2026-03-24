// ============================================================
// ENGLISH LEVEL-UP: Secondary B2 (Upper-Intermediate) — Ages 15-18
// Complex texts, essay skills, advanced grammar
// ============================================================

const BASELINE_TEST = {
  reading: {
    passage: "Artificial intelligence is transforming nearly every industry, from healthcare to education. While proponents argue that AI will enhance productivity and solve complex problems, critics warn of potential job displacement and ethical concerns. A recent study found that 60% of current jobs could be partially automated within the next decade. However, experts emphasize that AI is more likely to augment human capabilities rather than replace them entirely. The challenge lies in ensuring equitable access to AI training and addressing algorithmic bias. Governments worldwide are grappling with how to regulate this rapidly evolving technology while fostering innovation.",
    questions: [
      { q: "What is AI transforming?", options: ["Only healthcare", "Only education", "Nearly every industry", "Only technology"], answer: 2, explanation: "The text says AI is 'transforming nearly every industry.'" },
      { q: "What do critics warn about?", options: ["Higher salaries", "Job displacement and ethical concerns", "Too much innovation", "Better healthcare"], answer: 1, explanation: "Critics warn of 'job displacement and ethical concerns.'" },
      { q: "What percentage of jobs could be automated?", options: ["30%", "45%", "60%", "80%"], answer: 2, explanation: "'60% of current jobs could be partially automated.'" },
      { q: "What challenge do governments face?", options: ["Banning AI", "Regulating AI while fostering innovation", "Ignoring AI", "Replacing workers"], answer: 1, explanation: "Governments are 'grappling with how to regulate... while fostering innovation.'" }
    ]
  },
  grammar: [
    { q: "Had I known, I ___ differently.", options: ["would act", "would have acted", "acted", "will act"], answer: 1, explanation: "Third conditional: Had + PP → would have + PP." },
    { q: "Not only ___ the exam, but she topped the class.", options: ["she passed", "did she pass", "passed she", "she did pass"], answer: 1, explanation: "Inversion after 'Not only': did + subject + verb." },
    { q: "The report, ___ was published yesterday, caused controversy.", options: ["that", "which", "what", "who"], answer: 1, explanation: "Non-defining relative clause (with comma) → 'which'." },
    { q: "By this time next year, she ___ her degree.", options: ["finishes", "will finish", "will have finished", "finished"], answer: 2, explanation: "Future perfect: will have + past participle." }
  ],
  vocabulary: [
    { q: "'Augment' means to ___.", options: ["reduce", "increase or enhance", "destroy", "ignore"], answer: 1, explanation: "Augment = make greater, enhance." },
    { q: "'Grappling with' means ___.", options: ["avoiding", "struggling to deal with", "celebrating", "forgetting"], answer: 1, explanation: "Grappling with = struggling to handle a difficult issue." },
    { q: "'Equitable' means ___.", options: ["equal and fair", "expensive", "complicated", "digital"], answer: 0, explanation: "Equitable = fair and just for everyone." }
  ]
};

const DAYS_DATA = [
  // DAY 1
  {
    day: 1, week: 1, title: "Mixed Conditionals",
    objective: "Master mixed conditional structures for complex hypothetical situations",
    grammarFocus: "Mixed Conditionals — combining second and third",
    reading: {
      text: `The concept of \"what if\" has fascinated philosophers and scientists for centuries. What if key historical events had happened differently? How would our world look today?\n\nConsider this: if Alexander Fleming hadn't discovered penicillin in 1928, millions of people who survived infections would have died. Modern medicine as we know it wouldn't exist. If penicillin hadn't been discovered, we wouldn't have the antibiotics we rely on today.\n\nSimilarly, if Tim Berners-Lee hadn't invented the World Wide Web in 1989, we wouldn't be communicating the way we do now. Social media, online shopping, and remote work — none of these would exist if he hadn't had that revolutionary idea.\n\nHowever, some \"what ifs\" work the other way. If humans hadn't industrialised so rapidly, we wouldn't be facing the climate crisis we are dealing with today. If we had invested in renewable energy earlier, the planet would be in better shape now.\n\nThese mixed conditionals — combining past causes with present results — help us understand how deeply connected the past and present truly are.`,
      topic: "History & Hypotheticals"
    },
    comprehension: [
      { q: "When was penicillin discovered?", type: "mc", options: ["1918", "1928", "1938", "1948"], answer: 1, explanation: "The text says 'Fleming discovered penicillin in 1928.'" },
      { q: "Who invented the World Wide Web?", type: "mc", options: ["Steve Jobs", "Bill Gates", "Tim Berners-Lee", "Mark Zuckerberg"], answer: 2, explanation: "The text says 'Tim Berners-Lee invented the World Wide Web.'" },
      { q: "Without penicillin, modern medicine would still be the same. True or False?", type: "tf", answer: "false", explanation: "The text says 'Modern medicine as we know it wouldn't exist.'" },
      { q: "What negative consequence of industrialisation is mentioned?", type: "mc", options: ["Poverty", "Climate crisis", "Unemployment", "War"], answer: 1, explanation: "The text mentions 'the climate crisis we are dealing with today.'" },
      { q: "What do mixed conditionals help us understand?", type: "mc", options: ["The future only", "How past and present are connected", "Grammar rules", "Historical dates"], answer: 1, explanation: "They help us understand 'how deeply connected the past and present truly are.'" },
      { q: "What is the main argument of the text?", type: "mc", options: ["History is boring", "Past events shape our present reality", "Technology is always good", "We should avoid change"], answer: 1, explanation: "The text explores how past decisions created present-day realities." }
    ],
    grammar: {
      explanation: "Mixed Conditionals combine different time frames:\n\nType 1 — Past cause → Present result:\nIf + past perfect, would + base verb\n• If she had studied medicine, she would be a doctor now.\n(She didn't study medicine → she isn't a doctor now)\n\nType 2 — Present cause → Past result:\nIf + past simple, would have + past participle\n• If I were braver, I would have spoken up yesterday.\n(I'm not brave → I didn't speak up)\n\nThird Conditional (review):\nIf + past perfect, would have + past participle\n• If he had left earlier, he would have caught the train.\n(Both past)",
      exercises: [
        { q: "If she had studied harder, she ___ a doctor now.", options: ["would be", "would have been", "will be", "is"], answer: 0, explanation: "Past cause → present result: would + base verb (be)." },
        { q: "If I ___ more confident, I would have applied for the job.", options: ["am", "were", "was", "had been"], answer: 1, explanation: "Present cause → past result: If + past simple (were)." },
        { q: "If they had invested earlier, the company ___ successful today.", options: ["would be", "would have been", "will be", "is"], answer: 0, explanation: "Past cause → present result: would be." },
        { q: "If he ___ the email, he would have replied.", options: ["sees", "saw", "had seen", "has seen"], answer: 2, explanation: "Third conditional: If + past perfect → would have + PP." },
        { q: "If I weren't so busy, I ___ you yesterday.", options: ["would help", "would have helped", "will help", "helped"], answer: 1, explanation: "Present cause (busy now) → past result: would have helped." }
      ]
    },
    vocabulary: [
      { word: "revolutionary", meaning: "completely new and having a great effect", synonym: "groundbreaking", example: "He had that revolutionary idea." },
      { word: "industrialised", meaning: "developed industries and factories on a large scale", synonym: "developed", example: "If humans hadn't industrialised so rapidly..." },
      { word: "renewable", meaning: "able to be replaced naturally (like solar or wind energy)", synonym: "sustainable", example: "If we had invested in renewable energy earlier..." },
      { word: "antibiotics", meaning: "medicines that fight bacterial infections", synonym: "antimicrobials", example: "We wouldn't have the antibiotics we rely on." },
      { word: "hypothetical", meaning: "imagined; not real; based on a possible situation", synonym: "theoretical", example: "Mixed conditionals express hypothetical situations." }
    ],
    quiz: [
      { q: "If she had moved to London, she ___ there now.", options: ["would live", "would have lived", "lives"], answer: 0, explanation: "Past cause → present result: would + base verb." },
      { q: "'Revolutionary' means ___.", options: ["old-fashioned", "groundbreaking", "boring"], answer: 1, explanation: "Revolutionary = completely new and impactful." },
      { q: "If I ___ you, I would have called.", options: ["am", "were", "had been"], answer: 1, explanation: "Present quality → past result: If I were." },
      { q: "'Hypothetical' means ___.", options: ["real", "imagined", "historical"], answer: 1, explanation: "Hypothetical = imagined, not actually real." }
    ]
  },

  // DAY 2
  {
    day: 2, week: 1, title: "Inversion for Emphasis",
    objective: "Use inverted structures for formal emphasis",
    grammarFocus: "Inversion — Not only, Rarely, Never, Hardly",
    reading: {
      text: `Academic and formal English often uses inverted word order for emphasis. This technique, while uncommon in everyday speech, is essential in essays, reports, and formal writing.\n\nConsider these examples from a student's award-winning essay:\n\n\"Never before has the world faced such a complex environmental challenge. Not only are temperatures rising, but extreme weather events are also becoming more frequent. Rarely do governments act quickly enough to address these issues. Hardly had the Paris Agreement been signed when some nations began withdrawing their commitments.\"\n\nCompare this with the normal word order:\n\"The world has never faced such a challenge. Temperatures are rising, and extreme weather events are becoming more frequent. Governments rarely act quickly. Some nations began withdrawing soon after the Paris Agreement was signed.\"\n\nBoth versions convey the same information, but the inverted versions carry more rhetorical weight. In examinations and academic writing, using inversion demonstrates sophisticated command of English and can significantly elevate the quality of your work.`,
      topic: "Formal Writing & Style"
    },
    comprehension: [
      { q: "Where is inversion commonly used?", type: "mc", options: ["Casual conversation", "Text messages", "Formal writing and essays", "Social media"], answer: 2, explanation: "It is 'essential in essays, reports, and formal writing.'" },
      { q: "What does the essay discuss?", type: "mc", options: ["Sports", "Environmental challenges", "Technology", "Education"], answer: 1, explanation: "It discusses 'a complex environmental challenge.'" },
      { q: "Inversion is common in everyday speech. True or False?", type: "tf", answer: "false", explanation: "The text says it is 'uncommon in everyday speech.'" },
      { q: "What does inversion demonstrate in exams?", type: "mc", options: ["Simplicity", "Sophisticated command of English", "Basic grammar", "Confusion"], answer: 1, explanation: "Using inversion 'demonstrates sophisticated command of English.'" },
      { q: "What is mentioned about the Paris Agreement?", type: "mc", options: ["Everyone supported it", "Some nations withdrew commitments", "It solved climate change", "It was rejected"], answer: 1, explanation: "'Some nations began withdrawing their commitments.'" },
      { q: "What is the main purpose of inversion?", type: "mc", options: ["To confuse readers", "To add emphasis", "To simplify language", "To avoid grammar rules"], answer: 1, explanation: "Inversion adds 'rhetorical weight' and emphasis." }
    ],
    grammar: {
      explanation: "Inversion puts the auxiliary verb BEFORE the subject for emphasis:\n\nNever + auxiliary + subject + verb:\n• Never have I seen such beauty.\n(Normal: I have never seen such beauty.)\n\nNot only + auxiliary + subject + verb... but also:\n• Not only did she win, but she also set a record.\n\nRarely + auxiliary + subject + verb:\n• Rarely does he arrive on time.\n\nHardly + had + subject + PP + when:\n• Hardly had I arrived when it started raining.\n\nSeldom + auxiliary + subject + verb:\n• Seldom do students get such an opportunity.\n\nOnly after/when + inversion in the MAIN clause:\n• Only after reading the book did I understand the message.",
      exercises: [
        { q: "Never ___ such a beautiful sunset.", options: ["I have seen", "have I seen", "I saw", "did I saw"], answer: 1, explanation: "Never + have + I + seen (inverted order)." },
        { q: "Not only ___ the exam, but she got an A.", options: ["she passed", "did she pass", "passed she", "she did pass"], answer: 1, explanation: "Not only + did + she + pass." },
        { q: "Rarely ___ students achieve full marks.", options: ["do", "does", "are", "is"], answer: 0, explanation: "Rarely + do + students (plural) + verb." },
        { q: "Hardly ___ I sat down when the phone rang.", options: ["have", "had", "did", "was"], answer: 1, explanation: "Hardly + had + I + PP: Hardly had I sat down." },
        { q: "Seldom ___ we see such dedication.", options: ["do", "does", "are", "have"], answer: 0, explanation: "Seldom + do + we + base verb." }
      ]
    },
    vocabulary: [
      { word: "rhetorical", meaning: "relating to the art of effective speaking or writing", synonym: "persuasive", example: "The inverted versions carry more rhetorical weight." },
      { word: "sophisticated", meaning: "highly developed, complex, and refined", synonym: "advanced", example: "It demonstrates sophisticated command of English." },
      { word: "convey", meaning: "to communicate or express a message", synonym: "communicate", example: "Both versions convey the same information." },
      { word: "elevate", meaning: "to raise to a higher level or standard", synonym: "improve", example: "Inversion can significantly elevate your writing." },
      { word: "commitments", meaning: "promises or pledges to do something", synonym: "pledges", example: "Some nations withdrew their commitments." }
    ],
    quiz: [
      { q: "Never ___ I expected this.", options: ["have", "had", "did", "was"], answer: 1, explanation: "Never + had + I (past perfect inversion)." },
      { q: "'Convey' means to ___.", options: ["hide", "communicate", "forget"], answer: 1, explanation: "Convey = express or communicate." },
      { q: "Not only ___ he arrive late, but he forgot his homework.", options: ["did", "was", "has"], answer: 0, explanation: "Not only + did + he + base verb." },
      { q: "'Sophisticated' means ___.", options: ["simple", "advanced and refined", "cheap"], answer: 1, explanation: "Sophisticated = complex and highly developed." }
    ]
  },

  // DAYS 3-7 (structured with real grammar topics for B2)
  { day: 3, week: 1, title: "Cleft Sentences for Emphasis", objective: "Use 'It is/was... that' and 'What... is' structures", grammarFocus: "Cleft Sentences",
    reading: { text: "Cleft sentences allow writers to shift focus within a sentence. Instead of saying 'Shakespeare wrote Hamlet,' we can say 'It was Shakespeare who wrote Hamlet' to emphasize the author, or 'What Shakespeare wrote was Hamlet' to emphasize the work.\n\nIn academic writing, cleft sentences are invaluable. Consider: 'It is the lack of funding that prevents progress.' This structure draws attention to 'the lack of funding' as the key issue. Similarly, 'What concerns researchers most is the speed of change' highlights the specific concern.\n\nStudents preparing for advanced exams should practice these structures. It is not the complexity of the grammar that challenges students — it is knowing when to use it effectively. What makes excellent writing stand out is the writer's ability to control emphasis and guide the reader's attention.", topic: "Academic Writing" },
    comprehension: [
      { q: "What do cleft sentences allow writers to do?", type: "mc", options: ["Write shorter", "Shift focus and emphasis", "Avoid grammar", "Use simple language"], answer: 1, explanation: "They 'allow writers to shift focus within a sentence.'" },
      { q: "In the example, what prevents progress?", type: "mc", options: ["Bad weather", "Lack of funding", "Poor education", "Technology"], answer: 1, explanation: "'It is the lack of funding that prevents progress.'" },
      { q: "Cleft sentences are rarely used in academic writing. True or False?", type: "tf", answer: "false", explanation: "They are described as 'invaluable' in academic writing." },
      { q: "What challenges students most?", type: "mc", options: ["The complexity", "Knowing when to use structures", "Spelling", "Vocabulary"], answer: 1, explanation: "'It is knowing when to use it effectively.'" },
      { q: "What makes excellent writing stand out?", type: "mc", options: ["Long sentences", "Complex vocabulary", "Controlling emphasis", "Using many quotes"], answer: 2, explanation: "'The writer's ability to control emphasis.'" },
      { q: "What is the main point of this text?", type: "mc", options: ["Grammar is unnecessary", "Cleft sentences add emphasis to writing", "Simple writing is best", "Exams are easy"], answer: 1, explanation: "The text explains how cleft sentences create emphasis." }
    ],
    grammar: { explanation: "Cleft Sentences reorganize a sentence to emphasize one part:\n\nIt-cleft: It is/was + focused element + that/who\n• It was John who broke the window. (emphasizes John)\n• It is education that transforms lives. (emphasizes education)\n\nWhat-cleft: What + clause + is/was + focused element\n• What I need is more time. (emphasizes more time)\n• What surprised me was her honesty. (emphasizes honesty)\n\nAll-cleft: All + clause + is/was\n• All I want is peace. (emphasizes peace)\n\nThe thing that-cleft:\n• The thing that worries me is the deadline.",
      exercises: [
        { q: "It ___ the teacher who inspired me.", options: ["is", "was", "were", "has"], answer: 1, explanation: "It was + person + who (past emphasis)." },
        { q: "What I need ___ a good night's sleep.", options: ["is", "was", "are", "were"], answer: 0, explanation: "What-cleft: What... is (present)." },
        { q: "It is poverty ___ causes the most suffering.", options: ["who", "which", "that", "what"], answer: 2, explanation: "It is + thing + that." },
        { q: "___ surprised everyone was her decision to resign.", options: ["It", "What", "That", "Which"], answer: 1, explanation: "What-cleft: What + clause + was." },
        { q: "All I ___ is an honest answer.", options: ["want", "wants", "wanting", "wanted"], answer: 0, explanation: "All I want is... (present emphasis)." }
      ]
    },
    vocabulary: [
      { word: "invaluable", meaning: "extremely useful; too valuable to measure", synonym: "priceless", example: "Cleft sentences are invaluable in academic writing." },
      { word: "emphasis", meaning: "special importance or attention given to something", synonym: "stress / focus", example: "Cleft sentences add emphasis." },
      { word: "complexity", meaning: "the state of being complicated", synonym: "difficulty", example: "It is not the complexity that challenges students." },
      { word: "effectively", meaning: "in a way that produces the desired result", synonym: "successfully", example: "Knowing when to use it effectively." },
      { word: "stand out", meaning: "to be noticeably better than others", synonym: "distinguish itself", example: "What makes excellent writing stand out." }
    ],
    quiz: [
      { q: "It ___ the lack of sleep that affected his performance.", options: ["is", "was", "were"], answer: 1, explanation: "It was + noun + that (past)." },
      { q: "'Invaluable' means ___.", options: ["worthless", "extremely useful", "average"], answer: 1, explanation: "Invaluable = extremely useful, priceless." },
      { q: "What ___ me was the view.", options: ["amazed", "amazing", "amaze"], answer: 0, explanation: "What + verb (past) + me was..." },
      { q: "'Stand out' means to be ___.", options: ["invisible", "noticeably better", "quiet"], answer: 1, explanation: "Stand out = be clearly superior or noticeable." }
    ]
  },

  { day: 4, week: 1, title: "Advanced Passive Structures", objective: "Use complex passive forms including 'have something done' and passive reporting", grammarFocus: "Advanced Passive: have sth done, passive reporting verbs",
    reading: { text: "The new community center was officially opened last week. It is believed to be the most modern facility in the region. The building was designed by award-winning architects and is said to have cost over ten million pounds.\n\nThe mayor had the ribbon cut by a local student. She is reported to have said that the center would 'transform the community.' It is thought that over 5,000 people will use the facility each week.\n\nResidents have had their concerns addressed by the council. Many had their questions answered at a public meeting last month. The center is expected to create 200 new jobs, and it is hoped that it will attract visitors from across the country.\n\nLocal businesses are having their shops renovated to match the new center's modern aesthetic. One shop owner said, 'I'm having my storefront redesigned next week.'", topic: "Community & Development" },
    comprehension: [
      { q: "What was opened last week?", type: "mc", options: ["A school", "A hospital", "A community center", "A library"], answer: 2, explanation: "'The new community center was officially opened.'" },
      { q: "How much did the building reportedly cost?", type: "mc", options: ["£5 million", "£8 million", "£10 million", "£15 million"], answer: 2, explanation: "'Said to have cost over ten million pounds.'" },
      { q: "The mayor cut the ribbon herself. True or False?", type: "tf", answer: "false", explanation: "'The mayor had the ribbon cut by a local student.'" },
      { q: "How many jobs is the center expected to create?", type: "mc", options: ["100", "150", "200", "300"], answer: 2, explanation: "'Expected to create 200 new jobs.'" },
      { q: "What are local businesses having done?", type: "mc", options: ["Closing down", "Having shops renovated", "Moving away", "Reducing prices"], answer: 1, explanation: "'Having their shops renovated.'" },
      { q: "How many people are expected to use the center weekly?", type: "mc", options: ["1,000", "3,000", "5,000", "10,000"], answer: 2, explanation: "'Over 5,000 people will use the facility each week.'" }
    ],
    grammar: { explanation: "Advanced Passive Structures:\n\n1. Passive reporting verbs (formal):\n• It is believed/thought/said/reported/expected/hoped + that...\n• She is said to be the best student.\n• It is believed that the project will succeed.\n\n2. Have/Get something done (causative):\n• I had my car repaired. (Someone else did it for me)\n• She is getting her hair cut. (Someone else is doing it)\n• He had his house painted last week.\n\n3. Past passive reporting:\n• It was reported that... \n• She was believed to have left.",
      exercises: [
        { q: "It is ___ that the economy will improve.", options: ["believe", "believed", "believing"], answer: 1, explanation: "It is believed that... (passive reporting)." },
        { q: "She had her car ___. (repair)", options: ["repair", "repaired", "repairing"], answer: 1, explanation: "Have + object + past participle: had her car repaired." },
        { q: "He is ___ to be the richest man in the city.", options: ["say", "said", "saying"], answer: 1, explanation: "He is said to be... (passive reporting)." },
        { q: "I'm getting my phone ___ tomorrow.", options: ["fix", "fixed", "fixing"], answer: 1, explanation: "Getting + object + PP: getting my phone fixed." },
        { q: "It ___ reported that 100 people attended.", options: ["is", "was", "were"], answer: 1, explanation: "Past event → It was reported that..." }
      ]
    },
    vocabulary: [
      { word: "facility", meaning: "a building or place designed for a particular purpose", synonym: "center / premises", example: "The most modern facility in the region." },
      { word: "aesthetic", meaning: "relating to beauty or the appreciation of beauty", synonym: "visual style", example: "To match the center's modern aesthetic." },
      { word: "renovated", meaning: "restored to good condition; modernised", synonym: "refurbished", example: "Having their shops renovated." },
      { word: "addressed", meaning: "dealt with or responded to (a problem or concern)", synonym: "handled", example: "Residents have had their concerns addressed." },
      { word: "transform", meaning: "to change completely, usually for the better", synonym: "revolutionise", example: "The center would transform the community." }
    ],
    quiz: [
      { q: "I had my essay ___. (check)", options: ["check", "checked", "checking"], answer: 1, explanation: "Had + object + past participle." },
      { q: "'Facility' means a ___.", options: ["person", "building for a purpose", "vehicle"], answer: 1, explanation: "Facility = a building designed for a function." },
      { q: "It is ___ that prices will rise.", options: ["expect", "expected", "expecting"], answer: 1, explanation: "It is expected that... (passive reporting)." },
      { q: "'Transform' means to ___.", options: ["destroy", "change completely", "copy"], answer: 1, explanation: "Transform = change dramatically." }
    ]
  },

  { day: 5, week: 1, title: "Participle Clauses", objective: "Use present and past participle clauses to create sophisticated sentences", grammarFocus: "Participle Clauses: -ing and -ed",
    reading: { text: "Participle clauses are a hallmark of advanced English writing. They allow writers to combine ideas elegantly, reducing wordiness while adding sophistication.\n\nConsider these examples:\n\n'Walking through the old city, I noticed a hidden garden.' (present participle = while I was walking)\n\n'Founded in 1850, the university has produced many Nobel Prize winners.' (past participle = because it was founded)\n\n'Having completed the research, the team published their findings.' (perfect participle = after they had completed)\n\nJournalists frequently use participle clauses in news writing: 'Speaking at the conference, the minister announced new policies.' 'Devastated by the earthquake, the region received international aid.'\n\nIn academic essays, these structures demonstrate linguistic maturity: 'Based on extensive research, this paper argues that...' 'Considering the evidence presented, it would be premature to draw conclusions.'", topic: "Advanced Writing Style" },
    comprehension: [
      { q: "What are participle clauses described as?", type: "mc", options: ["Basic grammar", "A hallmark of advanced writing", "Unnecessary decoration", "Incorrect English"], answer: 1, explanation: "They are 'a hallmark of advanced English writing.'" },
      { q: "What do participle clauses reduce?", type: "mc", options: ["Meaning", "Wordiness", "Quality", "Length only"], answer: 1, explanation: "They 'reduce wordiness while adding sophistication.'" },
      { q: "The university was founded in 1900. True or False?", type: "tf", answer: "false", explanation: "It was 'founded in 1850.'" },
      { q: "Who frequently uses participle clauses?", type: "mc", options: ["Children", "Journalists", "Tourists", "Athletes"], answer: 1, explanation: "'Journalists frequently use participle clauses.'" },
      { q: "What do these structures demonstrate in essays?", type: "mc", options: ["Confusion", "Simplicity", "Linguistic maturity", "Laziness"], answer: 2, explanation: "They 'demonstrate linguistic maturity.'" },
      { q: "'Having completed the research' means ___.", type: "mc", options: ["Before completing", "After completing", "While completing", "Without completing"], answer: 1, explanation: "Perfect participle = after having done something." }
    ],
    grammar: { explanation: "Participle Clauses replace full clauses:\n\nPresent participle (-ing) = active/simultaneous:\n• Feeling tired, she went to bed. (= Because she felt tired)\n• Walking home, I saw an accident. (= While I was walking)\n\nPast participle (-ed) = passive:\n• Built in 1900, the bridge is still standing. (= The bridge, which was built...)\n• Shocked by the news, he couldn't speak. (= Because he was shocked)\n\nPerfect participle (Having + PP) = completed before:\n• Having finished dinner, they watched TV. (= After they had finished)\n\nRules:\n• The subject of both clauses must be the same\n• Remove the subject and auxiliary from the subordinate clause",
      exercises: [
        { q: "___ by the noise, the baby woke up.", options: ["Disturb", "Disturbed", "Disturbing"], answer: 1, explanation: "Passive meaning (baby was disturbed) → past participle: Disturbed." },
        { q: "___ hard all day, she was exhausted.", options: ["Work", "Worked", "Having worked"], answer: 2, explanation: "Completed before = Having + PP: Having worked." },
        { q: "___ through the park, he found a lost wallet.", options: ["Walk", "Walked", "Walking"], answer: 2, explanation: "Simultaneous action = present participle: Walking." },
        { q: "___ in 1966, the stadium is still used today.", options: ["Build", "Built", "Building"], answer: 1, explanation: "Passive (was built) → past participle: Built." },
        { q: "___ the instructions, she assembled the furniture.", options: ["Follow", "Followed", "Following"], answer: 2, explanation: "Active/simultaneous → present participle: Following." }
      ]
    },
    vocabulary: [
      { word: "hallmark", meaning: "a distinctive feature or characteristic of something", synonym: "trademark", example: "Participle clauses are a hallmark of advanced writing." },
      { word: "elegantly", meaning: "in a graceful and stylish way", synonym: "gracefully", example: "They allow writers to combine ideas elegantly." },
      { word: "sophistication", meaning: "the quality of being complex, refined, or advanced", synonym: "refinement", example: "Adding sophistication to writing." },
      { word: "premature", meaning: "happening or done too early; before the right time", synonym: "hasty", example: "It would be premature to draw conclusions." },
      { word: "maturity", meaning: "the quality of being fully developed or advanced", synonym: "advancement", example: "These structures demonstrate linguistic maturity." }
    ],
    quiz: [
      { q: "___ in Japan, she speaks fluent Japanese.", options: ["Raise", "Raised", "Raising"], answer: 1, explanation: "Passive (she was raised) → past participle." },
      { q: "'Hallmark' means a ___.", options: ["problem", "distinctive feature", "decoration"], answer: 1, explanation: "Hallmark = a key characteristic." },
      { q: "___ the door, he entered quietly.", options: ["Open", "Opened", "Opening"], answer: 2, explanation: "Active simultaneous → present participle." },
      { q: "'Premature' means ___.", options: ["too late", "too early", "on time"], answer: 1, explanation: "Premature = happening before the right time." }
    ]
  },

  { day: 6, week: 1, title: "Discourse Markers & Cohesion", objective: "Use advanced linking words to create cohesive arguments", grammarFocus: "Discourse Markers: nevertheless, furthermore, whereas, albeit",
    reading: { text: "Effective academic writing requires strong cohesion. Discourse markers — words and phrases that connect ideas — are essential tools for this purpose.\n\nFurthermore, research indicates that students who master discourse markers score significantly higher in writing exams. Nevertheless, many students underuse these connectors or use them incorrectly.\n\nConsider the difference:\nWeak: 'Some people like cities. Other people prefer the countryside.'\nStrong: 'While some people are drawn to the vibrancy of urban life, others, conversely, prefer the tranquillity of the countryside.'\n\nHere are some advanced discourse markers categorized by function:\n\nAddition: furthermore, moreover, in addition, what is more\nContrast: nevertheless, nonetheless, conversely, whereas, albeit\nCause/Result: consequently, as a result, thereby, hence\nConcession: admittedly, granted, albeit, notwithstanding\n\nMastering these markers, albeit challenging, will transform your academic writing from competent to exceptional.", topic: "Academic Writing Skills" },
    comprehension: [
      { q: "What do discourse markers do?", type: "mc", options: ["Decorate writing", "Connect ideas", "Replace grammar", "Simplify language"], answer: 1, explanation: "They are 'words and phrases that connect ideas.'" },
      { q: "Students who master discourse markers score ___.", type: "mc", options: ["Lower", "The same", "Higher", "Differently"], answer: 2, explanation: "They 'score significantly higher in writing exams.'" },
      { q: "Most students use discourse markers perfectly. True or False?", type: "tf", answer: "false", explanation: "'Many students underuse these connectors or use them incorrectly.'" },
      { q: "'Nevertheless' is used for ___.", type: "mc", options: ["Addition", "Contrast", "Cause", "Examples"], answer: 1, explanation: "'Nevertheless' is listed under Contrast." },
      { q: "'Furthermore' is used for ___.", type: "mc", options: ["Addition", "Contrast", "Result", "Concession"], answer: 0, explanation: "'Furthermore' is listed under Addition." },
      { q: "Mastering discourse markers transforms writing from ___.", type: "mc", options: ["Bad to good", "Competent to exceptional", "Simple to complex", "Long to short"], answer: 1, explanation: "'From competent to exceptional.'" }
    ],
    grammar: { explanation: "Advanced Discourse Markers:\n\nAddition (adding a point):\n• Furthermore, the study found...\n• Moreover, it should be noted that...\n\nContrast (opposing ideas):\n• Nevertheless, some disagree.\n• The plan, albeit ambitious, was approved.\n• Whereas cities offer convenience, rural areas offer peace.\n\nResult (showing consequence):\n• Consequently, action must be taken.\n• The bridge was damaged; hence, it was closed.\n\nConcession (admitting a point then countering):\n• Admittedly, the cost is high. However, the benefits outweigh it.\n• Notwithstanding the risks, the project went ahead.",
      exercises: [
        { q: "The exam was difficult. ___, most students passed.", options: ["Furthermore", "Nevertheless", "Consequently", "Moreover"], answer: 1, explanation: "Contrast: difficult BUT passed → Nevertheless." },
        { q: "___, the research supports this conclusion.", options: ["Nevertheless", "However", "Furthermore", "Albeit"], answer: 2, explanation: "Adding more evidence → Furthermore." },
        { q: "Funding was cut. ___, the project was cancelled.", options: ["Furthermore", "Nevertheless", "Consequently", "Albeit"], answer: 2, explanation: "Result: funding cut → cancelled → Consequently." },
        { q: "The plan, ___ risky, was accepted.", options: ["albeit", "however", "furthermore", "consequently"], answer: 0, explanation: "Concession within sentence → albeit (= although)." },
        { q: "___ urban areas grow, rural populations decline.", options: ["Nevertheless", "Whereas", "Furthermore", "Consequently"], answer: 1, explanation: "Contrast between two things → Whereas." }
      ]
    },
    vocabulary: [
      { word: "cohesion", meaning: "the quality of forming a united whole; logical connection", synonym: "unity", example: "Effective writing requires strong cohesion." },
      { word: "albeit", meaning: "although; even though (formal)", synonym: "although", example: "Mastering these markers, albeit challenging..." },
      { word: "conversely", meaning: "in an opposite way", synonym: "on the other hand", example: "Others, conversely, prefer the countryside." },
      { word: "consequently", meaning: "as a result; therefore", synonym: "therefore", example: "Consequently, action must be taken." },
      { word: "notwithstanding", meaning: "despite; in spite of", synonym: "despite", example: "Notwithstanding the risks, the project went ahead." }
    ],
    quiz: [
      { q: "Prices rose. ___, sales declined.", options: ["Furthermore", "Consequently", "Albeit"], answer: 1, explanation: "Result → Consequently." },
      { q: "'Albeit' means ___.", options: ["because", "although", "therefore"], answer: 1, explanation: "Albeit = although (formal)." },
      { q: "___, some evidence suggests otherwise.", options: ["Furthermore", "Nevertheless", "Consequently"], answer: 1, explanation: "Contrast → Nevertheless." },
      { q: "'Cohesion' means ___.", options: ["separation", "logical connection", "confusion"], answer: 1, explanation: "Cohesion = logical connection between parts." }
    ]
  },

  { day: 7, week: 1, title: "Week 1 Review & Assessment", objective: "Review mixed conditionals, inversion, cleft sentences, advanced passive, participle clauses, discourse markers", grammarFocus: "Week 1 Comprehensive Review",
    reading: { text: "Reflecting on the first week of our advanced English program, it is clear that significant progress has been made. Not only have students tackled complex grammatical structures, but they have also developed a deeper understanding of how language functions at a sophisticated level.\n\nHad we not dedicated time to understanding mixed conditionals, students would not appreciate the nuanced relationship between past events and present realities. Having mastered inversion and cleft sentences, they can now write with greater emphasis and rhetorical control.\n\nThe passive structures studied this week, albeit challenging, have equipped students with tools essential for formal and academic writing. Furthermore, the discourse markers introduced will serve as connectors that elevate their essays from adequate to outstanding.\n\nIt is the combination of these skills that distinguishes competent English users from truly proficient ones. What remains is consistent practice and the confidence to apply these structures in real-world contexts.", topic: "Review & Reflection" },
    comprehension: [
      { q: "What is clear after the first week?", type: "mc", options: ["No progress", "Significant progress", "Students struggled", "The course is too easy"], answer: 1, explanation: "'Significant progress has been made.'" },
      { q: "What would happen without studying mixed conditionals?", type: "mc", options: ["Students would still understand", "Students wouldn't appreciate past-present connections", "Nothing would change", "Students would prefer simple grammar"], answer: 1, explanation: "'Students would not appreciate the nuanced relationship.'" },
      { q: "The passive structures were easy. True or False?", type: "tf", answer: "false", explanation: "They were described as 'albeit challenging.'" },
      { q: "What distinguishes competent users from proficient ones?", type: "mc", options: ["Vocabulary size", "The combination of advanced skills", "Speaking speed", "Reading amount"], answer: 1, explanation: "'The combination of these skills' distinguishes them." },
      { q: "What is needed for continued improvement?", type: "mc", options: ["More tests", "Consistent practice and confidence", "Easier material", "Less homework"], answer: 1, explanation: "'Consistent practice and the confidence to apply these structures.'" },
      { q: "What will discourse markers do for essays?", type: "mc", options: ["Make them shorter", "Elevate them from adequate to outstanding", "Make them simpler", "Remove complexity"], answer: 1, explanation: "They 'elevate their essays from adequate to outstanding.'" }
    ],
    grammar: { explanation: "Week 1 Review — B2 Grammar:\n\n1. Mixed Conditionals: If + past perfect, would + base verb (past→present)\n2. Inversion: Never have I / Not only did she / Rarely does he\n3. Cleft Sentences: It is... that / What... is\n4. Advanced Passive: It is believed / have something done\n5. Participle Clauses: Walking home, / Built in 1900, / Having finished,\n6. Discourse Markers: Furthermore, Nevertheless, Consequently, Albeit",
      exercises: [
        { q: "If she had studied law, she ___ a lawyer now.", options: ["would be", "would have been", "will be"], answer: 0, explanation: "Mixed conditional: past cause → present result." },
        { q: "Never ___ I seen such talent.", options: ["have", "had", "did"], answer: 0, explanation: "Inversion: Never + have + I." },
        { q: "It ___ the government that must act.", options: ["is", "was", "were"], answer: 0, explanation: "Cleft: It is + noun + that." },
        { q: "I had my laptop ___.", options: ["repair", "repaired", "repairing"], answer: 1, explanation: "Causative: had + object + PP." },
        { q: "___ in the rain, she caught a cold.", options: ["Walk", "Walked", "Walking"], answer: 2, explanation: "Present participle (active): Walking." },
        { q: "The cost is high. ___, the benefits are greater.", options: ["Furthermore", "Nevertheless", "Consequently"], answer: 1, explanation: "Contrast → Nevertheless." }
      ]
    },
    vocabulary: [
      { word: "nuanced", meaning: "having subtle differences or distinctions", synonym: "subtle", example: "The nuanced relationship between past and present." },
      { word: "proficient", meaning: "competent or skilled in doing something", synonym: "skilled", example: "Truly proficient English users." },
      { word: "equipped", meaning: "provided with the necessary tools or skills", synonym: "prepared", example: "These structures have equipped students." },
      { word: "adequate", meaning: "satisfactory but not outstanding", synonym: "sufficient", example: "Elevate essays from adequate to outstanding." },
      { word: "contexts", meaning: "the situations in which something happens", synonym: "situations", example: "Apply structures in real-world contexts." }
    ],
    quiz: [
      { q: "If he had trained, he ___ fitter now.", options: ["would be", "would have been", "is"], answer: 0, explanation: "Mixed conditional: past → present." },
      { q: "'Nuanced' means having ___ differences.", options: ["no", "subtle", "huge"], answer: 1, explanation: "Nuanced = subtle and complex." },
      { q: "___ the evidence, he was found guilty.", options: ["Given", "Giving", "Give"], answer: 0, explanation: "Past participle: Given (= considering)." },
      { q: "'Proficient' means ___.", options: ["beginner", "skilled", "lazy"], answer: 1, explanation: "Proficient = competent and skilled." },
      { q: "___, more research is needed.", options: ["Nevertheless", "Furthermore", "Albeit"], answer: 0, explanation: "Contrast/concession → Nevertheless." },
      { q: "It ___ her determination that led to success.", options: ["is", "was", "were"], answer: 1, explanation: "Cleft sentence (past): It was... that." }
    ]
  }
,
  // ===================== WEEK 2: ADVANCED STRUCTURES =====================
  { day: 8, week: 2, title: "The Subjunctive Mood", objective: "Use subjunctive structures in formal contexts", grammarFocus: "Subjunctive: It is essential that / I suggest that",
    reading: { text: "The subjunctive mood is rare in everyday English but essential in formal and academic contexts. Unlike regular verb forms, the subjunctive uses the base form of the verb regardless of the subject.\n\nAfter verbs of suggestion or demand:\n• The committee recommended that the policy be revised.\n• The teacher insisted that every student submit the work on time.\n• I suggest that she apply for the scholarship immediately.\n\nAfter adjectives expressing necessity:\n• It is essential that he attend the meeting.\n• It is vital that the government take action.\n• It is important that each candidate be treated fairly.\n\nIn British English, 'should + base verb' is often used as an alternative:\n• It is essential that he should attend the meeting.\n\nThe subjunctive appears frequently in legal documents, academic papers, and formal reports. Recognising and using it correctly signals a high level of English proficiency.", topic: "Formal Grammar" },
    comprehension: [
      { q: "What does the subjunctive use regardless of subject?", type: "mc", options: ["Past tense", "Base form of the verb", "Continuous form", "Future tense"], answer: 1, explanation: "The subjunctive 'uses the base form of the verb regardless of the subject.'" },
      { q: "Where is the subjunctive commonly found?", type: "mc", options: ["Text messages", "Casual speech", "Legal and academic writing", "Social media"], answer: 2, explanation: "'Legal documents, academic papers, and formal reports.'" },
      { q: "The subjunctive is common in everyday speech. True or False?", type: "tf", answer: "false", explanation: "It is 'rare in everyday English but essential in formal contexts.'" },
      { q: "What is the British English alternative?", type: "mc", options: ["Will + verb", "Should + base verb", "Could + verb", "Might + verb"], answer: 1, explanation: "'Should + base verb' is the British alternative." },
      { q: "Which is correct subjunctive?", type: "mc", options: ["He attends", "He attend", "He attending", "He attended"], answer: 1, explanation: "Subjunctive = base form: 'that he attend' (no -s)." },
      { q: "Using the subjunctive signals ___.", type: "mc", options: ["Confusion", "High proficiency", "Informality", "Laziness"], answer: 1, explanation: "'Signals a high level of English proficiency.'" }
    ],
    grammar: { explanation: "The Subjunctive — base form after certain verbs and adjectives:\n\nAfter verbs of suggestion/demand/request:\nrecommend, suggest, insist, demand, request, propose, require\n• She suggested that he apply. (NOT: applies)\n• They demanded that the company pay compensation.\n\nAfter adjectives of necessity:\nessential, vital, important, crucial, necessary, imperative\n• It is essential that she be present.\n• It is crucial that the data remain confidential.\n\nNegative subjunctive:\n• He insisted that she not leave early. (NOT: doesn't leave)\n\nKey: No -s on third person, no 'to' before verb:\n✗ It is essential that he attends.\n✓ It is essential that he attend.", exercises: [
        { q: "It is essential that she ___ on time.", options: ["arrives", "arrive", "arriving"], answer: 1, explanation: "Subjunctive: base form → arrive (no -s)." },
        { q: "The doctor recommended that he ___ more rest.", options: ["gets", "get", "getting"], answer: 1, explanation: "After 'recommended that' → base form: get." },
        { q: "It is vital that the report ___ submitted today.", options: ["is", "be", "was"], answer: 1, explanation: "Subjunctive of 'be' → be (not 'is')." },
        { q: "She insisted that he ___ leave early.", options: ["doesn't", "not", "don't"], answer: 1, explanation: "Negative subjunctive: that he NOT leave." },
        { q: "They proposed that the meeting ___ postponed.", options: ["is", "be", "was"], answer: 1, explanation: "Subjunctive: that the meeting be postponed." }
      ]
    },
    vocabulary: [
      { word: "subjunctive", meaning: "a verb mood used for wishes, demands, and hypothetical situations", synonym: "—", example: "The subjunctive uses the base form." },
      { word: "imperative", meaning: "of vital importance; crucial", synonym: "essential", example: "It is imperative that action be taken." },
      { word: "confidential", meaning: "intended to be kept secret", synonym: "private", example: "The data must remain confidential." },
      { word: "proficiency", meaning: "a high degree of skill or expertise", synonym: "competence", example: "A high level of proficiency." },
      { word: "compensation", meaning: "money paid to make up for loss or damage", synonym: "payment", example: "They demanded compensation." }
    ],
    quiz: [
      { q: "It is crucial that he ___ present.", options: ["is", "be", "was"], answer: 1, explanation: "Subjunctive: be." },
      { q: "'Imperative' means ___.", options: ["optional", "crucial", "casual"], answer: 1, explanation: "Imperative = essential." },
      { q: "I suggest that she ___ the application.", options: ["completes", "complete", "completing"], answer: 1, explanation: "Subjunctive: base form → complete." },
      { q: "'Confidential' means kept ___.", options: ["public", "secret", "short"], answer: 1, explanation: "Confidential = private/secret." }
    ]
  },

  { day: 9, week: 2, title: "Phrasal Verbs in Academic Context", objective: "Master advanced phrasal verbs for academic writing", grammarFocus: "Phrasal Verbs: bring up, carry out, come across, look into",
    reading: { text: "Phrasal verbs combine a verb with a preposition or adverb to create a new meaning. While often considered informal, many phrasal verbs are perfectly appropriate in academic writing.\n\nResearch-related:\n• carry out (conduct): Researchers carried out a study on sleep deprivation.\n• find out (discover): Scientists found out that the drug had side effects.\n• look into (investigate): The committee will look into the allegations.\n• come across (encounter): We came across an interesting pattern in the data.\n\nDiscussion-related:\n• bring up (raise/mention): The author brings up an important point.\n• point out (highlight): Critics point out several flaws in the methodology.\n• rule out (eliminate): We cannot rule out the possibility of error.\n• account for (explain): This theory accounts for the observed differences.\n\nFormal alternatives exist for most phrasal verbs:\n• carry out → conduct\n• find out → discover\n• bring up → raise\n• point out → highlight\n\nKnowing both forms allows you to vary your register effectively.", topic: "Academic Vocabulary" },
    comprehension: [
      { q: "'Carry out' means ___.", type: "mc", options: ["Remove", "Conduct/do", "Cancel", "Forget"], answer: 1, explanation: "'Carry out' = conduct a study." },
      { q: "'Look into' means ___.", type: "mc", options: ["Ignore", "Investigate", "Accept", "Refuse"], answer: 1, explanation: "'Look into' = investigate." },
      { q: "All phrasal verbs are too informal for academic writing. True or False?", type: "tf", answer: "false", explanation: "'Many phrasal verbs are perfectly appropriate in academic writing.'" },
      { q: "'Rule out' means ___.", type: "mc", options: ["Include", "Accept", "Eliminate", "Prove"], answer: 2, explanation: "'Rule out' = eliminate a possibility." },
      { q: "The formal alternative for 'bring up' is ___.", type: "mc", options: ["Raise", "Lower", "Remove", "Drop"], answer: 0, explanation: "'Bring up' → 'raise' (formal)." },
      { q: "Why should you know both phrasal verbs and formal alternatives?", type: "mc", options: ["To confuse readers", "To vary register", "To write longer", "To avoid grammar"], answer: 1, explanation: "'Vary your register effectively.'" }
    ],
    grammar: { explanation: "Key Academic Phrasal Verbs:\n\ncarry out = conduct → The team carried out an experiment.\nfind out = discover → We found out the cause.\nlook into = investigate → Police are looking into the case.\ncome across = encounter → I came across a useful article.\nbring up = raise/mention → She brought up a good question.\npoint out = highlight → He pointed out a mistake.\nrule out = eliminate → We can't rule out human error.\naccount for = explain → Stress accounts for many illnesses.\nset up = establish → They set up a new department.\nbreak down = analyze → Let's break down the results.\n\nSeparable vs Inseparable:\n• carry out the study / carry the study out (separable)\n• look into the matter (inseparable — NOT: look the matter into)", exercises: [
        { q: "Scientists ___ ___ a new experiment.", options: ["carried out", "brought up", "ruled out"], answer: 0, explanation: "Conduct = carried out." },
        { q: "The author ___ ___ an important issue.", options: ["carried out", "brought up", "ruled out"], answer: 1, explanation: "Mention = brought up." },
        { q: "We cannot ___ ___ the possibility of error.", options: ["carry out", "bring up", "rule out"], answer: 2, explanation: "Eliminate = rule out." },
        { q: "The police are ___ ___ the incident.", options: ["looking into", "pointing out", "setting up"], answer: 0, explanation: "Investigate = looking into." },
        { q: "This theory ___ ___ the differences.", options: ["brings up", "accounts for", "carries out"], answer: 1, explanation: "Explains = accounts for." }
      ]
    },
    vocabulary: [
      { word: "carry out", meaning: "to conduct or perform (a study, experiment, task)", synonym: "conduct", example: "They carried out extensive research." },
      { word: "rule out", meaning: "to eliminate as a possibility", synonym: "exclude", example: "We cannot rule out other causes." },
      { word: "account for", meaning: "to explain the reason for something", synonym: "explain", example: "This accounts for the difference." },
      { word: "come across", meaning: "to find or encounter by chance", synonym: "encounter", example: "I came across an interesting study." },
      { word: "point out", meaning: "to draw attention to something", synonym: "highlight", example: "Critics point out several weaknesses." }
    ],
    quiz: [
      { q: "'Look into' means ___.", options: ["ignore", "investigate", "accept"], answer: 1, explanation: "Look into = investigate." },
      { q: "Researchers ___ ___ the study last year.", options: ["carried out", "ruled out", "pointed out"], answer: 0, explanation: "Conduct = carried out." },
      { q: "'Account for' means ___.", options: ["pay for", "explain", "forget"], answer: 1, explanation: "Account for = explain." },
      { q: "We can't ___ ___ that option.", options: ["bring up", "carry out", "rule out"], answer: 2, explanation: "Eliminate = rule out." }
    ]
  },

  { day: 10, week: 2, title: "The Art of Hedging", objective: "Use hedging language to express uncertainty in academic writing", grammarFocus: "Hedging: seems, tends to, is likely to, may well, arguably",
    reading: { text: "Academic writing requires precision, but it also requires caution. Making absolute claims can undermine your credibility. This is where hedging comes in.\n\nCompare:\n• Absolute: Social media causes depression in teenagers.\n• Hedged: Social media may contribute to depression in teenagers.\n\nThe hedged version is more appropriate because it acknowledges complexity and avoids overgeneralisation.\n\nCommon hedging devices:\n\nModal verbs: may, might, could, can\n• This could indicate a broader trend.\n\nAdverbs: perhaps, possibly, arguably, apparently\n• Arguably, this is the most significant finding.\n\nVerb phrases: seems to, tends to, appears to, is likely to\n• The data seems to support this hypothesis.\n• Students tend to perform better in smaller classes.\n\nImpersonal constructions: It is possible that, It could be argued that\n• It is possible that other factors played a role.\n\nHedging doesn't mean being vague — it means being appropriately cautious.", topic: "Academic Writing" },
    comprehension: [
      { q: "Why is hedging important in academic writing?", type: "mc", options: ["To be vague", "To avoid absolute claims", "To confuse readers", "To write more"], answer: 1, explanation: "Hedging avoids 'absolute claims' that can 'undermine credibility.'" },
      { q: "Which is properly hedged?", type: "mc", options: ["X causes Y", "X may contribute to Y", "X definitely causes Y", "X always causes Y"], answer: 1, explanation: "'May contribute' is hedged — appropriately cautious." },
      { q: "Hedging means being vague. True or False?", type: "tf", answer: "false", explanation: "'Hedging doesn't mean being vague — it means being appropriately cautious.'" },
      { q: "'Arguably' is a hedging ___.", type: "mc", options: ["Noun", "Verb", "Adverb", "Preposition"], answer: 2, explanation: "'Arguably' is listed under hedging adverbs." },
      { q: "'Tends to' expresses ___.", type: "mc", options: ["Certainty", "A general pattern", "An order", "Past action"], answer: 1, explanation: "'Tends to' shows a general tendency, not an absolute." },
      { q: "Absolute claims can undermine your ___.", type: "mc", options: ["Word count", "Credibility", "Grammar", "Vocabulary"], answer: 1, explanation: "'Absolute claims can undermine your credibility.'" }
    ],
    grammar: { explanation: "Hedging Devices:\n\nModal verbs (possibility):\n• may / might / could + base verb\n• This may indicate a problem.\n\nAdverbs (qualification):\n• perhaps, possibly, arguably, apparently, generally\n• This is arguably the most important factor.\n\nVerb phrases (tendency):\n• seems to / appears to / tends to / is likely to\n• The evidence appears to support this view.\n\nQuantifiers (limitation):\n• some, many, most, certain, in some cases\n• In some cases, this approach is effective.\n\nImpersonal structures:\n• It is possible that... / It could be argued that...\n• It would seem that... / There is evidence to suggest that...\n\nStrength scale:\ncould < might < may < is likely to < will", exercises: [
        { q: "This ___ indicate a broader problem.", options: ["definitely indicates", "may indicate", "always indicates"], answer: 1, explanation: "Hedged: may indicate (possibility)." },
        { q: "Students ___ perform better in small groups.", options: ["always", "tend to", "must"], answer: 1, explanation: "General tendency → tend to." },
        { q: "It ___ possible that other factors are involved.", options: ["is", "isn't", "must be"], answer: 0, explanation: "Hedged impersonal: It is possible that." },
        { q: "___, this is the most significant finding.", options: ["Definitely", "Arguably", "Obviously"], answer: 1, explanation: "Hedged adverb: Arguably." },
        { q: "The data ___ to support this theory.", options: ["proves", "seems", "demands"], answer: 1, explanation: "Cautious: seems to (not proves)." }
      ]
    },
    vocabulary: [
      { word: "hedging", meaning: "using cautious language to avoid absolute claims", synonym: "qualifying", example: "Hedging is essential in academic writing." },
      { word: "credibility", meaning: "the quality of being trusted and believed", synonym: "trustworthiness", example: "Absolute claims undermine credibility." },
      { word: "arguably", meaning: "it could be reasonably claimed that", synonym: "possibly", example: "Arguably the most important finding." },
      { word: "hypothesis", meaning: "a proposed explanation to be tested", synonym: "theory", example: "The data supports this hypothesis." },
      { word: "overgeneralisation", meaning: "making a broad statement that is too simple", synonym: "oversimplification", example: "Hedging avoids overgeneralisation." }
    ],
    quiz: [
      { q: "This ___ suggest a link between X and Y.", options: ["proves", "may", "definitely"], answer: 1, explanation: "Hedged: may suggest." },
      { q: "'Credibility' means being ___.", options: ["famous", "trusted", "wealthy"], answer: 1, explanation: "Credibility = trustworthiness." },
      { q: "The results ___ to confirm the theory.", options: ["definitely prove", "appear", "must"], answer: 1, explanation: "Hedged: appear to." },
      { q: "'Arguably' means it ___ be claimed.", options: ["cannot", "could reasonably", "must"], answer: 1, explanation: "Arguably = could reasonably be said." }
    ]
  },

  { day: 11, week: 2, title: "Register: Formal vs Informal", objective: "Shift between formal and informal register appropriately", grammarFocus: "Register Shifts and Appropriacy",
    reading: { text: "Register refers to the level of formality in your language. Choosing the wrong register can be as problematic as making a grammar mistake.\n\nInformal (friends, social media, casual emails):\n• 'Hey, what's up? Gonna head out soon. Wanna come?'\n\nNeutral (general writing, news, most schoolwork):\n• 'Hello. I'm planning to leave soon. Would you like to join me?'\n\nFormal (academic essays, business letters, official documents):\n• 'I am writing to inform you of my intention to depart shortly. Would you care to accompany me?'\n\nKey differences:\nInformal → Formal:\n• kids → children\n• get → obtain/receive\n• a lot of → a significant number of\n• but → however/nevertheless\n• start → commence/initiate\n• ask for → request\n• help → assist/facilitate\n• find out → ascertain/determine\n• sort out → resolve\n• think about → consider\n\nThe ability to shift register is a hallmark of advanced English proficiency.", topic: "Language Style" },
    comprehension: [
      { q: "'Register' refers to ___.", type: "mc", options: ["Grammar rules", "Level of formality", "Spelling accuracy", "Pronunciation"], answer: 1, explanation: "'Register refers to the level of formality.'" },
      { q: "Wrong register is as bad as ___.", type: "mc", options: ["Good writing", "A grammar mistake", "Perfect spelling", "Correct vocabulary"], answer: 1, explanation: "'As problematic as making a grammar mistake.'" },
      { q: "'Gonna' is formal English. True or False?", type: "tf", answer: "false", explanation: "'Gonna' is informal/casual speech." },
      { q: "The formal equivalent of 'kids' is ___.", type: "mc", options: ["Youngsters", "Children", "Guys", "Teens"], answer: 1, explanation: "Kids → children (formal)." },
      { q: "The formal equivalent of 'find out' is ___.", type: "mc", options: ["Discover", "Ascertain", "Look at", "Check"], answer: 1, explanation: "Find out → ascertain/determine." },
      { q: "The ability to shift register shows ___.", type: "mc", options: ["Confusion", "Laziness", "Advanced proficiency", "Informality"], answer: 2, explanation: "'A hallmark of advanced English proficiency.'" }
    ],
    grammar: { explanation: "Register Transformations:\n\nInformal → Formal:\nget → obtain, receive, acquire\na lot of → numerous, a significant number of, considerable\nbut → however, nevertheless, nonetheless\nstart → commence, initiate, embark upon\nask for → request, solicit\nhelp → assist, facilitate, aid\nfind out → ascertain, determine, establish\nthink about → consider, contemplate, deliberate\nsort out → resolve, address, rectify\ngive → provide, furnish, supply\nshow → demonstrate, illustrate, indicate\nbig → significant, substantial, considerable\n\nSentence-level shifts:\nInformal: 'They got a lot of complaints.'\nFormal: 'A considerable number of complaints were received.'", exercises: [
        { q: "Formal for 'help': ___.", options: ["aid", "assist", "both"], answer: 2, explanation: "Both 'aid' and 'assist' are formal for 'help.'" },
        { q: "Formal for 'a lot of': ___.", options: ["loads of", "numerous", "tons of"], answer: 1, explanation: "Numerous = formal for 'a lot of.'" },
        { q: "Formal for 'but': ___.", options: ["however", "yet", "both work"], answer: 2, explanation: "Both 'however' and 'yet' can be formal alternatives." },
        { q: "Formal for 'start': ___.", options: ["begin", "commence", "kick off"], answer: 1, explanation: "Commence = most formal for 'start.'" },
        { q: "Formal for 'find out': ___.", options: ["discover", "ascertain", "both work"], answer: 2, explanation: "Both work as formal alternatives." }
      ]
    },
    vocabulary: [
      { word: "register", meaning: "the level of formality in language use", synonym: "style/tone", example: "Academic writing requires formal register." },
      { word: "appropriacy", meaning: "being suitable for a particular context", synonym: "suitability", example: "Choosing the right register shows appropriacy." },
      { word: "ascertain", meaning: "to find out for certain (formal)", synonym: "determine", example: "We must ascertain the facts." },
      { word: "commence", meaning: "to begin (formal)", synonym: "start/initiate", example: "The ceremony will commence at noon." },
      { word: "facilitate", meaning: "to make easier or help bring about (formal)", synonym: "assist/enable", example: "Technology can facilitate learning." }
    ],
    quiz: [
      { q: "Formal for 'get': ___.", options: ["grab", "obtain", "nab"], answer: 1, explanation: "Obtain = formal for 'get.'" },
      { q: "'Register' means level of ___.", options: ["difficulty", "formality", "accuracy"], answer: 1, explanation: "Register = formality level." },
      { q: "Formal for 'think about': ___.", options: ["mull over", "consider", "wonder"], answer: 1, explanation: "Consider = formal for 'think about.'" },
      { q: "'Commence' means ___.", options: ["end", "begin", "pause"], answer: 1, explanation: "Commence = start formally." }
    ]
  },

  { day: 12, week: 2, title: "Concessive Clauses", objective: "Master although, despite, in spite of, notwithstanding, albeit", grammarFocus: "Concession: Although / Despite / In spite of / Notwithstanding / Albeit",
    reading: { text: "Concessive structures allow you to acknowledge a point before presenting a contrasting argument. Mastering these is crucial for balanced academic writing.\n\nAlthough / Even though + clause:\n• Although the study had limitations, the findings were significant.\n• Even though funding was reduced, the project continued.\n\nDespite / In spite of + noun or -ing:\n• Despite the limitations, the findings were significant.\n• In spite of being underfunded, the project continued.\n\nNotwithstanding (very formal) + noun:\n• Notwithstanding the criticism, the policy was implemented.\n• The plan proceeded notwithstanding significant opposition.\n\nAlbeit (formal, meaning 'although') + adjective/adverb:\n• The results were positive, albeit modest.\n• He accepted, albeit reluctantly.\n\nWhile / Whilst + clause (softer concession):\n• While the theory is popular, it lacks empirical support.\n\nThese structures demonstrate analytical thinking — showing you can consider multiple sides of an argument.", topic: "Advanced Linking" },
    comprehension: [
      { q: "'Although' is followed by ___.", type: "mc", options: ["A noun", "A clause", "An adjective only", "Nothing"], answer: 1, explanation: "Although + clause (subject + verb)." },
      { q: "'Despite' is followed by ___.", type: "mc", options: ["A clause", "A noun or -ing", "A sentence", "A question"], answer: 1, explanation: "Despite + noun/-ing." },
      { q: "'Notwithstanding' is casual language. True or False?", type: "tf", answer: "false", explanation: "Notwithstanding is 'very formal.'" },
      { q: "'Albeit' means ___.", type: "mc", options: ["Because", "Therefore", "Although", "Instead"], answer: 2, explanation: "Albeit = although (formal)." },
      { q: "These structures show ___.", type: "mc", options: ["Simple thinking", "Analytical thinking", "No thinking", "Confusion"], answer: 1, explanation: "'Demonstrate analytical thinking.'" },
      { q: "'While' introduces a ___ concession.", type: "mc", options: ["Strong", "Softer", "No", "Past"], answer: 1, explanation: "'While' introduces a softer concession." }
    ],
    grammar: { explanation: "Concessive structures by formality:\n\nAlthough / Even though + CLAUSE (common):\n• Although he tried hard, he failed.\n\nDespite / In spite of + NOUN / -ING (common):\n• Despite his efforts, he failed.\n• In spite of trying hard, he failed.\n\nWhile / Whilst + CLAUSE (neutral):\n• While I agree with the premise, I question the conclusion.\n\nAlbeit + ADJ/ADV (formal, within sentence):\n• The improvement was significant, albeit gradual.\n\nNotwithstanding + NOUN (very formal):\n• Notwithstanding the objections, the motion passed.\n\nCommon error:\n✗ Despite he tried hard... (WRONG — clause after despite)\n✓ Despite trying hard... (RIGHT)\n✓ Although he tried hard... (RIGHT — clause after although)", exercises: [
        { q: "___ the evidence, the jury was unconvinced.", options: ["Although", "Despite", "Albeit"], answer: 1, explanation: "Noun follows → Despite." },
        { q: "___ the study was small, the results were promising.", options: ["Despite", "Although", "Notwithstanding"], answer: 1, explanation: "Clause follows → Although." },
        { q: "The plan succeeded, ___ with some delays.", options: ["despite", "although", "albeit"], answer: 2, explanation: "Within sentence + adj/adv → albeit." },
        { q: "___ being new, she adapted quickly.", options: ["Although", "Despite", "Albeit"], answer: 1, explanation: "-ing follows → Despite." },
        { q: "___ significant resistance, the reform passed.", options: ["Although", "Despite", "Notwithstanding"], answer: 2, explanation: "Very formal + noun → Notwithstanding." }
      ]
    },
    vocabulary: [
      { word: "notwithstanding", meaning: "despite; in spite of (very formal)", synonym: "despite", example: "Notwithstanding the criticism, it succeeded." },
      { word: "albeit", meaning: "although; even though (formal, within sentence)", synonym: "although", example: "Positive, albeit modest, results." },
      { word: "empirical", meaning: "based on observation or experiment, not just theory", synonym: "evidence-based", example: "The theory lacks empirical support." },
      { word: "analytical", meaning: "relating to careful examination and logical thinking", synonym: "critical", example: "Demonstrates analytical thinking." },
      { word: "premise", meaning: "a statement assumed to be true as the basis for argument", synonym: "assumption", example: "I agree with the premise." }
    ],
    quiz: [
      { q: "___ the rain, the match continued.", options: ["Although", "Despite", "Albeit"], answer: 1, explanation: "Noun → Despite." },
      { q: "'Albeit' means ___.", options: ["because", "although", "therefore"], answer: 1, explanation: "Albeit = although (formal)." },
      { q: "___ she was ill, she attended class.", options: ["Despite", "Although", "Albeit"], answer: 1, explanation: "Clause → Although." },
      { q: "'Empirical' means based on ___.", options: ["opinions", "evidence", "feelings"], answer: 1, explanation: "Empirical = based on observation/data." }
    ]
  },

  { day: 13, week: 2, title: "Advanced Relative Clauses", objective: "Use reduced relatives and preposition + which structures", grammarFocus: "Reduced Relatives + Preposition + Which/Whom",
    reading: { text: "Beyond basic relative clauses, advanced English uses reduced forms and formal structures with prepositions.\n\nReduced relative clauses — removing who/which + be:\nFull: The man who is standing by the door is my teacher.\nReduced: The man standing by the door is my teacher.\n\nFull: The report which was published last week revealed fraud.\nReduced: The report published last week revealed fraud.\n\nPreposition + which/whom (formal):\nInformal: The company which I work for is expanding.\nFormal: The company for which I work is expanding.\n\nInformal: The person who I spoke to was helpful.\nFormal: The person to whom I spoke was helpful.\n\nOther examples:\n• The extent to which climate change affects health is debatable.\n• The rate at which technology advances is remarkable.\n• The degree to which this matters depends on context.\n\nThese structures are expected in advanced academic writing and high-level examinations.", topic: "Advanced Grammar" },
    comprehension: [
      { q: "Reduced relatives remove ___.", type: "mc", options: ["The main verb", "Who/which + be", "The subject", "All adjectives"], answer: 1, explanation: "Remove 'who/which + be' to reduce." },
      { q: "'The man standing by the door' is ___.", type: "mc", options: ["Incorrect", "A reduced relative clause", "A question", "Past tense"], answer: 1, explanation: "Reduced from 'who is standing.'" },
      { q: "'For which I work' is informal. True or False?", type: "tf", answer: "false", explanation: "'For which I work' is the formal version." },
      { q: "'The person to whom I spoke' uses ___.", type: "mc", options: ["who", "which", "whom", "that"], answer: 2, explanation: "'Whom' is used after prepositions for people (formal)." },
      { q: "Where are these structures expected?", type: "mc", options: ["Casual speech", "Text messages", "Academic writing", "Social media"], answer: 2, explanation: "'Expected in advanced academic writing.'" },
      { q: "'The extent to which' introduces ___.", type: "mc", options: ["A degree or amount", "A time", "A place", "A person"], answer: 0, explanation: "'The extent to which' = how much/to what degree." }
    ],
    grammar: { explanation: "Reduced Relative Clauses:\n\nActive (who/which + be + -ing → just -ing):\n• Students who are studying abroad → Students studying abroad\n• The car which is parked outside → The car parked outside\n\nPassive (who/which + be + PP → just PP):\n• The book which was written in 1984 → The book written in 1984\n• People who were affected by the flood → People affected by the flood\n\nPreposition + which/whom:\n• the reason for which (= why)\n• the method by which (= how)\n• the person to whom (= who...to)\n• the extent to which (= how much)\n• the rate at which (= how fast)\n\nFormal: The city in which I was born.\nInformal: The city which I was born in.", exercises: [
        { q: "The students ___ abroad gain valuable experience.", options: ["who studying", "studying", "study"], answer: 1, explanation: "Reduced: studying (from 'who are studying')." },
        { q: "The report ___ last year was groundbreaking.", options: ["publishing", "published", "publishes"], answer: 1, explanation: "Reduced passive: published (from 'which was published')." },
        { q: "The company for ___ she works is multinational.", options: ["who", "which", "whom"], answer: 1, explanation: "Preposition + which (for a thing)." },
        { q: "The person to ___ I spoke was the manager.", options: ["who", "which", "whom"], answer: 2, explanation: "Preposition + whom (for a person)." },
        { q: "The extent to ___ this is true is debatable.", options: ["that", "which", "whom"], answer: 1, explanation: "The extent to which = formal expression." }
      ]
    },
    vocabulary: [
      { word: "reduced", meaning: "shortened; made smaller or simpler", synonym: "shortened", example: "Reduced relative clauses are more concise." },
      { word: "groundbreaking", meaning: "innovative; introducing new ideas", synonym: "pioneering", example: "The report was groundbreaking." },
      { word: "remarkable", meaning: "worthy of attention; extraordinary", synonym: "extraordinary", example: "The rate of progress is remarkable." },
      { word: "debatable", meaning: "open to discussion; not certain", synonym: "arguable", example: "The extent to which this matters is debatable." },
      { word: "concise", meaning: "giving information clearly in few words", synonym: "brief", example: "Reduced clauses are more concise." }
    ],
    quiz: [
      { q: "The woman ___ near the window is my aunt.", options: ["who sitting", "sitting", "sat"], answer: 1, explanation: "Reduced: sitting." },
      { q: "'Groundbreaking' means ___.", options: ["ordinary", "innovative", "boring"], answer: 1, explanation: "Groundbreaking = pioneering." },
      { q: "The school in ___ I studied has closed.", options: ["that", "which", "whom"], answer: 1, explanation: "Preposition + which (place/thing)." },
      { q: "'Concise' means ___.", options: ["long", "brief and clear", "complicated"], answer: 1, explanation: "Concise = brief and clear." }
    ]
  },

  // DAY 14 — REVIEW
  { day: 14, week: 2, title: "Week 2 Review", objective: "Review subjunctive, phrasal verbs, hedging, register, concession, advanced relatives", grammarFocus: "Week 2 Comprehensive Review",
    reading: { text: "This week has introduced some of the most sophisticated structures in English.\n\nYou have learned the subjunctive mood — essential for formal proposals and demands. You have expanded your phrasal verb repertoire with academic-appropriate expressions like 'carry out,' 'account for,' and 'rule out.'\n\nHedging language has taught you to be appropriately cautious in your claims, while register awareness ensures you can shift between formal and informal contexts seamlessly.\n\nConcessive structures — from the common 'although' to the formal 'notwithstanding' and 'albeit' — enable you to build balanced arguments. And advanced relative clauses, including reduced forms and preposition + which structures, add precision and conciseness to your writing.\n\nThese are the tools of an advanced English user. The more you practice integrating them into your writing, the more natural and sophisticated your prose will become.", topic: "Review" },
    comprehension: [
      { q: "What is the subjunctive essential for?", type: "mc", options: ["Casual chat", "Formal proposals and demands", "Social media", "Storytelling"], answer: 1, explanation: "'Essential for formal proposals and demands.'" },
      { q: "Hedging teaches you to be ___.", type: "mc", options: ["Absolute", "Appropriately cautious", "Vague", "Aggressive"], answer: 1, explanation: "'Appropriately cautious in your claims.'" },
      { q: "These structures are for basic English. True or False?", type: "tf", answer: "false", explanation: "'These are the tools of an advanced English user.'" },
      { q: "What do concessive structures help build?", type: "mc", options: ["Simple sentences", "Balanced arguments", "Questions", "Lists"], answer: 1, explanation: "'Enable you to build balanced arguments.'" },
      { q: "Reduced relatives add ___ to writing.", type: "mc", options: ["Confusion", "Length", "Precision and conciseness", "Errors"], answer: 2, explanation: "'Add precision and conciseness.'" },
      { q: "What will make your prose more natural?", type: "mc", options: ["Avoiding these structures", "Practicing integration", "Using only simple sentences", "Memorising rules"], answer: 1, explanation: "'The more you practice integrating them.'" }
    ],
    grammar: { explanation: "Week 2 Review:\n\n1. Subjunctive: It is essential that he attend. (base form)\n2. Phrasal Verbs: carry out, rule out, account for, look into\n3. Hedging: may, seems to, tends to, arguably, it is possible that\n4. Register: kids→children, get→obtain, but→however\n5. Concession: although+clause, despite+noun, albeit, notwithstanding\n6. Advanced Relatives: reduced (standing, published), prep+which/whom", exercises: [
        { q: "It is vital that she ___ present.", options: ["is", "be", "was"], answer: 1, explanation: "Subjunctive: be." },
        { q: "Scientists ___ ___ the study.", options: ["carried out", "ruled out", "pointed out"], answer: 0, explanation: "Conduct = carried out." },
        { q: "This ___ indicate a trend.", options: ["definitely indicates", "may", "always"], answer: 1, explanation: "Hedged: may indicate." },
        { q: "Formal for 'help': ___.", options: ["assist", "give a hand", "pitch in"], answer: 0, explanation: "Formal: assist." },
        { q: "___ the delays, the project succeeded.", options: ["Although", "Despite", "Albeit"], answer: 1, explanation: "Noun → Despite." },
        { q: "The man ___ by the door is my father.", options: ["who standing", "standing", "stood"], answer: 1, explanation: "Reduced relative: standing." }
      ]
    },
    vocabulary: [
      { word: "repertoire", meaning: "the range of skills or items a person has", synonym: "range", example: "Expanded your phrasal verb repertoire." },
      { word: "seamlessly", meaning: "smoothly, without any interruption", synonym: "smoothly", example: "Shift between contexts seamlessly." },
      { word: "integrating", meaning: "combining into a unified whole", synonym: "incorporating", example: "Practise integrating them into your writing." },
      { word: "prose", meaning: "ordinary written language (not poetry)", synonym: "text/writing", example: "Your prose will become more sophisticated." },
      { word: "awareness", meaning: "knowledge or understanding of something", synonym: "consciousness", example: "Register awareness is important." }
    ],
    quiz: [
      { q: "I suggest that he ___ the report.", options: ["reviews", "review", "reviewing"], answer: 1, explanation: "Subjunctive: base form → review." },
      { q: "'Seamlessly' means ___.", options: ["roughly", "smoothly", "slowly"], answer: 1, explanation: "Seamlessly = without interruption." },
      { q: "This ___ be the cause.", options: ["definitely is", "could", "always"], answer: 1, explanation: "Hedged: could be." },
      { q: "The book ___ in 2020 won an award.", options: ["publishing", "published", "publishes"], answer: 1, explanation: "Reduced passive: published." },
      { q: "'Repertoire' means ___.", options: ["single skill", "range of skills", "weakness"], answer: 1, explanation: "Repertoire = range." },
      { q: "Results were positive, ___ limited.", options: ["despite", "although", "albeit"], answer: 2, explanation: "Within sentence + adj → albeit." }
    ]
  },
  // ===================== WEEK 3: ACADEMIC MASTERY =====================
  { day: 15, week: 3, title: "Nominalisation", objective: "Convert verbs/adjectives to nouns for academic style", grammarFocus: "Nominalisation: Verbs/Adjectives → Nouns",
    reading: { text: "Nominalisation — turning verbs and adjectives into nouns — is one of the most powerful tools for academic writing. It makes writing more impersonal, dense, and formal.\n\nVerb → Noun:\n• The government decided to invest. → The government's decision to invest...\n• Researchers discovered a new compound. → The discovery of a new compound...\n• Technology has developed rapidly. → The rapid development of technology...\n\nAdjective → Noun:\n• The policy was effective. → The effectiveness of the policy...\n• Students are increasingly anxious. → The increasing anxiety among students...\n\nNominalisation allows you to pack more information into fewer words. Compare:\n• Simple: 'People are worried because the economy is failing.'\n• Nominalised: 'Concerns about economic failure are widespread.'\n\nThe nominalised version is more concise, more formal, and more typical of academic prose.", topic: "Academic Style" },
    comprehension: [
      { q: "Nominalisation turns verbs/adjectives into ___.", type: "mc", options: ["Adverbs", "Nouns", "Prepositions", "Pronouns"], answer: 1, explanation: "'Turning verbs and adjectives into nouns.'" },
      { q: "The noun form of 'decide' is ___.", type: "mc", options: ["Decidement", "Decision", "Decider", "Deciding"], answer: 1, explanation: "Decide → decision." },
      { q: "Nominalisation makes writing more informal. True or False?", type: "tf", answer: "false", explanation: "It makes writing 'more impersonal, dense, and formal.' Not informal." },
      { q: "The noun form of 'develop' is ___.", type: "mc", options: ["Developer", "Development", "Developing", "Developness"], answer: 1, explanation: "Develop → development." },
      { q: "Nominalised writing is more ___.", type: "mc", options: ["Wordy", "Casual", "Concise", "Simple"], answer: 2, explanation: "'More concise, more formal.'" },
      { q: "The noun form of 'effective' is ___.", type: "mc", options: ["Effectivity", "Effectiveness", "Effectful", "Effecting"], answer: 1, explanation: "Effective → effectiveness." }
    ],
    grammar: { explanation: "Common Nominalisations:\n\nVerb → Noun:\ndecide → decision    discover → discovery\ndevelop → develop(ment)   improve → improvement\nanalyze → analysis    investigate → investigation\nreduce → reduction    produce → production\nfail → failure    apply → application\ncreate → creation    argue → argument\n\nAdjective → Noun:\neffective → effectiveness   important → importance\ndifficult → difficulty    significant → significance\nanxious → anxiety    poor → poverty\nstable → stability    absent → absence\n\nTransformation pattern:\n'X verbed' → 'The verb-noun of X'\n• Researchers investigated → The investigation by researchers", exercises: [
        { q: "The noun of 'improve' is ___.", options: ["improvation", "improvement", "improving"], answer: 1, explanation: "Improve → improvement." },
        { q: "The noun of 'analyze' is ___.", options: ["analysation", "analysis", "analyzer"], answer: 1, explanation: "Analyse → analysis." },
        { q: "The noun of 'significant' is ___.", options: ["significantness", "significance", "signification"], answer: 1, explanation: "Significant → significance." },
        { q: "The noun of 'fail' is ___.", options: ["failment", "failing", "failure"], answer: 2, explanation: "Fail → failure." },
        { q: "The noun of 'reduce' is ___.", options: ["reduction", "reduceness", "reducer"], answer: 0, explanation: "Reduce → reduction." }
      ]
    },
    vocabulary: [
      { word: "nominalisation", meaning: "the process of turning verbs/adjectives into nouns", synonym: "noun formation", example: "Nominalisation improves academic style." },
      { word: "dense", meaning: "packed with information; compact", synonym: "compact", example: "Makes writing more dense." },
      { word: "impersonal", meaning: "not showing personal feelings; objective", synonym: "objective", example: "More impersonal and formal." },
      { word: "concise", meaning: "expressing much in few words", synonym: "brief", example: "The nominalised version is more concise." },
      { word: "widespread", meaning: "found or happening over a large area", synonym: "extensive", example: "Concerns are widespread." }
    ],
    quiz: [
      { q: "The noun of 'create' is ___.", options: ["createment", "creation", "creator"], answer: 1, explanation: "Create → creation." },
      { q: "'Dense' writing packs ___ information.", options: ["less", "more", "no"], answer: 1, explanation: "Dense = compact, information-rich." },
      { q: "The noun of 'important' is ___.", options: ["importantness", "importance", "importantly"], answer: 1, explanation: "Important → importance." },
      { q: "'Concise' means expressing much in ___ words.", options: ["many", "few", "no"], answer: 1, explanation: "Concise = brief but comprehensive." }
    ]
  },

  { day: 16, week: 3, title: "Cause and Effect in Essays", objective: "Express causation using academic language", grammarFocus: "Cause & Effect: lead to, result in, stem from, attributed to",
    reading: { text: "Academic writing frequently discusses causes and effects. Using varied causation language strengthens your essays.\n\nCause → Effect:\n• Pollution leads to health problems.\n• Deforestation results in habitat loss.\n• Poor nutrition gives rise to various diseases.\n• The increase in screen time has brought about changes in sleep patterns.\n\nEffect → Cause:\n• Health problems stem from pollution.\n• Habitat loss is a consequence of deforestation.\n• The decline in reading is attributed to increased screen time.\n• Academic failure can be traced back to poor study habits.\n\nStrong academic expressions:\n• X is a contributing factor to Y.\n• Y is largely due to X.\n• One of the primary causes of Y is X.\n• A major consequence of X is Y.\n\nUsing these expressions instead of simple 'because' and 'so' demonstrates academic maturity.", topic: "Essay Writing" },
    comprehension: [
      { q: "'Leads to' expresses cause →  ___.", type: "mc", options: ["Cause", "Effect", "Time", "Place"], answer: 1, explanation: "Leads to = cause → effect direction." },
      { q: "'Stems from' expresses effect → ___.", type: "mc", options: ["Effect", "Cause", "Future", "Past"], answer: 1, explanation: "Stems from = effect back to its cause." },
      { q: "'Attributed to' means the same as 'leads to'. True or False?", type: "tf", answer: "false", explanation: "'Attributed to' = effect→cause. 'Leads to' = cause→effect. Different directions." },
      { q: "What does varied causation language demonstrate?", type: "mc", options: ["Confusion", "Academic maturity", "Laziness", "Informality"], answer: 1, explanation: "'Demonstrates academic maturity.'" },
      { q: "'Gives rise to' means ___.", type: "mc", options: ["Prevents", "Causes", "Follows", "Reduces"], answer: 1, explanation: "Gives rise to = causes/produces." },
      { q: "'Is a consequence of' shows ___.", type: "mc", options: ["Cause→effect", "Effect→cause", "No relationship", "Time"], answer: 1, explanation: "Consequence OF = effect pointing back to cause." }
    ],
    grammar: { explanation: "Cause → Effect expressions:\n• X leads to Y / results in Y / causes Y\n• X gives rise to Y / brings about Y\n• X contributes to Y\n• X is a contributing factor to Y\n\nEffect → Cause expressions:\n• Y stems from X / arises from X\n• Y is a consequence of X / result of X\n• Y is attributed to X / due to X\n• Y can be traced back to X\n\nConnectors:\n• As a result / Consequently / Therefore (effect follows)\n• Due to / Owing to / Because of (cause precedes)\n• This has led to / This has resulted in (linking cause to effect)", exercises: [
        { q: "Pollution ___ health problems.", options: ["stems from", "leads to", "is attributed to"], answer: 1, explanation: "Cause→effect: leads to." },
        { q: "The crisis ___ poor planning.", options: ["leads to", "results in", "stems from"], answer: 2, explanation: "Effect→cause: stems from." },
        { q: "The decline is ___ to budget cuts.", options: ["leading", "attributed", "resulting"], answer: 1, explanation: "Effect→cause: attributed to." },
        { q: "Overfishing ___ in declining fish stocks.", options: ["stems", "results", "attributes"], answer: 1, explanation: "Cause→effect: results in." },
        { q: "Stress is a ___ factor to illness.", options: ["resulting", "contributing", "declining"], answer: 1, explanation: "Contributing factor = partial cause." }
      ]
    },
    vocabulary: [
      { word: "attributed to", meaning: "regarded as being caused by", synonym: "ascribed to", example: "The decline is attributed to budget cuts." },
      { word: "stems from", meaning: "originates from; is caused by", synonym: "arises from", example: "The problem stems from poor planning." },
      { word: "consequence", meaning: "a result or effect of an action", synonym: "outcome", example: "A major consequence of pollution." },
      { word: "contributing", meaning: "helping to cause something", synonym: "partly responsible", example: "A contributing factor." },
      { word: "deforestation", meaning: "cutting down forests on a large scale", synonym: "forest clearance", example: "Deforestation results in habitat loss." }
    ],
    quiz: [
      { q: "Poverty ___ to crime.", options: ["stems from", "leads", "is attributed"], answer: 1, explanation: "Cause→effect: leads to." },
      { q: "'Stems from' means ___.", options: ["causes", "originates from", "leads to"], answer: 1, explanation: "Stems from = arises from." },
      { q: "The problem is ___ to neglect.", options: ["leading", "attributed", "resulting"], answer: 1, explanation: "Effect→cause: attributed to." },
      { q: "'Consequence' means ___.", options: ["cause", "result", "beginning"], answer: 1, explanation: "Consequence = result/effect." }
    ]
  },

  { day: 17, week: 3, title: "Critical Analysis", objective: "Evaluate arguments, identify strengths and weaknesses", grammarFocus: "Evaluating Arguments: strengths, weaknesses, limitations",
    reading: { text: "Critical analysis is not just about criticising — it means evaluating the strengths AND weaknesses of an argument or study.\n\nEvaluating strengths:\n• A key strength of this study is its large sample size.\n• The author presents compelling evidence to support the claim.\n• This argument is well-supported by empirical data.\n\nIdentifying weaknesses:\n• A significant limitation is the small sample size.\n• The study fails to account for cultural differences.\n• The author's conclusion does not necessarily follow from the evidence.\n• This argument overlooks the role of economic factors.\n\nBalancing your critique:\n• While the study makes a valuable contribution, it has several limitations.\n• Although the methodology is sound, the conclusions are overstated.\n• The evidence is persuasive, yet further research is needed.\n\nCritical analysis requires you to be fair. Always acknowledge strengths before discussing weaknesses.", topic: "Critical Thinking" },
    comprehension: [
      { q: "Critical analysis means ___.", type: "mc", options: ["Only criticising", "Only praising", "Evaluating strengths AND weaknesses", "Ignoring evidence"], answer: 2, explanation: "'Evaluating the strengths AND weaknesses.'" },
      { q: "What should you do before discussing weaknesses?", type: "mc", options: ["Ignore strengths", "Acknowledge strengths", "Only focus on flaws", "Skip the analysis"], answer: 1, explanation: "'Acknowledge strengths before discussing weaknesses.'" },
      { q: "'Compelling evidence' is weak evidence. True or False?", type: "tf", answer: "false", explanation: "'Compelling' means convincing — it's strong evidence." },
      { q: "'Fails to account for' means ___.", type: "mc", options: ["Successfully explains", "Does not consider", "Proves wrong", "Supports"], answer: 1, explanation: "Fails to account for = doesn't consider/include." },
      { q: "'Overstated' means ___.", type: "mc", options: ["Too weak", "Exaggerated", "Perfect", "Missing"], answer: 1, explanation: "Overstated = claims are stronger than evidence supports." },
      { q: "Good critique should be ___.", type: "mc", options: ["Only negative", "Only positive", "Fair and balanced", "Very short"], answer: 2, explanation: "'Critical analysis requires you to be fair.'" }
    ],
    grammar: { explanation: "Critical Analysis Language:\n\nStrengths:\n• A key/major strength is...\n• The author convincingly argues...\n• This is well-supported by...\n• The methodology is rigorous/sound.\n\nWeaknesses:\n• A significant limitation is...\n• The study fails to consider/account for...\n• The argument overlooks...\n• The conclusions are overstated/unsupported.\n• The sample size is insufficient.\n\nBalancing:\n• While X is valid, Y remains a concern.\n• Although the approach is innovative, it has limitations.\n• Despite its strengths, the study...\n\nCaution (hedging in critique):\n• This could arguably be seen as a weakness.\n• It might be suggested that...", exercises: [
        { q: "A key ___ of this study is its methodology.", options: ["weakness", "strength", "problem"], answer: 1, explanation: "Positive evaluation → strength." },
        { q: "The study ___ to consider cultural factors.", options: ["succeeds", "fails", "remembers"], answer: 1, explanation: "Weakness: fails to consider." },
        { q: "The conclusions are ___. (exaggerated)", options: ["understated", "overstated", "well-stated"], answer: 1, explanation: "Exaggerated = overstated." },
        { q: "___ the study is valuable, it has limitations.", options: ["Because", "While", "Since"], answer: 1, explanation: "Balanced: While + positive, + negative." },
        { q: "The argument ___ the role of poverty.", options: ["supports", "overlooks", "proves"], answer: 1, explanation: "Weakness: overlooks = doesn't consider." }
      ]
    },
    vocabulary: [
      { word: "compelling", meaning: "convincing; making you believe something", synonym: "persuasive", example: "Compelling evidence supports the claim." },
      { word: "methodology", meaning: "the system of methods used in a study", synonym: "approach", example: "The methodology is sound." },
      { word: "limitation", meaning: "a weakness or restriction", synonym: "weakness", example: "A significant limitation." },
      { word: "overlooks", meaning: "fails to notice or consider", synonym: "ignores", example: "The argument overlooks economic factors." },
      { word: "rigorous", meaning: "extremely thorough and careful", synonym: "meticulous", example: "A rigorous methodology." }
    ],
    quiz: [
      { q: "The study ___ to address bias.", options: ["succeeds", "fails", "hopes"], answer: 1, explanation: "Weakness → fails to." },
      { q: "'Compelling' means ___.", options: ["weak", "convincing", "boring"], answer: 1, explanation: "Compelling = persuasive." },
      { q: "'Overlooks' means fails to ___.", options: ["see", "consider", "both"], answer: 2, explanation: "Overlooks = misses/ignores." },
      { q: "'Rigorous' means extremely ___.", options: ["lazy", "thorough", "quick"], answer: 1, explanation: "Rigorous = meticulous." }
    ]
  },

  { day: 18, week: 3, title: "Academic Collocations", objective: "Use common word partnerships in academic English", grammarFocus: "Collocations: verb+noun, adj+noun, adv+adj pairs",
    reading: { text: "Collocations are words that naturally go together. Using the right collocations makes your English sound more natural and fluent.\n\nVerb + Noun:\n• conduct research (NOT: do a research)\n• draw a conclusion (NOT: make a conclusion)\n• raise a question / raise awareness\n• pose a threat / pose a challenge\n• address an issue / address a problem\n\nAdjective + Noun:\n• significant impact (NOT: big impact — in academic writing)\n• profound effect / far-reaching consequences\n• growing concern / increasing awareness\n• overwhelming majority / vast majority\n\nAdverb + Adjective:\n• highly significant / deeply concerned\n• widely recognized / closely related\n• increasingly important / fundamentally different\n\nMisc Academic Collocations:\n• play a role / take into account / come to a conclusion\n• in terms of / with regard to / as a result of\n\nLearning collocations, rather than individual words, is the key to natural-sounding academic English.", topic: "Vocabulary Building" },
    comprehension: [
      { q: "Collocations are words that naturally ___.", type: "mc", options: ["Separate", "Go together", "Conflict", "Change"], answer: 1, explanation: "'Words that naturally go together.'" },
      { q: "We say 'conduct research,' NOT ___.", type: "mc", options: ["Do a research", "Run research", "Make research", "All of these"], answer: 3, explanation: "'Conduct research' is the correct collocation." },
      { q: "We say 'make a conclusion.' True or False?", type: "tf", answer: "false", explanation: "We say 'draw a conclusion,' not 'make.'" },
      { q: "'Significant impact' is an example of ___.", type: "mc", options: ["Verb+noun", "Adjective+noun", "Adverb+adjective", "Noun+noun"], answer: 1, explanation: "Significant (adj) + impact (noun)." },
      { q: "'Widely recognized' is an example of ___.", type: "mc", options: ["Verb+noun", "Adjective+noun", "Adverb+adjective", "Noun+noun"], answer: 2, explanation: "Widely (adverb) + recognized (adjective/PP)." },
      { q: "Learning collocations is key to sounding ___.", type: "mc", options: ["Unusual", "Natural", "Foreign", "Complicated"], answer: 1, explanation: "'The key to natural-sounding academic English.'" }
    ],
    grammar: { explanation: "Essential Academic Collocations:\n\nResearch verbs:\nconduct/carry out + research/study/experiment/survey\ndraw + a conclusion / an analogy / a comparison\nraise + a question / awareness / concerns / funds\naddress + an issue / a problem / a challenge\npose + a threat / a challenge / a question\n\nImpact adjectives:\nsignificant / profound / considerable + impact/effect\nfar-reaching / devastating + consequences\noverall / growing / increasing + trend/concern\n\nDegree adverbs:\nhighly + significant/effective/unlikely\ndeeply + concerned/affected/rooted\nwidely + recognized/accepted/used\nclosely + related/linked/associated", exercises: [
        { q: "___ research (correct collocation)", options: ["Do", "Conduct", "Make"], answer: 1, explanation: "Conduct research (correct collocation)." },
        { q: "___ a conclusion", options: ["Make", "Do", "Draw"], answer: 2, explanation: "Draw a conclusion." },
        { q: "A ___ impact on education.", options: ["big", "significant", "large"], answer: 1, explanation: "Academic: significant impact." },
        { q: "___ recognized worldwide.", options: ["Broadly", "Widely", "Largely"], answer: 1, explanation: "Widely recognized." },
        { q: "___ a threat to the environment.", options: ["Make", "Do", "Pose"], answer: 2, explanation: "Pose a threat." }
      ]
    },
    vocabulary: [
      { word: "collocation", meaning: "a natural combination of words that frequently occur together", synonym: "word partnership", example: "'Conduct research' is a collocation." },
      { word: "profound", meaning: "very deep or intense; having great significance", synonym: "deep", example: "A profound effect on society." },
      { word: "overwhelming", meaning: "very great in amount; too much to handle", synonym: "enormous", example: "The overwhelming majority agreed." },
      { word: "far-reaching", meaning: "having effects over a wide area or long time", synonym: "extensive", example: "Far-reaching consequences." },
      { word: "pose", meaning: "to present or create (a problem/threat/challenge)", synonym: "present", example: "This poses a serious threat." }
    ],
    quiz: [
      { q: "___ awareness of the issue.", options: ["Make", "Raise", "Do"], answer: 1, explanation: "Raise awareness." },
      { q: "'Profound' means very ___.", options: ["shallow", "deep/significant", "small"], answer: 1, explanation: "Profound = deep, significant." },
      { q: "___ a conclusion from the data.", options: ["Make", "Draw", "Take"], answer: 1, explanation: "Draw a conclusion." },
      { q: "'Far-reaching' means having ___ effects.", options: ["no", "limited", "wide"], answer: 2, explanation: "Far-reaching = extensive effects." }
    ]
  },

  { day: 19, week: 3, title: "Writing an Argument", objective: "Structure a persuasive argument essay", grammarFocus: "Thesis + Evidence + Counter-argument + Conclusion",
    reading: { text: "A well-structured argumentative essay follows a clear pattern:\n\n1. Introduction: Present the topic and your thesis (main argument).\n'Social media should be banned for children under 13. This essay will argue that the risks outweigh the benefits.'\n\n2. Supporting arguments (with evidence):\n'Firstly, research suggests that excessive screen time affects children's mental health. A 2023 study found that children spending over 3 hours daily on social media were 40% more likely to report anxiety.'\n\n3. Counter-argument (and rebuttal):\n'Opponents may argue that social media helps children socialise. While this is partially true, face-to-face interaction has been shown to be significantly more beneficial for social development.'\n\n4. Conclusion:\n'In conclusion, the evidence overwhelmingly supports restricting social media access for young children. Governments and parents must take responsibility for protecting children's wellbeing in the digital age.'\n\nKey: Always include a counter-argument. This shows you have considered multiple perspectives.", topic: "Argumentative Writing" },
    comprehension: [
      { q: "A thesis is your ___.", type: "mc", options: ["Summary", "Main argument", "Counter-argument", "Evidence"], answer: 1, explanation: "Thesis = your main argument/position." },
      { q: "Why include a counter-argument?", type: "mc", options: ["To confuse readers", "To weaken your essay", "To show you've considered multiple perspectives", "To fill space"], answer: 2, explanation: "'Shows you have considered multiple perspectives.'" },
      { q: "A rebuttal agrees with the counter-argument. True or False?", type: "tf", answer: "false", explanation: "A rebuttal challenges or responds to the counter-argument." },
      { q: "What should evidence include?", type: "mc", options: ["Personal feelings only", "Research and data", "Random opinions", "Nothing specific"], answer: 1, explanation: "Evidence should include research, data, and studies." },
      { q: "The conclusion should ___.", type: "mc", options: ["Introduce new points", "Summarise and reinforce the thesis", "Ask questions", "Contradict the thesis"], answer: 1, explanation: "Conclusions summarize and reinforce the main argument." },
      { q: "The essay argues social media should be ___ for under-13s.", type: "mc", options: ["Encouraged", "Banned", "Ignored", "Promoted"], answer: 1, explanation: "'Social media should be banned for children under 13.'" }
    ],
    grammar: { explanation: "Argument Essay Structure:\n\nIntroduction:\n• This essay will argue that... / It will be argued that...\n• The purpose of this essay is to examine...\n\nSupporting Arguments:\n• Firstly, ... Secondly, ... Furthermore, ...\n• Research suggests/indicates/demonstrates that...\n• According to [source], ...\n• Evidence shows that...\n\nCounter-argument + Rebuttal:\n• Opponents may argue that... However, ...\n• While some claim that..., the evidence suggests...\n• It could be argued that... Nevertheless, ...\n• Admittedly, ... However, this overlooks...\n\nConclusion:\n• In conclusion, ... / To conclude, ...\n• The evidence overwhelmingly supports...\n• On balance, it is clear that...", exercises: [
        { q: "This essay will ___ that education needs reform.", options: ["argue", "deny", "ignore"], answer: 0, explanation: "Thesis: will argue that." },
        { q: "Research ___ that exercise improves mood.", options: ["ignores", "suggests", "denies"], answer: 1, explanation: "Evidence: Research suggests." },
        { q: "Opponents may argue that... ___, the data shows otherwise.", options: ["Moreover", "However", "Similarly"], answer: 1, explanation: "Rebuttal: However." },
        { q: "___ conclusion, the benefits outweigh the risks.", options: ["At", "In", "On"], answer: 1, explanation: "In conclusion." },
        { q: "The evidence ___ supports this view.", options: ["slightly", "overwhelmingly", "never"], answer: 1, explanation: "Strong conclusion: overwhelmingly." }
      ]
    },
    vocabulary: [
      { word: "thesis", meaning: "the main argument or position in an essay", synonym: "argument / claim", example: "State your thesis clearly." },
      { word: "rebuttal", meaning: "a response that challenges a counter-argument", synonym: "counter-response", example: "Follow the counter-argument with a rebuttal." },
      { word: "opponents", meaning: "people who disagree with your position", synonym: "critics", example: "Opponents may argue that..." },
      { word: "overwhelmingly", meaning: "to a very great degree; decisively", synonym: "decisively", example: "The evidence overwhelmingly supports." },
      { word: "perspectives", meaning: "particular ways of looking at something", synonym: "viewpoints", example: "Consider multiple perspectives." }
    ],
    quiz: [
      { q: "A 'thesis' is your main ___.", options: ["question", "argument", "summary"], answer: 1, explanation: "Thesis = main claim/argument." },
      { q: "Opponents may argue... ___, the data disagrees.", options: ["Moreover", "However", "Also"], answer: 1, explanation: "Rebuttal → However." },
      { q: "'Overwhelmingly' means ___.", options: ["slightly", "barely", "decisively"], answer: 2, explanation: "Overwhelmingly = to a great degree." },
      { q: "A 'rebuttal' ___ a counter-argument.", options: ["agrees with", "challenges", "ignores"], answer: 1, explanation: "Rebuttal = response to counter-argument." }
    ]
  },

  { day: 20, week: 3, title: "Synthesising Sources", objective: "Combine information from multiple sources academically", grammarFocus: "Source Integration: According to / As X argues / Research suggests",
    reading: { text: "Academic writing rarely relies on a single source. Synthesising means combining ideas from multiple sources to build your argument.\n\nDirect attribution:\n• According to Smith (2023), social media use among teens has doubled.\n• As Johnson argues, traditional teaching methods are becoming obsolete.\n• Research by the WHO (2022) indicates that air pollution causes 7 million deaths annually.\n\nGeneral attribution:\n• Several studies have demonstrated a link between sleep and academic performance.\n• Research suggests that bilingual children develop cognitive flexibility earlier.\n• It is widely accepted that exercise improves mental health.\n\nContrasting sources:\n• While Smith (2023) emphasizes the risks, Jones (2022) highlights the benefits.\n• Although some researchers claim X, others argue Y.\n• The evidence is divided: some studies support X, whereas others find Y.\n\nKey principle: Always make it clear whose ideas you are presenting. This avoids plagiarism and strengthens your credibility.", topic: "Academic Writing Skills" },
    comprehension: [
      { q: "Synthesising means ___ information from multiple sources.", type: "mc", options: ["Copying", "Combining", "Ignoring", "Deleting"], answer: 1, explanation: "'Combining ideas from multiple sources.'" },
      { q: "'According to Smith' is an example of ___.", type: "mc", options: ["General attribution", "Direct attribution", "No attribution", "Self-citation"], answer: 1, explanation: "Direct attribution = naming the source." },
      { q: "Academic writing usually relies on one source. True or False?", type: "tf", answer: "false", explanation: "'Academic writing rarely relies on a single source.'" },
      { q: "Why must you show whose ideas you present?", type: "mc", options: ["To save space", "To avoid plagiarism", "To confuse readers", "To look smart"], answer: 1, explanation: "'Avoids plagiarism and strengthens credibility.'" },
      { q: "'The evidence is divided' means ___.", type: "mc", options: ["Everyone agrees", "Sources disagree", "No evidence exists", "Evidence is hidden"], answer: 1, explanation: "Divided = sources say different things." },
      { q: "'It is widely accepted' is ___ attribution.", type: "mc", options: ["Direct", "General", "No", "Personal"], answer: 1, explanation: "No specific source named → general attribution." }
    ],
    grammar: { explanation: "Source Integration Phrases:\n\nDirect (named source):\n• According to [Author] ([year]), ...\n• As [Author] argues/claims/suggests, ...\n• [Author] ([year]) found/demonstrated that...\n• Research by [Organisation] shows that...\n\nGeneral (no specific source):\n• Research suggests/indicates that...\n• Studies have shown/demonstrated that...\n• It is widely accepted/recognized that...\n• There is growing evidence that...\n\nContrasting sources:\n• While X argues..., Y contends that...\n• X supports the view that..., whereas Y challenges this.\n• Some researchers claim..., however, others maintain...\n\nReporting verbs (neutral to strong):\nneutral: states, reports, notes, observes\ncautious: suggests, implies, indicates\nstrong: argues, claims, contends, asserts", exercises: [
        { q: "___ to recent research, coffee has health benefits.", options: ["According", "As", "Due"], answer: 0, explanation: "According to + source." },
        { q: "Studies have ___ a link between X and Y.", options: ["made", "demonstrated", "created"], answer: 1, explanation: "Studies have demonstrated." },
        { q: "While Smith argues X, Jones ___ Y.", options: ["argues", "contends", "both work"], answer: 2, explanation: "Both argue and contend work here." },
        { q: "It is widely ___ that exercise is beneficial.", options: ["denied", "accepted", "rejected"], answer: 1, explanation: "Widely accepted = generally agreed." },
        { q: "___ Johnson (2023) notes, this trend is accelerating.", options: ["According", "As", "Due to"], answer: 1, explanation: "As + Author + reporting verb." }
      ]
    },
    vocabulary: [
      { word: "synthesising", meaning: "combining multiple sources into a unified argument", synonym: "integrating", example: "Synthesising sources strengthens your essay." },
      { word: "attribution", meaning: "giving credit to the source of information", synonym: "citation", example: "Direct attribution names the source." },
      { word: "plagiarism", meaning: "using someone else's work without giving credit", synonym: "copying", example: "Attribution avoids plagiarism." },
      { word: "contends", meaning: "argues or asserts strongly", synonym: "argues", example: "Jones contends that the benefits outweigh risks." },
      { word: "obsolete", meaning: "no longer in use; outdated", synonym: "outdated", example: "Traditional methods are becoming obsolete." }
    ],
    quiz: [
      { q: "___ to WHO data, pollution kills millions.", options: ["According", "As", "Due"], answer: 0, explanation: "According to + source." },
      { q: "'Plagiarism' means using work without ___.", options: ["reading it", "giving credit", "understanding it"], answer: 1, explanation: "Plagiarism = no credit given." },
      { q: "Studies ___ that sleep improves learning.", options: ["deny", "suggest", "prevent"], answer: 1, explanation: "Studies suggest (cautious reporting)." },
      { q: "'Contends' means ___ strongly.", options: ["denies", "argues", "ignores"], answer: 1, explanation: "Contends = argues with conviction." }
    ]
  },

  // DAY 21 — REVIEW
  { day: 21, week: 3, title: "Week 3 Review", objective: "Review nominalisation, cause/effect, critical analysis, collocations, arguments, sources", grammarFocus: "Week 3 Review",
    reading: { text: "Week 3 has transformed your academic writing toolkit.\n\nNominalisation allows you to write with greater density and formality. Instead of 'the government decided,' you can write 'the government's decision.' This single technique elevates your prose significantly.\n\nCause and effect language — from 'leads to' to 'stems from' — enables precise discussion of relationships between phenomena. Critical analysis skills ensure you can evaluate arguments fairly, acknowledging strengths before identifying limitations.\n\nAcademic collocations like 'conduct research,' 'draw conclusions,' and 'pose a threat' make your writing sound natural rather than translated. Argumentative essay structure — thesis, evidence, counter-argument, rebuttal — provides a framework for persuasive writing. And source synthesis using 'According to' and 'Research suggests' gives your arguments authority.\n\nThese are not just exam skills. They are the foundations of clear, persuasive communication in any professional context.", topic: "Review" },
    comprehension: [
      { q: "Nominalisation creates greater ___ and formality.", type: "mc", options: ["Length", "Density", "Confusion", "Simplicity"], answer: 1, explanation: "'Greater density and formality.'" },
      { q: "What should you acknowledge before identifying limitations?", type: "mc", options: ["Weaknesses first", "Strengths first", "Nothing", "Your own bias"], answer: 1, explanation: "'Acknowledging strengths before identifying limitations.'" },
      { q: "These skills are only for exams. True or False?", type: "tf", answer: "false", explanation: "'Not just exam skills. They are foundations of professional communication.'" },
      { q: "Collocations make writing sound ___.", type: "mc", options: ["Translated", "Natural", "Confusing", "Foreign"], answer: 1, explanation: "'Sound natural rather than translated.'" },
      { q: "Source synthesis gives arguments ___.", type: "mc", options: ["Weakness", "Authority", "Length", "Confusion"], answer: 1, explanation: "'Gives your arguments authority.'" },
      { q: "What provides a framework for persuasive writing?", type: "mc", options: ["Random structure", "Argumentative essay structure", "Stream of consciousness", "Bullet points"], answer: 1, explanation: "Thesis, evidence, counter-argument, rebuttal." }
    ],
    grammar: { explanation: "Week 3 Review:\n\n1. Nominalisation: decide→decision, effective→effectiveness\n2. Cause & Effect: leads to, results in, stems from, attributed to\n3. Critical Analysis: A key strength is... / The study fails to...\n4. Collocations: conduct research, draw conclusions, pose a threat\n5. Argument Essays: thesis→evidence→counter-argument→rebuttal→conclusion\n6. Source Synthesis: According to... / As X argues... / Research suggests...", exercises: [
        { q: "The noun of 'discover' is ___.", options: ["discoveration", "discovery", "discoverness"], answer: 1, explanation: "Discover → discovery." },
        { q: "Poverty ___ to crime.", options: ["stems from", "leads", "is attributed"], answer: 1, explanation: "Cause→effect: leads to." },
        { q: "A key ___ of this study is...", options: ["weakness", "strength", "both possible"], answer: 2, explanation: "Both strength and weakness work in this pattern." },
        { q: "___ research on this topic.", options: ["Do", "Conduct", "Make"], answer: 1, explanation: "Conduct research." },
        { q: "___ to recent studies, X is increasing.", options: ["According", "As", "Due"], answer: 0, explanation: "According to + source." },
        { q: "The results were positive, ___ limited.", options: ["despite", "although", "albeit"], answer: 2, explanation: "Within sentence + adj → albeit." }
      ]
    },
    vocabulary: [
      { word: "toolkit", meaning: "a set of tools or skills for a particular purpose", synonym: "skill set", example: "Your academic writing toolkit." },
      { word: "phenomena", meaning: "observable facts or events (plural of phenomenon)", synonym: "occurrences", example: "Relationships between phenomena." },
      { word: "authority", meaning: "the power to be believed; credibility", synonym: "credibility", example: "Gives your arguments authority." },
      { word: "framework", meaning: "a basic structure for something", synonym: "structure", example: "A framework for persuasive writing." },
      { word: "translated", meaning: "converted from another language; not natural", synonym: "converted", example: "Sound natural rather than translated." }
    ],
    quiz: [
      { q: "The noun of 'improve' is ___.", options: ["improvation", "improvement", "improver"], answer: 1, explanation: "Improve → improvement." },
      { q: "The crisis ___ from poor planning.", options: ["leads to", "stems", "results in"], answer: 1, explanation: "Effect→cause: stems from." },
      { q: "___ a conclusion from the evidence.", options: ["Make", "Draw", "Take"], answer: 1, explanation: "Draw a conclusion." },
      { q: "'Framework' means basic ___.", options: ["problem", "structure", "mistake"], answer: 1, explanation: "Framework = basic structure." },
      { q: "As Smith ___, this trend will continue.", options: ["argues", "makes", "does"], answer: 0, explanation: "As + author + argues." },
      { q: "The argument ___ economic factors.", options: ["supports", "overlooks", "proves"], answer: 1, explanation: "Weakness: overlooks." }
    ]
  },

  // ===================== WEEK 4: EXAM MASTERY =====================
  { day: 22, week: 4, title: "Exam-Style Reading", objective: "Practise multiple-choice, gap-fill, and inference questions", grammarFocus: "Reading Exam Techniques",
    reading: { text: "The relationship between urbanisation and mental health has attracted increasing scholarly attention. As cities expand, residents face a complex interplay of factors that can both enhance and diminish psychological wellbeing.\n\nOn one hand, urban environments offer greater access to healthcare, education, and social opportunities. The concentration of cultural institutions, diverse communities, and professional networks can foster personal growth and a sense of belonging. Moreover, cities tend to provide better infrastructure for physical activity, including parks, gyms, and cycling paths.\n\nOn the other hand, urban living presents significant challenges. Noise pollution, overcrowding, and the fast pace of life have been linked to elevated stress levels. A comprehensive meta-analysis by Thompson et al. (2023) found that urban residents were 20% more likely to develop anxiety disorders compared to their rural counterparts. Furthermore, the anonymity of city life can paradoxically lead to social isolation despite being surrounded by millions of people.\n\nThe evidence suggests that the impact of urbanisation on mental health is not straightforward but depends on factors such as socioeconomic status, access to green spaces, and the strength of community networks.", topic: "Reading Comprehension" },
    comprehension: [
      { q: "What has attracted scholarly attention?", type: "mc", options: ["Rural farming", "Urbanisation and mental health", "Technology", "Education reform"], answer: 1, explanation: "'The relationship between urbanisation and mental health.'" },
      { q: "What do cities offer more access to?", type: "mc", options: ["Farmland", "Healthcare, education, opportunities", "Wildlife", "Clean air"], answer: 1, explanation: "'Greater access to healthcare, education, and social opportunities.'" },
      { q: "Urban residents have lower anxiety than rural ones. True or False?", type: "tf", answer: "false", explanation: "Urban residents were '20% more likely to develop anxiety disorders.'" },
      { q: "What paradox does city life create?", type: "mc", options: ["Being rich but unhappy", "Social isolation despite being surrounded by people", "Being healthy but stressed", "Being educated but unemployed"], answer: 1, explanation: "'Anonymity can paradoxically lead to social isolation.'" },
      { q: "The impact of urbanisation on mental health is ___.", type: "mc", options: ["Always positive", "Always negative", "Not straightforward", "Unknown"], answer: 2, explanation: "'Not straightforward but depends on factors.'" },
      { q: "What factors influence the impact?", type: "mc", options: ["Only wealth", "Socioeconomic status, green spaces, community", "Only location", "Only age"], answer: 1, explanation: "Depends on 'socioeconomic status, access to green spaces, and community networks.'" }
    ],
    grammar: { explanation: "Reading Exam Strategies:\n\n1. Skim first: Read quickly for main ideas (30 seconds)\n2. Read questions: Know what to look for BEFORE detailed reading\n3. Scan for answers: Find specific information\n4. Inference questions: Read between the lines\n5. Vocabulary in context: Use surrounding words to guess meaning\n\nQuestion types:\n• Multiple choice: Eliminate wrong answers first\n• True/False/Not Given: Find exact evidence in text\n• Gap-fill: Check grammar AND meaning fit\n• Matching: Link headings to paragraph themes\n\nTime management: Don't spend more than 2 minutes per question.", exercises: [
        { q: "'Paradoxically' in context means ___.", options: ["Obviously", "In a contradictory way", "Slowly", "Happily"], answer: 1, explanation: "Paradoxically = contradictorily (isolation despite crowds)." },
        { q: "'Counterparts' means ___.", options: ["Enemies", "Equivalents in different contexts", "Friends", "Competitors"], answer: 1, explanation: "Rural counterparts = equivalent people in rural areas." },
        { q: "'Meta-analysis' is a study that ___.", options: ["Analyses one experiment", "Combines many studies", "Ignores data", "Only uses interviews"], answer: 1, explanation: "Meta-analysis = study of studies." },
        { q: "'Elevated' stress levels means ___.", options: ["Lower", "Higher", "Normal", "No"], answer: 1, explanation: "Elevated = raised, higher." },
        { q: "The text's main argument is that urbanisation's effects are ___.", options: ["Simple", "Complex", "Irrelevant", "Unknown"], answer: 1, explanation: "Complex — depends on many factors." }
      ]
    },
    vocabulary: [
      { word: "urbanisation", meaning: "the process of areas becoming more city-like", synonym: "urban growth", example: "Urbanisation affects mental health." },
      { word: "paradoxically", meaning: "in a way that seems contradictory", synonym: "contradictorily", example: "Paradoxically leads to isolation." },
      { word: "anonymity", meaning: "the state of being unknown or unidentified", synonym: "namelessness", example: "The anonymity of city life." },
      { word: "interplay", meaning: "the way things interact and affect each other", synonym: "interaction", example: "A complex interplay of factors." },
      { word: "socioeconomic", meaning: "relating to both social and economic factors", synonym: "social-financial", example: "Socioeconomic status matters." }
    ],
    quiz: [
      { q: "'Elevated' means ___.", options: ["lower", "higher", "stable"], answer: 1, explanation: "Elevated = raised/increased." },
      { q: "'Anonymity' means being ___.", options: ["famous", "unknown", "wealthy"], answer: 1, explanation: "Anonymity = being unidentified." },
      { q: "'Interplay' means ___.", options: ["game", "interaction", "separation"], answer: 1, explanation: "Interplay = mutual interaction." },
      { q: "'Paradoxically' indicates something ___.", options: ["expected", "contradictory", "simple"], answer: 1, explanation: "Paradox = seeming contradiction." }
    ]
  },

  { day: 23, week: 4, title: "Exam-Style Essay Writing", objective: "Write a timed essay with proper structure", grammarFocus: "Essay Structure + Time Management",
    reading: { text: "In an exam, you typically have 40-60 minutes for an essay. Here's how to manage your time:\n\n5 minutes — Planning:\n• Read the question twice. Underline key words.\n• Brainstorm 3-4 main points.\n• Decide your position (agree/disagree/balanced).\n• Create a brief outline.\n\n25-35 minutes — Writing:\n• Introduction: Hook + background + thesis (3-4 sentences)\n• Body paragraph 1: Topic sentence + evidence + explanation\n• Body paragraph 2: Topic sentence + evidence + explanation\n• Counter-argument paragraph: Opposing view + rebuttal\n• Conclusion: Restate thesis + final thought (3-4 sentences)\n\n5-10 minutes — Reviewing:\n• Check grammar: subject-verb agreement, tense consistency\n• Check vocabulary: collocations, register appropriacy\n• Check structure: clear paragraphs, linking words\n• Check content: Have you answered the question?\n\nCommon mistake: Starting to write immediately without planning. A 5-minute plan saves time and improves quality.", topic: "Exam Preparation" },
    comprehension: [
      { q: "How long should planning take?", type: "mc", options: ["1 minute", "5 minutes", "15 minutes", "30 minutes"], answer: 1, explanation: "'5 minutes — Planning.'" },
      { q: "What should you do with key words?", type: "mc", options: ["Ignore them", "Underline them", "Delete them", "Rewrite them"], answer: 1, explanation: "'Underline key words.'" },
      { q: "You should start writing immediately. True or False?", type: "tf", answer: "false", explanation: "'Common mistake: Starting to write immediately without planning.'" },
      { q: "How many body paragraphs are recommended?", type: "mc", options: ["1", "2-3", "5", "7"], answer: 1, explanation: "2 body paragraphs + 1 counter-argument = 3." },
      { q: "What should you check during review?", type: "mc", options: ["Only spelling", "Grammar, vocabulary, structure, content", "Only length", "Nothing"], answer: 1, explanation: "Check grammar, vocabulary, structure, and content." },
      { q: "Why does planning save time?", type: "mc", options: ["It doesn't", "It improves quality and reduces rewriting", "It wastes time", "It's optional"], answer: 1, explanation: "'A 5-minute plan saves time and improves quality.'" }
    ],
    grammar: { explanation: "Essay Paragraph Templates:\n\nIntroduction:\n[Topic] has become a subject of considerable debate. While some argue that [view A], others contend that [view B]. This essay will argue that [your thesis].\n\nBody paragraph:\n[Topic sentence stating your point]. This is supported by [evidence]. For instance, [specific example]. As a result, [link back to thesis].\n\nCounter-argument:\nOpponents of this view may argue that [opposing point]. While this is a valid concern, [rebuttal]. The evidence, however, suggests that [your point].\n\nConclusion:\nIn conclusion, the evidence presented demonstrates that [restate thesis]. It is therefore recommended that [action/implication]. Ultimately, [broader significance].", exercises: [
        { q: "An introduction should end with your ___.", options: ["counter-argument", "evidence", "thesis"], answer: 2, explanation: "Introduction ends with your thesis." },
        { q: "Body paragraphs start with a ___ sentence.", options: ["topic", "concluding", "random"], answer: 0, explanation: "Each paragraph starts with a topic sentence." },
        { q: "Counter-argument shows you've considered ___.", options: ["Only your view", "Other perspectives", "Nothing else", "Your feelings"], answer: 1, explanation: "Counter-argument = other perspectives." },
        { q: "A conclusion should ___ your thesis.", options: ["contradict", "restate", "ignore"], answer: 1, explanation: "Conclusion restates the thesis." },
        { q: "'While some argue X, others ___ Y.'", options: ["agree with", "contend", "ignore"], answer: 1, explanation: "Contend = argue (for opposing view)." }
      ]
    },
    vocabulary: [
      { word: "brainstorm", meaning: "to generate ideas quickly without judging them", synonym: "ideate", example: "Brainstorm 3-4 main points." },
      { word: "outline", meaning: "a brief plan showing the main points", synonym: "plan/skeleton", example: "Create a brief outline." },
      { word: "consistency", meaning: "keeping the same standard throughout", synonym: "uniformity", example: "Tense consistency is important." },
      { word: "restate", meaning: "to say again in different words", synonym: "rephrase", example: "Restate your thesis in the conclusion." },
      { word: "hook", meaning: "an interesting opening to grab the reader's attention", synonym: "attention-grabber", example: "Start with a hook." }
    ],
    quiz: [
      { q: "Planning should take about ___ minutes.", options: ["1", "5", "20"], answer: 1, explanation: "5 minutes for planning." },
      { q: "'Brainstorm' means to generate ___.", options: ["problems", "ideas quickly", "complaints"], answer: 1, explanation: "Brainstorm = quick idea generation." },
      { q: "A conclusion should ___ the thesis.", options: ["ignore", "restate", "contradict"], answer: 1, explanation: "Restate = say again differently." },
      { q: "A 'hook' grabs the reader's ___.", options: ["book", "attention", "paper"], answer: 1, explanation: "Hook = attention-grabber." }
    ]
  },

  { day: 24, week: 4, title: "Common B2 Errors", objective: "Identify and correct frequent advanced-level mistakes", grammarFocus: "Error Correction: common B2 mistakes",
    reading: { text: "Even advanced learners make predictable errors. Here are the most common B2 mistakes and how to fix them.\n\n1. Mixed conditional confusion:\n✗ If I would have known, I would go.\n✓ If I had known, I would have gone. (3rd) OR Had I known, I would have gone.\n\n2. Wrong preposition after adjective:\n✗ She is good in maths.\n✓ She is good at maths.\n\n3. Despite + clause (wrong):\n✗ Despite she was tired, she continued.\n✓ Despite being tired, she continued. / Although she was tired, she continued.\n\n4. Passive formation errors:\n✗ The report was publish yesterday.\n✓ The report was published yesterday.\n\n5. Subject-verb agreement with complex subjects:\n✗ The number of students have increased.\n✓ The number of students has increased. ('The number' = singular)\n✗ A number of students has complained.\n✓ A number of students have complained. ('A number of' = plural)\n\n6. Overusing 'very' instead of strong adjectives:\n✗ very tired → ✓ exhausted\n✗ very important → ✓ crucial/essential\n✗ very big → ✓ enormous/vast", topic: "Error Correction" },
    comprehension: [
      { q: "'Despite she was tired' is ___.", type: "mc", options: ["Correct", "Incorrect", "Formal", "Both correct and formal"], answer: 1, explanation: "Despite + clause is wrong. Use despite + noun/-ing." },
      { q: "'Good at maths' is the correct form. True or False?", type: "tf", answer: "true", explanation: "'Good at' is the correct preposition, not 'good in.'" },
      { q: "'The number of students' takes a ___ verb.", type: "mc", options: ["Singular", "Plural", "Either"], answer: 0, explanation: "'The number of' = singular → has increased." },
      { q: "'A number of students' takes a ___ verb.", type: "mc", options: ["Singular", "Plural", "Either"], answer: 1, explanation: "'A number of' = plural → have complained." },
      { q: "A strong adjective for 'very tired' is ___.", type: "mc", options: ["More tired", "Exhausted", "Tireding"], answer: 1, explanation: "Very tired → exhausted." },
      { q: "The correct passive of 'publish' is ___.", type: "mc", options: ["Was publish", "Was published", "Were publish"], answer: 1, explanation: "Was + past participle: was published." }
    ],
    grammar: { explanation: "Common B2 Errors to Avoid:\n\n1. Conditionals: If + past perfect, would have + PP\n2. Prepositions: good at, interested in, responsible for, depend on\n3. Despite + noun/-ing (NOT clause) vs Although + clause\n4. Passive: was/were + PAST PARTICIPLE (not base form)\n5. The number of + singular verb / A number of + plural verb\n6. Strong adjectives instead of 'very + basic adjective':\n   very good → excellent    very bad → terrible\n   very tired → exhausted   very big → enormous\n   very small → tiny        very important → crucial\n   very happy → delighted   very cold → freezing", exercises: [
        { q: "If I ___, I would have helped.", options: ["knew", "had known", "would know"], answer: 1, explanation: "3rd conditional: If + had known." },
        { q: "She is interested ___ science.", options: ["at", "on", "in"], answer: 2, explanation: "Interested IN." },
        { q: "___ the rain, we continued. (correct)", options: ["Despite", "Although", "Both work differently"], answer: 2, explanation: "Despite the rain / Although it rained — different structures." },
        { q: "The number of cases ___ risen.", options: ["have", "has"], answer: 1, explanation: "'The number of' = singular → has." },
        { q: "Very cold = ___.", options: ["colder", "freezing", "more cold"], answer: 1, explanation: "Strong adjective: freezing." }
      ]
    },
    vocabulary: [
      { word: "exhausted", meaning: "extremely tired", synonym: "drained", example: "After the exam, I was exhausted." },
      { word: "crucial", meaning: "extremely important; vital", synonym: "essential", example: "This is a crucial decision." },
      { word: "enormous", meaning: "extremely large", synonym: "vast/huge", example: "An enormous building." },
      { word: "delighted", meaning: "extremely happy", synonym: "thrilled", example: "She was delighted with the news." },
      { word: "predictable", meaning: "able to be expected or foreseen", synonym: "expected", example: "Predictable errors can be avoided." }
    ],
    quiz: [
      { q: "She is good ___ English.", options: ["in", "at", "on"], answer: 1, explanation: "Good AT." },
      { q: "'Very important' = ___.", options: ["more important", "crucial", "importanter"], answer: 1, explanation: "Strong adjective: crucial." },
      { q: "A number of people ___ left.", options: ["has", "have"], answer: 1, explanation: "'A number of' = plural → have." },
      { q: "'Exhausted' means very ___.", options: ["happy", "tired", "cold"], answer: 1, explanation: "Exhausted = extremely tired." }
    ]
  },

  { day: 25, week: 4, title: "Paraphrasing Skills", objective: "Rewrite sentences while preserving meaning", grammarFocus: "Paraphrasing: same meaning, different words",
    reading: { text: "Paraphrasing — expressing the same idea in different words — is essential for academic writing and exams.\n\nOriginal: 'Many students find it difficult to manage their time effectively.'\nParaphrase: 'Time management poses a significant challenge for numerous students.'\n\nTechniques:\n1. Change word forms: difficult (adj) → difficulty (noun)\n2. Use synonyms: many → numerous, find → encounter\n3. Change sentence structure: active → passive or vice versa\n4. Change word order: 'Students find it difficult' → 'It is difficult for students'\n\nMore examples:\n• 'The government should invest more in education.'\n→ 'Greater investment in education by the government is recommended.'\n\n• 'Technology has changed how we communicate.'\n→ 'The way in which we communicate has been transformed by technology.'\n\nKey rule: Change the words AND the structure, not just one.", topic: "Language Skills" },
    comprehension: [
      { q: "Paraphrasing means expressing the same idea in ___.", type: "mc", options: ["The same words", "Different words", "Fewer words only", "More words only"], answer: 1, explanation: "'Expressing the same idea in different words.'" },
      { q: "Which technique involves 'difficult → difficulty'?", type: "mc", options: ["Using synonyms", "Changing word forms", "Changing structure", "Adding words"], answer: 1, explanation: "Adjective → noun = changing word forms." },
      { q: "You should only change words but keep the same structure. True or False?", type: "tf", answer: "false", explanation: "'Change the words AND the structure, not just one.'" },
      { q: "'Many' can be paraphrased as ___.", type: "mc", options: ["Few", "Numerous", "None", "Some"], answer: 1, explanation: "Many → numerous (synonym)." },
      { q: "Active→passive is a ___ technique.", type: "mc", options: ["Synonym", "Word form", "Structure change", "Deletion"], answer: 2, explanation: "Changing voice = changing sentence structure." },
      { q: "Good paraphrasing preserves ___.", type: "mc", options: ["Exact words", "The meaning", "The structure", "The length"], answer: 1, explanation: "Meaning must be preserved." }
    ],
    grammar: { explanation: "Paraphrasing Techniques:\n\n1. Word form change:\ndifficult → difficulty, decide → decision, improve → improvement\n\n2. Synonyms:\nmany → numerous, important → significant, show → demonstrate\n\n3. Active ↔ Passive:\n'Researchers discovered X' → 'X was discovered by researchers'\n\n4. Clause ↔ Phrase:\n'because it was raining' → 'due to the rain'\n'although he was tired' → 'despite his fatigue'\n\n5. Word order:\n'Students struggle with exams' → 'Exams are a source of struggle for students'\n\n6. Nominalisation:\n'People use technology more' → 'The increased use of technology'", exercises: [
        { q: "Paraphrase 'many students': ___ students.", options: ["A few", "Numerous", "No"], answer: 1, explanation: "Many → numerous." },
        { q: "Paraphrase 'because it rained': ___ the rain.", options: ["Despite", "Due to", "Although"], answer: 1, explanation: "Because → due to (cause)." },
        { q: "'Important' can be paraphrased as ___.", options: ["Nice", "Significant", "Normal"], answer: 1, explanation: "Important → significant." },
        { q: "Active: 'They built the bridge.' Passive: 'The bridge ___ built.'", options: ["is", "was", "were"], answer: 1, explanation: "Past passive: was built." },
        { q: "'Difficult' (adj) → '___' (noun).", options: ["Difficultness", "Difficulty", "Difficile"], answer: 1, explanation: "Difficult → difficulty." }
      ]
    },
    vocabulary: [
      { word: "paraphrase", meaning: "to express the same meaning using different words", synonym: "rephrase", example: "Paraphrase the original sentence." },
      { word: "preserve", meaning: "to keep intact; to maintain", synonym: "maintain", example: "Preserve the original meaning." },
      { word: "synonyms", meaning: "words with similar meanings", synonym: "equivalents", example: "Use synonyms when paraphrasing." },
      { word: "vice versa", meaning: "the other way around too", synonym: "conversely", example: "Active to passive or vice versa." },
      { word: "technique", meaning: "a method or way of doing something", synonym: "method", example: "Several paraphrasing techniques." }
    ],
    quiz: [
      { q: "'Many' → ___.", options: ["few", "numerous", "none"], answer: 1, explanation: "Synonym: numerous." },
      { q: "'Because he was late' → ___ his lateness.", options: ["Despite", "Due to", "Although"], answer: 1, explanation: "Cause → due to." },
      { q: "'Show' → ___.", options: ["hide", "demonstrate", "reduce"], answer: 1, explanation: "Show → demonstrate." },
      { q: "'Paraphrase' means express in ___ words.", options: ["the same", "different", "fewer"], answer: 1, explanation: "Same meaning, different words." }
    ]
  },

  { day: 26, week: 4, title: "Summary Writing", objective: "Condense texts accurately while preserving key points", grammarFocus: "Summarising: identifying and condensing main ideas",
    reading: { text: "Summary writing is the skill of reducing a text to its essential points. A good summary is typically 25-30% of the original length.\n\nSteps:\n1. Read the original text twice.\n2. Identify the main idea of each paragraph.\n3. Note key supporting points (ignore examples and repetition).\n4. Write in your own words — do NOT copy phrases.\n5. Use linking words to connect ideas smoothly.\n6. Check that your summary makes sense without the original.\n\nOriginal (80 words):\n'The global population is expected to reach 9.7 billion by 2050. This growth presents significant challenges for food production, water supply, and housing. Developing nations will experience the greatest population increases, putting additional pressure on already strained resources. Furthermore, urban areas will continue to expand, with approximately 68% of the world's population projected to live in cities. Experts warn that without sustainable development policies, these trends could lead to severe environmental degradation and social inequality.'\n\nSummary (30 words):\n'Global population growth to 9.7 billion by 2050, concentrated in developing nations and cities, threatens food, water, and housing systems, requiring sustainable policies to prevent environmental and social crises.'", topic: "Writing Skills" },
    comprehension: [
      { q: "A summary should be about ___% of the original.", type: "mc", options: ["10-15%", "25-30%", "50-60%", "80-90%"], answer: 1, explanation: "'Typically 25-30% of the original length.'" },
      { q: "What should you ignore in summaries?", type: "mc", options: ["Main ideas", "Key points", "Examples and repetition", "All details"], answer: 2, explanation: "'Ignore examples and repetition.'" },
      { q: "You should copy exact phrases from the original. True or False?", type: "tf", answer: "false", explanation: "'Write in your own words — do NOT copy phrases.'" },
      { q: "How many times should you read the original?", type: "mc", options: ["Once", "Twice", "Three times", "Five times"], answer: 1, explanation: "'Read the original text twice.'" },
      { q: "The example summary is ___ words.", type: "mc", options: ["20", "30", "50", "80"], answer: 1, explanation: "The summary is 30 words (from 80 original)." },
      { q: "A summary should make sense ___ the original.", type: "mc", options: ["Only with", "Without", "Never without", "Sometimes without"], answer: 1, explanation: "'Makes sense without the original.'" }
    ],
    grammar: { explanation: "Summary Writing Techniques:\n\nCondensing strategies:\n1. Generalise: 'cats, dogs, fish' → 'pets'\n2. Nominalise: 'Population has grown' → 'Population growth'\n3. Remove examples: Keep the point, drop illustrations\n4. Combine sentences: Use linking words\n5. Replace clauses with phrases: 'because it rained' → 'due to rain'\n\nUseful summary phrases:\n• The text discusses / examines / explores...\n• The main argument is that...\n• The author highlights / emphasizes...\n• Key findings include...\n• In essence, ...\n\nDo NOT include:\n• Your own opinions\n• Information not in the original\n• Minor details or examples", exercises: [
        { q: "'Apples, oranges, bananas' summarized: ___.", options: ["Three things", "Fruits", "Food items"], answer: 1, explanation: "Generalise: specific items → category (fruits)." },
        { q: "'Population has increased' → 'Population ___.'", options: ["increase", "increasing", "increase (noun)"], answer: 0, explanation: "Nominalise: has increased → increase (noun)." },
        { q: "In a summary, include your ___.", options: ["Opinions", "Key points only", "Examples", "Feelings"], answer: 1, explanation: "Only key points from the original." },
        { q: "'The text ___' is a good summary opener.", options: ["discusses", "creates", "ignores"], answer: 0, explanation: "The text discusses/examines." },
        { q: "Remove ___ when summarising.", options: ["Main ideas", "Minor details", "All information"], answer: 1, explanation: "Remove minor details and examples." }
      ]
    },
    vocabulary: [
      { word: "condense", meaning: "to make shorter while keeping essential content", synonym: "compress", example: "Condense the text to its main points." },
      { word: "essential", meaning: "absolutely necessary; the most important", synonym: "key", example: "Reducing to essential points." },
      { word: "degradation", meaning: "the process of becoming worse or damaged", synonym: "deterioration", example: "Environmental degradation." },
      { word: "projected", meaning: "estimated or predicted for the future", synonym: "forecast", example: "Projected to live in cities." },
      { word: "sustainable", meaning: "able to continue without damaging the environment", synonym: "eco-friendly", example: "Sustainable development policies." }
    ],
    quiz: [
      { q: "A summary is typically ___% of the original.", options: ["10", "25-30", "75"], answer: 1, explanation: "25-30% of original length." },
      { q: "'Condense' means make ___.", options: ["longer", "shorter", "louder"], answer: 1, explanation: "Condense = compress/shorten." },
      { q: "Do NOT include your ___ in a summary.", options: ["key points", "opinions", "paragraphs"], answer: 1, explanation: "No personal opinions." },
      { q: "'Sustainable' means able to continue without ___.", options: ["stopping", "damaging the environment", "changing"], answer: 1, explanation: "Sustainable = environmentally responsible." }
    ]
  },

  { day: 27, week: 4, title: "Mixed Grammar Practice", objective: "Apply all B2 grammar in mixed exercises", grammarFocus: "All B2 Structures — Mixed Practice",
    reading: { text: "It is time to put everything together. The following text uses multiple B2 structures.\n\nHad the industrial revolution not occurred, the modern world would look vastly different. Not only did it transform manufacturing, but it also fundamentally altered social structures. It was the combination of technological innovation and cheap labour that drove this transformation.\n\nThe factories, built primarily in northern England, attracted workers from rural areas. Despite the harsh working conditions, the economic opportunities were compelling. The extent to which this migration reshaped British society cannot be overstated.\n\nResearch suggests that the revolution's effects, albeit largely positive in economic terms, came at a significant environmental cost. Deforestation, pollution, and resource depletion — consequences that we are still dealing with today — can be traced back to this period.\n\nIt is essential that modern policymakers take these historical lessons into account. The more we understand about the past, the better equipped we are to face the challenges of the future.", topic: "Mixed Grammar" },
    comprehension: [
      { q: "What would be different without the industrial revolution?", type: "mc", options: ["Nothing", "The modern world", "Only technology", "Only politics"], answer: 1, explanation: "'The modern world would look vastly different.'" },
      { q: "Where were factories primarily built?", type: "mc", options: ["Southern England", "Northern England", "Scotland", "Wales"], answer: 1, explanation: "'Built primarily in northern England.'" },
      { q: "Working conditions were pleasant. True or False?", type: "tf", answer: "false", explanation: "'Despite the harsh working conditions' — they were harsh." },
      { q: "The revolution's effects were purely positive. True or False?", type: "tf", answer: "false", explanation: "'Albeit largely positive in economic terms, came at a significant environmental cost.'" },
      { q: "What can be traced back to this period?", type: "mc", options: ["Modern technology only", "Environmental problems", "Good health", "Democracy"], answer: 1, explanation: "'Deforestation, pollution, and resource depletion.'" },
      { q: "What must policymakers do?", type: "mc", options: ["Ignore history", "Take historical lessons into account", "Repeat mistakes", "Focus only on the future"], answer: 1, explanation: "'Take these historical lessons into account.'" }
    ],
    grammar: { explanation: "Identify the B2 structures in the text:\n\n1. Mixed conditional: 'Had the revolution not occurred, the world would look different'\n2. Inversion: 'Not only did it transform...'\n3. Cleft sentence: 'It was the combination... that drove'\n4. Participle clause: 'Built primarily in northern England'\n5. Concession: 'Despite the harsh conditions'\n6. Advanced relative: 'The extent to which'\n7. Hedging: 'Research suggests'\n8. Albeit: 'albeit largely positive'\n9. Passive: 'can be traced back'\n10. Subjunctive: 'It is essential that policymakers take'\n11. Progressive comparison: 'The more we understand, the better'", exercises: [
        { q: "___ the revolution not occurred, things would differ.", options: ["If", "Had", "Would"], answer: 1, explanation: "Inverted 3rd conditional: Had + not occurred." },
        { q: "Not only ___ it change industry, but also society.", options: ["has", "did", "was"], answer: 1, explanation: "Inversion: Not only did it." },
        { q: "It ___ innovation that drove change.", options: ["is", "was", "were"], answer: 1, explanation: "Past cleft: It was... that." },
        { q: "The effects, ___ positive, had costs.", options: ["despite", "albeit", "although"], answer: 1, explanation: "Albeit + adjective within sentence." },
        { q: "It is essential that policymakers ___ action.", options: ["takes", "take", "taking"], answer: 1, explanation: "Subjunctive: that they take (base form)." },
        { q: "The more we learn, the ___ we understand.", options: ["good", "better", "best"], answer: 1, explanation: "Progressive: the more...the better." }
      ]
    },
    vocabulary: [
      { word: "vastly", meaning: "to a very great extent", synonym: "enormously", example: "Would look vastly different." },
      { word: "altered", meaning: "changed", synonym: "modified", example: "Fundamentally altered social structures." },
      { word: "depletion", meaning: "reduction in the amount of something", synonym: "exhaustion", example: "Resource depletion." },
      { word: "harsh", meaning: "unpleasantly severe or cruel", synonym: "brutal", example: "Harsh working conditions." },
      { word: "overstated", meaning: "exaggerated; described as more than it is", synonym: "exaggerated", example: "Cannot be overstated." }
    ],
    quiz: [
      { q: "___ I known earlier, I would have acted.", options: ["If", "Had", "Would"], answer: 1, explanation: "Inverted conditional: Had I known." },
      { q: "'Vastly' means to a very ___ extent.", options: ["small", "great", "normal"], answer: 1, explanation: "Vastly = enormously." },
      { q: "It ___ the policy that caused the problem.", options: ["is", "was", "were"], answer: 1, explanation: "Past cleft: It was... that." },
      { q: "'Harsh' means ___.", options: ["gentle", "severe", "pleasant"], answer: 1, explanation: "Harsh = severe, unpleasant." }
    ]
  },

  { day: 28, week: 4, title: "Reflection & Self-Assessment", objective: "Identify personal strengths and areas for improvement", grammarFocus: "Self-Assessment + Reflection Language",
    reading: { text: "As you approach the end of this program, it is valuable to reflect on your journey.\n\nYou have tackled some of the most demanding structures in English: mixed conditionals, inversion, cleft sentences, the subjunctive mood, advanced passive constructions, and participle clauses. You have learned to hedge your claims, shift register, and build arguments with evidence.\n\nConsider these questions:\n• Which grammar points do you now use with confidence?\n• Which areas still need further practice?\n• How has your academic writing improved?\n• What strategies have been most helpful?\n\nReflection is not about being self-critical. It is about being honest with yourself so you can continue to improve. The most successful learners are those who can accurately identify both their strengths and their weaknesses.\n\nRemember: mastery is not about perfection. It is about consistent, deliberate practice over time.", topic: "Self-Assessment" },
    comprehension: [
      { q: "What is valuable as you approach the end?", type: "mc", options: ["Forgetting everything", "Reflection", "Starting over", "Giving up"], answer: 1, explanation: "'It is valuable to reflect on your journey.'" },
      { q: "What kind of structures have you tackled?", type: "mc", options: ["Basic", "Intermediate", "The most demanding", "Only easy ones"], answer: 2, explanation: "'Some of the most demanding structures.'" },
      { q: "Reflection is about being self-critical. True or False?", type: "tf", answer: "false", explanation: "'Reflection is not about being self-critical. It is about being honest.'" },
      { q: "The most successful learners can identify ___.", type: "mc", options: ["Only strengths", "Only weaknesses", "Both strengths and weaknesses", "Nothing"], answer: 2, explanation: "'Accurately identify both their strengths and their weaknesses.'" },
      { q: "Mastery requires ___.", type: "mc", options: ["Perfection", "Consistent deliberate practice", "Natural talent only", "No effort"], answer: 1, explanation: "'Consistent, deliberate practice over time.'" },
      { q: "What should you be with yourself?", type: "mc", options: ["Harsh", "Dishonest", "Honest", "Critical"], answer: 2, explanation: "'Being honest with yourself.'" }
    ],
    grammar: { explanation: "Reflection & Self-Assessment Language:\n\nIdentifying strengths:\n• I am now confident in using...\n• I have significantly improved my...\n• I find it easier to...\n• My strongest areas are...\n\nIdentifying areas for improvement:\n• I still need to work on...\n• I find it challenging to...\n• I would benefit from more practice in...\n• An area I want to develop further is...\n\nDescribing progress:\n• I have made considerable progress in...\n• My understanding of X has deepened.\n• Compared to the start, I can now...\n• I have gone from struggling with X to using it confidently.", exercises: [
        { q: "I am now ___ in using passive voice.", options: ["confused", "confident", "unable"], answer: 1, explanation: "Strength: confident in." },
        { q: "I still need to ___ on conditionals.", options: ["give up", "work", "forget"], answer: 1, explanation: "Area for improvement: need to work on." },
        { q: "My understanding has ___.", options: ["disappeared", "deepened", "weakened"], answer: 1, explanation: "Progress: understanding has deepened." },
        { q: "I would ___ from more practice.", options: ["suffer", "benefit", "lose"], answer: 1, explanation: "Would benefit from = would gain from." },
        { q: "Compared to the start, I can now ___ essays.", options: ["avoid", "structure", "forget"], answer: 1, explanation: "Progress: can now structure essays." }
      ]
    },
    vocabulary: [
      { word: "deliberate", meaning: "done consciously and intentionally", synonym: "intentional", example: "Deliberate practice over time." },
      { word: "mastery", meaning: "comprehensive knowledge or skill in a subject", synonym: "expertise", example: "Mastery is not about perfection." },
      { word: "tackle", meaning: "to deal with or attempt something difficult", synonym: "address", example: "You have tackled demanding structures." },
      { word: "demanding", meaning: "requiring much skill or effort", synonym: "challenging", example: "The most demanding structures." },
      { word: "accurately", meaning: "in a way that is correct and exact", synonym: "precisely", example: "Accurately identify strengths." }
    ],
    quiz: [
      { q: "I am ___ in using inversion now.", options: ["confused", "confident", "afraid"], answer: 1, explanation: "Strength → confident." },
      { q: "'Deliberate' means ___.", options: ["accidental", "intentional", "random"], answer: 1, explanation: "Deliberate = on purpose." },
      { q: "I need to ___ on hedging language.", options: ["give up", "work", "stop"], answer: 1, explanation: "Improvement area → work on." },
      { q: "'Mastery' means ___.", options: ["basic knowledge", "comprehensive skill", "no knowledge"], answer: 1, explanation: "Mastery = deep expertise." }
    ]
  },

  { day: 29, week: 4, title: "Complete B2 Review", objective: "Review all B2 grammar structures and academic skills", grammarFocus: "All B2 Structures — Final Review",
    reading: { text: "You have reached the penultimate day of this advanced program. Let us review the full scope of what you have achieved.\n\nWeek 1 equipped you with mixed conditionals, inversion, cleft sentences, advanced passives, participle clauses, and discourse markers. Week 2 added the subjunctive mood, phrasal verbs, hedging language, register awareness, concessive structures, and advanced relative clauses.\n\nWeek 3 developed your academic writing through nominalisation, cause-and-effect language, critical analysis skills, academic collocations, argumentative essay structure, and source synthesis. Week 4 has focused on exam preparation: reading techniques, essay writing under timed conditions, error correction, paraphrasing, and summary skills.\n\nThis is not merely grammar knowledge — it is the ability to think, argue, and communicate at an advanced level. These skills will serve you in university applications, professional communication, and any context that demands clarity and sophistication.\n\nThe journey from B1 to B2 represents a significant leap in proficiency. You should be exceptionally proud.", topic: "Final Review" },
    comprehension: [
      { q: "'Penultimate' means ___.", type: "mc", options: ["First", "Last", "Second to last", "Middle"], answer: 2, explanation: "Penultimate = second to last (Day 29 of 30)." },
      { q: "How many weeks of content were covered?", type: "mc", options: ["Two", "Three", "Four", "Five"], answer: 2, explanation: "Four weeks of content." },
      { q: "This is merely grammar knowledge. True or False?", type: "tf", answer: "false", explanation: "'Not merely grammar knowledge — the ability to think, argue, communicate.'" },
      { q: "Where will these skills be useful?", type: "mc", options: ["Only in exams", "University, professional, any demanding context", "Only at school", "Nowhere"], answer: 1, explanation: "'University applications, professional communication, and any context.'" },
      { q: "The B1 to B2 leap is described as ___.", type: "mc", options: ["Small", "Insignificant", "Significant", "Tiny"], answer: 2, explanation: "'A significant leap in proficiency.'" },
      { q: "How should students feel?", type: "mc", options: ["Ashamed", "Indifferent", "Exceptionally proud", "Worried"], answer: 2, explanation: "'You should be exceptionally proud.'" }
    ],
    grammar: { explanation: "COMPLETE B2 GRAMMAR CHECKLIST:\n\n✓ Mixed Conditionals (past→present, present→past)\n✓ Inversion (Never have I / Not only did she)\n✓ Cleft Sentences (It is...that / What...is)\n✓ Advanced Passive (It is believed / have sth done)\n✓ Participle Clauses (-ing, -ed, Having+PP)\n✓ Discourse Markers (Furthermore, Nevertheless, Consequently)\n✓ Subjunctive (It is essential that he attend)\n✓ Phrasal Verbs (carry out, rule out, account for)\n✓ Hedging (may, seems to, arguably, it is possible that)\n✓ Register (formal ↔ informal shifts)\n✓ Concession (although, despite, albeit, notwithstanding)\n✓ Advanced Relatives (reduced, prep+which/whom)\n✓ Nominalisation (verb→noun, adj→noun)\n✓ Cause & Effect (leads to, stems from, attributed to)\n✓ Critical Analysis (strengths, limitations, overlooks)\n✓ Academic Collocations (conduct research, draw conclusions)\n✓ Argument Structure (thesis, evidence, rebuttal)\n✓ Source Synthesis (According to, As X argues)\n✓ Paraphrasing & Summary Skills", exercises: [
        { q: "Had I known, I ___ have helped.", options: ["will", "would", "could"], answer: 1, explanation: "3rd conditional: would have." },
        { q: "Never ___ I seen such talent.", options: ["have", "had", "did"], answer: 0, explanation: "Inversion: Never have I." },
        { q: "It is crucial that she ___ on time.", options: ["arrives", "arrive", "arriving"], answer: 1, explanation: "Subjunctive: arrive (base form)." },
        { q: "The noun of 'decide' is ___.", options: ["decidement", "decision", "deciding"], answer: 1, explanation: "Decide → decision." },
        { q: "___ the evidence, the theory is accepted.", options: ["Although", "Despite", "Albeit"], answer: 1, explanation: "Noun follows → Despite." },
        { q: "___ to recent research, X is increasing.", options: ["According", "As", "Due"], answer: 0, explanation: "According to + source." }
      ]
    },
    vocabulary: [
      { word: "penultimate", meaning: "second to last", synonym: "next-to-last", example: "The penultimate day." },
      { word: "scope", meaning: "the range or extent of something", synonym: "range", example: "The full scope of achievement." },
      { word: "leap", meaning: "a significant jump or advance", synonym: "jump/advance", example: "A significant leap in proficiency." },
      { word: "clarity", meaning: "the quality of being clear and easy to understand", synonym: "clearness", example: "Demands clarity and sophistication." },
      { word: "exceptionally", meaning: "to an unusual degree; extremely", synonym: "remarkably", example: "Exceptionally proud." }
    ],
    quiz: [
      { q: "'Penultimate' means ___.", options: ["first", "last", "second to last"], answer: 2, explanation: "Penultimate = next-to-last." },
      { q: "Not only ___ she pass, but she topped the class.", options: ["has", "did", "was"], answer: 1, explanation: "Inversion: Not only did she." },
      { q: "'Scope' means ___.", options: ["limit", "range", "error"], answer: 1, explanation: "Scope = range/extent." },
      { q: "It ___ the policy that caused change.", options: ["is", "was", "were"], answer: 1, explanation: "Past cleft: It was." },
      { q: "This ___ suggest a link.", options: ["proves", "may", "definitely"], answer: 1, explanation: "Hedged: may suggest." },
      { q: "'Exceptionally' means ___.", options: ["normally", "extremely", "barely"], answer: 1, explanation: "Exceptionally = remarkably." }
    ]
  },

  // DAY 30 — FINAL
  { day: 30, week: 4, title: "Final Assessment", objective: "Complete the comprehensive B2 final test", grammarFocus: "Final Test",
    reading: { text: "This is your final assessment. You have spent 30 days mastering some of the most challenging aspects of English grammar and academic writing.\n\nYou began with mixed conditionals and inversion, progressed through advanced passives and participle clauses, and developed sophisticated academic writing skills including hedging, nominalisation, and source synthesis.\n\nToday's test will draw upon everything you have learned. Approach each question with confidence and the analytical skills you have developed.\n\nRemember: read carefully, eliminate wrong answers, and trust your instincts. If a structure sounds right after 30 days of practice, it probably is.\n\nWhatever your score, you have demonstrated remarkable dedication and intellectual growth. The skills you have acquired will distinguish you in academic and professional contexts for years to come.\n\nGood luck — though at this point, you hardly need it.", topic: "Final" },
    comprehension: [
      { q: "How many days of study are completed?", type: "mc", options: ["20", "25", "30", "40"], answer: 2, explanation: "30 days." },
      { q: "What should you trust?", type: "mc", options: ["Nothing", "Your instincts", "Others' answers", "Luck"], answer: 1, explanation: "'Trust your instincts.'" },
      { q: "The skills will only help in exams. True or False?", type: "tf", answer: "false", explanation: "'Distinguish you in academic and professional contexts for years.'" },
      { q: "What have students demonstrated?", type: "mc", options: ["Laziness", "Dedication and growth", "Fear", "Confusion"], answer: 1, explanation: "'Remarkable dedication and intellectual growth.'" },
      { q: "The final line suggests students ___.", type: "mc", options: ["Need lots of luck", "Are well-prepared", "Should be worried", "Haven't studied enough"], answer: 1, explanation: "'You hardly need it' = you're well-prepared." },
      { q: "How should students approach questions?", type: "mc", options: ["Nervously", "With confidence", "Quickly without thinking", "By guessing randomly"], answer: 1, explanation: "'Approach each question with confidence.'" }
    ],
    grammar: { explanation: "Final Assessment — demonstrate everything you've learned. Good luck! 🌟", exercises: [
        { q: "Had she studied, she ___ passed.", options: ["will have", "would have", "could"], answer: 1, explanation: "3rd conditional: would have passed." },
        { q: "Never ___ such progress been made.", options: ["has", "had", "did"], answer: 0, explanation: "Inversion: Never has such progress." },
        { q: "It ___ the team's effort that succeeded.", options: ["is", "was", "were"], answer: 1, explanation: "Past cleft: It was...that." },
        { q: "It is vital that action ___ taken.", options: ["is", "be", "was"], answer: 1, explanation: "Subjunctive: be taken." },
        { q: "___ in 1920, the building is still standing.", options: ["Build", "Built", "Building"], answer: 1, explanation: "Past participle clause: Built in 1920." },
        { q: "___ the challenges, the project succeeded.", options: ["Although", "Despite", "Albeit"], answer: 1, explanation: "Noun follows → Despite." }
      ]
    },
    vocabulary: [
      { word: "remarkable", meaning: "worthy of attention; extraordinary", synonym: "extraordinary", example: "Remarkable dedication." },
      { word: "distinguish", meaning: "to make noticeably different or special", synonym: "set apart", example: "Will distinguish you." },
      { word: "acquired", meaning: "gained through effort and experience", synonym: "obtained", example: "Skills you have acquired." },
      { word: "intellectual", meaning: "relating to the mind and thinking", synonym: "mental/cognitive", example: "Intellectual growth." },
      { word: "instincts", meaning: "natural feelings that guide your decisions", synonym: "intuition", example: "Trust your instincts." }
    ],
    quiz: [
      { q: "___ being new, she adapted quickly.", options: ["Although", "Despite", "Albeit"], answer: 1, explanation: "-ing → Despite." },
      { q: "'Remarkable' means ___.", options: ["ordinary", "extraordinary", "boring"], answer: 1, explanation: "Remarkable = extraordinary." },
      { q: "The report ___ by the committee.", options: ["was published", "published", "publishing"], answer: 0, explanation: "Passive: was published." },
      { q: "'Acquired' means ___.", options: ["lost", "gained", "forgotten"], answer: 1, explanation: "Acquired = gained through effort." },
      { q: "This ___ indicate a problem.", options: ["definitely", "may", "always"], answer: 1, explanation: "Hedged: may indicate." },
      { q: "The noun of 'significant' is ___.", options: ["significantness", "significance", "signify"], answer: 1, explanation: "Significant → significance." }
    ]
  }

];

const FINAL_TEST = {
  reading: {
    passage: "The proliferation of artificial intelligence in education has sparked considerable debate among educators and policymakers. Proponents argue that AI-driven personalised learning could revolutionise education by adapting to individual student needs in real time. Nevertheless, critics contend that over-reliance on technology risks diminishing the irreplaceable human elements of teaching — empathy, mentorship, and the ability to inspire. It is estimated that the global EdTech market will exceed $400 billion by 2025. Had governments invested more heavily in teacher training alongside technological infrastructure, the integration might have been more balanced. What remains clear is that the future of education will be shaped not by technology alone, but by how thoughtfully it is implemented.",
    questions: [
      { q: "What has AI in education sparked?", options: ["Agreement", "Considerable debate", "Indifference", "Celebration"], answer: 1, explanation: "'Sparked considerable debate.'" },
      { q: "What do critics fear?", options: ["Better results", "Loss of human teaching elements", "More AI", "Lower costs"], answer: 1, explanation: "Critics fear 'diminishing the irreplaceable human elements.'" },
      { q: "What is the estimated EdTech market value by 2025?", options: ["$100B", "Over $400B", "$1 trillion", "$50B"], answer: 1, explanation: "'Will exceed $400 billion by 2025.'" },
      { q: "What will shape education's future?", options: ["Technology alone", "Thoughtful implementation", "Removing teachers", "More exams"], answer: 1, explanation: "'How thoughtfully it is implemented.'" }
    ]
  },
  grammar: [
    { q: "If she had applied earlier, she ___ the job now.", options: ["would have", "would have had", "will have"], answer: 0, explanation: "Mixed: past cause → present: would have." },
    { q: "Never ___ I witnessed such an event.", options: ["have", "had", "did"], answer: 0, explanation: "Inversion: Never have I." },
    { q: "It ___ the teacher who inspired the project.", options: ["is", "was", "were"], answer: 1, explanation: "Past cleft: It was... who." },
    { q: "I had my essay ___.", options: ["proofread", "proofreading", "proofread"], answer: 0, explanation: "Causative: had + object + PP." },
    { q: "___ the evidence, the jury reached a verdict.", options: ["Consider", "Considered", "Having considered"], answer: 2, explanation: "Perfect participle: Having considered." }
  ],
  vocabulary: [
    { q: "'Proliferation' means ___.", options: ["decrease", "rapid increase", "stagnation"], answer: 1, explanation: "Proliferation = rapid spread/increase." },
    { q: "'Contend' means to ___.", options: ["agree", "argue", "ignore"], answer: 1, explanation: "Contend = argue or assert." },
    { q: "'Irreplaceable' means ___.", options: ["easily replaced", "cannot be replaced", "expensive"], answer: 1, explanation: "Irreplaceable = too valuable to substitute." }
  ]
};
