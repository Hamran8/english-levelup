// ============================================================
// ENGLISH LEVEL-UP: Secondary C1 (Advanced) — Ages 15-18
// Academic texts, sophisticated grammar, exam-level proficiency
// ============================================================

const BASELINE_TEST = {
  reading: {
    passage: "The commodification of higher education has provoked a paradigm shift in how universities perceive their role. Whereas institutions once prioritised the pursuit of knowledge for its own sake, market-driven imperatives now dictate curricula, research agendas, and even admissions criteria. Critics contend that this trend has eroded academic freedom and reduced students to consumers, thereby undermining the transformative potential of education. Proponents, however, maintain that accountability to stakeholders ensures relevance and efficiency. The tension between these perspectives remains unresolved, raising fundamental questions about the purpose of education in the twenty-first century.",
    questions: [
      { q: "What has provoked a paradigm shift?", options: ["Technology", "Commodification of higher education", "Student protests", "Government policy"], answer: 1, explanation: "'The commodification of higher education has provoked a paradigm shift.'" },
      { q: "What did institutions once prioritise?", options: ["Profit", "Rankings", "Knowledge for its own sake", "Employment rates"], answer: 2, explanation: "'The pursuit of knowledge for its own sake.'" },
      { q: "Critics say students have been reduced to ___.", options: ["Numbers", "Consumers", "Workers", "Researchers"], answer: 1, explanation: "'Reduced students to consumers.'" },
      { q: "What do proponents argue accountability ensures?", options: ["Profit", "Freedom", "Relevance and efficiency", "Equality"], answer: 2, explanation: "'Accountability to stakeholders ensures relevance and efficiency.'" }
    ]
  },
  grammar: [
    { q: "Scarcely ___ the lecture begun when the alarm sounded.", options: ["has", "had", "did", "was"], answer: 1, explanation: "Scarcely + had + subject + PP (inverted past perfect)." },
    { q: "The report, the findings of ___ were contested, was eventually retracted.", options: ["that", "which", "whom", "whose"], answer: 1, explanation: "Preposition + which: 'the findings of which.'" },
    { q: "It is imperative that the committee ___ immediately.", options: ["acts", "act", "acting", "acted"], answer: 1, explanation: "Subjunctive after 'imperative that': base form 'act.'" },
    { q: "So complex ___ the problem that no solution was found.", options: ["is", "was", "has", "had"], answer: 1, explanation: "Inversion: So + adjective + was + subject." },
    { q: "The theory, ___ widely discredited, continues to influence policy.", options: ["despite", "although", "albeit", "however"], answer: 2, explanation: "Albeit = although (formal, within sentence)." }
  ],
  vocabulary: [
    { q: "'Paradigm' means a ___.", options: ["problem", "model or framework", "solution", "question"], answer: 1, explanation: "Paradigm = a typical example or model of thinking." },
    { q: "'Eroded' means gradually ___.", options: ["built up", "worn away", "improved", "ignored"], answer: 1, explanation: "Eroded = gradually destroyed/weakened." },
    { q: "'Commodification' means treating something as a ___.", options: ["gift", "commodity to be bought/sold", "right", "privilege"], answer: 1, explanation: "Commodification = turning into a product for the market." }
  ]
};

const DAYS_DATA = [
  // ===================== WEEK 1: ADVANCED GRAMMAR MASTERY =====================
  { day: 1, week: 1, title: "Advanced Modality", objective: "Master nuanced modal expressions for certainty, obligation, and speculation", grammarFocus: "Advanced Modals: must have, can't have, needn't have, might well",
    reading: { text: "Modal verbs at the C1 level go far beyond simple permission and ability. They become instruments of speculation, deduction, and nuanced obligation.\n\nDeduction about the past:\n• She must have left early — her car isn't here. (I'm almost certain she left.)\n• He can't have finished already — it's only been ten minutes. (It's impossible.)\n• They might have missed the train. (It's possible.)\n• She could have been delayed by traffic. (It's a possibility.)\n\nUnnecessary past actions:\n• You needn't have worried — everything turned out fine. (You worried, but it wasn't necessary.)\n• She needn't have brought an umbrella — it didn't rain.\n\nSpeculation with 'well':\n• He might well resign after the scandal. (It's quite likely.)\n• This could well be the most important discovery of the decade.\n\nFormal obligation:\n• Candidates are to submit applications by Friday. (formal instruction)\n• The report is to be completed by the end of the month.\n\nThese modal distinctions are essential for academic precision and sophisticated communication.", topic: "Advanced Grammar" },
    comprehension: [
      { q: "'Must have left' expresses ___.", type: "mc", options: ["Uncertainty", "Near certainty about the past", "Future prediction", "Permission"], answer: 1, explanation: "'Must have' = I'm almost certain this happened." },
      { q: "'Can't have finished' means ___.", type: "mc", options: ["It's possible", "It's impossible", "It's certain", "It's likely"], answer: 1, explanation: "'Can't have' = I believe it's impossible." },
      { q: "'Needn't have worried' means the worry was unnecessary. True or False?", type: "tf", answer: "true", explanation: "'Needn't have' = you did it, but it wasn't necessary." },
      { q: "'Might well resign' suggests ___.", type: "mc", options: ["It's impossible", "It's quite likely", "It's certain", "It won't happen"], answer: 1, explanation: "'Might well' = it's quite probable." },
      { q: "'Are to submit' is a ___ instruction.", type: "mc", options: ["Casual", "Formal", "Weak", "Optional"], answer: 1, explanation: "'Are to' = formal obligation/instruction." },
      { q: "These distinctions are essential for ___.", type: "mc", options: ["Casual chat", "Academic precision", "Children's writing", "Poetry"], answer: 1, explanation: "'Essential for academic precision.'" }
    ],
    grammar: { explanation: "Advanced Modal Distinctions:\n\nPast Deduction (certainty scale):\nmust have + PP (95% certain) → She must have known.\ncan't/couldn't have + PP (impossible) → He can't have seen it.\nmay/might/could have + PP (possible) → They might have heard.\n\nUnnecessary past action:\nneedn't have + PP → You needn't have rushed. (you did, but didn't need to)\ndidn't need to + base → I didn't need to rush. (so I didn't)\n\nKey difference:\n• needn't have done = DID it, but unnecessarily\n• didn't need to do = DIDN'T do it (because unnecessary)\n\nSpeculative emphasis:\nmight/could + well → This could well be true.\n\nFormal obligation:\nbe + to + infinitive → The report is to be submitted.", exercises: [
        { q: "She ___ have known — she looked surprised.", options: ["must", "can't", "needn't"], answer: 1, explanation: "She looked surprised → she didn't know → can't have." },
        { q: "He ___ have left — his coat is gone.", options: ["must", "can't", "needn't"], answer: 0, explanation: "Coat gone → evidence he left → must have." },
        { q: "You ___ have bought so much food — we already had plenty.", options: ["must", "can't", "needn't"], answer: 2, explanation: "Unnecessary action → needn't have." },
        { q: "This ___ well be the answer we've been looking for.", options: ["must", "could", "can't"], answer: 1, explanation: "Speculative emphasis → could well." },
        { q: "All documents ___ to be submitted by Friday.", options: ["have", "are", "must"], answer: 1, explanation: "Formal instruction → are to be submitted." }
      ]
    },
    vocabulary: [
      { word: "deduction", meaning: "reaching a conclusion through reasoning", synonym: "inference", example: "Modal verbs express deduction." },
      { word: "speculation", meaning: "forming a theory without firm evidence", synonym: "conjecture", example: "Modals express speculation about the past." },
      { word: "nuanced", meaning: "having subtle differences in meaning", synonym: "subtle", example: "Nuanced modal expressions." },
      { word: "distinction", meaning: "a clear difference between things", synonym: "difference", example: "Modal distinctions are essential." },
      { word: "instruments", meaning: "tools or means for achieving something", synonym: "tools", example: "Modals become instruments of deduction." }
    ],
    quiz: [
      { q: "He ___ have forgotten — he never forgets.", options: ["must", "can't", "might"], answer: 1, explanation: "Impossible (he never forgets) → can't have." },
      { q: "'Nuanced' means having ___ differences.", options: ["no", "subtle", "massive"], answer: 1, explanation: "Nuanced = subtle, fine distinctions." },
      { q: "You ___ have called — I already knew.", options: ["must", "needn't", "can't"], answer: 1, explanation: "Unnecessary → needn't have." },
      { q: "'Speculation' means forming a theory without ___.", options: ["thought", "firm evidence", "words"], answer: 1, explanation: "Speculation = theorising without certainty." }
    ]
  },

  { day: 2, week: 1, title: "Advanced Nominalisation", objective: "Transform complex sentences using nominalised structures", grammarFocus: "Complex Nominalisation for Academic Density",
    reading: { text: "At C1 level, nominalisation becomes a tool for creating information-dense academic prose. Beyond simple conversions (decide → decision), advanced nominalisation involves restructuring entire clauses.\n\nClause → Nominalised phrase:\n• 'The government failed to respond quickly' → 'The government's failure to respond quickly'\n• 'People increasingly rely on technology' → 'The increasing reliance on technology'\n• 'Researchers have not been able to replicate the results' → 'Researchers' inability to replicate the results'\n\nMultiple nominalisations in one sentence:\n'The rapid expansion of urban areas and the corresponding decline in agricultural land have intensified concerns about food security.'\n\nThis single sentence contains three nominalisations (expansion, decline, concerns) and conveys what would otherwise require three or four separate sentences.\n\nNominalisation also enables impersonal, objective tone — essential in academic writing where personal opinions should be minimized.", topic: "Academic Style" },
    comprehension: [
      { q: "Advanced nominalisation restructures entire ___.", type: "mc", options: ["Words", "Letters", "Clauses", "Paragraphs"], answer: 2, explanation: "'Involves restructuring entire clauses.'" },
      { q: "The example sentence contains ___ nominalisations.", type: "mc", options: ["One", "Two", "Three", "Four"], answer: 2, explanation: "Three: expansion, decline, concerns." },
      { q: "Nominalisation makes writing less dense. True or False?", type: "tf", answer: "false", explanation: "It creates 'information-dense academic prose.'" },
      { q: "'Failure to respond' nominalises which verb?", type: "mc", options: ["Respond", "Fail", "Both", "Neither"], answer: 1, explanation: "'Failed to respond' → 'failure to respond' (fail → failure)." },
      { q: "Nominalisation enables a ___ tone.", type: "mc", options: ["Personal", "Emotional", "Impersonal, objective", "Casual"], answer: 2, explanation: "'Impersonal, objective tone.'" },
      { q: "Why is impersonal tone important in academic writing?", type: "mc", options: ["It's not", "Personal opinions should be minimized", "Readers prefer it", "It's shorter"], answer: 1, explanation: "'Personal opinions should be minimized.'" }
    ],
    grammar: { explanation: "Advanced Nominalisation Patterns:\n\nVerb → Noun + infinitive complement:\n• fail to act → failure to act\n• refuse to comply → refusal to comply\n• attempt to solve → attempt to solve (same form)\n• decide to invest → decision to invest\n\nVerb → Noun + prepositional complement:\n• rely on → reliance on\n• respond to → response to\n• interfere with → interference with\n• participate in → participation in\n\nAdjective → Abstract noun:\n• unable → inability\n• willing → willingness\n• aware → awareness\n• reluctant → reluctance\n• vulnerable → vulnerability\n\nComplex transformation:\n'Because the government was unable to act quickly, the crisis worsened.'\n→ 'The government's inability to act quickly led to a worsening of the crisis.'", exercises: [
        { q: "'Fail to respond' → '___  to respond.'", options: ["Failing", "Failure", "Failed"], answer: 1, explanation: "Fail → failure." },
        { q: "'Rely on technology' → '___ on technology.'", options: ["Relying", "Reliance", "Reliable"], answer: 1, explanation: "Rely → reliance." },
        { q: "'Unable to act' → '___ to act.'", options: ["Unability", "Inability", "Disable"], answer: 1, explanation: "Unable → inability." },
        { q: "'Willing to help' → '___ to help.'", options: ["Willingness", "Willful", "Willed"], answer: 0, explanation: "Willing → willingness." },
        { q: "'Aware of the risks' → '___ of the risks.'", options: ["Awaring", "Awareness", "Awared"], answer: 1, explanation: "Aware → awareness." }
      ]
    },
    vocabulary: [
      { word: "information-dense", meaning: "packed with a lot of information in few words", synonym: "compact", example: "Information-dense academic prose." },
      { word: "replicate", meaning: "to reproduce or copy exactly", synonym: "reproduce", example: "Inability to replicate the results." },
      { word: "corresponding", meaning: "matching or related to something", synonym: "related", example: "The corresponding decline in farmland." },
      { word: "intensified", meaning: "became stronger or more serious", synonym: "heightened", example: "Intensified concerns about food security." },
      { word: "minimized", meaning: "reduced to the smallest possible amount", synonym: "reduced", example: "Personal opinions should be minimized." }
    ],
    quiz: [
      { q: "'Refuse to comply' → '___ to comply.'", options: ["Refusing", "Refusal", "Refused"], answer: 1, explanation: "Refuse → refusal." },
      { q: "'Replicate' means to ___.", options: ["destroy", "reproduce exactly", "change"], answer: 1, explanation: "Replicate = copy/reproduce." },
      { q: "'Vulnerable' → '___.'", options: ["Vulnerableness", "Vulnerability", "Vulneration"], answer: 1, explanation: "Vulnerable → vulnerability." },
      { q: "'Intensified' means became ___.", options: ["weaker", "stronger", "smaller"], answer: 1, explanation: "Intensified = heightened/increased." }
    ]
  },

  { day: 3, week: 1, title: "Complex Passive Constructions", objective: "Use double passives, passive reporting, and passive infinitives", grammarFocus: "Double Passives + Passive Infinitives + Passive Gerunds",
    reading: { text: "C1-level passive constructions extend well beyond basic 'was done' formations.\n\nPassive reporting with infinitive (two structures):\nStructure 1: It + passive + that-clause\n• It is widely acknowledged that inequality has increased.\n• It has been suggested that the policy should be revised.\n\nStructure 2: Subject + passive + to-infinitive\n• Inequality is widely acknowledged to have increased.\n• The policy has been suggested to need revision.\n\nPassive infinitive (to be + PP):\n• The report is expected to be published next month.\n• The building appears to have been abandoned for years.\n\nPassive gerund (being + PP):\n• Being overlooked for promotion was deeply frustrating.\n• She resented being treated as inferior.\n• Despite being widely criticized, the decision stood.\n\nDouble passive:\n• The decision was reported to have been made without consultation.\n(Two passive layers: was reported + to have been made)\n\nThese constructions create distance between the writer and the claim — essential for objectivity.", topic: "Advanced Passive" },
    comprehension: [
      { q: "C1 passives go beyond basic '___' formations.", type: "mc", options: ["Is done", "Was done", "Being done", "Has done"], answer: 1, explanation: "'Extend well beyond basic was done formations.'" },
      { q: "'It is widely acknowledged that...' is a ___ structure.", type: "mc", options: ["Active", "Passive reporting", "Conditional", "Subjunctive"], answer: 1, explanation: "It + passive reporting verb + that-clause." },
      { q: "'Being overlooked' is an active gerund. True or False?", type: "tf", answer: "false", explanation: "'Being overlooked' is a passive gerund (being + PP)." },
      { q: "A double passive contains ___ passive layers.", type: "mc", options: ["One", "Two", "Three", "Four"], answer: 1, explanation: "'Two passive layers: was reported + to have been made.'" },
      { q: "These constructions create ___ between writer and claim.", type: "mc", options: ["Confusion", "Distance", "Agreement", "Conflict"], answer: 1, explanation: "'Create distance between the writer and the claim.'" },
      { q: "This distance is essential for ___.", type: "mc", options: ["Subjectivity", "Objectivity", "Creativity", "Brevity"], answer: 1, explanation: "'Essential for objectivity.'" }
    ],
    grammar: { explanation: "C1 Passive Constructions:\n\nPassive reporting:\n• It is believed/thought/claimed/said/reported + that...\n• Subject + is believed/thought + to + infinitive\n• It is estimated that 40% are affected.\n• 40% are estimated to be affected.\n\nPassive infinitive: to be + PP\n• The law is expected to be passed. (future passive)\n• The temple appears to have been built centuries ago. (past deduction)\n\nPassive gerund: being + PP\n• Being chosen was an honor.\n• He disliked being told what to do.\n\nDouble passive:\n• The suspect is believed to have been seen near the station.\n(is believed + to have been seen = 2 passives)", exercises: [
        { q: "It ___ widely believed that the earth was flat.", options: ["is", "was", "has"], answer: 1, explanation: "Past belief → was widely believed." },
        { q: "The decision is expected to ___ announced tomorrow.", options: ["be", "been", "being"], answer: 0, explanation: "Passive infinitive: to be + PP." },
        { q: "___ criticized publicly was humiliating.", options: ["Be", "Being", "Been"], answer: 1, explanation: "Passive gerund: Being + PP." },
        { q: "The painting is thought to ___ ___ stolen in the 1940s.", options: ["have been", "be", "being"], answer: 0, explanation: "Past passive infinitive: to have been stolen." },
        { q: "The results ___ reported to have been falsified.", options: ["are", "were", "being"], answer: 1, explanation: "Double passive: were reported + to have been falsified." }
      ]
    },
    vocabulary: [
      { word: "acknowledged", meaning: "accepted or recognized as true", synonym: "recognized", example: "Widely acknowledged that inequality has increased." },
      { word: "abandoned", meaning: "left empty; no longer used", synonym: "deserted", example: "Appears to have been abandoned." },
      { word: "consultation", meaning: "the process of seeking advice or discussing", synonym: "discussion", example: "Made without consultation." },
      { word: "inferior", meaning: "lower in status or quality", synonym: "lesser", example: "Treated as inferior." },
      { word: "objectivity", meaning: "judgement based on facts, not feelings", synonym: "impartiality", example: "Essential for objectivity." }
    ],
    quiz: [
      { q: "The building appears to ___ ___ renovated.", options: ["have been", "be", "being"], answer: 0, explanation: "Past passive infinitive: to have been renovated." },
      { q: "'Objectivity' means judgement based on ___.", options: ["feelings", "facts", "opinions"], answer: 1, explanation: "Objectivity = fact-based, impartial." },
      { q: "___ selected for the award was unexpected.", options: ["Be", "Being", "Been"], answer: 1, explanation: "Passive gerund: Being selected." },
      { q: "'Abandoned' means ___.", options: ["built", "deserted", "decorated"], answer: 1, explanation: "Abandoned = left empty." }
    ]
  },

  { day: 4, week: 1, title: "Hedging and Boosting", objective: "Calibrate claim strength using hedges and boosters", grammarFocus: "Hedging vs Boosting: calibrating certainty",
    reading: { text: "Academic writing requires careful calibration of claim strength. Hedging weakens claims to show caution; boosting strengthens claims when evidence is strong.\n\nHedging (cautious):\n• The data suggests that there may be a correlation.\n• It would appear that this tendency is increasing.\n• One possible explanation is that external factors played a role.\n• To some extent, the results support the hypothesis.\n\nBoosting (confident):\n• The evidence clearly demonstrates a causal link.\n• It is undeniable that climate change poses an existential threat.\n• The findings conclusively prove the effectiveness of the treatment.\n• There can be no doubt that urgent action is required.\n\nCalibration in practice:\nToo hedged: 'It might possibly be somewhat suggested that there could perhaps be a link.'\nToo boosted: 'This absolutely proves beyond any doubt that X causes Y.'\nBalanced: 'The evidence strongly suggests a significant correlation between X and Y.'\n\nThe key is matching your language to the strength of your evidence.", topic: "Academic Precision" },
    comprehension: [
      { q: "Hedging ___ claims.", type: "mc", options: ["Strengthens", "Weakens/softens", "Removes", "Ignores"], answer: 1, explanation: "'Hedging weakens claims to show caution.'" },
      { q: "Boosting ___ claims.", type: "mc", options: ["Weakens", "Removes", "Strengthens", "Questions"], answer: 2, explanation: "'Boosting strengthens claims.'" },
      { q: "Over-hedging is good academic practice. True or False?", type: "tf", answer: "false", explanation: "The 'too hedged' example is criticized — balance is needed." },
      { q: "'Undeniable' is a ___ word.", type: "mc", options: ["Hedging", "Boosting", "Neutral", "Negative"], answer: 1, explanation: "'Undeniable' strengthens the claim → boosting." },
      { q: "Language should match the ___ of evidence.", type: "mc", options: ["Length", "Strength", "Source", "Age"], answer: 1, explanation: "'Matching your language to the strength of your evidence.'" },
      { q: "'Would appear' is an example of ___.", type: "mc", options: ["Boosting", "Hedging", "Neutral reporting", "Active voice"], answer: 1, explanation: "'Would appear' = cautious/hedged." }
    ],
    grammar: { explanation: "Hedging Devices (by type):\n\nModal verbs: may, might, could, would\nLexical verbs: suggest, indicate, appear, seem, tend\nAdverbs: perhaps, possibly, arguably, seemingly, apparently\nAdjectives: possible, probable, likely, potential, tentative\nPhrases: to some extent, in some cases, it would appear that\n\nBoosting Devices:\nAdverbs: clearly, undoubtedly, conclusively, undeniably, certainly\nAdjectives: definitive, compelling, irrefutable, overwhelming\nVerbs: demonstrate, prove, establish, confirm\nPhrases: there can be no doubt, it is evident that, beyond question\n\nStrength scale (weakest → strongest):\ncould → might → may → is likely to → will → must\npossibly → probably → almost certainly → certainly → undeniably", exercises: [
        { q: "The data ___ a possible link. (hedged)", options: ["proves", "suggests", "confirms"], answer: 1, explanation: "Hedged: suggests (cautious)." },
        { q: "The evidence ___ demonstrates the effect. (boosted)", options: ["possibly", "clearly", "maybe"], answer: 1, explanation: "Boosted: clearly (confident)." },
        { q: "It ___ appear that the trend is changing. (hedged)", options: ["does", "would", "must"], answer: 1, explanation: "Hedged: would appear (cautious)." },
        { q: "The findings ___ prove the theory. (boosted)", options: ["might", "possibly", "conclusively"], answer: 2, explanation: "Boosted: conclusively (certain)." },
        { q: "There is a ___ correlation between X and Y. (hedged)", options: ["definite", "possible", "proven"], answer: 1, explanation: "Hedged: possible (tentative)." }
      ]
    },
    vocabulary: [
      { word: "calibration", meaning: "careful adjustment to ensure accuracy", synonym: "fine-tuning", example: "Careful calibration of claim strength." },
      { word: "correlation", meaning: "a relationship between two things", synonym: "connection", example: "There may be a correlation." },
      { word: "existential", meaning: "relating to existence; threatening survival", synonym: "survival-threatening", example: "An existential threat." },
      { word: "irrefutable", meaning: "impossible to deny or argue against", synonym: "undeniable", example: "Irrefutable evidence." },
      { word: "tentative", meaning: "uncertain; not definite", synonym: "provisional", example: "A tentative conclusion." }
    ],
    quiz: [
      { q: "'Suggests' is a ___ verb.", options: ["boosting", "hedging", "neutral"], answer: 1, explanation: "Suggests = cautious, hedged." },
      { q: "'Irrefutable' means impossible to ___.", options: ["find", "deny", "see"], answer: 1, explanation: "Irrefutable = undeniable." },
      { q: "The results ___ confirm the hypothesis. (strong)", options: ["might", "conclusively", "possibly"], answer: 1, explanation: "Boosted: conclusively." },
      { q: "'Tentative' means ___.", options: ["certain", "uncertain", "final"], answer: 1, explanation: "Tentative = provisional, not definite." }
    ]
  },

  { day: 5, week: 1, title: "Ellipsis and Substitution", objective: "Use ellipsis and substitution for cohesion and conciseness", grammarFocus: "Ellipsis (omission) and Substitution (so, do, one, not)",
    reading: { text: "Ellipsis (leaving words out) and substitution (replacing words) are sophisticated cohesion devices that advanced speakers use naturally.\n\nEllipsis — omitting words that are understood:\n• 'Would you like to come?' 'Yes, I'd love to [come].' (verb omitted)\n• She could have warned us, but she didn't [warn us]. (VP omitted)\n• 'Who broke the vase?' 'Not me [I didn't break it].' (clause omitted)\n• Some students passed; others didn't [pass]. (verb omitted)\n\nSubstitution — replacing words to avoid repetition:\n• 'Do you think it will rain?' 'I think so.' (so = that it will rain)\n• 'Is she coming?' 'I hope not.' (not = that she isn't coming)\n• 'I need a pen.' 'Here, use this one.' (one = pen)\n• 'She sings well.' 'Yes, she does.' (does = sings well)\n\nThese devices are fundamental to natural-sounding English. Without them, speech becomes repetitive and unnatural:\nUnnatural: 'I wanted to go, but I couldn't go because I didn't have time to go.'\nNatural: 'I wanted to go, but couldn't because I didn't have time.'", topic: "Cohesion" },
    comprehension: [
      { q: "Ellipsis means ___ words.", type: "mc", options: ["Adding", "Omitting", "Changing", "Repeating"], answer: 1, explanation: "'Ellipsis = leaving words out.'" },
      { q: "Substitution means ___ words.", type: "mc", options: ["Omitting", "Adding", "Replacing", "Ignoring"], answer: 2, explanation: "'Substitution = replacing words.'" },
      { q: "These devices make speech more repetitive. True or False?", type: "tf", answer: "false", explanation: "They prevent repetition — make speech more natural." },
      { q: "'I think so' substitutes 'so' for ___.", type: "mc", options: ["Nothing", "A full clause", "A noun", "An adjective"], answer: 1, explanation: "'So' replaces a full that-clause." },
      { q: "'This one' substitutes 'one' for ___.", type: "mc", options: ["A verb", "An adjective", "A noun", "A sentence"], answer: 2, explanation: "'One' replaces a countable noun (pen)." },
      { q: "Without these devices, English sounds ___.", type: "mc", options: ["Natural", "Sophisticated", "Repetitive", "Academic"], answer: 2, explanation: "'Without them, speech becomes repetitive and unnatural.'" }
    ],
    grammar: { explanation: "Ellipsis Patterns:\n\nAfter auxiliary verbs:\n• She can speak French and he can [speak French] too.\n• 'Will you help?' 'I will [help].'\n• I haven't finished, but she has [finished].\n\nAfter 'to':\n• 'Are you going to apply?' 'I'd like to [apply].'\n• She didn't want to leave, but she had to [leave].\n\nSubstitution Patterns:\n\n'so' = positive that-clause:\n• 'Will it rain?' 'I think so / I hope so / I believe so.'\n\n'not' = negative that-clause:\n• 'Is she leaving?' 'I hope not / I think not.'\n\n'one/ones' = noun:\n• 'Which dress?' 'The blue one.'\n\n'do/does/did' = verb phrase:\n• She works harder than he does.", exercises: [
        { q: "'Will you come?' 'I'd like ___.'", options: ["to", "so", "not"], answer: 0, explanation: "Ellipsis after 'to': I'd like to [come]." },
        { q: "'Is it going to rain?' 'I think ___.'", options: ["to", "so", "not"], answer: 1, explanation: "Substitution: so = that it will rain." },
        { q: "'Which book?' 'The red ___.'", options: ["so", "one", "to"], answer: 1, explanation: "Substitution: one = book." },
        { q: "'She studies more than he ___.'", options: ["so", "does", "one"], answer: 1, explanation: "Substitution: does = studies." },
        { q: "'Is she leaving?' 'I hope ___.'", options: ["so", "not", "to"], answer: 1, explanation: "Negative substitution: not = that she isn't." }
      ]
    },
    vocabulary: [
      { word: "ellipsis", meaning: "the omission of words that are understood from context", synonym: "omission", example: "Ellipsis avoids repetition." },
      { word: "substitution", meaning: "replacing a word or phrase with a simpler one", synonym: "replacement", example: "Substitution using 'so' and 'one.'" },
      { word: "cohesion", meaning: "the quality of forming a connected, logical whole", synonym: "unity", example: "These are cohesion devices." },
      { word: "omitting", meaning: "leaving out; not including", synonym: "excluding", example: "Omitting words that are understood." },
      { word: "repetitive", meaning: "containing unnecessary repetition", synonym: "redundant", example: "Speech becomes repetitive without ellipsis." }
    ],
    quiz: [
      { q: "'She can swim and I can ___.' (too)", options: ["so", "to", "[swim] — ellipsis"], answer: 2, explanation: "Ellipsis: 'swim' is omitted." },
      { q: "'Cohesion' means forming a ___ whole.", options: ["broken", "connected", "separate"], answer: 1, explanation: "Cohesion = logical connection." },
      { q: "'Will it work?' 'I believe ___.'", options: ["so", "not", "one"], answer: 0, explanation: "Positive substitution: so." },
      { q: "'Ellipsis' means ___.", options: ["adding words", "omitting words", "changing words"], answer: 1, explanation: "Ellipsis = omission." }
    ]
  },

  { day: 6, week: 1, title: "Advanced Inversion Patterns", objective: "Master inverted structures beyond basic 'never have I'", grammarFocus: "So...that, Such...that, No sooner...than, Only by/after/when",
    reading: { text: "Beyond the basic inversions (Never, Rarely, Not only), C1 learners must master more complex patterns.\n\nSo + adjective/adverb + auxiliary + subject:\n• So severe was the damage that the building was condemned.\n• So rapidly did the virus spread that borders were closed.\n\nSuch + be + noun + that:\n• Such was the impact of the speech that the audience gave a standing ovation.\n• Such is the complexity of the issue that no simple solution exists.\n\nNo sooner...than / Hardly...when (immediate sequence):\n• No sooner had they arrived than the storm began.\n• Hardly had the meeting started when objections were raised.\n\nOnly + prepositional phrase / adverb + inversion:\n• Only after careful analysis did the pattern emerge.\n• Only by working together can we solve this problem.\n• Only then did I realize the significance of the discovery.\n\nNot until + inversion in main clause:\n• Not until the results were published did the controversy begin.\n\nThese patterns add rhetorical weight and are hallmarks of sophisticated academic and literary English.", topic: "Advanced Syntax" },
    comprehension: [
      { q: "'So severe was the damage' uses inversion after ___.", type: "mc", options: ["Never", "So + adjective", "Not only", "Hardly"], answer: 1, explanation: "So + adjective + was + subject (inverted)." },
      { q: "'Such was the impact' inverts after ___.", type: "mc", options: ["Such + be + noun", "Only", "No sooner", "Not until"], answer: 0, explanation: "Such + was + subject." },
      { q: "'No sooner...than' describes events happening simultaneously. True or False?", type: "tf", answer: "false", explanation: "'No sooner...than' = one event immediately followed by another (sequence)." },
      { q: "'Only after analysis did the pattern emerge' — inversion is in the ___.", type: "mc", options: ["First clause", "Second clause/main clause", "Both clauses", "Neither"], answer: 1, explanation: "Only + phrase → inversion in the MAIN clause." },
      { q: "These patterns are hallmarks of ___ English.", type: "mc", options: ["Basic", "Casual", "Sophisticated", "Children's"], answer: 2, explanation: "'Hallmarks of sophisticated academic and literary English.'" },
      { q: "'Not until the results were published' — where is the inversion?", type: "mc", options: ["In the 'not until' clause", "In the main clause that follows", "Nowhere", "In both clauses"], answer: 1, explanation: "Not until + clause → inversion in the MAIN clause." }
    ],
    grammar: { explanation: "Advanced Inversion Patterns:\n\nSo + adj/adv + auxiliary + subject + that:\n• So great was the demand that supply ran out.\n• So quickly did she react that the accident was avoided.\n\nSuch + be + noun + that:\n• Such was the confusion that nobody knew what to do.\n• Such is her talent that she was offered a scholarship.\n\nNo sooner + had + subject + PP + than:\n• No sooner had I sat down than the phone rang.\n\nHardly/Scarcely + had + subject + PP + when/before:\n• Hardly had we begun when the rain started.\n\nOnly + phrase/clause + auxiliary + subject:\n• Only after the meeting did I understand the problem.\n• Only by cooperating can nations achieve peace.\n• Only when the evidence was presented did the truth emerge.\n\nNot until + clause + auxiliary + subject:\n• Not until midnight did the noise stop.", exercises: [
        { q: "So complex ___ the problem that experts were baffled.", options: ["is", "was", "has"], answer: 1, explanation: "So + adj + was + subject." },
        { q: "No sooner ___ she arrived than the meeting began.", options: ["has", "had", "did"], answer: 1, explanation: "No sooner + had + subject + PP." },
        { q: "Only after the test ___ I realize my mistake.", options: ["have", "had", "did"], answer: 2, explanation: "Only after + did + subject + base verb." },
        { q: "Such ___ the chaos that the event was cancelled.", options: ["is", "was", "has"], answer: 1, explanation: "Such + was + the chaos." },
        { q: "Not until Friday ___ the results be released.", options: ["will", "do", "are"], answer: 0, explanation: "Not until + future: will + subject + verb." }
      ]
    },
    vocabulary: [
      { word: "condemned", meaning: "declared unfit for use; officially disapproved", synonym: "declared unsafe", example: "The building was condemned." },
      { word: "rhetorical", meaning: "relating to effective or persuasive communication", synonym: "persuasive", example: "Add rhetorical weight." },
      { word: "controversy", meaning: "prolonged public disagreement", synonym: "debate", example: "The controversy began." },
      { word: "baffled", meaning: "completely confused or puzzled", synonym: "perplexed", example: "Experts were baffled." },
      { word: "significance", meaning: "the quality of being important or meaningful", synonym: "importance", example: "The significance of the discovery." }
    ],
    quiz: [
      { q: "So fast ___ the car that it broke the record.", options: ["is", "was", "did"], answer: 1, explanation: "So + adj + was." },
      { q: "'Baffled' means completely ___.", options: ["pleased", "confused", "bored"], answer: 1, explanation: "Baffled = perplexed." },
      { q: "Hardly ___ I arrived when it started raining.", options: ["have", "had", "did"], answer: 1, explanation: "Hardly + had + I." },
      { q: "'Significance' means ___.", options: ["size", "importance", "speed"], answer: 1, explanation: "Significance = importance." }
    ]
  },

  // DAY 7 — REVIEW
  { day: 7, week: 1, title: "Week 1 Review", objective: "Review advanced modality, nominalisation, complex passives, hedging/boosting, ellipsis, advanced inversion", grammarFocus: "Week 1 Comprehensive Review",
    reading: { text: "The first week of C1 has introduced the most sophisticated structures in the English language.\n\nAdvanced modality allows you to calibrate certainty: 'must have known' versus 'might have known' versus 'can't have known.' Complex nominalisation transforms your prose from conversational to academic: 'the government's failure to respond' carries more weight than 'the government failed to respond.'\n\nPassive constructions at this level include double passives, passive infinitives, and passive gerunds — tools for creating objective, impersonal prose. Hedging and boosting teach you to match language to evidence: 'suggests' when uncertain, 'demonstrates' when confident.\n\nEllipsis and substitution — often overlooked in formal study — are what make the difference between translated English and natural English. And advanced inversion patterns like 'So severe was the damage' and 'Only after analysis did the pattern emerge' add rhetorical power that distinguishes competent writers from truly advanced ones.\n\nThese are not merely grammar points. They are the building blocks of intellectual communication.", topic: "Review" },
    comprehension: [
      { q: "'Must have known' expresses ___ certainty than 'might have known.'", type: "mc", options: ["Less", "More", "Equal", "No"], answer: 1, explanation: "Must have = near certain; might have = possible." },
      { q: "Nominalisation transforms prose from ___ to academic.", type: "mc", options: ["Simple", "Conversational", "Poetic", "Technical"], answer: 1, explanation: "'From conversational to academic.'" },
      { q: "Ellipsis is only important in writing. True or False?", type: "tf", answer: "false", explanation: "It makes the difference between translated and natural English — in both speech and writing." },
      { q: "Advanced inversion adds ___ power.", type: "mc", options: ["No", "Rhetorical", "Musical", "Mathematical"], answer: 1, explanation: "'Add rhetorical power.'" },
      { q: "These structures are described as building blocks of ___.", type: "mc", options: ["Basic grammar", "Intellectual communication", "Casual speech", "Children's writing"], answer: 1, explanation: "'Building blocks of intellectual communication.'" },
      { q: "'Suggests' is used when you are ___.", type: "mc", options: ["Certain", "Uncertain", "Angry", "Confused"], answer: 1, explanation: "'Suggests when uncertain, demonstrates when confident.'" }
    ],
    grammar: { explanation: "Week 1 C1 Review:\n\n1. Advanced Modals: must/can't/might + have + PP; needn't have; might well; are to\n2. Complex Nominalisation: failure to act, reliance on, inability to, awareness of\n3. Complex Passives: It is believed that / is believed to have been / being + PP\n4. Hedging vs Boosting: suggests (hedge) vs demonstrates (boost)\n5. Ellipsis & Substitution: omission after auxiliaries; so/not/one/do\n6. Advanced Inversion: So...that, Such...that, No sooner...than, Only after/by", exercises: [
        { q: "She ___ have left — the door is open.", options: ["must", "can't", "needn't"], answer: 0, explanation: "Evidence (door open) → must have." },
        { q: "'Fail to act' → '___  to act.'", options: ["Failure", "Failing", "Failed"], answer: 0, explanation: "Nominalisation: failure." },
        { q: "The theory is believed to ___ ___ disproven.", options: ["have been", "be", "being"], answer: 0, explanation: "Past passive infinitive: to have been." },
        { q: "The data ___ a possible link. (hedged)", options: ["proves", "suggests", "confirms"], answer: 1, explanation: "Hedged: suggests." },
        { q: "'Will it rain?' 'I hope ___.'", options: ["so", "not", "one"], answer: 1, explanation: "Negative substitution: not." },
        { q: "So severe ___ the crisis that action was taken.", options: ["is", "was", "did"], answer: 1, explanation: "So + adj + was." }
      ]
    },
    vocabulary: [
      { word: "calibrate", meaning: "to adjust with precision", synonym: "fine-tune", example: "Calibrate certainty with modals." },
      { word: "overlooked", meaning: "not noticed or given enough attention", synonym: "missed", example: "Often overlooked in formal study." },
      { word: "distinguish", meaning: "to set apart; to recognize as different", synonym: "differentiate", example: "Distinguishes competent from advanced writers." },
      { word: "competent", meaning: "having sufficient skill; capable", synonym: "capable", example: "Competent writers." },
      { word: "intellectual", meaning: "relating to the ability to think and reason", synonym: "cognitive", example: "Intellectual communication." }
    ],
    quiz: [
      { q: "He ___ have seen it — he was abroad.", options: ["must", "can't", "might"], answer: 1, explanation: "Impossible (abroad) → can't have." },
      { q: "'Calibrate' means to ___ with precision.", options: ["destroy", "adjust", "ignore"], answer: 1, explanation: "Calibrate = fine-tune." },
      { q: "No sooner ___ we left than it rained.", options: ["have", "had", "did"], answer: 1, explanation: "No sooner + had." },
      { q: "'Competent' means ___.", options: ["incompetent", "capable", "ignorant"], answer: 1, explanation: "Competent = having sufficient skill." }
    ]
  },
  // ===================== WEEK 2: ACADEMIC SOPHISTICATION =====================
  { day: 8, week: 2, title: "Concessive and Contrastive Clauses", objective: "Master while, whereas, much as, however + adjective", grammarFocus: "Advanced Concession: much as, while, whereas, however + adj/adv",
    reading: { text: "Beyond 'although' and 'despite,' C1 writers employ more nuanced concessive structures.\n\nMuch as + clause (= although very much):\n• Much as I admire her work, I disagree with her conclusion.\n• Much as they tried, they couldn't solve the problem.\n\nWhile / Whereas (contrast between two things):\n• While urban areas are growing, rural populations are declining.\n• Whereas classical economics assumes rational actors, behavioral economics acknowledges cognitive biases.\n\nHowever + adjective/adverb:\n• However difficult the task may seem, it is not impossible.\n• However carefully the experiment was designed, errors occurred.\n\nAs + adjective + as + subject + be (formal concession):\n• Talented as she is, she lacks experience.\n• Persuasive as his arguments were, they failed to convince the jury.\n\nThese structures demonstrate the analytical sophistication examiners look for at C1 and above.", topic: "Advanced Linking" },
    comprehension: [
      { q: "'Much as I admire her' means ___.", type: "mc", options: ["I don't admire her", "Although I greatly admire her", "Because I admire her", "If I admire her"], answer: 1, explanation: "'Much as' = although very much." },
      { q: "'Whereas' shows ___ between two things.", type: "mc", options: ["Similarity", "Contrast", "Cause", "Time"], answer: 1, explanation: "Whereas = in contrast." },
      { q: "'However difficult' means 'no matter how difficult.' True or False?", type: "tf", answer: "true", explanation: "However + adj = no matter how + adj." },
      { q: "'Talented as she is' is ___.", type: "mc", options: ["Informal", "A formal concession", "A question", "Past tense"], answer: 1, explanation: "Formal concessive: adjective + as + subject + be." },
      { q: "'Whereas' is used for comparing ___ things.", type: "mc", options: ["Identical", "Different/contrasting", "Similar", "Equal"], answer: 1, explanation: "Whereas introduces a contrast." },
      { q: "These structures show ___.", type: "mc", options: ["Basic grammar", "Analytical sophistication", "Informality", "Simplicity"], answer: 1, explanation: "'Analytical sophistication examiners look for.'" }
    ],
    grammar: { explanation: "Advanced Concessive Patterns:\n\nMuch as + clause:\n• Much as I appreciate the offer, I must decline.\n\nHowever + adj/adv + clause:\n• However hard you try, you can't please everyone.\n• However eloquently he spoke, nobody listened.\n\nAdj + as + subject + verb (formal):\n• Complex as the issue is, solutions exist.\n• Hard as it may be, we must persevere.\n\nWhile = softer contrast:\n• While I agree in principle, I have reservations.\n\nWhereas = stronger factual contrast:\n• Country A invested in education, whereas Country B did not.", exercises: [
        { q: "___ as I respect his opinion, I cannot agree.", options: ["Much", "However", "Despite"], answer: 0, explanation: "Much as = although I greatly..." },
        { q: "___ difficult the exam was, most students passed.", options: ["Much", "However", "Despite"], answer: 1, explanation: "However + adj: However difficult." },
        { q: "___ urban areas grew, rural areas shrank.", options: ["Although", "Whereas", "Despite"], answer: 1, explanation: "Factual contrast → Whereas." },
        { q: "Brilliant ___ she is, she still makes mistakes.", options: ["as", "much", "however"], answer: 0, explanation: "Formal: Adjective + as + subject + be." },
        { q: "___ I understand your frustration, we must follow the rules.", options: ["While", "Whereas", "However"], answer: 0, explanation: "Soft contrast/concession → While." }
      ]
    },
    vocabulary: [
      { word: "cognitive biases", meaning: "systematic errors in thinking that affect decisions", synonym: "mental shortcuts/errors", example: "Behavioral economics acknowledges cognitive biases." },
      { word: "persuasive", meaning: "good at convincing people", synonym: "compelling", example: "Persuasive as his arguments were." },
      { word: "persevere", meaning: "to continue despite difficulty", synonym: "persist", example: "We must persevere." },
      { word: "reservations", meaning: "doubts or uncertainties about something", synonym: "misgivings", example: "I have reservations about the plan." },
      { word: "eloquently", meaning: "in a fluent and persuasive manner", synonym: "articulately", example: "However eloquently he spoke." }
    ],
    quiz: [
      { q: "___ as I value your input, the decision is final.", options: ["Much", "However", "While"], answer: 0, explanation: "Much as = although I greatly value." },
      { q: "'Persevere' means to continue despite ___.", options: ["success", "difficulty", "boredom"], answer: 1, explanation: "Persevere = keep going through hardship." },
      { q: "___ hard he tried, he couldn't succeed.", options: ["Much", "However", "Despite"], answer: 1, explanation: "However + adj/adv." },
      { q: "'Eloquently' means speaking ___.", options: ["quietly", "persuasively and fluently", "slowly"], answer: 1, explanation: "Eloquently = articulately." }
    ]
  },

  { day: 9, week: 2, title: "Academic Collocations at C1", objective: "Use high-level word partnerships for academic precision", grammarFocus: "C1 Academic Collocations",
    reading: { text: "At C1 level, precision in word choice distinguishes competent English from truly advanced English. Academic collocations — fixed word partnerships — are central to this.\n\nVerb + noun collocations:\n• yield results / bear fruit / shed light on\n• exert influence / wield power / exercise caution\n• undermine credibility / bolster support / foster innovation\n\nAdjective + noun:\n• seminal work / pivotal role / vested interest\n• undue influence / inherent flaw / stark contrast\n• far-reaching implications / deep-seated prejudice\n\nAdverb + verb/adjective:\n• categorically deny / vehemently oppose / widely acknowledged\n• fundamentally flawed / intrinsically linked / disproportionately affected\n\nNoun + noun:\n• paradigm shift / peer review / case study / body of evidence\n\nUsing these collocations correctly signals that you have moved beyond translation and into genuine English fluency.", topic: "Academic Vocabulary" },
    comprehension: [
      { q: "'Shed light on' means ___.", type: "mc", options: ["To darken", "To clarify or reveal", "To ignore", "To complicate"], answer: 1, explanation: "Shed light on = make clearer, reveal." },
      { q: "'Seminal work' describes ___.", type: "mc", options: ["Basic writing", "Groundbreaking influential work", "Average research", "Old-fashioned writing"], answer: 1, explanation: "Seminal = highly influential, pioneering." },
      { q: "'Categorically deny' is a weak denial. True or False?", type: "tf", answer: "false", explanation: "Categorically = completely and absolutely → very strong denial." },
      { q: "'Inherent flaw' means a flaw that is ___.", type: "mc", options: ["External", "Built-in/natural", "Temporary", "Minor"], answer: 1, explanation: "Inherent = existing as a natural part of something." },
      { q: "'Paradigm shift' means ___.", type: "mc", options: ["A small change", "A fundamental change in approach", "No change", "A temporary change"], answer: 1, explanation: "Paradigm shift = fundamental change in thinking." },
      { q: "Correct collocations signal ___.", type: "mc", options: ["Translation", "Genuine fluency", "Memorisation", "Basic skills"], answer: 1, explanation: "'Moved beyond translation into genuine fluency.'" }
    ],
    grammar: { explanation: "C1 Collocation Sets:\n\nResearch:\nyield results, shed light on, lend support to, give rise to\nundertake research, submit findings, peer-reviewed journal\n\nArgument:\nput forward an argument, substantiate a claim, refute a theory\ncorroborate evidence, draw parallels, make a case for\n\nImpact:\nhave far-reaching implications, exert a profound influence\nplay a pivotal role, pose a significant threat\n\nProblems:\naddress concerns, tackle issues, stem from, give rise to\nan inherent flaw, a fundamental problem, a vested interest\n\nEvaluation:\na compelling case, a rigorous analysis, a nuanced argument\na robust methodology, a tentative conclusion", exercises: [
        { q: "The study ___ light on the problem.", options: ["threw", "shed", "gave"], answer: 1, explanation: "Shed light on (collocation)." },
        { q: "She played a ___ role in the project.", options: ["big", "pivotal", "nice"], answer: 1, explanation: "Pivotal role (C1 collocation)." },
        { q: "He ___ denied the allegations.", options: ["very", "categorically", "quite"], answer: 1, explanation: "Categorically denied (absolute denial)." },
        { q: "This has far-reaching ___.", options: ["results", "implications", "ideas"], answer: 1, explanation: "Far-reaching implications (collocation)." },
        { q: "The two phenomena are intrinsically ___.", options: ["separated", "linked", "different"], answer: 1, explanation: "Intrinsically linked (collocation)." }
      ]
    },
    vocabulary: [
      { word: "seminal", meaning: "strongly influencing later developments; groundbreaking", synonym: "pioneering", example: "A seminal work in the field." },
      { word: "pivotal", meaning: "of crucial importance; central", synonym: "key/central", example: "Played a pivotal role." },
      { word: "vested interest", meaning: "a personal stake in something that may bias judgement", synonym: "personal stake", example: "They have a vested interest in the outcome." },
      { word: "corroborate", meaning: "to confirm or support with evidence", synonym: "verify", example: "The evidence corroborates the theory." },
      { word: "disproportionately", meaning: "to an extent that is too large or small relative to something", synonym: "unevenly", example: "Disproportionately affected communities." }
    ],
    quiz: [
      { q: "The research ___ light on the issue.", options: ["threw", "shed", "put"], answer: 1, explanation: "Shed light on." },
      { q: "'Pivotal' means ___.", options: ["minor", "crucial", "temporary"], answer: 1, explanation: "Pivotal = of central importance." },
      { q: "The results ___ the hypothesis.", options: ["corroborate", "deny", "ignore"], answer: 0, explanation: "Corroborate = support with evidence." },
      { q: "'Seminal' means ___.", options: ["ordinary", "groundbreaking", "final"], answer: 1, explanation: "Seminal = highly influential." }
    ]
  },

  { day: 10, week: 2, title: "Complex Conditional Forms", objective: "Master mixed, inverted, and implied conditionals", grammarFocus: "Inverted Conditionals + Implied Conditionals + Were to",
    reading: { text: "At C1, conditional structures become more varied and sophisticated.\n\nInverted conditionals (no 'if'):\n• Had the government acted sooner, fewer lives would have been lost.\n  (= If the government had acted sooner...)\n• Were she to resign, chaos would ensue.\n  (= If she were to resign...)\n• Should you require assistance, please contact reception.\n  (= If you should require...)\n\nImplied conditionals (condition is implied, not stated):\n• Without proper funding, the project will fail.\n  (= If there is no proper funding...)\n• But for the quick response, the fire would have spread.\n  (= If it had not been for the quick response...)\n• Otherwise, the situation would deteriorate.\n  (= If we don't act, the situation would...)\n\nWere + to (formal/hypothetical):\n• Were the president to announce new policies, markets would react.\n• Were it not for her intervention, the deal would have collapsed.\n\nThese forms appear frequently in formal reports, legal documents, and academic papers.", topic: "Advanced Conditionals" },
    comprehension: [
      { q: "'Had the government acted sooner' is an ___ conditional.", type: "mc", options: ["Basic", "Inverted", "Implied", "First"], answer: 1, explanation: "No 'if' — inverted word order → inverted conditional." },
      { q: "'Without funding, the project will fail' is an ___ conditional.", type: "mc", options: ["Inverted", "Implied", "First", "Zero"], answer: 1, explanation: "The condition is implied by 'without.'" },
      { q: "'Should you require assistance' is casual. True or False?", type: "tf", answer: "false", explanation: "Should + subject = very formal inverted conditional." },
      { q: "'But for the quick response' means ___.", type: "mc", options: ["Because of", "If it had not been for", "In addition to", "Together with"], answer: 1, explanation: "'But for' = if it hadn't been for." },
      { q: "'Were she to resign' uses ___.", type: "mc", options: ["Past simple", "Were + to (formal)", "Present simple", "Future tense"], answer: 1, explanation: "Were + to = formal hypothetical." },
      { q: "These forms appear in ___ contexts.", type: "mc", options: ["Casual", "Formal", "Children's", "Slang"], answer: 1, explanation: "Formal reports, legal documents, academic papers." }
    ],
    grammar: { explanation: "Complex Conditional Patterns:\n\nInverted 3rd conditional: Had + subject + PP\n• Had I known, I would have acted differently.\n\nInverted 2nd conditional: Were + subject + to + base\n• Were the economy to collapse, millions would suffer.\n\nInverted 1st conditional: Should + subject + base\n• Should you have any questions, don't hesitate to ask.\n\nImplied conditionals:\n• Without: Without evidence, the case will fail. (= If there is no...)\n• But for: But for her help, I would have failed. (= If not for...)\n• Otherwise: Study hard. Otherwise, you'll fail. (= If you don't...)\n\nWere it not for (= If it weren't for):\n• Were it not for technology, research would be slower.", exercises: [
        { q: "___ I known earlier, I would have helped.", options: ["If", "Had", "Would"], answer: 1, explanation: "Inverted 3rd: Had I known." },
        { q: "___ you need assistance, contact us.", options: ["If", "Should", "Would"], answer: 1, explanation: "Formal inverted 1st: Should you need." },
        { q: "___ funding, the research would stop.", options: ["With", "Without", "Despite"], answer: 1, explanation: "Implied: Without = If there were no." },
        { q: "___ she to accept the offer, things would change.", options: ["If", "Were", "Should"], answer: 1, explanation: "Formal: Were she to accept." },
        { q: "But ___ his warning, we would have been lost.", options: ["with", "for", "from"], answer: 1, explanation: "But for = If it hadn't been for." }
      ]
    },
    vocabulary: [
      { word: "ensue", meaning: "to happen as a result", synonym: "follow/result", example: "Chaos would ensue." },
      { word: "deteriorate", meaning: "to become progressively worse", synonym: "worsen", example: "The situation would deteriorate." },
      { word: "intervention", meaning: "the act of becoming involved to change an outcome", synonym: "involvement", example: "But for her intervention." },
      { word: "collapse", meaning: "to fall apart or fail completely", synonym: "fail/crumble", example: "The deal would have collapsed." },
      { word: "hesitate", meaning: "to pause before doing something due to uncertainty", synonym: "pause", example: "Don't hesitate to ask." }
    ],
    quiz: [
      { q: "___ the bridge not been repaired, it would have collapsed.", options: ["If", "Had", "Were"], answer: 1, explanation: "Inverted 3rd: Had + not been." },
      { q: "'Ensue' means to ___.", options: ["stop", "follow as a result", "prevent"], answer: 1, explanation: "Ensue = happen as a consequence." },
      { q: "___ you wish to apply, submit your form by Friday.", options: ["If", "Should", "Would"], answer: 1, explanation: "Formal: Should you wish." },
      { q: "'Deteriorate' means to become ___.", options: ["better", "worse", "stable"], answer: 1, explanation: "Deteriorate = worsen." }
    ]
  },

  { day: 11, week: 2, title: "Formal Written Register", objective: "Write with consistently formal academic register", grammarFocus: "Sustained Formal Register in Extended Writing",
    reading: { text: "Sustaining formal register across an entire essay is a C1 skill. It requires consistent word choice, sentence structure, and tone.\n\nWord-level formality:\n• get → obtain/acquire    • help → facilitate/assist\n• start → commence/initiate    • end → conclude/terminate\n• show → demonstrate/illustrate    • big → significant/substantial\n• need → require/necessitate    • use → utilize/employ\n\nSentence-level formality:\nInformal: 'Kids these days spend too much time on their phones and it's messing up their grades.'\nFormal: 'Contemporary research suggests that excessive screen time among adolescents may have a detrimental impact on academic performance.'\n\nAvoid in academic writing:\n• Contractions (don't → do not)\n• First person where possible (I think → It could be argued)\n• Informal intensifiers (really, very, a lot → significantly, considerably)\n• Rhetorical questions in formal essays\n• Emotive language (terrible, amazing → inadequate, remarkable)", topic: "Academic Writing" },
    comprehension: [
      { q: "Sustaining formal register means being formal ___.", type: "mc", options: ["Sometimes", "Consistently throughout", "Only at the start", "Only in conclusions"], answer: 1, explanation: "'Sustaining' = maintaining consistently." },
      { q: "The formal equivalent of 'get' includes ___.", type: "mc", options: ["Grab", "Obtain", "Nab"], answer: 1, explanation: "Get → obtain/acquire." },
      { q: "Contractions are acceptable in academic writing. True or False?", type: "tf", answer: "false", explanation: "Avoid contractions: don't → do not." },
      { q: "'I think' should become ___.", type: "mc", options: ["I believe strongly", "It could be argued", "I really think", "I personally think"], answer: 1, explanation: "Impersonal: 'It could be argued that.'" },
      { q: "'A lot' should become ___.", type: "mc", options: ["Loads", "Tons", "Considerably/significantly", "Really much"], answer: 2, explanation: "Formal quantifiers: considerably, significantly." },
      { q: "'Messing up' in formal English becomes ___.", type: "mc", options: ["Ruining", "Having a detrimental impact on", "Breaking", "Wrecking"], answer: 1, explanation: "'Having a detrimental impact on' = formal for 'messing up.'" }
    ],
    grammar: { explanation: "Formal Register Checklist:\n\n✗ Contractions → ✓ Full forms (don't → do not)\n✗ First person → ✓ Impersonal (I think → It is argued)\n✗ Phrasal verbs → ✓ Latinate verbs (find out → ascertain)\n✗ Informal quantifiers → ✓ Formal (a lot → considerable)\n✗ Vague language → ✓ Precise (things → factors/elements)\n✗ Emotive language → ✓ Measured (terrible → inadequate)\n✗ Short sentences → ✓ Complex sentences with subordination\n\nFormal sentence starters:\n• It is widely acknowledged that...\n• There is growing evidence to suggest that...\n• A considerable body of research indicates...\n• The extent to which X affects Y remains a subject of debate.", exercises: [
        { q: "Formal for 'use': ___.", options: ["grab", "utilize", "take"], answer: 1, explanation: "Use → utilize (formal)." },
        { q: "Formal for 'need': ___.", options: ["want", "require", "gotta have"], answer: 1, explanation: "Need → require." },
        { q: "'I think' → 'It ___ be argued that...'", options: ["must", "could", "will"], answer: 1, explanation: "Impersonal hedged: It could be argued." },
        { q: "Formal for 'show': ___.", options: ["display", "demonstrate", "flash"], answer: 1, explanation: "Show → demonstrate." },
        { q: "Avoid ___ in formal writing.", options: ["full forms", "contractions", "long sentences"], answer: 1, explanation: "No contractions in academic writing." }
      ]
    },
    vocabulary: [
      { word: "facilitate", meaning: "to make something easier or possible (formal for 'help')", synonym: "enable", example: "Technology facilitates learning." },
      { word: "detrimental", meaning: "causing harm or damage (formal for 'bad')", synonym: "harmful", example: "A detrimental impact on health." },
      { word: "necessitate", meaning: "to make necessary; to require (formal for 'need')", synonym: "require", example: "The situation necessitates action." },
      { word: "adolescents", meaning: "young people between childhood and adulthood (formal for 'teenagers')", synonym: "teenagers/youth", example: "Screen time among adolescents." },
      { word: "inadequate", meaning: "not sufficient or not good enough (formal for 'not enough/bad')", synonym: "insufficient", example: "The response was inadequate." }
    ],
    quiz: [
      { q: "Formal for 'end': ___.", options: ["stop", "conclude", "quit"], answer: 1, explanation: "End → conclude." },
      { q: "'Detrimental' means ___.", options: ["helpful", "harmful", "neutral"], answer: 1, explanation: "Detrimental = causing damage." },
      { q: "Formal for 'big': ___.", options: ["huge", "significant", "massive"], answer: 1, explanation: "Big → significant/substantial." },
      { q: "'Necessitate' means to ___.", options: ["prevent", "require", "avoid"], answer: 1, explanation: "Necessitate = make necessary." }
    ]
  },

  { day: 12, week: 2, title: "Reduced Adverbial Clauses", objective: "Use reduced forms for conciseness: having done, when asked, if necessary", grammarFocus: "Reduced Adverbials: -ing, -ed, and bare forms",
    reading: { text: "Reduced adverbial clauses condense full clauses into shorter, more elegant forms — a hallmark of C1 writing.\n\nTime clauses:\nFull: While she was walking home, she noticed a stray cat.\nReduced: While walking home, she noticed a stray cat.\n\nFull: After he had completed the research, he wrote the report.\nReduced: Having completed the research, he wrote the report.\n\nCondition clauses:\nFull: If it is necessary, we will extend the deadline.\nReduced: If necessary, we will extend the deadline.\n\nFull: When he was asked about the incident, he refused to comment.\nReduced: When asked about the incident, he refused to comment.\n\nReason clauses:\nFull: Because she was unable to attend, she sent her apologies.\nReduced: Unable to attend, she sent her apologies.\n\nRule: The subject of both clauses must be the same.\n✗ Walking home, the cat appeared. (Who was walking — the cat?)\n✓ Walking home, she noticed a cat. (She was walking.)", topic: "Advanced Syntax" },
    comprehension: [
      { q: "Reduced clauses are ___ than full clauses.", type: "mc", options: ["Longer", "Shorter", "The same", "More informal"], answer: 1, explanation: "'Condense full clauses into shorter forms.'" },
      { q: "'Having completed the research' reduces a ___ clause.", type: "mc", options: ["Condition", "Time (after)", "Reason", "Place"], answer: 1, explanation: "Reduces 'After he had completed' → Having completed." },
      { q: "'If necessary' is a reduced condition clause. True or False?", type: "tf", answer: "true", explanation: "'If necessary' = reduced from 'If it is necessary.'" },
      { q: "What must be the same in both clauses?", type: "mc", options: ["The verb", "The tense", "The subject", "The object"], answer: 2, explanation: "'The subject of both clauses must be the same.'" },
      { q: "'When asked' reduces 'When he was ___.'", type: "mc", options: ["Asking", "Asked", "Asks", "To ask"], answer: 1, explanation: "'When asked' = When he was asked." },
      { q: "'Unable to attend, she...' reduces a ___ clause.", type: "mc", options: ["Time", "Condition", "Reason", "Place"], answer: 2, explanation: "Because she was unable → Unable to attend (reason)." }
    ],
    grammar: { explanation: "Reduced Adverbial Patterns:\n\nTime (while/when + -ing):\n• While studying, I discovered an error.\n• When questioned, he admitted the truth.\n\nTime (after → Having + PP):\n• Having finished the work, she went home.\n• Having been warned, they proceeded with caution.\n\nCondition (if + adjective/PP):\n• If necessary / If possible / If applicable\n• When asked / When required / When given the chance\n\nReason (adjective/PP alone):\n• Unable to sleep, he read a book.\n• Frustrated by the delay, passengers complained.\n\nConcession (though/although + adjective):\n• Although exhausted, she completed the marathon.", exercises: [
        { q: "___ completed the analysis, we published the results.", options: ["Have", "Having", "Had"], answer: 1, explanation: "Reduced: Having + PP." },
        { q: "When ___ about the policy, she expressed concern.", options: ["asking", "asked", "ask"], answer: 1, explanation: "Passive: When asked." },
        { q: "___ necessary, additional funding will be provided.", options: ["If", "When", "Although"], answer: 0, explanation: "Reduced condition: If necessary." },
        { q: "___ to resolve the dispute, they sought mediation.", options: ["Unable", "Able", "Having"], answer: 0, explanation: "Reason: Unable (= Because they were unable)." },
        { q: "While ___ the data, she found an anomaly.", options: ["analyze", "analysing", "analyzed"], answer: 1, explanation: "Reduced time: While analysing." }
      ]
    },
    vocabulary: [
      { word: "condense", meaning: "to make shorter or more compact", synonym: "compress", example: "Condense full clauses." },
      { word: "elegant", meaning: "pleasingly refined and simple", synonym: "graceful", example: "More elegant forms." },
      { word: "mediation", meaning: "intervention to resolve a dispute", synonym: "arbitration", example: "They sought mediation." },
      { word: "anomaly", meaning: "something that deviates from the norm", synonym: "irregularity", example: "She found an anomaly." },
      { word: "proceeded", meaning: "continued with a course of action", synonym: "continued", example: "They proceeded with caution." }
    ],
    quiz: [
      { q: "___ reviewed the evidence, the committee made a decision.", options: ["Have", "Having", "Had"], answer: 1, explanation: "Having + PP (reduced time)." },
      { q: "'Anomaly' means ___.", options: ["normality", "irregularity", "pattern"], answer: 1, explanation: "Anomaly = something unusual." },
      { q: "If ___, we will postpone the event.", options: ["necessary", "necessitating", "necessitated"], answer: 0, explanation: "Reduced: If necessary." },
      { q: "'Mediation' helps to ___ disputes.", options: ["create", "resolve", "ignore"], answer: 1, explanation: "Mediation = resolving conflicts." }
    ]
  },

  { day: 13, week: 2, title: "Evaluative Language", objective: "Evaluate sources and arguments with precision", grammarFocus: "Evaluative adjectives + analytical phrases",
    reading: { text: "C1 writing requires the ability to evaluate — not just describe — ideas and evidence.\n\nEvaluating arguments:\n• convincing / compelling / persuasive / cogent (positive)\n• flawed / misleading / simplistic / reductive (negative)\n• nuanced / balanced / well-reasoned / thorough (positive quality)\n• one-sided / biased / anecdotal / unsubstantiated (negative quality)\n\nEvaluating evidence:\n• robust / rigorous / empirical / comprehensive (strong)\n• limited / insufficient / inconclusive / contradictory (weak)\n\nEvaluating significance:\n• groundbreaking / seminal / unprecedented / transformative\n• incremental / marginal / negligible / trivial\n\nUseful evaluative phrases:\n• This represents a significant contribution to the field.\n• The methodology is sound, though the sample size is limited.\n• While the argument is compelling, it overlooks key variables.\n• The evidence is insufficient to support such a bold claim.", topic: "Critical Evaluation" },
    comprehension: [
      { q: "'Cogent' is a ___ evaluation of an argument.", type: "mc", options: ["Negative", "Positive", "Neutral", "Irrelevant"], answer: 1, explanation: "Cogent = clear, logical, convincing → positive." },
      { q: "'Reductive' is a ___ evaluation.", type: "mc", options: ["Positive", "Negative", "Neutral", "Strong"], answer: 1, explanation: "Reductive = oversimplified → negative." },
      { q: "'Anecdotal' evidence is strong and reliable. True or False?", type: "tf", answer: "false", explanation: "Anecdotal = based on personal stories, not systematic data → weak." },
      { q: "'Unprecedented' means ___.", type: "mc", options: ["Common", "Never happened before", "Repeated", "Expected"], answer: 1, explanation: "Unprecedented = never before seen." },
      { q: "'Negligible' significance means ___.", type: "mc", options: ["Very important", "So small it's not worth considering", "Moderate", "Unknown"], answer: 1, explanation: "Negligible = too small to matter." },
      { q: "C1 writing requires the ability to ___ ideas.", type: "mc", options: ["Copy", "Describe only", "Evaluate", "Ignore"], answer: 2, explanation: "'Requires the ability to evaluate — not just describe.'" }
    ],
    grammar: { explanation: "Evaluative Sentence Patterns:\n\nPositive evaluation:\n• This represents a significant/groundbreaking contribution.\n• The analysis is thorough and well-reasoned.\n• The findings lend considerable support to the theory.\n\nNegative evaluation:\n• The argument is fundamentally flawed.\n• The evidence is insufficient/inconclusive.\n• The methodology fails to account for confounding variables.\n\nBalanced evaluation:\n• While the study makes a valuable contribution, it has limitations.\n• The argument is persuasive, albeit somewhat reductive.\n• Although the findings are promising, they require replication.\n\nSpecific critique:\n• The sample size undermines the generalisability of the findings.\n• The author conflates correlation with causation.", exercises: [
        { q: "The argument is ___ but overlooks key data. (positive+negative)", options: ["bad", "compelling", "wrong"], answer: 1, explanation: "Balanced: positive (compelling) + negative (overlooks)." },
        { q: "The evidence is ___ to draw firm conclusions.", options: ["sufficient", "insufficient", "perfect"], answer: 1, explanation: "Weakness: insufficient evidence." },
        { q: "This is a ___ contribution to the field.", options: ["negligible", "significant", "trivial"], answer: 1, explanation: "Positive evaluation: significant." },
        { q: "The methodology is fundamentally ___.", options: ["sound", "flawed", "perfect"], answer: 1, explanation: "Negative: fundamentally flawed." },
        { q: "The findings are promising, ___ preliminary.", options: ["and", "albeit", "because"], answer: 1, explanation: "Balanced: promising, albeit (= although) preliminary." }
      ]
    },
    vocabulary: [
      { word: "cogent", meaning: "clear, logical, and convincing", synonym: "compelling", example: "A cogent argument." },
      { word: "reductive", meaning: "oversimplifying complex issues", synonym: "simplistic", example: "A reductive analysis." },
      { word: "unsubstantiated", meaning: "not supported by evidence", synonym: "unfounded", example: "Unsubstantiated claims." },
      { word: "unprecedented", meaning: "never done or known before", synonym: "unparalleled", example: "An unprecedented achievement." },
      { word: "negligible", meaning: "so small as to be not worth considering", synonym: "insignificant", example: "A negligible difference." }
    ],
    quiz: [
      { q: "'Cogent' means ___.", options: ["confusing", "clear and convincing", "weak"], answer: 1, explanation: "Cogent = logical and persuasive." },
      { q: "'Unsubstantiated' means not supported by ___.", options: ["money", "evidence", "people"], answer: 1, explanation: "Unsubstantiated = without proof." },
      { q: "The results are ___, requiring further research.", options: ["conclusive", "inconclusive", "definitive"], answer: 1, explanation: "Inconclusive = not definitive." },
      { q: "'Negligible' means so small it's ___.", options: ["important", "not worth considering", "dangerous"], answer: 1, explanation: "Negligible = insignificant." }
    ]
  },

  // DAY 14 — REVIEW
  { day: 14, week: 2, title: "Week 2 Review", objective: "Review concessive clauses, collocations, complex conditionals, register, reduced adverbials, evaluative language", grammarFocus: "Week 2 Comprehensive Review",
    reading: { text: "Week 2 has significantly expanded your range of sophisticated structures.\n\nAdvanced concessive patterns — 'much as,' 'however + adjective,' and 'adjective + as' — enable you to acknowledge opposing views elegantly. C1 collocations like 'shed light on,' 'pivotal role,' and 'categorically deny' provide the precision that distinguishes advanced writing.\n\nComplex conditionals — inverted, implied, and 'were to' forms — add formality and variety to hypothetical reasoning. Sustained formal register requires consistent attention to word choice, from 'obtain' instead of 'get' to 'demonstrate' instead of 'show.'\n\nReduced adverbial clauses ('Having completed,' 'When asked,' 'If necessary') create conciseness, while evaluative language ('cogent,' 'flawed,' 'unprecedented') enables critical analysis.\n\nThese are not decorative additions to your English — they are the core tools of advanced intellectual discourse.", topic: "Review" },
    comprehension: [
      { q: "'Much as' enables you to ___.", type: "mc", options: ["Ignore opposition", "Acknowledge opposing views", "Agree with everything", "Avoid arguments"], answer: 1, explanation: "'Acknowledge opposing views elegantly.'" },
      { q: "C1 collocations provide ___.", type: "mc", options: ["Confusion", "Precision", "Simplicity", "Length"], answer: 1, explanation: "'Provide the precision that distinguishes advanced writing.'" },
      { q: "These structures are merely decorative. True or False?", type: "tf", answer: "false", explanation: "'Not decorative additions — core tools of intellectual discourse.'" },
      { q: "Reduced adverbials create ___.", type: "mc", options: ["Length", "Confusion", "Conciseness", "Informality"], answer: 2, explanation: "'Create conciseness.'" },
      { q: "Evaluative language enables ___.", type: "mc", options: ["Description", "Critical analysis", "Storytelling", "Translation"], answer: 1, explanation: "'Enables critical analysis.'" },
      { q: "Sustained formal register requires consistent attention to ___.", type: "mc", options: ["Length", "Word choice", "Speed", "Format"], answer: 1, explanation: "'Consistent attention to word choice.'" }
    ],
    grammar: { explanation: "Week 2 C1 Review:\n\n1. Advanced Concession: Much as, However + adj, Adj + as\n2. C1 Collocations: shed light on, pivotal role, categorically deny\n3. Complex Conditionals: Had I known, Were she to, Should you need, But for\n4. Formal Register: obtain, demonstrate, facilitate, considerable\n5. Reduced Adverbials: Having + PP, When asked, If necessary, Unable to\n6. Evaluative Language: cogent, flawed, unprecedented, negligible", exercises: [
        { q: "___ as I respect his view, I disagree.", options: ["Much", "However", "While"], answer: 0, explanation: "Much as = although I greatly." },
        { q: "The study ___ light on the issue.", options: ["threw", "shed", "gave"], answer: 1, explanation: "Shed light on." },
        { q: "___ I known, I would have acted.", options: ["If", "Had", "Were"], answer: 1, explanation: "Inverted 3rd conditional: Had I known." },
        { q: "Formal for 'help': ___.", options: ["facilitate", "give a hand", "pitch in"], answer: 0, explanation: "Formal: facilitate." },
        { q: "___ reviewed the data, she found errors.", options: ["Have", "Having", "Had"], answer: 1, explanation: "Reduced: Having reviewed." },
        { q: "The argument is fundamentally ___.", options: ["sound", "flawed", "excellent"], answer: 1, explanation: "Negative evaluation: flawed." }
      ]
    },
    vocabulary: [
      { word: "discourse", meaning: "formal discussion or debate; extended communication", synonym: "discussion", example: "Intellectual discourse." },
      { word: "decorative", meaning: "serving only to make things look nice; not functional", synonym: "ornamental", example: "Not merely decorative additions." },
      { word: "hypothetical", meaning: "imagined; based on possible situations", synonym: "theoretical", example: "Hypothetical reasoning." },
      { word: "sustained", meaning: "maintained continuously over time", synonym: "consistent", example: "Sustained formal register." },
      { word: "precision", meaning: "the quality of being exact and accurate", synonym: "exactness", example: "Collocations provide precision." }
    ],
    quiz: [
      { q: "___ hard he tried, he failed.", options: ["Much", "However", "Despite"], answer: 1, explanation: "However + adj/adv." },
      { q: "'Discourse' means formal ___.", options: ["silence", "discussion", "writing only"], answer: 1, explanation: "Discourse = extended communication." },
      { q: "___ you require help, contact us.", options: ["If", "Should", "Would"], answer: 1, explanation: "Formal: Should you require." },
      { q: "'Sustained' means maintained ___.", options: ["briefly", "continuously", "rarely"], answer: 1, explanation: "Sustained = consistent over time." }
    ]
  },
  // ===================== WEEK 3: SYNTHESIS & ARGUMENTATION =====================
  { day: 15, week: 3, title: "Synthesising Complex Arguments", objective: "Integrate multiple academic sources into a coherent argument", grammarFocus: "Source Synthesis: weaving multiple perspectives",
    reading: { text: "Synthesis at C1 means more than summarising sources — it means weaving them into a unified argument where your voice guides the reader.\n\nContrasting sources:\n• While Smith (2022) attributes the decline to economic factors, Chen (2023) argues that cultural shifts are primarily responsible. A more nuanced reading suggests that both factors are interconnected.\n\nBuilding on sources:\n• Johnson's (2021) framework provides a useful starting point. However, as Rivera (2023) demonstrates, it fails to account for digital disruption. Building on both perspectives, this essay proposes a revised model.\n\nChallenging sources:\n• Although the WHO report (2022) presents compelling data, its methodology has been questioned by several independent researchers, most notably Patel (2023), who identified significant sampling bias.\n\nKey principle: Your voice should be the loudest. Sources support YOUR argument — you do not merely report theirs.", topic: "Academic Writing" },
    comprehension: [
      { q: "C1 synthesis means ___ sources into a unified argument.", type: "mc", options: ["Copying", "Weaving/integrating", "Ignoring", "Listing"], answer: 1, explanation: "'Weaving them into a unified argument.'" },
      { q: "Whose voice should be loudest?", type: "mc", options: ["The sources", "The reader", "Your own", "The examiner"], answer: 2, explanation: "'Your voice should be the loudest.'" },
      { q: "Sources should replace your argument. True or False?", type: "tf", answer: "false", explanation: "'Sources support YOUR argument — you do not merely report theirs.'" },
      { q: "'Sampling bias' is a ___ concern.", type: "mc", options: ["Financial", "Methodological", "Personal", "Political"], answer: 1, explanation: "Sampling bias = flaw in research methodology." },
      { q: "'A more nuanced reading' means ___.", type: "mc", options: ["A simpler view", "A more subtle interpretation", "Ignoring details", "A faster reading"], answer: 1, explanation: "Nuanced = subtle, considering complexity." },
      { q: "The essay proposes a '___' model.", type: "mc", options: ["Old", "Rejected", "Revised", "Identical"], answer: 2, explanation: "'Building on both perspectives, proposes a revised model.'" }
    ],
    grammar: { explanation: "Synthesis Patterns:\n\nContrasting: While X argues..., Y contends... A synthesis of both views suggests...\n\nBuilding: X provides a foundation. However, Y extends this by... This essay builds on both to argue...\n\nChallenging: Although X presents compelling evidence, Y questions the methodology, noting...\n\nYour voice phrases:\n• This essay argues/contends/proposes that...\n• The present analysis suggests...\n• A more productive approach would be to...\n• Drawing on both X and Y, it becomes clear that...\n\nAttribution verbs (by strength):\nneutral: states, notes, observes, reports\ncautious: suggests, implies, indicates\nstrong: argues, contends, asserts, maintains\ncritical: claims, alleges, assumes", exercises: [
        { q: "While Smith argues X, Chen ___ Y.", options: ["agrees with", "contends", "ignores"], answer: 1, explanation: "Contrasting views: contends." },
        { q: "This essay ___ that both factors are linked.", options: ["reports", "argues", "copies"], answer: 1, explanation: "Your voice: argues." },
        { q: "Drawing ___ both perspectives, a pattern emerges.", options: ["from", "on", "to"], answer: 1, explanation: "Drawing on = using as a basis." },
        { q: "The methodology has been ___ by researchers.", options: ["praised", "questioned", "ignored"], answer: 1, explanation: "Critical: methodology questioned." },
        { q: "X provides a useful ___.", options: ["ending", "starting point", "replacement"], answer: 1, explanation: "Building: X as a starting point." }
      ]
    },
    vocabulary: [
      { word: "synthesis", meaning: "combining different ideas into a coherent whole", synonym: "integration", example: "Synthesis of multiple sources." },
      { word: "coherent", meaning: "logical and well-organized", synonym: "logical", example: "A coherent argument." },
      { word: "sampling bias", meaning: "error from a non-representative sample", synonym: "selection bias", example: "Identified significant sampling bias." },
      { word: "framework", meaning: "a structure for understanding or doing something", synonym: "model", example: "Johnson's framework." },
      { word: "disruption", meaning: "a fundamental change that alters established systems", synonym: "upheaval", example: "Digital disruption." }
    ],
    quiz: [
      { q: "Your ___ should guide the argument.", options: ["source's", "voice", "friend's"], answer: 1, explanation: "YOUR voice is loudest." },
      { q: "'Coherent' means ___.", options: ["confusing", "logical", "short"], answer: 1, explanation: "Coherent = well-organized." },
      { q: "While X argues..., Y ___...", options: ["agrees", "contends", "copies"], answer: 1, explanation: "Contrast: contends." },
      { q: "'Framework' means a ___ for understanding.", options: ["wall", "structure", "problem"], answer: 1, explanation: "Framework = model/structure." }
    ]
  },

  { day: 16, week: 3, title: "Crafting Thesis Statements", objective: "Write precise, arguable thesis statements", grammarFocus: "Thesis Statements: claim + reason + scope",
    reading: { text: "A thesis statement is the backbone of any academic essay. At C1, your thesis must be precise, arguable, and appropriately scoped.\n\nWeak thesis: 'Climate change is bad.'\nStrong thesis: 'While technological solutions to climate change are necessary, they are insufficient without fundamental changes to consumption patterns in developed nations.'\n\nComponents of a strong thesis:\n1. Claim: What you are arguing\n2. Reason/Because: Why you believe it\n3. Scope: What you will and won't cover\n\nThesis formulas:\n• Although [concession], [your claim] because [reason].\n• While [opposing view], this essay argues that [your position] due to [evidence].\n• [Topic] is best understood as [your interpretation] rather than [alternative].\n\nTest your thesis: Can someone disagree with it? If not, it's probably a fact, not an argument.", topic: "Essay Structure" },
    comprehension: [
      { q: "A thesis statement is the ___ of an essay.", type: "mc", options: ["Decoration", "Backbone", "Footnote", "Summary"], answer: 1, explanation: "'The backbone of any academic essay.'" },
      { q: "What must a strong thesis be?", type: "mc", options: ["Vague and broad", "Precise, arguable, scoped", "Short and simple", "Copied from sources"], answer: 1, explanation: "'Precise, arguable, and appropriately scoped.'" },
      { q: "'Climate change is bad' is a strong thesis. True or False?", type: "tf", answer: "false", explanation: "It's listed as the WEAK example — too vague." },
      { q: "How do you test a thesis?", type: "mc", options: ["Check the length", "Ask if someone can disagree", "Count the words", "Check spelling"], answer: 1, explanation: "'Can someone disagree with it?'" },
      { q: "If nobody can disagree, your thesis is a ___.", type: "mc", options: ["Strong argument", "Fact, not argument", "Question", "Conclusion"], answer: 1, explanation: "'It's probably a fact, not an argument.'" },
      { q: "A thesis should include claim, reason, and ___.", type: "mc", options: ["Length", "Scope", "Date", "Source"], answer: 1, explanation: "Three components: claim, reason, scope." }
    ],
    grammar: { explanation: "Thesis Statement Patterns:\n\nConcession + Claim:\n• Although X is important, Y is the more significant factor because...\n• While many argue X, this essay contends that Y, given that...\n\nClaim + Reason:\n• [Topic] has failed to achieve [goal] primarily due to [reason].\n• The most effective approach to [problem] is [solution] because...\n\nInterpretation:\n• [Topic] is best understood not as [common view] but as [your view].\n• Rather than viewing X as [A], this essay argues it should be seen as [B].\n\nScope indicators:\n• This essay focuses on... / will examine... / is limited to...\n• While [broader topic] is beyond the scope of this essay, [narrower focus]...", exercises: [
        { q: "Although X is valid, this essay ___ that Y is more important.", options: ["reports", "argues", "agrees"], answer: 1, explanation: "Thesis verb: argues." },
        { q: "Your thesis must be ___. (someone can disagree)", options: ["undeniable", "arguable", "obvious"], answer: 1, explanation: "Arguable = debatable." },
        { q: "The most effective approach is X ___ Y.", options: ["because", "and", "or"], answer: 0, explanation: "Thesis = claim + reason (because)." },
        { q: "This essay ___ on domestic policy.", options: ["focuses", "avoids", "ignores"], answer: 0, explanation: "Scope: focuses on." },
        { q: "Rather than viewing X as A, it should be seen ___ B.", options: ["and", "as", "for"], answer: 1, explanation: "Interpretation: seen as B." }
      ]
    },
    vocabulary: [
      { word: "arguable", meaning: "open to disagreement; debatable", synonym: "debatable", example: "A thesis must be arguable." },
      { word: "scope", meaning: "the range or extent of what is covered", synonym: "range", example: "Appropriately scoped thesis." },
      { word: "concession", meaning: "acknowledging a point from the other side", synonym: "admission", example: "Although [concession], [your claim]." },
      { word: "backbone", meaning: "the main support; central structure", synonym: "foundation", example: "The backbone of the essay." },
      { word: "consumption", meaning: "the using up of resources", synonym: "use", example: "Consumption patterns." }
    ],
    quiz: [
      { q: "A thesis must be ___.", options: ["undeniable", "arguable", "very long"], answer: 1, explanation: "Arguable = debatable." },
      { q: "'Scope' means the ___ of coverage.", options: ["quality", "range", "speed"], answer: 1, explanation: "Scope = extent." },
      { q: "This essay ___ that policy reform is necessary.", options: ["argues", "copies", "avoids"], answer: 0, explanation: "Thesis → argues." },
      { q: "'Backbone' means the main ___.", options: ["decoration", "support/structure", "problem"], answer: 1, explanation: "Backbone = central support." }
    ]
  },

  { day: 17, week: 3, title: "Critical Reading Strategies", objective: "Read academic texts analytically and identify rhetorical strategies", grammarFocus: "Identifying tone, purpose, audience, bias, and rhetorical devices",
    reading: { text: "Critical reading at C1 goes beyond comprehension — it means analysing HOW and WHY a text is written.\n\nQuestions to ask:\n• Purpose: Is the author informing, persuading, or entertaining?\n• Audience: Who is the intended reader?\n• Tone: Is the writing objective, emotive, sarcastic, or neutral?\n• Bias: Does the author have a vested interest?\n• Evidence: Is evidence empirical, anecdotal, or theoretical?\n\nRhetorical strategies to identify:\n• Appeal to authority: 'Leading scientists agree...'\n• Appeal to emotion: 'Imagine a world where children go hungry...'\n• Straw man: Misrepresenting an opposing view to defeat it easily.\n• False dichotomy: Presenting only two options when more exist.\n• Generalisations: 'Everyone knows that...'\n\nA critical reader doesn't just ask 'What does this say?' but 'Why does the author say it this way? What are they trying to make me think or feel?'", topic: "Critical Thinking" },
    comprehension: [
      { q: "Critical reading analyzes ___ a text is written.", type: "mc", options: ["When", "How and why", "Where", "By whom only"], answer: 1, explanation: "'Analysing HOW and WHY.'" },
      { q: "'Appeal to authority' uses ___ to persuade.", type: "mc", options: ["Emotions", "Expert opinions", "Statistics only", "Personal stories"], answer: 1, explanation: "Appeal to authority = citing experts." },
      { q: "A 'straw man' accurately represents the opposing view. True or False?", type: "tf", answer: "false", explanation: "Straw man = MISREPRESENTING an opposing view." },
      { q: "'False dichotomy' presents only ___ options.", type: "mc", options: ["One", "Two", "Five", "Many"], answer: 1, explanation: "'Presenting only two options when more exist.'" },
      { q: "A critical reader asks 'Why does the author say it ___?'", type: "mc", options: ["Quickly", "This way", "In English", "Loudly"], answer: 1, explanation: "'Why does the author say it this way?'" },
      { q: "Bias relates to whether the author has a ___.", type: "mc", options: ["Good vocabulary", "Vested interest", "Large audience", "Short text"], answer: 1, explanation: "'Does the author have a vested interest?'" }
    ],
    grammar: { explanation: "Critical Analysis Phrases:\n\nIdentifying purpose:\n• The author seeks to persuade/inform/challenge...\n• The text functions as a critique of...\n\nIdentifying bias:\n• The author's position may be influenced by...\n• There is a notable absence of opposing viewpoints.\n• The language employed suggests a bias towards...\n\nEvaluating rhetorical strategies:\n• The use of emotive language serves to...\n• By appealing to authority, the author attempts to...\n• This constitutes a false dichotomy, as...\n\nCritiquing evidence:\n• The evidence presented is largely anecdotal.\n• While the data is compelling, the methodology raises concerns.\n• The author conflates correlation with causation.", exercises: [
        { q: "The author ___ to persuade readers.", options: ["forgets", "seeks", "avoids"], answer: 1, explanation: "Purpose: seeks to persuade." },
        { q: "The language ___ a bias towards the government.", options: ["hides", "suggests", "removes"], answer: 1, explanation: "Detecting bias: language suggests." },
        { q: "The author ___ correlation with causation.", options: ["distinguishes", "conflates", "ignores"], answer: 1, explanation: "Error: conflates (confuses) correlation and causation." },
        { q: "This ___ a false dichotomy.", options: ["avoids", "constitutes", "solves"], answer: 1, explanation: "Critique: constitutes (= is) a false dichotomy." },
        { q: "The evidence is largely ___. (personal stories)", options: ["empirical", "anecdotal", "statistical"], answer: 1, explanation: "Anecdotal = based on personal accounts." }
      ]
    },
    vocabulary: [
      { word: "rhetorical", meaning: "relating to the art of persuasive communication", synonym: "persuasive", example: "Rhetorical strategies." },
      { word: "straw man", meaning: "a misrepresentation of someone's argument to make it easier to attack", synonym: "misrepresentation", example: "A straw man argument." },
      { word: "dichotomy", meaning: "a division into two contrasting things", synonym: "binary", example: "A false dichotomy." },
      { word: "conflate", meaning: "to wrongly combine two different things", synonym: "confuse", example: "Conflates correlation with causation." },
      { word: "sarcastic", meaning: "using irony to mock or convey contempt", synonym: "mocking", example: "Is the tone sarcastic?" }
    ],
    quiz: [
      { q: "'Conflate' means to wrongly ___.", options: ["separate", "combine", "ignore"], answer: 1, explanation: "Conflate = wrongly merge." },
      { q: "A 'straw man' ___ the opposing view.", options: ["strengthens", "misrepresents", "supports"], answer: 1, explanation: "Straw man = distortion of opposition." },
      { q: "The author ___ to challenge existing views.", options: ["fails", "seeks", "refuses"], answer: 1, explanation: "Purpose: seeks to challenge." },
      { q: "'Dichotomy' means division into ___.", options: ["many parts", "two contrasting parts", "equal parts"], answer: 1, explanation: "Dichotomy = binary division." }
    ]
  },

  { day: 18, week: 3, title: "Paraphrasing at Scale", objective: "Paraphrase complex academic sentences while preserving meaning", grammarFocus: "Advanced Paraphrasing: restructuring + nominalisation + voice change",
    reading: { text: "At C1, paraphrasing requires multiple simultaneous transformations.\n\nOriginal: 'The government's inability to effectively regulate social media platforms has resulted in widespread misinformation, which poses a significant threat to democratic processes.'\n\nTechniques applied together:\n1. Restructure: Start with the effect, not the cause\n2. Nominalise: 'regulate' → 'regulation'\n3. Change voice: active → passive\n4. Use synonyms: 'widespread' → 'pervasive,' 'threat' → 'risk'\n5. Change connectors: 'which' → 'thereby'\n\nParaphrased: 'Pervasive misinformation, stemming from inadequate regulation of social media by the state, presents a considerable risk to the functioning of democratic institutions.'\n\nBoth sentences convey the same meaning but share almost no identical phrasing. This is the standard expected at C1.", topic: "Academic Skills" },
    comprehension: [
      { q: "C1 paraphrasing requires ___ transformations.", type: "mc", options: ["One", "Two", "Multiple simultaneous", "Zero"], answer: 2, explanation: "'Multiple simultaneous transformations.'" },
      { q: "A good paraphrase shares ___ phrasing with the original.", type: "mc", options: ["Most", "All", "Almost no identical", "Half"], answer: 2, explanation: "'Share almost no identical phrasing.'" },
      { q: "You should only change synonyms. True or False?", type: "tf", answer: "false", explanation: "Multiple techniques: restructure, nominalise, change voice, synonyms, connectors." },
      { q: "'Widespread' was paraphrased as ___.", type: "mc", options: ["Common", "Pervasive", "Large", "Global"], answer: 1, explanation: "'Widespread' → 'pervasive.'" },
      { q: "'Regulate' was nominalised to ___.", type: "mc", options: ["Regulator", "Regulation", "Regulating", "Regular"], answer: 1, explanation: "Verb → noun: regulate → regulation." },
      { q: "The paraphrase starts with the ___ instead of the cause.", type: "mc", options: ["Source", "Effect", "Question", "Date"], answer: 1, explanation: "'Start with the effect, not the cause' (restructure)." }
    ],
    grammar: { explanation: "Advanced Paraphrasing Toolkit:\n\n1. Restructure sentence order (cause-effect → effect-cause)\n2. Nominalise (verbs → nouns)\n3. Change voice (active ↔ passive)\n4. Use synonyms (significant → considerable)\n5. Change word forms (unable → inability)\n6. Change connectors (because → due to / which → thereby)\n7. Change perspective (people believe → it is believed)\n\nQuality check:\n✓ Same meaning as original?\n✓ Different words AND structure?\n✓ Grammatically correct?\n✓ Appropriate register maintained?\n✓ No copied phrases of 5+ words?", exercises: [
        { q: "'Significant threat' → '___ risk'.", options: ["Big", "Considerable", "Nice"], answer: 1, explanation: "Synonym: significant → considerable." },
        { q: "'Unable to act' → '___ to act'.", options: ["Inability", "Unability", "Unable"], answer: 0, explanation: "Nominalisation: unable → inability." },
        { q: "'The government failed' → 'Failure ___ the government'.", options: ["of", "by", "from"], answer: 1, explanation: "Restructured: failure by the government." },
        { q: "'Researchers discovered X' → 'X was ___ by researchers'.", options: ["discover", "discovered", "discovering"], answer: 1, explanation: "Voice change: active → passive." },
        { q: "'Because of the rain' → '___ to the rain'.", options: ["Thanks", "Due", "Related"], answer: 1, explanation: "Connector change: because of → due to." }
      ]
    },
    vocabulary: [
      { word: "pervasive", meaning: "spreading widely throughout", synonym: "widespread", example: "Pervasive misinformation." },
      { word: "misinformation", meaning: "false or inaccurate information", synonym: "disinformation", example: "Misinformation threatens democracy." },
      { word: "stemming from", meaning: "originating from; caused by", synonym: "arising from", example: "Stemming from inadequate regulation." },
      { word: "inadequate", meaning: "not sufficient; not good enough", synonym: "insufficient", example: "Inadequate regulation." },
      { word: "simultaneous", meaning: "happening at the same time", synonym: "concurrent", example: "Multiple simultaneous transformations." }
    ],
    quiz: [
      { q: "'Widespread' → ___.", options: ["narrow", "pervasive", "small"], answer: 1, explanation: "Synonym: pervasive." },
      { q: "'Simultaneous' means at the ___ time.", options: ["different", "same", "wrong"], answer: 1, explanation: "Simultaneous = concurrent." },
      { q: "'Regulate' → '___ (noun).'", options: ["Regulation", "Regulator", "Regular"], answer: 0, explanation: "Nominalise: regulation." },
      { q: "'Inadequate' means not ___.", options: ["expensive", "sufficient", "visible"], answer: 1, explanation: "Inadequate = insufficient." }
    ]
  },

  { day: 19, week: 3, title: "Writing with Authority", objective: "Develop a confident, authoritative academic voice", grammarFocus: "Authoritative Tone: assertive language without arrogance",
    reading: { text: "An authoritative academic voice is confident but measured. It asserts a position firmly while acknowledging complexity.\n\nWeak voice: 'I think that maybe education might possibly need some sort of reform.'\nAuthoritative voice: 'The evidence compellingly demonstrates that the current education system requires fundamental reform.'\n\nTechniques for authority:\n• Use strong verbs: demonstrates, establishes, reveals (not 'shows')\n• Use precise nouns: methodology, paradigm, framework (not 'thing' or 'way')\n• Qualify appropriately: 'The evidence strongly suggests' (not 'proves' or 'maybe shows')\n• Assert your contribution: 'This analysis reveals' rather than 'This analysis tries to show'\n\nAuthority without arrogance:\n• 'This essay argues' ✓ (not 'This essay proves conclusively')\n• 'The evidence suggests' ✓ (not 'It is obvious that')\n• 'A reasonable interpretation is' ✓ (not 'Anyone can see that')\n\nThe balance: Be confident in your argument while honest about its limitations.", topic: "Writing Style" },
    comprehension: [
      { q: "An authoritative voice is ___.", type: "mc", options: ["Arrogant", "Hesitant", "Confident but measured", "Emotional"], answer: 2, explanation: "'Confident but measured.'" },
      { q: "The weak example uses too many ___.", type: "mc", options: ["Strong verbs", "Hedging words", "Formal words", "Short sentences"], answer: 1, explanation: "'Maybe, might, possibly, some sort of' = too much hedging." },
      { q: "'This essay proves conclusively' shows good authority. True or False?", type: "tf", answer: "false", explanation: "This is arrogant, not authoritative. 'This essay argues' is better." },
      { q: "'Demonstrates' is stronger than ___.", type: "mc", options: ["Establishes", "Reveals", "Shows", "Proves"], answer: 2, explanation: "'Shows' is weaker/less formal than 'demonstrates.'" },
      { q: "Authority requires being honest about ___.", type: "mc", options: ["Your age", "Your limitations", "Your sources", "Your name"], answer: 1, explanation: "'Honest about its limitations.'" },
      { q: "'The evidence compellingly demonstrates' is ___.", type: "mc", options: ["Weak", "Arrogant", "Authoritative", "Informal"], answer: 2, explanation: "Strong but measured = authoritative." }
    ],
    grammar: { explanation: "Building Authoritative Voice:\n\nVerb upgrades:\nshow → demonstrate / illustrate / reveal\nsay → argue / contend / assert / maintain\nthink → posit / propose / suggest\nfind → identify / establish / ascertain\nuse → employ / utilize / deploy\n\nRemoving weak language:\n✗ 'I think that perhaps...' → ✓ 'This analysis suggests...'\n✗ 'It seems like maybe...' → ✓ 'The evidence indicates...'\n✗ 'sort of important' → ✓ 'of considerable significance'\n\nYour contribution phrases:\n• This analysis reveals...\n• The present study contributes to...\n• This essay offers a new perspective on...\n• The findings of this research suggest...", exercises: [
        { q: "Formal for 'show': ___.", options: ["display", "demonstrate", "see"], answer: 1, explanation: "Strong verb: demonstrate." },
        { q: "'I think maybe X' → 'The evidence ___ X.'", options: ["says", "indicates", "guesses"], answer: 1, explanation: "Authoritative: indicates." },
        { q: "This analysis ___ a new pattern.", options: ["shows", "reveals", "looks at"], answer: 1, explanation: "Strong: reveals." },
        { q: "'Sort of important' → 'Of considerable ___.'", options: ["size", "significance", "length"], answer: 1, explanation: "Precise: of considerable significance." },
        { q: "This essay ___ that reform is needed.", options: ["thinks", "argues", "guesses"], answer: 1, explanation: "Authoritative: argues." }
      ]
    },
    vocabulary: [
      { word: "authoritative", meaning: "showing knowledge and confidence; commanding respect", synonym: "commanding", example: "An authoritative academic voice." },
      { word: "measured", meaning: "careful and controlled; not excessive", synonym: "restrained", example: "Confident but measured." },
      { word: "assert", meaning: "to state firmly and confidently", synonym: "declare", example: "Assert your position." },
      { word: "arrogance", meaning: "excessive confidence; believing you are always right", synonym: "overconfidence", example: "Authority without arrogance." },
      { word: "posit", meaning: "to put forward as a basis for argument", synonym: "propose", example: "Researchers posit that..." }
    ],
    quiz: [
      { q: "'Authoritative' means ___ and confident.", options: ["arrogant", "knowledgeable", "quiet"], answer: 1, explanation: "Authoritative = commanding respect through knowledge." },
      { q: "Formal for 'find': ___.", options: ["spot", "establish", "get"], answer: 1, explanation: "Strong: establish." },
      { q: "'Posit' means to ___.", options: ["deny", "propose", "ignore"], answer: 1, explanation: "Posit = put forward as a theory." },
      { q: "'Measured' tone is ___ and controlled.", options: ["excessive", "careful", "aggressive"], answer: 1, explanation: "Measured = restrained, balanced." }
    ]
  },

  { day: 20, week: 3, title: "Text Transformation", objective: "Transform texts between registers, genres, and purposes", grammarFocus: "Register transformation + genre shifts",
    reading: { text: "Text transformation tests your ability to shift between registers, genres, and purposes while preserving core content.\n\nTransformation 1: News report → Academic summary\nNews: 'Scientists have made a breakthrough in cancer research that could save millions.'\nAcademic: 'Recent oncological research has yielded promising findings with significant implications for treatment outcomes.'\n\nTransformation 2: Informal email → Formal letter\nInformal: 'Hey, just wanted to let you know I can't make it to the meeting tomorrow.'\nFormal: 'I am writing to inform you that I shall be unable to attend the meeting scheduled for tomorrow.'\n\nTransformation 3: Subjective → Objective\nSubjective: 'The new policy is absolutely terrible and will ruin everything.'\nObjective: 'The proposed policy has attracted considerable criticism and its potential consequences merit careful examination.'\n\nEach transformation requires changing vocabulary, sentence structure, and tone while maintaining the fundamental message.", topic: "Advanced Skills" },
    comprehension: [
      { q: "Text transformation preserves ___ while changing form.", type: "mc", options: ["Nothing", "Core content", "Only vocabulary", "The tone"], answer: 1, explanation: "'Preserving core content.'" },
      { q: "What three things shift in transformation?", type: "mc", options: ["Length, color, font", "Register, genre, purpose", "Name, date, source", "Nothing changes"], answer: 1, explanation: "Register, genre, and purpose." },
      { q: "'Breakthrough' in academic register becomes 'breakthrough.' True or False?", type: "tf", answer: "false", explanation: "It becomes 'promising findings' — more measured language." },
      { q: "Subjective → Objective removes ___.", type: "mc", options: ["All information", "Emotional language", "Facts", "Evidence"], answer: 1, explanation: "'Absolutely terrible' → measured critique." },
      { q: "'Merit careful examination' replaces ___.", type: "mc", options: ["'Are perfect'", "'Ruin everything'", "'Are ignored'", "'Are new'"], answer: 1, explanation: "'Ruin everything' → 'merit careful examination' (objective)." },
      { q: "Transformation requires changing vocabulary, structure, AND ___.", type: "mc", options: ["Nothing else", "Tone", "The meaning", "The facts"], answer: 1, explanation: "Vocabulary + structure + tone." }
    ],
    grammar: { explanation: "Transformation Pairs:\n\nInformal → Formal:\n• can't make it → unable to attend\n• just wanted to say → I am writing to inform\n• it's terrible → it has attracted criticism\n• gonna → intend to / plan to\n\nSubjective → Objective:\n• absolutely terrible → has attracted considerable criticism\n• will ruin everything → potential consequences merit examination\n• everyone knows → it is widely accepted that\n• obviously → the evidence suggests\n\nNews → Academic:\n• breakthrough → significant findings\n• could save millions → has implications for treatment\n• scientists say → research indicates\n• top expert → leading authority in the field", exercises: [
        { q: "'Can't make it' → 'Unable to ___.'", options: ["go", "attend", "come"], answer: 1, explanation: "Formal: unable to attend." },
        { q: "'It's terrible' → 'It has attracted ___.'", options: ["praise", "criticism", "attention"], answer: 1, explanation: "Objective: attracted criticism." },
        { q: "'Everyone knows' → 'It is widely ___ that.'", options: ["known", "accepted", "ignored"], answer: 1, explanation: "Formal/objective: widely accepted." },
        { q: "'Scientists say' → 'Research ___.'", options: ["says", "indicates", "feels"], answer: 1, explanation: "Academic: research indicates." },
        { q: "'Gonna help' → '___ to assist.'", options: ["Gonna", "Intending", "Wanting"], answer: 1, explanation: "Formal: intending to assist." }
      ]
    },
    vocabulary: [
      { word: "transformation", meaning: "a complete change in form or character", synonym: "conversion", example: "Text transformation." },
      { word: "oncological", meaning: "relating to the study and treatment of cancer", synonym: "cancer-related", example: "Oncological research." },
      { word: "implications", meaning: "possible effects or consequences", synonym: "consequences", example: "Significant implications." },
      { word: "merit", meaning: "to deserve; to be worthy of", synonym: "warrant", example: "Merit careful examination." },
      { word: "fundamental", meaning: "forming the base or core; essential", synonym: "core/basic", example: "The fundamental message." }
    ],
    quiz: [
      { q: "'Can't come' → 'Unable to ___.'", options: ["come", "attend", "go"], answer: 1, explanation: "Formal: attend." },
      { q: "'Merit' means to ___.", options: ["avoid", "deserve", "reject"], answer: 1, explanation: "Merit = deserve/warrant." },
      { q: "'Breakthrough' → 'Significant ___.'", options: ["problem", "findings", "failure"], answer: 1, explanation: "Academic: findings." },
      { q: "'Fundamental' means ___.", options: ["optional", "core/essential", "minor"], answer: 1, explanation: "Fundamental = basic, essential." }
    ]
  },

  // DAY 21 — REVIEW
  { day: 21, week: 3, title: "Week 3 Review", objective: "Review synthesis, thesis statements, critical reading, paraphrasing, authority, transformation", grammarFocus: "Week 3 Review",
    reading: { text: "Week 3 has developed your ability to operate at the highest levels of academic English.\n\nSynthesis — weaving multiple sources into YOUR argument — is the defining skill of advanced academic writing. Thesis statements provide the structural backbone, while critical reading enables you to analyze not just what texts say, but how and why they say it.\n\nAdvanced paraphrasing using multiple simultaneous techniques ensures you never inadvertently plagiarise. Writing with authority means being confident without being arrogant — letting evidence drive your claims while acknowledging limitations.\n\nText transformation demonstrates the flexibility that distinguishes true C1 proficiency: the ability to shift seamlessly between registers and genres as the context demands.\n\nYou are no longer learning English grammar. You are learning to think, argue, and communicate with precision and sophistication.", topic: "Review" },
    comprehension: [
      { q: "The defining skill of advanced academic writing is ___.", type: "mc", options: ["Grammar accuracy", "Synthesis", "Spelling", "Vocabulary size"], answer: 1, explanation: "'Synthesis is the defining skill.'" },
      { q: "Thesis statements provide structural ___.", type: "mc", options: ["Decoration", "Backbone", "Confusion", "Length"], answer: 1, explanation: "'Structural backbone.'" },
      { q: "You are now just learning grammar. True or False?", type: "tf", answer: "false", explanation: "'No longer learning grammar — learning to think, argue, communicate.'" },
      { q: "Text transformation shows ___.", type: "mc", options: ["Rigidity", "Flexibility", "Confusion", "Simplicity"], answer: 1, explanation: "'Flexibility that distinguishes C1 proficiency.'" },
      { q: "Advanced paraphrasing prevents ___.", type: "mc", options: ["Learning", "Plagiarism", "Reading", "Thinking"], answer: 1, explanation: "'Ensures you never inadvertently plagiarise.'" },
      { q: "Authority means being confident without being ___.", type: "mc", options: ["Clear", "Formal", "Arrogant", "Academic"], answer: 2, explanation: "'Confident without being arrogant.'" }
    ],
    grammar: { explanation: "Week 3 C1 Review:\n\n1. Synthesis: While X argues..., Y contends... This essay builds on both.\n2. Thesis Statements: Claim + Reason + Scope (arguable, precise)\n3. Critical Reading: Purpose, audience, tone, bias, rhetorical strategies\n4. Advanced Paraphrasing: Restructure + nominalise + voice + synonyms\n5. Authority: Strong verbs (demonstrate), impersonal (this analysis reveals)\n6. Transformation: Informal→formal, subjective→objective, news→academic", exercises: [
        { q: "While Smith argues X, Chen ___ Y.", options: ["agrees", "contends", "copies"], answer: 1, explanation: "Synthesis: contends." },
        { q: "A thesis must be ___ (debatable).", options: ["obvious", "arguable", "copied"], answer: 1, explanation: "Arguable = debatable." },
        { q: "A 'straw man' ___ the opposition.", options: ["supports", "misrepresents", "strengthens"], answer: 1, explanation: "Straw man = distortion." },
        { q: "'Widespread' → ___.", options: ["narrow", "pervasive", "small"], answer: 1, explanation: "Paraphrase synonym: pervasive." },
        { q: "Formal for 'show': ___.", options: ["see", "demonstrate", "look"], answer: 1, explanation: "Authoritative: demonstrate." },
        { q: "'Gonna' → '___ to.'", options: ["Want", "Intending", "Hoping"], answer: 1, explanation: "Formal: intending to." }
      ]
    },
    vocabulary: [
      { word: "inadvertently", meaning: "without intention; accidentally", synonym: "unintentionally", example: "Never inadvertently plagiarise." },
      { word: "seamlessly", meaning: "smoothly without interruption", synonym: "fluidly", example: "Shift seamlessly between registers." },
      { word: "proficiency", meaning: "a high degree of competence or skill", synonym: "mastery", example: "C1 proficiency." },
      { word: "sophistication", meaning: "the quality of being complex, refined, and worldly", synonym: "refinement", example: "Precision and sophistication." },
      { word: "flexibility", meaning: "the ability to adapt to different situations", synonym: "adaptability", example: "Flexibility distinguishes C1." }
    ],
    quiz: [
      { q: "Synthesis means ___ multiple sources.", options: ["ignoring", "integrating", "copying"], answer: 1, explanation: "Synthesis = combining/weaving." },
      { q: "'Inadvertently' means ___.", options: ["on purpose", "accidentally", "deliberately"], answer: 1, explanation: "Inadvertently = unintentionally." },
      { q: "'Proficiency' means a high level of ___.", options: ["confusion", "skill", "expense"], answer: 1, explanation: "Proficiency = mastery." },
      { q: "'Sophistication' means ___.", options: ["simplicity", "refinement", "ignorance"], answer: 1, explanation: "Sophistication = complexity and refinement." }
    ]
  },

  // ===================== WEEK 4: MASTERY & ASSESSMENT =====================
  { day: 22, week: 4, title: "Advanced Error Analysis", objective: "Identify and correct subtle C1-level errors", grammarFocus: "Common C1 errors: collocations, register, tense, articles",
    reading: { text: "At C1, errors are subtle but impactful. Here are the most common:\n\n1. Collocation errors:\n✗ 'Do a research' → ✓ 'Conduct research'\n✗ 'Make a conclusion' → ✓ 'Draw a conclusion'\n✗ 'Strong chance' → ✓ 'Good chance' or 'Strong possibility'\n\n2. Register inconsistency:\n✗ 'The study was kinda flawed.' → ✓ 'The study was somewhat flawed.'\n✗ Mixing formal and informal in one paragraph.\n\n3. Article errors with abstract nouns:\n✗ 'The education is important.' → ✓ 'Education is important.' (general)\n✓ 'The education system needs reform.' (specific)\n\n4. Tense consistency:\n✗ 'The study found that X is true, and they showed that...' (mixing tenses)\n✓ 'The study found that X was significant and demonstrated that...'\n\n5. Over-nominalisation:\n✗ 'The implementation of the facilitation of the optimisation of processes.'\n✓ 'The process was optimized through better implementation.'", topic: "Error Correction" },
    comprehension: [
      { q: "C1 errors are ___ but impactful.", type: "mc", options: ["Obvious", "Subtle", "Rare", "Impossible"], answer: 1, explanation: "'Subtle but impactful.'" },
      { q: "We say 'draw a conclusion,' not ___.", type: "mc", options: ["Reach a conclusion", "Make a conclusion", "Come to a conclusion"], answer: 1, explanation: "'Make a conclusion' is incorrect. Draw is correct." },
      { q: "'The education is important' is correct for general statements. True or False?", type: "tf", answer: "false", explanation: "General abstract: 'Education is important' (no 'the')." },
      { q: "Over-nominalisation makes writing ___.", type: "mc", options: ["Clear", "Dense and unclear", "Informal", "Short"], answer: 1, explanation: "Too much nominalisation → hard to read." },
      { q: "Register consistency means ___.", type: "mc", options: ["Mixing styles freely", "Keeping the same formality level", "Being informal always", "Using slang"], answer: 1, explanation: "Don't mix formal and informal in one text." },
      { q: "'Kinda flawed' should be ___.", type: "mc", options: ["Really flawed", "Somewhat flawed", "Totally flawed"], answer: 1, explanation: "Formal register: 'somewhat' not 'kinda.'" }
    ],
    grammar: { explanation: "C1 Error Checklist:\n\n✓ Collocations: conduct research, draw conclusions, pose a threat\n✓ Register: No mixing formal/informal; no contractions in essays\n✓ Articles: No 'the' with general abstract nouns (education, society)\n✓ Tense consistency: Maintain one tense in reporting\n✓ Nominalisation balance: Don't over-stack nominalisations\n✓ Subject-verb agreement: 'The number of' + singular; 'A number of' + plural\n✓ Prepositions: depend on, result in, consist of, contribute to\n✓ Word order in inversion: Never have I / Not only did she", exercises: [
        { q: "___ research on this topic.", options: ["Do", "Make", "Conduct"], answer: 2, explanation: "Correct collocation: conduct research." },
        { q: "___ education is important. (general)", options: ["The", "An", "— (no article)"], answer: 2, explanation: "General abstract noun: no article." },
        { q: "The study found that the results ___ significant.", options: ["are", "were", "being"], answer: 1, explanation: "Past reporting → were (tense consistency)." },
        { q: "The situation depends ___ many factors.", options: ["of", "on", "in"], answer: 1, explanation: "Depend ON." },
        { q: "The number of cases ___ increased.", options: ["have", "has", "are"], answer: 1, explanation: "'The number of' = singular → has." }
      ]
    },
    vocabulary: [
      { word: "subtle", meaning: "difficult to notice; not obvious", synonym: "slight", example: "Subtle but impactful errors." },
      { word: "consistency", meaning: "keeping the same standard throughout", synonym: "uniformity", example: "Tense consistency." },
      { word: "abstract", meaning: "relating to ideas rather than physical things", synonym: "conceptual", example: "Abstract nouns like 'education.'" },
      { word: "impactful", meaning: "having a strong effect or influence", synonym: "significant", example: "Subtle but impactful." },
      { word: "optimized", meaning: "made as effective as possible", synonym: "improved", example: "The process was optimized." }
    ],
    quiz: [
      { q: "___ a conclusion from the data.", options: ["Make", "Draw", "Do"], answer: 1, explanation: "Draw a conclusion." },
      { q: "'Subtle' means ___.", options: ["obvious", "not obvious", "loud"], answer: 1, explanation: "Subtle = hard to notice." },
      { q: "___ society faces many challenges. (general)", options: ["The", "A", "— (no article)"], answer: 2, explanation: "General abstract: no article." },
      { q: "'Consistency' means keeping the same ___.", options: ["errors", "standard", "problems"], answer: 1, explanation: "Consistency = uniformity." }
    ]
  },

  { day: 23, week: 4, title: "Timed Essay Practice", objective: "Write a structured C1 essay under exam conditions", grammarFocus: "Essay Planning + Execution Under Time Pressure",
    reading: { text: "C1 exam essays require approximately 280-320 words in 40-45 minutes.\n\nMinute-by-minute plan:\n0-5: Read question, brainstorm, plan structure\n5-10: Write introduction (thesis + scope)\n10-20: Body paragraph 1 (strongest argument + evidence)\n20-30: Body paragraph 2 + counter-argument with rebuttal\n30-38: Conclusion (restate thesis + implications)\n38-45: Review grammar, collocations, register, coherence\n\nQuality indicators examiners look for:\n• Clear thesis with arguable position\n• Evidence-based arguments (not just opinions)\n• Counter-argument and rebuttal\n• Range of vocabulary (C1 collocations)\n• Range of grammar (inversion, passive, conditionals, nominalisation)\n• Coherent structure with discourse markers\n• Consistent formal register\n• Accurate grammar with minimal errors\n\nThe difference between B2 and C1 essays is not length but sophistication — the quality of argument, precision of language, and range of structures.", topic: "Exam Preparation" },
    comprehension: [
      { q: "A C1 essay should be approximately ___ words.", type: "mc", options: ["150-200", "280-320", "500-600", "800+"], answer: 1, explanation: "'Approximately 280-320 words.'" },
      { q: "How long for planning?", type: "mc", options: ["0 minutes", "5 minutes", "15 minutes", "30 minutes"], answer: 1, explanation: "'0-5 minutes: Read, brainstorm, plan.'" },
      { q: "B2 and C1 essays differ mainly in length. True or False?", type: "tf", answer: "false", explanation: "'Not length but sophistication — quality of argument.'" },
      { q: "Examiners look for a ___ of grammar structures.", type: "mc", options: ["Narrow", "Wide range", "Basic set", "Single type"], answer: 1, explanation: "'Range of grammar (inversion, passive, conditionals...).'" },
      { q: "A counter-argument should be ___.", type: "mc", options: ["Avoided", "Included with a rebuttal", "Longer than your argument", "In a separate essay"], answer: 1, explanation: "Counter-argument + rebuttal is expected." },
      { q: "Register should be ___.", type: "mc", options: ["Mixed", "Consistently formal", "Informal", "Changing"], answer: 1, explanation: "'Consistent formal register.'" }
    ],
    grammar: { explanation: "C1 Essay Template:\n\nIntroduction (3-4 sentences):\n[Hook/context]. While some argue [view A], others contend [view B]. This essay argues that [thesis], drawing on [scope].\n\nBody 1 (4-5 sentences):\n[Topic sentence]. This is supported by [evidence]. As [Author] demonstrates, [detail]. Consequently, [link to thesis].\n\nBody 2 + Counter-argument (5-6 sentences):\n[Second point + evidence]. Opponents may argue [counter]. However, [rebuttal]. Nevertheless, [your position stands because...].\n\nConclusion (3-4 sentences):\nIn conclusion, [restate thesis]. The evidence overwhelmingly suggests [summary]. It is therefore imperative that [recommendation/implication].\n\nGrammar to include:\n✓ At least one passive  ✓ At least one conditional\n✓ At least one inversion or cleft  ✓ Nominalisation\n✓ Hedging where appropriate  ✓ Discourse markers", exercises: [
        { q: "A C1 essay introduction ends with a ___.", options: ["question", "thesis", "definition", "quote"], answer: 1, explanation: "Introduction ends with your thesis." },
        { q: "Body paragraphs need ___ + evidence.", options: ["Opinions", "Topic sentences", "Questions", "Stories"], answer: 1, explanation: "Each paragraph starts with a topic sentence." },
        { q: "The conclusion should ___ the thesis.", options: ["Change", "Restate", "Ignore", "Question"], answer: 1, explanation: "Restate = say again in different words." },
        { q: "C1 essays should include at least one ___.", options: ["Drawing", "Passive construction", "Joke", "Personal story"], answer: 1, explanation: "Range: include passive, conditional, etc." },
        { q: "'It is imperative that...' uses the ___.", options: ["Passive", "Subjunctive", "Conditional", "Past tense"], answer: 1, explanation: "Imperative + that → subjunctive." }
      ]
    },
    vocabulary: [
      { word: "sophistication", meaning: "the quality of being complex and refined", synonym: "refinement", example: "Sophistication, not length." },
      { word: "indicators", meaning: "things that show the level or quality of something", synonym: "markers/signs", example: "Quality indicators." },
      { word: "coherent", meaning: "logical and well-organized", synonym: "logical", example: "Coherent structure." },
      { word: "execution", meaning: "carrying out a plan or task", synonym: "implementation", example: "Essay execution under pressure." },
      { word: "implications", meaning: "possible future effects or consequences", synonym: "consequences", example: "Restate thesis + implications." }
    ],
    quiz: [
      { q: "C1 essays are about ___ words.", options: ["150", "300", "500"], answer: 1, explanation: "280-320 words." },
      { q: "'Coherent' means ___.", options: ["random", "logical", "emotional"], answer: 1, explanation: "Coherent = well-organized." },
      { q: "The key difference from B2 is ___.", options: ["length", "sophistication", "topic"], answer: 1, explanation: "Sophistication, not length." },
      { q: "'Implications' means possible ___.", options: ["mistakes", "effects", "sources"], answer: 1, explanation: "Implications = consequences." }
    ]
  },

  { day: 24, week: 4, title: "Listening to Subtext", objective: "Interpret implied meaning, attitude, and tone in written texts", grammarFocus: "Subtext: what is implied but not stated",
    reading: { text: "At C1, you must read not just what is written but what is implied.\n\nText: 'The committee acknowledged the concerns raised by residents. A further review would be conducted in due course.'\n\nSubtext: The committee is delaying action. 'In due course' suggests no urgency. 'A further review' implies the first review was insufficient but they aren't admitting it.\n\nText: 'The minister expressed confidence in the economy, noting that growth remained positive.'\n\nSubtext: The word 'remained' suggests growth was previously higher and is now merely stable. 'Expressed confidence' may be performative rather than genuine.\n\nTechniques for reading subtext:\n• Look for hedging: 'somewhat,' 'to some extent' = the writer has reservations\n• Look for passive voice: 'Mistakes were made' = nobody is taking responsibility\n• Look for euphemism: 'letting people go' = firing employees\n• Look for qualifying adverbs: 'largely successful' = not completely successful", topic: "Critical Reading" },
    comprehension: [
      { q: "'In due course' implies ___.", type: "mc", options: ["Urgency", "No urgency/delay", "Immediate action", "Cancellation"], answer: 1, explanation: "'In due course' = eventually, no rush → delaying." },
      { q: "'Remained positive' suggests growth was ___.", type: "mc", options: ["Increasing rapidly", "Previously higher but now stable", "Always the same", "Negative"], answer: 1, explanation: "'Remained' = was higher before, now just stable." },
      { q: "'Mistakes were made' names the person responsible. True or False?", type: "tf", answer: "false", explanation: "Passive avoids naming who made mistakes → no responsibility taken." },
      { q: "A euphemism for 'firing employees' is ___.", type: "mc", options: ["Promoting people", "Letting people go", "Hiring staff", "Training workers"], answer: 1, explanation: "'Letting people go' = euphemism for firing." },
      { q: "'Largely successful' means ___.", type: "mc", options: ["Completely successful", "Not completely successful", "A total failure", "Perfectly done"], answer: 1, explanation: "'Largely' qualifies — NOT completely." },
      { q: "Reading subtext means understanding what is ___.", type: "mc", options: ["Stated clearly", "Implied but not stated", "Written in footnotes", "In another language"], answer: 1, explanation: "Subtext = meaning beneath the surface." }
    ],
    grammar: { explanation: "Subtext Indicators:\n\nHedging = writer has reservations:\n• 'somewhat effective' = not very effective\n• 'to some extent' = partially, not fully\n• 'not without its challenges' = has significant problems\n\nPassive = avoiding responsibility:\n• 'Errors were identified' = we don't say who made them\n• 'The decision was taken' = nobody takes personal ownership\n\nEuphemism = softening negative reality:\n• 'restructuring' = job cuts\n• 'developing nations' = poor countries\n• 'collateral damage' = civilian deaths\n\nQualifiers that limit claims:\n• 'largely' = not entirely\n• 'somewhat' = not very\n• 'remains to be seen' = we don't know yet", exercises: [
        { q: "'Not without its challenges' means ___.", options: ["Easy", "Has significant problems", "Perfect"], answer: 1, explanation: "Litotes: double negative = has problems." },
        { q: "'Restructuring' is a euphemism for ___.", options: ["Growth", "Job cuts", "Promotion"], answer: 1, explanation: "Restructuring often means layoffs." },
        { q: "'Largely effective' means ___.", options: ["Completely effective", "Not entirely effective", "Ineffective"], answer: 1, explanation: "'Largely' = mostly, not completely." },
        { q: "'Mistakes were made' uses passive to ___.", options: ["Assign blame", "Avoid blame", "Apologise"], answer: 1, explanation: "Passive = nobody named as responsible." },
        { q: "'Remains to be seen' means ___.", options: ["It's certain", "We don't know yet", "It's impossible"], answer: 1, explanation: "Uncertainty: we'll find out later." }
      ]
    },
    vocabulary: [
      { word: "subtext", meaning: "an underlying or implicit meaning", synonym: "hidden meaning", example: "Read the subtext." },
      { word: "euphemism", meaning: "a mild expression used in place of a harsh one", synonym: "soft expression", example: "'Letting go' is a euphemism for firing." },
      { word: "performative", meaning: "done for effect rather than genuine feeling", synonym: "for show", example: "Expressed confidence may be performative." },
      { word: "litotes", meaning: "a figure of speech using understatement via double negative", synonym: "understatement", example: "'Not without challenges' = litotes." },
      { word: "qualifier", meaning: "a word that limits or modifies meaning", synonym: "modifier", example: "'Largely' is a qualifier." }
    ],
    quiz: [
      { q: "'Subtext' means ___ meaning.", options: ["obvious", "hidden/implied", "absent"], answer: 1, explanation: "Subtext = meaning beneath the surface." },
      { q: "A 'euphemism' makes something sound ___.", options: ["worse", "milder", "louder"], answer: 1, explanation: "Euphemism = softer way of saying something harsh." },
      { q: "'Largely successful' means ___.", options: ["totally", "not entirely", "never"], answer: 1, explanation: "Largely = mostly but not completely." },
      { q: "'Performative' means done for ___.", options: ["genuine reasons", "effect/show", "money"], answer: 1, explanation: "Performative = for appearance, not substance." }
    ]
  },

  { day: 25, week: 4, title: "Integrating All C1 Structures", objective: "Write a passage using all C1 structures naturally", grammarFocus: "All C1 Structures in Context",
    reading: { text: "The following passage integrates multiple C1 structures:\n\n'Had the international community acted more decisively in the early stages of the pandemic, the subsequent economic devastation might well have been mitigated. Not only did governments fail to coordinate their responses, but they also, in many cases, prioritised short-term political considerations over public health.\n\nIt is widely acknowledged that the crisis exposed fundamental weaknesses in global governance structures. The extent to which these weaknesses can be addressed remains a matter of considerable debate. Much as one might hope for rapid reform, the reality is that institutional change is inherently slow.\n\nResearch conducted by the WHO suggests that preparedness levels, albeit improved since 2020, remain inadequate in many regions. Having analyzed data from over 190 countries, the organisation concludes that substantial investment in healthcare infrastructure is imperative.\n\nIn conclusion, it is not the pandemic itself but the systemic failures it revealed that pose the greatest long-term threat. Only by fundamentally restructuring global health governance can nations hope to prevent similar catastrophes.'", topic: "Integrated Practice" },
    comprehension: [
      { q: "'Had the community acted' is an ___ conditional.", type: "mc", options: ["First", "Second", "Third (inverted)", "Zero"], answer: 2, explanation: "Had + PP = inverted third conditional." },
      { q: "'Not only did governments fail' uses ___.", type: "mc", options: ["Basic grammar", "Inversion", "Passive", "Subjunctive"], answer: 1, explanation: "Not only + did + subject = inversion." },
      { q: "The extent to which' is an advanced ___ clause.", type: "mc", options: ["Conditional", "Relative", "Time", "Cause"], answer: 1, explanation: "Preposition + which = advanced relative." },
      { q: "'Much as one might hope' is ___.", type: "mc", options: ["A condition", "A concession", "A question", "A command"], answer: 1, explanation: "Much as = concessive (although one hopes)." },
      { q: "'Albeit improved' means ___.", type: "mc", options: ["Despite improving", "Although improved", "Because improved", "If improved"], answer: 1, explanation: "Albeit = although." },
      { q: "'Only by restructuring can nations hope' uses ___.", type: "mc", options: ["Passive", "Inversion after 'only by'", "Subjunctive", "Past tense"], answer: 1, explanation: "Only by + -ing + inversion in main clause." }
    ],
    grammar: { explanation: "C1 Structures identified in the text:\n\n1. Inverted 3rd conditional: Had the community acted...\n2. Inversion: Not only did... / Only by restructuring can...\n3. Advanced modal: might well have been mitigated\n4. Passive reporting: It is widely acknowledged that\n5. Advanced relative: The extent to which\n6. Concession: Much as one might hope\n7. Albeit: albeit improved\n8. Reduced adverbial: Having analyzed data\n9. Subjunctive: investment is imperative\n10. Cleft: It is not X but Y that...\n11. Hedging: suggests, remains\n12. Nominalisation: preparedness, investment, governance\n13. C1 collocations: pose a threat, substantial investment", exercises: [
        { q: "___ the team prepared better, they would have won.", options: ["If", "Had", "Were"], answer: 1, explanation: "Inverted 3rd: Had they prepared." },
        { q: "Not only ___ she win, but she set a record.", options: ["has", "did", "was"], answer: 1, explanation: "Inversion: Not only did she." },
        { q: "It is ___ that reform is needed.", options: ["acknowledged", "acknowledging", "acknowledge"], answer: 0, explanation: "Passive reporting: is acknowledged." },
        { q: "___ analyzed the data, they published findings.", options: ["Have", "Having", "Had"], answer: 1, explanation: "Reduced adverbial: Having + PP." },
        { q: "It is not X ___ Y that matters.", options: ["and", "but", "or"], answer: 1, explanation: "Cleft: not X but Y." }
      ]
    },
    vocabulary: [
      { word: "decisively", meaning: "in a way that settles something conclusively", synonym: "conclusively", example: "Acted more decisively." },
      { word: "mitigated", meaning: "made less severe or serious", synonym: "lessened", example: "Devastation might have been mitigated." },
      { word: "systemic", meaning: "relating to a whole system, not just parts", synonym: "structural", example: "Systemic failures." },
      { word: "catastrophe", meaning: "a sudden disaster causing great damage", synonym: "disaster", example: "Prevent similar catastrophes." },
      { word: "inherently", meaning: "as a natural, permanent quality", synonym: "intrinsically", example: "Inherently slow." }
    ],
    quiz: [
      { q: "'Mitigated' means made ___.", options: ["worse", "less severe", "louder"], answer: 1, explanation: "Mitigated = reduced in severity." },
      { q: "'Systemic' means relating to the whole ___.", options: ["part", "system", "person"], answer: 1, explanation: "Systemic = affecting the entire system." },
      { q: "Only by cooperating ___ we succeed.", options: ["will", "can", "do"], answer: 1, explanation: "Only by + can + subject." },
      { q: "'Inherently' means ___.", options: ["temporarily", "as a natural quality", "sometimes"], answer: 1, explanation: "Inherently = intrinsically." }
    ]
  },

  { day: 26, week: 4, title: "Reflection and Self-Assessment", objective: "Evaluate your C1 progress and identify areas for continued development", grammarFocus: "Reflective Language + Self-Evaluation",
    reading: { text: "You are approaching the end of the most challenging English program available. Take a moment to reflect.\n\nYou have mastered structures that most English learners never encounter: inverted conditionals, the subjunctive mood, double passives, advanced inversion patterns, and sophisticated hedging and boosting strategies.\n\nYou have developed an academic vocabulary that enables you to discuss complex ideas with precision: collocations like 'shed light on,' 'pivotal role,' and 'far-reaching implications' are now part of your repertoire.\n\nYour writing skills have progressed from description to analysis, from reporting to argumentation, from paraphrasing to synthesis. You can craft thesis statements, evaluate evidence critically, and transform texts between registers.\n\nAreas for continued growth may include: expanding your collocation range, increasing reading speed for timed exams, and practicing spontaneous use of these structures in speaking.\n\nThe gap between C1 and native-like proficiency is narrower than any gap you have crossed so far. You are closer than you think.", topic: "Self-Assessment" },
    comprehension: [
      { q: "This is described as the ___ program available.", type: "mc", options: ["Easiest", "Most challenging", "Shortest", "Most basic"], answer: 1, explanation: "'The most challenging English program available.'" },
      { q: "Most English learners ___ these structures.", type: "mc", options: ["Master easily", "Never encounter", "Learn first", "Find simple"], answer: 1, explanation: "'Structures that most learners never encounter.'" },
      { q: "Your writing has progressed from description to analysis. True or False?", type: "tf", answer: "true", explanation: "'From description to analysis, from reporting to argumentation.'" },
      { q: "Areas for growth include expanding ___.", type: "mc", options: ["Basic grammar", "Collocation range", "Simple vocabulary", "Sentence length"], answer: 1, explanation: "'Expanding your collocation range.'" },
      { q: "The C1 to native gap is ___ than previous gaps.", type: "mc", options: ["Wider", "Narrower", "The same", "Impossible"], answer: 1, explanation: "'Narrower than any gap you have crossed.'" },
      { q: "You are ___ than you think to native-like proficiency.", type: "mc", options: ["Further", "Closer", "The same distance", "Much further"], answer: 1, explanation: "'You are closer than you think.'" }
    ],
    grammar: { explanation: "Self-Evaluation Phrases:\n\nStrengths:\n• I have developed a strong command of...\n• I am confident in my ability to...\n• My understanding of X has significantly deepened.\n• I can now employ these structures with increasing fluency.\n\nAreas for growth:\n• I would benefit from further exposure to...\n• My command of X remains an area for development.\n• I recognize the need to practice X more consistently.\n• Spontaneous use of these structures requires further practice.\n\nProgress markers:\n• I have progressed from X to Y.\n• Compared to the beginning, I now...\n• The most significant improvement has been in...\n• I have moved beyond basic competence towards mastery.", exercises: [
        { q: "My understanding has significantly ___.", options: ["decreased", "deepened", "disappeared"], answer: 1, explanation: "Progress: deepened." },
        { q: "I ___ benefit from further practice.", options: ["wouldn't", "would", "shouldn't"], answer: 1, explanation: "Self-assessment: would benefit from." },
        { q: "I have ___ from basic to advanced.", options: ["regressed", "progressed", "stopped"], answer: 1, explanation: "Progress: progressed." },
        { q: "My command of collocations ___ an area for development.", options: ["isn't", "remains", "was never"], answer: 1, explanation: "Honest: remains an area for growth." },
        { q: "I can now ___ these structures fluently.", options: ["avoid", "employ", "forget"], answer: 1, explanation: "Strength: employ = use." }
      ]
    },
    vocabulary: [
      { word: "repertoire", meaning: "the full range of skills or items available", synonym: "range", example: "Part of your repertoire." },
      { word: "spontaneous", meaning: "done naturally without planning", synonym: "unplanned", example: "Spontaneous use in speaking." },
      { word: "progressed", meaning: "moved forward; improved", synonym: "advanced", example: "Your skills have progressed." },
      { word: "encounter", meaning: "to come across or experience", synonym: "meet/face", example: "Structures most learners never encounter." },
      { word: "proficiency", meaning: "a high level of skill and knowledge", synonym: "mastery", example: "Native-like proficiency." }
    ],
    quiz: [
      { q: "'Repertoire' means your full ___ of skills.", options: ["lack", "range", "loss"], answer: 1, explanation: "Repertoire = range/collection." },
      { q: "I would ___ from more practice.", options: ["suffer", "benefit", "lose"], answer: 1, explanation: "Would benefit from = would gain from." },
      { q: "'Spontaneous' means without ___.", options: ["thinking", "planning", "trying"], answer: 1, explanation: "Spontaneous = unplanned, natural." },
      { q: "'Proficiency' means high-level ___.", options: ["confusion", "skill", "expense"], answer: 1, explanation: "Proficiency = mastery." }
    ]
  },

  { day: 27, week: 4, title: "Mixed C1 Grammar Test", objective: "Complete comprehensive mixed grammar exercises", grammarFocus: "All C1 Structures — Comprehensive Test",
    reading: { text: "This is your comprehensive practice test covering all C1 structures.\n\nThe passage below uses every major structure you have learned:\n\n'Scarcely had the results been published when controversy erupted. Not only were the methodology questioned, but the researchers' impartiality was also called into doubt. It was the lack of peer review that most concerned the scientific community.\n\nMuch as one might sympathise with the researchers' position, the evidence suggests their findings are, at best, preliminary. Were the study to be replicated with a larger sample, the results might well differ significantly.\n\nIt is imperative that future research be conducted with greater rigour. Having identified the methodological shortcomings, the institution has committed to implementing stricter protocols. The extent to which these reforms will prove effective remains to be seen.\n\nNevertheless, the incident has shed light on broader issues of research integrity — issues that, albeit uncomfortable, demand urgent attention.'", topic: "Comprehensive Test" },
    comprehension: [
      { q: "'Scarcely had the results been published' uses ___.", type: "mc", options: ["Basic past", "Inverted past perfect", "Present perfect", "Future"], answer: 1, explanation: "Scarcely + had + PP = inverted past perfect." },
      { q: "'It was the lack of peer review that...' is a ___.", type: "mc", options: ["Passive", "Cleft sentence", "Conditional", "Question"], answer: 1, explanation: "It was + X + that = cleft sentence." },
      { q: "'Were the study to be replicated' uses a basic conditional. True or False?", type: "tf", answer: "false", explanation: "Were + to + be = formal inverted conditional." },
      { q: "'It is imperative that research be conducted' uses the ___.", type: "mc", options: ["Passive", "Conditional", "Subjunctive", "Past tense"], answer: 2, explanation: "Imperative + that + be = subjunctive." },
      { q: "'Having identified shortcomings' is a ___.", type: "mc", options: ["Full clause", "Reduced adverbial", "Passive", "Question"], answer: 1, explanation: "Having + PP = reduced adverbial clause." },
      { q: "'Albeit uncomfortable' means ___.", type: "mc", options: ["Because uncomfortable", "Although uncomfortable", "If uncomfortable", "Despite uncomfortable"], answer: 1, explanation: "Albeit = although." }
    ],
    grammar: { explanation: "Complete C1 Grammar Checklist:\n\n✓ Advanced Modals: must/can't/might have + PP; needn't have; might well\n✓ Complex Nominalisation: failure, reliance, inability, awareness\n✓ Complex Passives: double passive, passive infinitive/gerund\n✓ Hedging & Boosting: suggests vs demonstrates; arguably vs undeniably\n✓ Ellipsis & Substitution: so/not/one/do; omission after auxiliaries\n✓ Advanced Inversion: So/Such/No sooner/Only/Not until\n✓ Advanced Concession: Much as, However + adj, Adj + as\n✓ C1 Collocations: shed light on, pivotal role, draw conclusions\n✓ Complex Conditionals: inverted, implied, Were to, But for\n✓ Sustained Formal Register\n✓ Reduced Adverbials: Having + PP, When asked, If necessary\n✓ Evaluative Language: cogent, flawed, unprecedented\n✓ Synthesis, Thesis, Critical Reading, Paraphrasing", exercises: [
        { q: "Scarcely ___ she arrived when it started.", options: ["has", "had", "did"], answer: 1, explanation: "Scarcely + had." },
        { q: "It ___ the team's effort that won.", options: ["is", "was", "were"], answer: 1, explanation: "Past cleft: It was." },
        { q: "___ she to resign, chaos would follow.", options: ["If", "Were", "Should"], answer: 1, explanation: "Formal: Were she to." },
        { q: "It is vital that he ___.", options: ["attends", "attend", "attending"], answer: 1, explanation: "Subjunctive: attend." },
        { q: "___ completed the review, they published.", options: ["Have", "Having", "Had"], answer: 1, explanation: "Reduced: Having completed." },
        { q: "Results were positive, ___ modest.", options: ["despite", "although", "albeit"], answer: 2, explanation: "Within sentence + adj: albeit." }
      ]
    },
    vocabulary: [
      { word: "impartiality", meaning: "equal treatment of all; lack of bias", synonym: "fairness", example: "Researchers' impartiality was questioned." },
      { word: "rigour", meaning: "thoroughness and strictness in approach", synonym: "meticulousness", example: "Greater rigour in research." },
      { word: "protocols", meaning: "official rules or procedures", synonym: "procedures", example: "Stricter protocols." },
      { word: "integrity", meaning: "the quality of being honest and having strong moral principles", synonym: "honesty", example: "Research integrity." },
      { word: "shortcomings", meaning: "failures to meet a standard; weaknesses", synonym: "deficiencies", example: "Methodological shortcomings." }
    ],
    quiz: [
      { q: "No sooner ___ we left than it rained.", options: ["have", "had", "did"], answer: 1, explanation: "No sooner + had." },
      { q: "'Rigour' means ___.", options: ["laziness", "thoroughness", "speed"], answer: 1, explanation: "Rigour = meticulous approach." },
      { q: "So severe ___ the damage that repairs took months.", options: ["is", "was", "did"], answer: 1, explanation: "So + adj + was." },
      { q: "'Integrity' means ___.", options: ["dishonesty", "honesty/ethics", "wealth"], answer: 1, explanation: "Integrity = honesty and ethics." }
    ]
  },

  { day: 28, week: 4, title: "Academic Writing Masterclass", objective: "Produce a model C1 paragraph using all advanced techniques", grammarFocus: "Integrating Everything into Coherent Academic Prose",
    reading: { text: "Here is a model C1 academic paragraph with structures annotated:\n\n'The proliferation of artificial intelligence [nominalisation] in contemporary society has given rise to [collocation] a fundamental ethical dilemma. Not only does AI pose significant threats to employment [inversion], but it also raises profound questions about privacy and autonomy [parallel structure]. Had policymakers anticipated these challenges [inverted conditional], regulatory frameworks might well have been established earlier [modal + passive].\n\nIt is widely acknowledged [passive reporting] that the pace of technological change has outstripped the capacity of legal systems to respond. Much as one might advocate for a precautionary approach [advanced concession], the economic imperatives driving AI adoption are, arguably [hedging], irresistible. The extent to which governments can balance innovation with regulation [advanced relative] remains the defining challenge of our era.\n\nNevertheless [discourse marker], it is imperative that society not [subjunctive] sacrifice fundamental rights in the pursuit of efficiency. Only by fostering genuine dialogue between technologists, ethicists, and policymakers can meaningful progress be achieved [inverted + passive].'", topic: "Model Writing" },
    comprehension: [
      { q: "How many C1 structures are used in the passage?", type: "mc", options: ["5", "8", "12+", "3"], answer: 2, explanation: "12+ structures are annotated: nominalisation, collocation, inversion, etc." },
      { q: "'Has given rise to' is a ___.", type: "mc", options: ["Simple verb", "Collocation", "Passive", "Question"], answer: 1, explanation: "Give rise to = academic collocation." },
      { q: "The passage is informal. True or False?", type: "tf", answer: "false", explanation: "Consistently formal academic register throughout." },
      { q: "'Might well have been established' uses ___.", type: "mc", options: ["Simple past", "Advanced modal + passive", "Present tense", "Basic future"], answer: 1, explanation: "Might well + have been + PP = modal + passive." },
      { q: "The passage ends with an inverted sentence about ___.", type: "mc", options: ["Technology", "Dialogue between stakeholders", "History", "Education"], answer: 1, explanation: "'Only by fostering genuine dialogue...can progress be achieved.'" },
      { q: "This is described as a ___ paragraph.", type: "mc", options: ["Basic", "B1", "Model C1", "Native only"], answer: 2, explanation: "A model C1 academic paragraph." }
    ],
    grammar: { explanation: "C1 Writing Integration Checklist:\n\nEvery C1 paragraph should aim to include:\n✓ At least one nominalisation\n✓ At least one academic collocation\n✓ Appropriate hedging/boosting\n✓ At least one complex sentence with subordination\n✓ Consistent formal register\n✓ At least one passive construction\n✓ A discourse marker for cohesion\n\nEvery C1 essay should also include:\n✓ At least one inversion or cleft\n✓ At least one conditional (inverted or complex)\n✓ At least one concessive structure\n✓ Source integration where relevant\n✓ Evaluative language\n✓ A clear thesis statement", exercises: [
        { q: "The ___ of technology has transformed education. (nominalisation of 'proliferate')", options: ["proliferating", "proliferation", "proliferative"], answer: 1, explanation: "Proliferate → proliferation." },
        { q: "Not only ___ it affect health, but also education.", options: ["has", "does", "is"], answer: 1, explanation: "Inversion: Not only does it." },
        { q: "It is imperative that action ___ taken.", options: ["is", "be", "was"], answer: 1, explanation: "Subjunctive: be taken." },
        { q: "Only by cooperating ___ progress be made.", options: ["will", "can", "does"], answer: 1, explanation: "Only by + can + subject." },
        { q: "This ___ shed light on the issue.", options: ["research has", "researches have", "research have"], answer: 0, explanation: "Research (uncountable) + has." }
      ]
    },
    vocabulary: [
      { word: "proliferation", meaning: "rapid increase in number", synonym: "rapid spread", example: "The proliferation of AI." },
      { word: "autonomy", meaning: "the right to self-governance; independence", synonym: "independence", example: "Questions about autonomy." },
      { word: "precautionary", meaning: "taken as a prevention against possible danger", synonym: "preventive", example: "A precautionary approach." },
      { word: "ethicists", meaning: "experts in moral philosophy and ethics", synonym: "moral philosophers", example: "Dialogue with ethicists." },
      { word: "irresistible", meaning: "too powerful to be resisted", synonym: "compelling", example: "Economic imperatives are irresistible." }
    ],
    quiz: [
      { q: "'Proliferation' means rapid ___.", options: ["decline", "increase", "stability"], answer: 1, explanation: "Proliferation = rapid spread." },
      { q: "'Autonomy' means ___.", options: ["dependence", "independence", "weakness"], answer: 1, explanation: "Autonomy = self-governance." },
      { q: "Not only ___ she achieve her goal, but she exceeded it.", options: ["has", "did", "was"], answer: 1, explanation: "Inversion: did she." },
      { q: "'Precautionary' means taken as ___.", options: ["punishment", "prevention", "reward"], answer: 1, explanation: "Precautionary = preventive." }
    ]
  },

  { day: 29, week: 4, title: "Complete C1 Review", objective: "Comprehensive review of all C1 grammar and academic skills", grammarFocus: "All C1 Structures — Final Review",
    reading: { text: "You have reached the penultimate day of the most advanced English program in this platform.\n\nAcross four weeks, you have mastered: advanced modality, complex nominalisation, sophisticated passive constructions, hedging and boosting strategies, ellipsis and substitution, advanced inversion (including So...that, Such...that, No sooner...than, Only by/after), concessive patterns, C1-level collocations, complex conditionals, sustained formal register, reduced adverbials, evaluative language, source synthesis, thesis crafting, critical reading, advanced paraphrasing, authoritative voice, text transformation, subtext interpretation, and integrated academic writing.\n\nThis is not merely a grammar course. It is a program in advanced thinking, argumentation, and communication. The structures you have internalised enable you to participate in academic and professional discourse at the highest level.\n\nYou should be profoundly proud of what you have accomplished. Very few English learners reach this level of proficiency.", topic: "Final Review" },
    comprehension: [
      { q: "This is the ___ day.", type: "mc", options: ["First", "Last", "Penultimate", "Middle"], answer: 2, explanation: "Penultimate = second to last (Day 29 of 30)." },
      { q: "How many weeks of content?", type: "mc", options: ["Two", "Three", "Four", "Five"], answer: 2, explanation: "Four weeks." },
      { q: "This is merely a grammar course. True or False?", type: "tf", answer: "false", explanation: "'Not merely a grammar course — advanced thinking, argumentation, communication.'" },
      { q: "These structures enable participation in ___ discourse.", type: "mc", options: ["Basic", "Academic and professional", "Children's", "Casual only"], answer: 1, explanation: "'Academic and professional discourse at the highest level.'" },
      { q: "___ English learners reach this level.", type: "mc", options: ["All", "Most", "Very few", "No"], answer: 2, explanation: "'Very few English learners reach this level.'" },
      { q: "You should feel ___ proud.", type: "mc", options: ["Slightly", "Not", "Profoundly", "Somewhat"], answer: 2, explanation: "'Profoundly proud.'" }
    ],
    grammar: { explanation: "COMPLETE C1 GRAMMAR:\n✓ Advanced Modals (must/can't/might have; needn't have; might well)\n✓ Complex Nominalisation (failure, reliance, inability, awareness)\n✓ Complex Passives (double, infinitive, gerund)\n✓ Hedging & Boosting (suggests vs demonstrates)\n✓ Ellipsis & Substitution (so/not/one; omission)\n✓ Advanced Inversion (So/Such/No sooner/Only/Not until)\n✓ Advanced Concession (Much as, However+adj, Adj+as)\n✓ C1 Collocations (shed light on, pivotal, categorically)\n✓ Complex Conditionals (inverted, implied, Were to, But for)\n✓ Formal Register (obtain, demonstrate, facilitate)\n✓ Reduced Adverbials (Having+PP, When asked, If necessary)\n✓ Evaluative Language (cogent, flawed, unprecedented)\n✓ Subjunctive (It is essential that he attend)\n✓ Synthesis + Thesis + Critical Reading\n✓ Paraphrasing + Authority + Transformation + Subtext", exercises: [
        { q: "She ___ have known — she looked shocked.", options: ["must", "can't", "might"], answer: 1, explanation: "Shocked = didn't know → can't have." },
        { q: "So complex ___ the issue that no solution was found.", options: ["is", "was", "did"], answer: 1, explanation: "So + adj + was." },
        { q: "___ as I appreciate the offer, I must decline.", options: ["Much", "However", "While"], answer: 0, explanation: "Much as = although I greatly." },
        { q: "It is vital that she ___.", options: ["attends", "attend", "attending"], answer: 1, explanation: "Subjunctive: attend." },
        { q: "'Fail to act' → '___  to act.'", options: ["Failure", "Failing", "Failed"], answer: 0, explanation: "Nominalise: failure." },
        { q: "The study ___ light on the problem.", options: ["threw", "shed", "gave"], answer: 1, explanation: "Collocation: shed light on." }
      ]
    },
    vocabulary: [
      { word: "internalised", meaning: "made part of your natural thinking", synonym: "absorbed", example: "Structures you have internalised." },
      { word: "profoundly", meaning: "in a deep and significant way", synonym: "deeply", example: "Profoundly proud." },
      { word: "accomplished", meaning: "achieved or completed successfully", synonym: "achieved", example: "What you have accomplished." },
      { word: "discourse", meaning: "formal discussion or debate", synonym: "communication", example: "Academic discourse." },
      { word: "penultimate", meaning: "second to last", synonym: "next-to-last", example: "The penultimate day." }
    ],
    quiz: [
      { q: "'Penultimate' means ___.", options: ["first", "last", "second to last"], answer: 2, explanation: "Penultimate = next-to-last." },
      { q: "___ I known, I would have helped.", options: ["If", "Had", "Were"], answer: 1, explanation: "Inverted 3rd: Had I known." },
      { q: "'Profoundly' means ___.", options: ["slightly", "deeply", "barely"], answer: 1, explanation: "Profoundly = deeply, significantly." },
      { q: "Not only ___ she win, but she set a record.", options: ["has", "did", "was"], answer: 1, explanation: "Inversion: did she." },
      { q: "'Internalised' means made part of your ___.", options: ["appearance", "natural thinking", "writing only"], answer: 1, explanation: "Internalised = absorbed naturally." },
      { q: "Only by practicing ___ mastery be achieved.", options: ["will", "can", "does"], answer: 1, explanation: "Only by + can." }
    ]
  },

  // DAY 30 — FINAL
  { day: 30, week: 4, title: "Final Assessment", objective: "Complete the comprehensive C1 final assessment", grammarFocus: "Final Test",
    reading: { text: "This is your final assessment — the culmination of the most advanced English learning program on this platform.\n\nYou have spent 30 days engaging with the most sophisticated structures English has to offer. From advanced modality and complex nominalisation to source synthesis and subtext interpretation, you have developed capabilities that place you among the most proficient non-native English users in the world.\n\nApproach this test with the confidence and analytical precision you have cultivated over the past month. Read each question carefully. Apply the strategies you have learned. Trust your instincts — after 30 days of deliberate practice, they are well-calibrated.\n\nWhatever your score, you have achieved something remarkable. The dedication, intellectual curiosity, and perseverance you have demonstrated are qualities that will serve you throughout your academic and professional life.\n\nThis is not the end. It is the beginning of a lifetime of advanced English communication.\n\nGood luck — though, as always, you hardly need it.", topic: "Final" },
    comprehension: [
      { q: "This is the ___ of the program.", type: "mc", options: ["Beginning", "Middle", "Culmination", "Interruption"], answer: 2, explanation: "'The culmination' = the highest point, the end." },
      { q: "These capabilities place you among the most ___ non-native users.", type: "mc", options: ["Basic", "Average", "Proficient", "Confused"], answer: 2, explanation: "'Most proficient non-native English users.'" },
      { q: "Your instincts are well-calibrated after 30 days. True or False?", type: "tf", answer: "true", explanation: "'After 30 days of deliberate practice, they are well-calibrated.'" },
      { q: "The program is described as the ___.", type: "mc", options: ["End of learning", "Beginning of advanced communication", "Only way to learn", "Final stop"], answer: 1, explanation: "'The beginning of a lifetime of advanced English communication.'" },
      { q: "What qualities have students demonstrated?", type: "mc", options: ["Laziness", "Dedication, curiosity, perseverance", "Fear", "Indifference"], answer: 1, explanation: "'Dedication, intellectual curiosity, and perseverance.'" },
      { q: "'You hardly need it' suggests you are ___.", type: "mc", options: ["Unprepared", "Well-prepared", "Lucky", "Nervous"], answer: 1, explanation: "Hardly need luck = you are well-prepared." }
    ],
    grammar: { explanation: "Final C1 Assessment. Demonstrate everything you have learned. 🌟", exercises: [
        { q: "She ___ have known — she was abroad.", options: ["must", "can't", "needn't"], answer: 1, explanation: "Impossible → can't have." },
        { q: "Never ___ I encountered such complexity.", options: ["have", "had", "did"], answer: 0, explanation: "Inversion: Never have I." },
        { q: "It is essential that action ___ taken.", options: ["is", "be", "was"], answer: 1, explanation: "Subjunctive: be taken." },
        { q: "___ the team acted sooner, lives would have been saved.", options: ["If", "Had", "Were"], answer: 1, explanation: "Inverted 3rd: Had they acted." },
        { q: "The extent to ___ this matters is debatable.", options: ["that", "which", "whom"], answer: 1, explanation: "Advanced relative: to which." },
        { q: "Results, ___ promising, require verification.", options: ["despite", "albeit", "although"], answer: 1, explanation: "Within sentence + adj: albeit." }
      ]
    },
    vocabulary: [
      { word: "culmination", meaning: "the highest or final point of something", synonym: "climax", example: "The culmination of the program." },
      { word: "cultivated", meaning: "developed through effort and practice", synonym: "developed", example: "Confidence you have cultivated." },
      { word: "perseverance", meaning: "continued effort despite difficulty", synonym: "determination", example: "Perseverance you have demonstrated." },
      { word: "deliberate", meaning: "done consciously and intentionally", synonym: "intentional", example: "Deliberate practice." },
      { word: "remarkable", meaning: "worthy of attention; extraordinary", synonym: "extraordinary", example: "Something remarkable." }
    ],
    quiz: [
      { q: "'Culmination' means the ___ point.", options: ["lowest", "highest/final", "middle"], answer: 1, explanation: "Culmination = climax." },
      { q: "So severe ___ the crisis that action was needed.", options: ["is", "was", "did"], answer: 1, explanation: "So + adj + was." },
      { q: "'Perseverance' means continuing despite ___.", options: ["success", "difficulty", "boredom"], answer: 1, explanation: "Perseverance = persistence." },
      { q: "___ as I respect the view, I disagree.", options: ["Much", "However", "Despite"], answer: 0, explanation: "Much as = although greatly." },
      { q: "'Cultivated' means ___ through effort.", options: ["destroyed", "developed", "avoided"], answer: 1, explanation: "Cultivated = developed carefully." },
      { q: "Only by investing ___ progress be achieved.", options: ["will", "can", "does"], answer: 1, explanation: "Only by + can + subject." }
    ]
  }

];

const FINAL_TEST = {
  reading: {
    passage: "The commodification of higher education represents one of the most consequential shifts in contemporary society. Not only has it fundamentally altered the relationship between institutions and students, but it has also, arguably, undermined the intrinsic value of knowledge. Had policymakers anticipated the extent to which market forces would reshape academia, regulatory frameworks might well have been established earlier. It is widely acknowledged that the tension between commercial imperatives and academic freedom remains unresolved. Much as one might advocate for a return to traditional models, the economic realities of modern higher education are, for better or worse, irreversible. Nevertheless, it is imperative that society not sacrifice intellectual rigour in the pursuit of profitability.",
    questions: [
      { q: "What has commodification altered?", options: ["Weather patterns", "The institution-student relationship", "Technology", "Geography"], answer: 1, explanation: "'Fundamentally altered the relationship between institutions and students.'" },
      { q: "'Had policymakers anticipated' is an ___ conditional.", options: ["First", "Second", "Third inverted", "Zero"], answer: 2, explanation: "Had + PP = inverted third conditional." },
      { q: "'Much as one might advocate' expresses ___.", options: ["Agreement", "Concession", "Certainty", "Past action"], answer: 1, explanation: "Much as = although/even though (concession)." },
      { q: "What must society not sacrifice?", options: ["Money", "Time", "Intellectual rigour", "Technology"], answer: 2, explanation: "'Not sacrifice intellectual rigour.'" },
      { q: "'It is imperative that society not sacrifice' uses the ___.", options: ["Passive", "Conditional", "Subjunctive", "Past tense"], answer: 2, explanation: "Imperative + that + not + base verb = subjunctive." }
    ]
  },
  grammar: [
    { q: "She ___ have seen the email — she responded immediately.", options: ["must", "can't", "needn't"], answer: 0, explanation: "Responded immediately → evidence she saw it → must have." },
    { q: "Never ___ such eloquence been witnessed.", options: ["has", "had", "did"], answer: 0, explanation: "Inversion: Never has + PP." },
    { q: "It is crucial that the committee ___ convene.", options: ["convenes", "convene", "convening"], answer: 1, explanation: "Subjunctive: base form." },
    { q: "___ the expedition failed, valuable data was collected.", options: ["Although", "Despite", "Albeit"], answer: 0, explanation: "Clause follows → Although." },
    { q: "So profound ___ the impact that reforms were immediate.", options: ["is", "was", "has"], answer: 1, explanation: "So + adj + was (inverted)." },
    { q: "The person to ___ the award was given has declined.", options: ["who", "whom", "which"], answer: 1, explanation: "Preposition + whom (person)." },
    { q: "___ analyzed the data, the team identified anomalies.", options: ["Have", "Having", "Had"], answer: 1, explanation: "Reduced adverbial: Having + PP." },
    { q: "___ the government to act, change would follow.", options: ["If", "Were", "Should"], answer: 1, explanation: "Formal: Were + subject + to." }
  ],
  vocabulary: [
    { q: "'Paradigm' means a ___.", options: ["problem", "model or framework", "solution"], answer: 1, explanation: "Paradigm = model of thinking." },
    { q: "'Commodification' means treating as a ___.", options: ["gift", "commodity", "right"], answer: 1, explanation: "Commodification = turning into marketable product." },
    { q: "'Irrefutable' means impossible to ___.", options: ["find", "deny", "create"], answer: 1, explanation: "Irrefutable = undeniable." },
    { q: "'Cogent' means ___.", options: ["confusing", "clear and convincing", "weak"], answer: 1, explanation: "Cogent = logical and persuasive." }
  ]
};
