// ============================================================
// ============================================================
// ENGLISH LEVEL-UP: 30-Day Learning Platform
// Complete Educational Content Data WITH Explanations
// ============================================================

const BASELINE_TEST = {
  reading: {
    passage: `Tom is a student at Greenfield School. He is thirteen years old. Every morning, he wakes up at seven o'clock and gets ready for school. He eats breakfast with his family. His favorite subject is science because he likes doing experiments. After school, Tom plays football with his friends in the park. On weekends, he reads books and helps his mother in the kitchen. Tom wants to become a doctor when he grows up.`,
    questions: [
      { q: "How old is Tom?", options: ["Twelve", "Thirteen", "Fourteen", "Fifteen"], answer: 1, explanation: "The text says 'He is thirteen years old.'" },
      { q: "What time does Tom wake up?", options: ["6 o'clock", "7 o'clock", "8 o'clock", "9 o'clock"], answer: 1, explanation: "The text says 'he wakes up at seven o'clock.'" },
      { q: "What is Tom's favorite subject?", options: ["Maths", "English", "Science", "History"], answer: 2, explanation: "The text says 'His favorite subject is science.'" },
      { q: "Why does Tom like science?", options: ["It is easy", "He likes experiments", "His teacher is nice", "His friends like it"], answer: 1, explanation: "The text says 'because he likes doing experiments.'" },
      { q: "What does Tom do after school?", options: ["He studies", "He watches TV", "He plays football", "He sleeps"], answer: 2, explanation: "The text says 'After school, Tom plays football with his friends.'" },
      { q: "What does Tom want to become?", options: ["A teacher", "A scientist", "A footballer", "A doctor"], answer: 3, explanation: "The last sentence says 'Tom wants to become a doctor.'" }
    ]
  },
  grammar: [
    { q: "She ___ to school every day.", options: ["go", "goes", "going", "gone"], answer: 1, explanation: "'She' is he/she/it, so the verb needs -s in present simple: goes." },
    { q: "They ___ playing football now.", options: ["is", "am", "are", "was"], answer: 2, explanation: "'They' is plural, so we use 'are' with present continuous." },
    { q: "I ___ a good book yesterday.", options: ["read", "reads", "reading", "readed"], answer: 0, explanation: "'Read' is irregular — past tense is also 'read' (pronounced 'red'). 'Readed' doesn't exist." },
    { q: "He is ___ tallest boy in the class.", options: ["a", "an", "the", "—"], answer: 2, explanation: "We use 'the' with superlatives: 'the tallest' means there is only one." },
    { q: "The cat is sitting ___ the table.", options: ["in", "on", "at", "to"], answer: 1, explanation: "'On' means on a surface. The cat is on top of the table." },
    { q: "She ___ like spicy food.", options: ["don't", "doesn't", "isn't", "aren't"], answer: 1, explanation: "'She' is he/she/it, so we use 'doesn't' (does not) for negatives in present simple." },
    { q: "We ___ to the cinema last Saturday.", options: ["go", "goes", "went", "going"], answer: 2, explanation: "'Last Saturday' = past, and 'go' is irregular: go → went." },
    { q: "___ you speak French?", options: ["Do", "Does", "Is", "Are"], answer: 0, explanation: "'You' takes 'Do' for questions in present simple." }
  ],
  vocabulary: [
    { q: "A person who teaches students is a ___.", options: ["doctor", "teacher", "driver", "farmer"], answer: 1, explanation: "A teacher is the person whose job is to teach students in school." },
    { q: "'Happy' means the same as ___.", options: ["sad", "angry", "glad", "tired"], answer: 2, explanation: "'Glad' means pleased or happy — they are synonyms." },
    { q: "The opposite of 'big' is ___.", options: ["tall", "small", "wide", "long"], answer: 1, explanation: "'Small' is the direct opposite of 'big' in size." },
    { q: "You use a ___ to write on a whiteboard.", options: ["pencil", "pen", "marker", "crayon"], answer: 2, explanation: "Markers (also called whiteboard pens) are designed to write on whiteboards." },
    { q: "A place where you can borrow books is a ___.", options: ["shop", "library", "museum", "hospital"], answer: 1, explanation: "A library is a place where you can borrow books for free." },
    { q: "'Difficult' means the same as ___.", options: ["easy", "hard", "simple", "quick"], answer: 1, explanation: "'Hard' and 'difficult' are synonyms — they both mean not easy." }
  ]
};

const DAYS_DATA = [
  // ===================== WEEK 1: FOUNDATION =====================
  // DAY 1
  {
    day: 1, week: 1, title: "My New School",
    objective: "Read about school life and learn present simple tense",
    grammarFocus: "Present Simple – Positive Sentences",
    reading: {
      text: `Ahmed is a new student at King's Academy. He is in Year 7. The school is very big, and Ahmed feels a little nervous on his first day.\n\nEvery morning, the school starts at 8:30. Ahmed walks to school because he lives nearby. He carries a blue backpack with all his books inside.\n\nAhmed has six lessons every day. His favorite lesson is PE because he loves sports. He also likes art because the teacher is very kind. Maths is difficult for Ahmed, but he tries his best.\n\nAt lunchtime, Ahmed sits with two other students called James and Sara. They eat together in the canteen. The food at school is quite good. Ahmed usually has a sandwich and some juice.\n\nAfter school, Ahmed goes home and does his homework. Then he watches TV or plays video games. He goes to bed at nine o'clock. Ahmed thinks his new school is good, and he hopes to make more friends soon.`,
      topic: "School Life"
    },
    comprehension: [
      { q: "What year is Ahmed in?", type: "mc", options: ["Year 6", "Year 7", "Year 8", "Year 9"], answer: 1, explanation: "The text clearly states 'He is in Year 7.'" },
      { q: "How does Ahmed get to school?", type: "mc", options: ["By bus", "By car", "He walks", "By bicycle"], answer: 2, explanation: "The text says 'Ahmed walks to school because he lives nearby.'" },
      { q: "What is Ahmed's favorite lesson?", type: "mc", options: ["Art", "Maths", "Science", "PE"], answer: 3, explanation: "The text says 'His favorite lesson is PE because he loves sports.'" },
      { q: "Ahmed finds maths easy. True or False?", type: "tf", answer: "false", explanation: "The text says 'Maths is difficult for Ahmed' — the opposite of easy." },
      { q: "Who does Ahmed sit with at lunch?", type: "mc", options: ["His brother", "James and Sara", "His teacher", "He sits alone"], answer: 1, explanation: "The text says 'Ahmed sits with two other students called James and Sara.'" },
      { q: "What time does Ahmed go to bed?", type: "mc", options: ["8 o'clock", "9 o'clock", "10 o'clock", "11 o'clock"], answer: 1, explanation: "The text says 'He goes to bed at nine o'clock.'" }
    ],
    grammar: {
      explanation: "We use the Present Simple tense to talk about things that happen regularly, habits, and facts. For he/she/it, we add -s or -es to the verb.\n\nExamples:\n• I walk to school every day.\n• She plays tennis on Saturdays.\n• He watches TV after dinner.\n• They eat lunch at 12 o'clock.",
      exercises: [
        { q: "Ahmed ___ to school every morning.", options: ["walk", "walks", "walking", "walked"], answer: 1, explanation: "'Ahmed' = he, so we add -s: walks. This is a daily habit (every morning)." },
        { q: "They ___ lunch in the canteen.", options: ["eat", "eats", "eating", "ate"], answer: 0, explanation: "'They' is plural, so we use the base verb without -s: eat." },
        { q: "She ___ art because the teacher is kind.", options: ["like", "likes", "liking", "liked"], answer: 1, explanation: "'She' needs -s in present simple: likes." },
        { q: "I ___ my homework after school.", options: ["do", "does", "doing", "did"], answer: 0, explanation: "'I' takes the base verb in present simple: do (not does)." },
        { q: "The school ___ at 8:30 every day.", options: ["start", "starts", "starting", "started"], answer: 1, explanation: "'The school' = it (singular), so we add -s: starts." }
      ]
    },
    vocabulary: [
      { word: "nervous", meaning: "feeling worried or scared about something", synonym: "anxious", example: "Ahmed feels nervous on his first day at school." },
      { word: "nearby", meaning: "not far away; close", synonym: "close", example: "He lives nearby, so he walks to school." },
      { word: "canteen", meaning: "a place in a school where students eat meals", synonym: "dining hall", example: "They eat lunch together in the canteen." },
      { word: "favorite", meaning: "the one you like the most", synonym: "preferred", example: "His favorite lesson is PE." },
      { word: "difficult", meaning: "not easy; hard to do", synonym: "hard", example: "Maths is difficult for Ahmed." }
    ],
    quiz: [
      { q: "In Present Simple, we add ___ to the verb for he/she/it.", options: ["-ed", "-s or -es", "-ing", "-ly"], answer: 1, explanation: "Present simple rule: he/she/it always takes -s or -es (walks, watches)." },
      { q: "What does 'canteen' mean?", options: ["A classroom", "A playground", "A place to eat at school", "A library"], answer: 2, explanation: "A canteen (or dining hall) is where students buy and eat food at school." },
      { q: "Ahmed ___ video games after homework.", options: ["play", "plays", "playing"], answer: 1, explanation: "'Ahmed' = he, so present simple needs -s: plays." },
      { q: "The opposite of 'difficult' is ___.", options: ["hard", "easy", "heavy", "slow"], answer: 1, explanation: "'Easy' is the direct opposite of 'difficult'. 'Hard' means the same as difficult." }
    ]
  },

  // DAY 2
  {
    day: 2, week: 1, title: "A Day at the Sports Center",
    objective: "Read about sports and practice present simple negative sentences",
    grammarFocus: "Present Simple – Negative Sentences",
    reading: {
      text: `Every Saturday, Rami goes to the sports center near his house. The sports center is a large building with a swimming pool, a gym, and several courts for different sports.\n\nRami loves swimming. He swims for one hour every Saturday morning. The water in the pool is always warm and clean. Rami's swimming coach is called Mr Williams. He is very strict but also very helpful.\n\nRami does not like running very much. He thinks it is boring. He also does not play tennis because he finds it too difficult. However, he enjoys playing basketball with his older brother, Khalid.\n\nAfter swimming, Rami usually drinks some water and eats a banana. He does not eat junk food because his coach tells him to eat healthy food.\n\n"Sport is important for your body and your mind," Mr Williams always says. Rami agrees. He feels happy and strong after every visit to the sports center.`,
      topic: "Sports"
    },
    comprehension: [
      { q: "When does Rami go to the sports center?", type: "mc", options: ["Every Friday", "Every Saturday", "Every Sunday", "Every day"], answer: 1, explanation: "First sentence: 'Every Saturday, Rami goes to the sports center.'" },
      { q: "What sport does Rami love?", type: "mc", options: ["Running", "Tennis", "Swimming", "Football"], answer: 2, explanation: "The text says 'Rami loves swimming.'" },
      { q: "Rami likes running. True or False?", type: "tf", answer: "false", explanation: "The text says 'Rami does not like running very much. He thinks it is boring.'" },
      { q: "Who is Mr Williams?", type: "mc", options: ["Rami's father", "Rami's teacher", "Rami's swimming coach", "Rami's friend"], answer: 2, explanation: "The text says 'Rami's swimming coach is called Mr Williams.'" },
      { q: "What does Rami eat after swimming?", type: "mc", options: ["A sandwich", "A banana", "Chocolate", "Pizza"], answer: 1, explanation: "The text says 'Rami usually drinks some water and eats a banana.'" },
      { q: "How does Rami feel after visiting the sports center?", type: "mc", options: ["Tired and sad", "Bored", "Happy and strong", "Angry"], answer: 2, explanation: "Last sentence: 'He feels happy and strong after every visit.'" }
    ],
    grammar: {
      explanation: "To make a negative sentence in Present Simple:\n• For I/you/we/they: use do not (don't) + base verb\n• For he/she/it: use does not (doesn't) + base verb\n\nExamples:\n• I don't like running.\n• She doesn't play tennis.\n• They don't eat junk food.\n• He doesn't watch TV in the morning.",
      exercises: [
        { q: "Rami ___ like running.", options: ["don't", "doesn't", "isn't", "aren't"], answer: 1, explanation: "'Rami' = he, so we use 'doesn't' for negatives in present simple." },
        { q: "They ___ eat junk food.", options: ["don't", "doesn't", "isn't", "aren't"], answer: 0, explanation: "'They' is plural, so we use 'don't' (do not) — never 'doesn't'." },
        { q: "She ___ play basketball.", options: ["don't", "doesn't", "isn't", "not"], answer: 1, explanation: "'She' = he/she/it, so we need 'doesn't' (does not)." },
        { q: "I ___ want to go swimming today.", options: ["don't", "doesn't", "am not", "isn't"], answer: 0, explanation: "'I' takes 'don't' (do not) in present simple negatives." },
        { q: "He ___ have a tennis racket.", options: ["don't", "doesn't", "isn't", "haven't"], answer: 1, explanation: "'He' = he/she/it, so we use 'doesn't'. Note: the verb stays as 'have' (not 'has')." }
      ]
    },
    vocabulary: [
      { word: "strict", meaning: "expecting people to follow rules exactly", synonym: "firm", example: "The coach is very strict about being on time." },
      { word: "boring", meaning: "not interesting or exciting", synonym: "dull", example: "Rami thinks running is boring." },
      { word: "enjoy", meaning: "to get pleasure from something", synonym: "like", example: "He enjoys playing basketball." },
      { word: "healthy", meaning: "good for your body", synonym: "nutritious", example: "His coach tells him to eat healthy food." },
      { word: "court", meaning: "an area where sports like tennis or basketball are played", synonym: "pitch / field", example: "The sports center has several courts." }
    ],
    quiz: [
      { q: "She ___ like swimming.", options: ["don't", "doesn't", "isn't"], answer: 1, explanation: "'She' is he/she/it → use 'doesn't'. We use 'don't' only with I/you/we/they." },
      { q: "'Strict' means someone who ___.", options: ["is funny", "follows rules carefully", "is lazy", "is young"], answer: 1, explanation: "Strict means you expect rules to be followed exactly." },
      { q: "They ___ play football on Mondays.", options: ["doesn't", "don't", "isn't"], answer: 1, explanation: "'They' is plural → use 'don't' (not 'doesn't')." },
      { q: "The opposite of 'boring' is ___.", options: ["sad", "exciting", "difficult", "slow"], answer: 1, explanation: "'Exciting' is the opposite of boring — something exciting is very interesting." }
    ]
  },

  // DAY 3
  {
    day: 3, week: 1, title: "My Family",
    objective: "Read about families and learn present simple questions",
    grammarFocus: "Present Simple – Questions with Do/Does",
    reading: {
      text: `My name is Layla. I live with my family in a big house near the city center. There are six people in my family: my parents, my two brothers, my grandmother, and me.\n\nMy father works as an engineer. He designs buildings and bridges. He leaves for work early in the morning and comes home at six o'clock. My mother is a teacher at a primary school. She teaches young children how to read and write.\n\nMy older brother, Omar, is sixteen. He studies very hard because he wants to go to university. My younger brother, Yousef, is only eight. He loves playing with his toys and watching cartoons.\n\nMy grandmother lives with us too. She is seventy years old. She cooks the best food in the world! Every evening, we all sit together and eat dinner. After dinner, we talk about our day.\n\nDo I love my family? Yes, very much! We are happy together even when life is busy.`,
      topic: "Family"
    },
    comprehension: [
      { q: "How many people are in Layla's family?", type: "mc", options: ["Four", "Five", "Six", "Seven"], answer: 2, explanation: "The text says 'There are six people in my family.'" },
      { q: "What does Layla's father do?", type: "mc", options: ["He is a doctor", "He is an engineer", "He is a teacher", "He is a driver"], answer: 1, explanation: "The text says 'My father works as an engineer.'" },
      { q: "Layla's mother teaches at a secondary school. True or False?", type: "tf", answer: "false", explanation: "The text says 'My mother is a teacher at a primary school' — not secondary." },
      { q: "How old is Omar?", type: "mc", options: ["Eight", "Thirteen", "Sixteen", "Twenty"], answer: 2, explanation: "The text says 'My older brother, Omar, is sixteen.'" },
      { q: "What does Yousef like doing?", type: "mc", options: ["Studying hard", "Playing with toys and watching cartoons", "Cooking food", "Reading books"], answer: 1, explanation: "The text says 'He loves playing with his toys and watching cartoons.'" },
      { q: "What does the family do every evening?", type: "mc", options: ["Watch TV", "Go for a walk", "Sit together and eat dinner", "Play games"], answer: 2, explanation: "The text says 'Every evening, we all sit together and eat dinner.'" }
    ],
    grammar: {
      explanation: "To make questions in Present Simple:\n• For I/you/we/they: Do + subject + base verb?\n• For he/she/it: Does + subject + base verb?\n\nExamples:\n• Do you like pizza?\n• Does she play the piano?\n• Do they live near the school?\n• Does he speak Arabic?",
      exercises: [
        { q: "___ your father work as an engineer?", options: ["Do", "Does", "Is", "Are"], answer: 1, explanation: "'Your father' = he, so questions use 'Does' in present simple." },
        { q: "___ you live in a big house?", options: ["Do", "Does", "Is", "Are"], answer: 0, explanation: "'You' takes 'Do' for questions in present simple." },
        { q: "___ she teach at a primary school?", options: ["Do", "Does", "Is", "Are"], answer: 1, explanation: "'She' = he/she/it → use 'Does' for questions." },
        { q: "___ they eat dinner together?", options: ["Do", "Does", "Is", "Are"], answer: 0, explanation: "'They' is plural → use 'Do' for questions." },
        { q: "___ he want to go to university?", options: ["Do", "Does", "Is", "Are"], answer: 1, explanation: "'He' = he/she/it → 'Does'. Note the main verb stays as 'want' (not 'wants')." }
      ]
    },
    vocabulary: [
      { word: "engineer", meaning: "a person who designs and builds things like buildings, roads, or machines", synonym: "designer", example: "My father works as an engineer." },
      { word: "designs", meaning: "makes plans or drawings for how something will be built", synonym: "plans", example: "He designs buildings and bridges." },
      { word: "primary", meaning: "the first level of school for young children", synonym: "elementary", example: "She teaches at a primary school." },
      { word: "university", meaning: "a place where people study after secondary school", synonym: "college", example: "Omar wants to go to university." },
      { word: "cartoons", meaning: "animated shows, usually funny, for children or young people", synonym: "animations", example: "Yousef loves watching cartoons." }
    ],
    quiz: [
      { q: "___ he study hard?", options: ["Do", "Does", "Is"], answer: 1, explanation: "'He' is he/she/it → use 'Does' for present simple questions." },
      { q: "An 'engineer' is someone who ___.", options: ["teaches children", "designs buildings", "cooks food", "drives a bus"], answer: 1, explanation: "Engineers design and build structures like buildings, bridges, and machines." },
      { q: "___ they eat together every evening?", options: ["Do", "Does", "Is"], answer: 0, explanation: "'They' is plural → use 'Do' (not 'Does')." },
      { q: "'Primary school' is for ___ children.", options: ["old", "young", "tall", "fast"], answer: 1, explanation: "Primary (or elementary) school is the first stage — for young children aged about 5-11." }
    ]
  },

  // DAY 4
  {
    day: 4, week: 1, title: "The Weather Today",
    objective: "Read about weather and learn articles (a, an, the)",
    grammarFocus: "Articles – a, an, the",
    reading: {
      text: `The weather changes a lot in Britain. In the morning, it can be sunny. By the afternoon, it can be rainy. People in Britain always check the weather forecast before they go out.\n\nToday is a cold day. The sky is grey, and there are many clouds. It is not raining yet, but it might rain later. The temperature is about 8 degrees, which is quite normal for this time of year.\n\nEmma is getting ready for school. She puts on a warm jacket and takes an umbrella, just in case. "Mum, do I need a scarf?" she asks. "Yes, it's an especially cold morning today," her mum replies.\n\nAt school, Emma and her classmates talk about the weather. "I love sunny days," says Tom. "I prefer rainy days because I like the sound of rain," says Mia. Emma thinks about it. "I like all types of weather," she says, "but I love snow the most!"\n\nThe teacher smiles and says, "In Britain, the weather is never boring!"`,
      topic: "Weather & Daily Life"
    },
    comprehension: [
      { q: "What is the weather like in Britain?", type: "mc", options: ["Always sunny", "Always rainy", "It changes a lot", "Always cold"], answer: 2, explanation: "First sentence: 'The weather changes a lot in Britain.'" },
      { q: "What is the temperature today in the story?", type: "mc", options: ["5 degrees", "8 degrees", "12 degrees", "15 degrees"], answer: 1, explanation: "The text says 'The temperature is about 8 degrees.'" },
      { q: "What does Emma take to school?", type: "mc", options: ["A hat", "A warm jacket and an umbrella", "Sunglasses", "A raincoat"], answer: 1, explanation: "The text says 'She puts on a warm jacket and takes an umbrella.'" },
      { q: "Tom prefers rainy days. True or False?", type: "tf", answer: "false", explanation: "Tom says 'I love sunny days.' It's Mia who prefers rainy days." },
      { q: "What type of weather does Emma love the most?", type: "mc", options: ["Sunny days", "Rainy days", "Snow", "Windy days"], answer: 2, explanation: "Emma says 'I love snow the most!'" },
      { q: "What does the teacher say about British weather?", type: "mc", options: ["It is terrible", "It is always hot", "It is never boring", "It is dangerous"], answer: 2, explanation: "The teacher says 'In Britain, the weather is never boring!'" }
    ],
    grammar: {
      explanation: "Articles are small words we use before nouns:\n\n• 'a' – before a consonant sound (a book, a cold day)\n• 'an' – before a vowel sound (an umbrella, an apple)\n• 'the' – when we talk about something specific or already known (the sky, the weather)\n\nExamples:\n• She takes an umbrella.\n• It is a cold day.\n• The temperature is 8 degrees.\n• He is the tallest boy in the class.",
      exercises: [
        { q: "She puts on ___ warm jacket.", options: ["a", "an", "the", "—"], answer: 0, explanation: "'Warm' starts with a consonant sound /w/, so we use 'a' (not 'an')." },
        { q: "Emma takes ___ umbrella to school.", options: ["a", "an", "the", "—"], answer: 1, explanation: "'Umbrella' starts with a vowel sound /ʌ/, so we use 'an'." },
        { q: "___ sky is grey today.", options: ["A", "An", "The", "—"], answer: 2, explanation: "We use 'the' because there is only one sky — it's specific and known." },
        { q: "He eats ___ apple every morning.", options: ["a", "an", "the", "—"], answer: 1, explanation: "'Apple' starts with a vowel sound /æ/, so we use 'an'." },
        { q: "It is ___ especially cold morning.", options: ["a", "an", "the", "—"], answer: 1, explanation: "'Especially' starts with a vowel sound /ɪ/, so we use 'an'." }
      ]
    },
    vocabulary: [
      { word: "forecast", meaning: "a report that says what the weather will be like", synonym: "prediction", example: "People check the weather forecast before going out." },
      { word: "temperature", meaning: "how hot or cold something is", synonym: "heat level", example: "The temperature is about 8 degrees." },
      { word: "umbrella", meaning: "a thing you hold over your head to stay dry in the rain", synonym: "—", example: "Emma takes an umbrella, just in case." },
      { word: "prefer", meaning: "to like one thing more than another", synonym: "favour", example: "I prefer rainy days." },
      { word: "especially", meaning: "more than usual; very much", synonym: "particularly", example: "It's an especially cold morning today." }
    ],
    quiz: [
      { q: "We use 'an' before words that start with ___.", options: ["a consonant sound", "a vowel sound", "the letter 's'", "any letter"], answer: 1, explanation: "'An' goes before vowel sounds (a, e, i, o, u): an apple, an egg, an idea." },
      { q: "A 'forecast' tells us about ___.", options: ["food", "future weather", "school times", "sports results"], answer: 1, explanation: "A weather forecast is a prediction about future weather conditions." },
      { q: "He is ___ best player on ___ team.", options: ["a / a", "the / the", "an / the", "a / the"], answer: 1, explanation: "'The best' — we use 'the' with superlatives. 'The team' — a specific team already known." },
      { q: "'Prefer' means to ___ one thing more.", options: ["like", "hate", "forget", "buy"], answer: 0, explanation: "'Prefer' means to like one thing more than another: 'I prefer tea to coffee.'" }
    ]
  },

  // DAY 5
  {
    day: 5, week: 1, title: "Shopping for School Supplies",
    objective: "Read about shopping and learn prepositions of place",
    grammarFocus: "Prepositions of Place – in, on, at, under, next to, between",
    reading: {
      text: `It is the first week of September, and Fatima needs new school supplies. She goes to a big shop in the city center with her mother.\n\nThe shop is very large. The pens and pencils are on the first floor. The notebooks and folders are on the second floor. Fatima walks around and looks at everything carefully.\n\n"I need a new pencil case," says Fatima. She finds a nice blue one on the shelf next to the rulers. It costs three pounds. "Can I have this one, Mum?" she asks. Her mother says yes.\n\nFatima also picks up a pack of colored pencils, two notebooks, and a rubber. Her mother finds a calculator on the table near the door. "You will need this for maths," she says.\n\nAt the checkout, the total is twelve pounds. Fatima's mother pays, and they leave the shop. On the way home, Fatima organizes her new supplies in her backpack.\n\n"I'm ready for school now!" she says with a big smile.`,
      topic: "Daily Life & Shopping"
    },
    comprehension: [
      { q: "When does Fatima go shopping?", type: "mc", options: ["In June", "In September", "In December", "In March"], answer: 1, explanation: "The text says 'It is the first week of September.'" },
      { q: "Where is the shop?", type: "mc", options: ["Near her school", "In the city center", "Next to her house", "In another city"], answer: 1, explanation: "The text says 'She goes to a big shop in the city center.'" },
      { q: "What color is Fatima's new pencil case?", type: "mc", options: ["Red", "Green", "Blue", "Yellow"], answer: 2, explanation: "The text says 'She finds a nice blue one on the shelf.'" },
      { q: "The pencil case costs twelve pounds. True or False?", type: "tf", answer: "false", explanation: "The pencil case costs three pounds. Twelve pounds is the total for everything." },
      { q: "What does Fatima's mother find for maths?", type: "mc", options: ["A ruler", "A textbook", "A calculator", "A notebook"], answer: 2, explanation: "The text says 'Her mother finds a calculator... You will need this for maths.'" },
      { q: "How does Fatima feel at the end?", type: "mc", options: ["Sad", "Tired", "Ready and happy", "Worried"], answer: 2, explanation: "She says 'I'm ready for school now!' with 'a big smile' — she's happy and prepared." }
    ],
    grammar: {
      explanation: "Prepositions of place tell us WHERE something is:\n\n• in – inside something (in the box, in the city)\n• on – on a surface (on the table, on the shelf)\n• at – at a point or place (at school, at the door)\n• under – below something (under the bed)\n• next to – beside something (next to the rulers)\n• between – in the middle of two things (between the books)\n\nExamples:\n• The pens are on the shelf.\n• She is at the shop.\n• The ball is under the chair.",
      exercises: [
        { q: "The pens are ___ the first floor.", options: ["in", "on", "at", "under"], answer: 1, explanation: "We say 'on a floor' because a floor is a surface/level: on the first floor." },
        { q: "She finds the pencil case ___ the shelf.", options: ["in", "on", "at", "under"], answer: 1, explanation: "'On the shelf' — the shelf is a surface where objects sit." },
        { q: "The calculator is ___ the table.", options: ["in", "on", "at", "under"], answer: 1, explanation: "'On the table' — the calculator is on top of the table surface." },
        { q: "The shop is ___ the city center.", options: ["in", "on", "at", "under"], answer: 0, explanation: "We use 'in' for areas and enclosed spaces: in the city, in the center." },
        { q: "The pencil case is ___ the rulers.", options: ["under", "on", "next to", "at"], answer: 2, explanation: "'Next to' means beside/alongside. The pencil case is next to (beside) the rulers." }
      ]
    },
    vocabulary: [
      { word: "supplies", meaning: "things you need for a purpose (like school supplies: pens, paper, etc.)", synonym: "materials", example: "Fatima needs new school supplies." },
      { word: "shelf", meaning: "a flat board fixed to a wall or in a cupboard for putting things on", synonym: "rack", example: "The pencil case is on the shelf." },
      { word: "checkout", meaning: "the place in a shop where you pay for things", synonym: "till / counter", example: "At the checkout, the total is twelve pounds." },
      { word: "organizes", meaning: "puts things in a neat and useful order", synonym: "arranges", example: "Fatima organizes her supplies in her backpack." },
      { word: "rubber", meaning: "a small piece of soft material used to remove pencil marks (British English)", synonym: "eraser", example: "She picks up a rubber for her mistakes." }
    ],
    quiz: [
      { q: "The books are ___ the bag.", options: ["in", "on", "at"], answer: 0, explanation: "'In' means inside — the books are inside the bag." },
      { q: "'Supplies' means ___.", options: ["food you eat", "things you need", "places you visit", "games you play"], answer: 1, explanation: "Supplies are items you need for a task, like school supplies (pens, notebooks)." },
      { q: "The lamp is ___ the desk.", options: ["in", "on", "at"], answer: 1, explanation: "'On' means on top of a surface — the lamp sits on the desk." },
      { q: "In British English, a 'rubber' is used to ___.", options: ["write", "cut", "remove pencil marks", "color"], answer: 2, explanation: "In British English, 'rubber' = eraser — used to remove pencil marks. Americans say 'eraser'." }
    ]
  },

  // DAY 6
  {
    day: 6, week: 1, title: "Technology and Teens",
    objective: "Read about technology and learn subject-verb agreement",
    grammarFocus: "Subject-Verb Agreement",
    reading: {
      text: `Technology plays a big role in the lives of teenagers today. Most students use smartphones, tablets, and laptops every day. They use these devices for schoolwork, entertainment, and staying in touch with friends.\n\nA recent survey at Riverside School shows that students spend about three hours a day on their phones. Some students use their phones to study. They watch educational videos and use learning apps. Other students use their phones mostly for social media and games.\n\nMr Ahmed, a technology teacher, believes that technology is useful but needs balance. "A smartphone helps you learn new things," he says. "But too much screen time is not good for your eyes or your sleep."\n\nSome schools have rules about phone use. Students are not allowed to use phones during lessons. They keep their phones in their bags or lockers. This helps them focus on their studies.\n\nMany parents also set rules at home. For example, no phones at the dinner table and no screens after nine o'clock. These rules help teenagers have a healthy relationship with technology.`,
      topic: "Technology"
    },
    comprehension: [
      { q: "What do most students use every day?", type: "mc", options: ["Only books", "Smartphones, tablets, and laptops", "Only TVs", "Newspapers"], answer: 1, explanation: "The text says 'Most students use smartphones, tablets, and laptops every day.'" },
      { q: "How many hours do students spend on their phones daily?", type: "mc", options: ["One hour", "Two hours", "Three hours", "Five hours"], answer: 2, explanation: "The text says 'students spend about three hours a day on their phones.'" },
      { q: "Mr Ahmed thinks technology is completely bad. True or False?", type: "tf", answer: "false", explanation: "He says technology 'is useful but needs balance' — not completely bad." },
      { q: "What happens with phones during lessons at some schools?", type: "mc", options: ["Students can use them freely", "Students keep them in bags or lockers", "Teachers collect them", "They are turned off"], answer: 1, explanation: "The text says 'They keep their phones in their bags or lockers.'" },
      { q: "What rule do some parents set at home?", type: "mc", options: ["No homework", "No phones at the dinner table", "No reading", "No sports"], answer: 1, explanation: "The text says 'no phones at the dinner table and no screens after nine.'" },
      { q: "What is the main idea of the text?", type: "mc", options: ["Technology is always bad", "Teens should use technology with balance", "All students play games", "Phones should be banned"], answer: 1, explanation: "The key message is balance — technology is useful but needs limits." }
    ],
    grammar: {
      explanation: "Subject-Verb Agreement means the verb must match the subject:\n\n• Singular subject (he/she/it/one thing) → singular verb (adds -s)\n  - The boy plays football.\n  - Technology helps students.\n\n• Plural subject (they/we/two or more things) → plural verb (no -s)\n  - The boys play football.\n  - Students use smartphones.\n\nRemember: I → don't add -s | You → don't add -s",
      exercises: [
        { q: "Technology ___ a big role in teens' lives.", options: ["play", "plays", "playing", "played"], answer: 1, explanation: "'Technology' = it (singular subject), so the verb needs -s: plays." },
        { q: "Students ___ about three hours on their phones.", options: ["spend", "spends", "spending", "spent"], answer: 0, explanation: "'Students' = they (plural), so no -s: spend." },
        { q: "A smartphone ___ you learn new things.", options: ["help", "helps", "helping", "helped"], answer: 1, explanation: "'A smartphone' = it (singular), so we add -s: helps." },
        { q: "Many parents ___ rules at home.", options: ["set", "sets", "setting", "setted"], answer: 0, explanation: "'Many parents' = they (plural), so we use the base verb: set." },
        { q: "The survey ___ interesting results.", options: ["show", "shows", "showing", "showed"], answer: 1, explanation: "'The survey' = it (singular), so it needs -s: shows." }
      ]
    },
    vocabulary: [
      { word: "survey", meaning: "a set of questions asked to many people to find out their opinions", synonym: "poll", example: "A recent survey shows students spend three hours on phones." },
      { word: "devices", meaning: "electronic machines like phones, tablets, and computers", synonym: "gadgets", example: "They use these devices for schoolwork." },
      { word: "balance", meaning: "the right amount of different things; not too much of one thing", synonym: "moderation", example: "Technology needs balance." },
      { word: "allowed", meaning: "permitted; given permission to do something", synonym: "permitted", example: "Students are not allowed to use phones in lessons." },
      { word: "focus", meaning: "to give full attention to something", synonym: "concentrate", example: "This helps them focus on their studies." }
    ],
    quiz: [
      { q: "She ___ her phone for studying.", options: ["use", "uses", "using"], answer: 1, explanation: "'She' is singular → the verb gets -s: uses." },
      { q: "A 'device' is ___.", options: ["a type of food", "an electronic machine", "a sport", "a subject"], answer: 1, explanation: "A device is an electronic machine like a phone, tablet, or laptop." },
      { q: "The students ___ their phones in their bags.", options: ["keep", "keeps", "keeping"], answer: 0, explanation: "'The students' is plural → no -s on the verb: keep." },
      { q: "'Balance' means having the ___ amount.", options: ["wrong", "right", "biggest", "smallest"], answer: 1, explanation: "Balance means the right amount — not too much and not too little." }
    ]
  },

  // DAY 7 - WEEKLY REVIEW
  {
    day: 7, week: 1, title: "Week 1 Review & Mini Test",
    objective: "Review everything from Week 1: present simple, articles, prepositions, subject-verb agreement",
    grammarFocus: "Week 1 Review",
    reading: {
      text: `It is Friday afternoon, and the students at Park View School are excited. The week is almost over! Let's meet some of them.\n\nAli is in Year 7. He comes from a big family. His father is a pilot, and his mother is a nurse. Ali enjoys playing football and reading comic books. This week, he learned new vocabulary in English class. "I didn't know the word 'temperature' before," he says. "Now I use it every day!"\n\nSophie is also in Year 7. She is very good at science, but she finds grammar difficult. "I always forget: does he or do he?" she laughs. Her teacher helped her this week, and now she feels more confident.\n\nKhalid likes technology. He spends time on his tablet every evening, but his parents set a time limit. "I'm allowed one hour for games and one hour for studying," he says. Khalid thinks this is fair.\n\nAll three students agree on one thing: learning gets easier when you practice a little every day. "Small steps make a big difference," their teacher always says.`,
      topic: "School Life – Review"
    },
    comprehension: [
      { q: "What day is it in the story?", type: "mc", options: ["Monday", "Wednesday", "Friday", "Sunday"], answer: 2, explanation: "First sentence: 'It is Friday afternoon.'" },
      { q: "What is Ali's father's job?", type: "mc", options: ["A teacher", "A pilot", "An engineer", "A doctor"], answer: 1, explanation: "The text says 'His father is a pilot.'" },
      { q: "Sophie finds grammar easy. True or False?", type: "tf", answer: "false", explanation: "The text says 'she finds grammar difficult' — the opposite of easy." },
      { q: "How much time is Khalid allowed for games?", type: "mc", options: ["30 minutes", "One hour", "Two hours", "Three hours"], answer: 1, explanation: "Khalid says 'I'm allowed one hour for games.'" },
      { q: "What do all three students agree on?", type: "mc", options: ["School is boring", "Learning gets easier with practice", "Grammar is easy", "Technology is bad"], answer: 1, explanation: "The text says 'learning gets easier when you practice a little every day.'" },
      { q: "What does their teacher say about learning?", type: "mc", options: ["It is hard", "Small steps make a big difference", "You need a computer", "Read more books"], answer: 1, explanation: "Their teacher says 'Small steps make a big difference.'" }
    ],
    grammar: {
      explanation: "Week 1 Review:\n\n1. Present Simple (+): He plays, She works, They eat\n2. Present Simple (−): He doesn't play, They don't eat\n3. Present Simple (?): Does he play? Do they eat?\n4. Articles: a (consonant), an (vowel), the (specific)\n5. Prepositions: in, on, at, under, next to, between\n6. Subject-Verb Agreement: He plays / They play",
      exercises: [
        { q: "She ___ to school every day.", options: ["go", "goes", "going", "gone"], answer: 1, explanation: "'She' = singular → add -s: goes. This is a daily habit." },
        { q: "They ___ eat lunch at school.", options: ["don't", "doesn't", "isn't", "aren't"], answer: 0, explanation: "'They' is plural → use 'don't' for negative present simple." },
        { q: "___ he play football?", options: ["Do", "Does", "Is", "Are"], answer: 1, explanation: "'He' is he/she/it → use 'Does' for present simple questions." },
        { q: "I need ___ umbrella today.", options: ["a", "an", "the", "—"], answer: 1, explanation: "'Umbrella' starts with a vowel sound → use 'an'." },
        { q: "The book is ___ the table.", options: ["in", "on", "at", "to"], answer: 1, explanation: "'On the table' — the book is on the surface of the table." },
        { q: "The children ___ in the park every afternoon.", options: ["play", "plays", "playing", "played"], answer: 0, explanation: "'The children' = they (plural) → no -s: play." }
      ]
    },
    vocabulary: [
      { word: "confident", meaning: "feeling sure about your own abilities", synonym: "self-assured", example: "Sophie feels more confident after her teacher helped her." },
      { word: "limit", meaning: "the maximum amount allowed", synonym: "restriction", example: "His parents set a time limit." },
      { word: "fair", meaning: "reasonable and just; treating everyone equally", synonym: "reasonable", example: "Khalid thinks the rules are fair." },
      { word: "practice", meaning: "to do something again and again to get better at it", synonym: "train", example: "Learning gets easier when you practice every day." },
      { word: "difference", meaning: "the way in which things are not the same; a change", synonym: "change", example: "Small steps make a big difference." }
    ],
    quiz: [
      { q: "She ___ like cold weather.", options: ["don't", "doesn't", "isn't"], answer: 1, explanation: "'She' is singular → use 'doesn't' (not 'don't')." },
      { q: "___ they go to the park?", options: ["Do", "Does", "Is"], answer: 0, explanation: "'They' is plural → use 'Do' for questions." },
      { q: "The cat is ___ the bed.", options: ["in", "on", "under"], answer: 2, explanation: "'Under the bed' means below the bed." },
      { q: "He ___ an apple every morning.", options: ["eat", "eats", "eating"], answer: 1, explanation: "'He' is singular → verb needs -s: eats." },
      { q: "'Confident' means feeling ___.", options: ["scared", "sure", "tired", "hungry"], answer: 1, explanation: "Confident means believing in your own abilities — feeling sure." },
      { q: "I have ___ older sister.", options: ["a", "an", "the"], answer: 1, explanation: "'Older' starts with a vowel sound /oʊ/ → use 'an'." }
    ]
  },

  // ===================== WEEK 2: BUILDING SKILLS =====================
  // DAY 8
  {
    day: 8, week: 2, title: "The School Trip",
    objective: "Read a longer text about a trip and learn past simple (regular verbs)",
    grammarFocus: "Past Simple – Regular Verbs",
    reading: {
      text: `Last Thursday, the Year 7 students at Oakwood School went on a school trip to the Natural History Museum. The students were very excited because they had been looking forward to it all week.\n\nThe bus arrived at the school at 8:30 in the morning. The students climbed on and sat with their friends. The journey lasted about forty-five minutes. During the trip, they talked, laughed, and played word games.\n\nWhen they arrived at the museum, a guide welcomed them. She showed them around the different sections. First, they visited the dinosaur section. The students stared at the huge skeletons and asked many questions. Then they walked to the ocean life section, where they watched a short film about whales.\n\nAt lunchtime, the students relaxed in the museum garden. They opened their packed lunches and shared snacks with each other. After lunch, they visited the gift shop. Many students purchased postcards and small toys.\n\nThe bus returned to school at 3 o'clock. Everyone was tired but happy. "That was the best trip ever!" said Maya. The teacher smiled and said, "I'm glad you all enjoyed it."`,
      topic: "School Life & Trips"
    },
    comprehension: [
      { q: "Where did the students go?", type: "mc", options: ["A zoo", "A park", "The Natural History Museum", "A farm"], answer: 2, explanation: "The text says 'went on a school trip to the Natural History Museum.'" },
      { q: "How long was the bus journey?", type: "mc", options: ["20 minutes", "30 minutes", "45 minutes", "60 minutes"], answer: 2, explanation: "The text says 'The journey lasted about forty-five minutes.'" },
      { q: "What did the students see first at the museum?", type: "mc", options: ["Ocean life", "Dinosaurs", "Birds", "Insects"], answer: 1, explanation: "The text says 'First, they visited the dinosaur section.'" },
      { q: "The students bought gifts from the museum shop. True or False?", type: "tf", answer: "true", explanation: "The text says 'Many students purchased postcards and small toys' from the gift shop." },
      { q: "What time did the bus return to school?", type: "mc", options: ["2 o'clock", "3 o'clock", "4 o'clock", "5 o'clock"], answer: 1, explanation: "The text says 'The bus returned to school at 3 o'clock.'" },
      { q: "How did the students feel at the end?", type: "mc", options: ["Bored", "Angry", "Tired but happy", "Sad"], answer: 2, explanation: "The text says 'Everyone was tired but happy.'" }
    ],
    grammar: {
      explanation: "We use the Past Simple to talk about finished actions in the past.\n\nFor regular verbs, add -ed:\n• walk → walked\n• play → played\n• arrive → arrived\n• climb → climbed\n\nSpelling rules:\n• If the verb ends in -e, just add -d: arrive → arrived\n• If the verb ends in consonant + y, change y to i and add -ed: carry → carried\n• If the verb is short (CVC), double the last letter: stop → stopped",
      exercises: [
        { q: "The bus ___ at the school at 8:30. (arrive)", options: ["arrive", "arrived", "arrives", "arriving"], answer: 1, explanation: "'Last Thursday' tells us it's past tense. 'Arrive' ends in -e, so just add -d: arrived." },
        { q: "The students ___ at the huge skeletons. (stare)", options: ["stare", "stared", "stares", "staring"], answer: 1, explanation: "Past tense of 'stare': stare ends in -e, so add -d: stared." },
        { q: "They ___ their packed lunches. (open)", options: ["open", "opened", "opens", "opening"], answer: 1, explanation: "Past tense of 'open': add -ed: opened." },
        { q: "The journey ___ about forty-five minutes. (last)", options: ["last", "lasted", "lasts", "lasting"], answer: 1, explanation: "Past tense of 'last': add -ed: lasted." },
        { q: "Many students ___ postcards. (purchase)", options: ["purchase", "purchased", "purchases", "purchasing"], answer: 1, explanation: "Past tense of 'purchase': add -d (ends in -e): purchased." }
      ]
    },
    vocabulary: [
      { word: "journey", meaning: "travelling from one place to another", synonym: "trip", example: "The journey lasted about forty-five minutes." },
      { word: "guide", meaning: "a person who shows visitors around a place", synonym: "tour leader", example: "A guide welcomed them at the museum." },
      { word: "skeletons", meaning: "the set of bones inside a body", synonym: "bones", example: "The students stared at the huge dinosaur skeletons." },
      { word: "purchased", meaning: "bought something", synonym: "bought", example: "Many students purchased postcards." },
      { word: "relaxed", meaning: "rested and became less stressed", synonym: "rested", example: "The students relaxed in the museum garden." }
    ],
    quiz: [
      { q: "She ___ to school yesterday. (walk)", options: ["walk", "walked", "walks"], answer: 1, explanation: "'Yesterday' = past tense. Walk + -ed = walked." },
      { q: "A 'guide' is someone who ___.", options: ["drives a bus", "shows visitors around", "cooks food", "fixes things"], answer: 1, explanation: "A guide shows people around a place and explains things." },
      { q: "They ___ the film about whales. (watch)", options: ["watch", "watched", "watches"], answer: 1, explanation: "Past tense: watch + -ed = watched." },
      { q: "'Journey' means ___.", options: ["a type of food", "travelling from one place to another", "a kind of game", "a school subject"], answer: 1, explanation: "A journey is the act of travelling from one place to another." }
    ]
  },

  // DAY 9
  {
    day: 9, week: 2, title: "A Special Weekend",
    objective: "Read about weekend activities and learn past simple (irregular verbs)",
    grammarFocus: "Past Simple – Irregular Verbs",
    reading: {
      text: `Last weekend was very special for Noor and her family. On Saturday morning, they all got up early and drove to the countryside. Noor's father had planned a surprise picnic near a beautiful lake.\n\nWhen they arrived, the sun was shining and the air felt fresh and clean. Noor's mother spread a large blanket on the grass. She took sandwiches, fruit, juice, and cake out of a big basket.\n\n"This is wonderful!" said Noor. She ran towards the lake and saw many ducks swimming in the water. Her little brother, Sami, threw small pieces of bread to the ducks. They ate the bread quickly.\n\nAfter lunch, Noor and Sami flew a kite. The wind was strong, so the kite went very high in the sky. Their father took photos of them. "You both look so happy," he said.\n\nIn the afternoon, they sat by the lake and talked about their favorite memories. Noor's mother told funny stories from her childhood. Everyone laughed a lot.\n\nThey left the lake at five o'clock and drove home. Noor fell asleep in the car. It was a perfect day that she would never forget.`,
      topic: "Family & Weekends"
    },
    comprehension: [
      { q: "Where did Noor's family go?", type: "mc", options: ["The beach", "The countryside near a lake", "A theme park", "A shopping mall"], answer: 1, explanation: "The text says 'they drove to the countryside' near 'a beautiful lake.'" },
      { q: "Who planned the picnic?", type: "mc", options: ["Noor", "Noor's mother", "Noor's father", "Sami"], answer: 2, explanation: "The text says 'Noor's father had planned a surprise picnic.'" },
      { q: "What did Sami throw to the ducks?", type: "mc", options: ["Stones", "Bread", "Fruit", "Leaves"], answer: 1, explanation: "The text says 'Sami threw small pieces of bread to the ducks.'" },
      { q: "The kite did not go high because there was no wind. True or False?", type: "tf", answer: "false", explanation: "The text says 'The wind was strong, so the kite went very high.' The opposite!" },
      { q: "What did Noor's mother tell by the lake?", type: "mc", options: ["Scary stories", "Funny stories from her childhood", "News stories", "Bedtime stories"], answer: 1, explanation: "The text says 'Noor's mother told funny stories from her childhood.'" },
      { q: "What happened to Noor in the car on the way home?", type: "mc", options: ["She read a book", "She sang songs", "She fell asleep", "She played games"], answer: 2, explanation: "The text says 'Noor fell asleep in the car.'" }
    ],
    grammar: {
      explanation: "Some verbs are irregular in the past simple. They don't follow the -ed rule.\n\nCommon irregular verbs:\n• go → went\n• get → got\n• see → saw\n• take → took\n• eat → ate\n• run → ran\n• throw → threw\n• drive → drove\n• feel → felt\n• fall → fell\n• say → said\n• tell → told\n• sit → sat\n• have → had\n• make → made",
      exercises: [
        { q: "They ___ to the countryside last Saturday. (go)", options: ["go", "went", "goes", "going"], answer: 1, explanation: "'Go' is irregular: go → went. You must memorise this — there is no 'goed'." },
        { q: "Noor ___ many ducks in the lake. (see)", options: ["see", "saw", "sees", "seeing"], answer: 1, explanation: "'See' is irregular: see → saw. Not 'seed' or 'seeed'." },
        { q: "Her mother ___ sandwiches out of the basket. (take)", options: ["take", "took", "takes", "taking"], answer: 1, explanation: "'Take' is irregular: take → took." },
        { q: "The ducks ___ the bread quickly. (eat)", options: ["eat", "ate", "eats", "eating"], answer: 1, explanation: "'Eat' is irregular: eat → ate (pronounced 'et')." },
        { q: "Noor ___ asleep in the car. (fall)", options: ["fall", "fell", "falls", "falling"], answer: 1, explanation: "'Fall' is irregular: fall → fell." }
      ]
    },
    vocabulary: [
      { word: "countryside", meaning: "land outside cities and towns with farms, fields, and nature", synonym: "rural area", example: "They drove to the countryside." },
      { word: "spread", meaning: "to open something out flat over a surface", synonym: "laid out", example: "She spread a large blanket on the grass." },
      { word: "blanket", meaning: "a large piece of soft cloth used for warmth or sitting on", synonym: "cover", example: "Noor's mother spread a blanket on the grass." },
      { word: "memories", meaning: "things you remember from the past", synonym: "recollections", example: "They talked about their favorite memories." },
      { word: "childhood", meaning: "the time when you are a child", synonym: "early years", example: "Her mother told stories from her childhood." }
    ],
    quiz: [
      { q: "She ___ a big cake yesterday. (make)", options: ["make", "made", "makes"], answer: 1, explanation: "'Make' is irregular: make → made. Not 'maked'." },
      { q: "'Countryside' is the area ___.", options: ["inside a city", "outside cities", "under the sea", "in the sky"], answer: 1, explanation: "The countryside is rural land outside cities — with farms, fields, and nature." },
      { q: "He ___ to the park last Sunday. (go)", options: ["go", "went", "goes"], answer: 1, explanation: "'Go' is irregular: go → went. 'Last Sunday' confirms past tense." },
      { q: "'Memories' are things you ___.", options: ["buy", "eat", "remember", "forget"], answer: 2, explanation: "Memories are things stored in your mind that you remember from the past." }
    ]
  },

  // DAY 10
  {
    day: 10, week: 2, title: "Healthy Eating",
    objective: "Read about food and health, and learn countable vs uncountable nouns",
    grammarFocus: "Countable and Uncountable Nouns",
    reading: {
      text: `Eating well is very important for young people. When you eat healthy food, your body gets the energy it needs to study, play sports, and grow properly.\n\nThere are different food groups that you should eat every day. First, you need fruits and vegetables. Try to eat at least five portions a day. Apples, bananas, carrots, and tomatoes are all excellent choices.\n\nSecond, you need protein. This comes from meat, fish, eggs, and beans. Protein helps your muscles grow strong. Third, you need carbohydrates for energy. Bread, rice, pasta, and potatoes give you the energy to get through the day.\n\nYou also need some dairy products like milk, cheese, and yoghurt. These contain calcium, which is good for your bones and teeth.\n\nWater is the best drink for your body. You should drink at least six glasses of water every day. Try to avoid too much sugar in your drinks.\n\nDr Sarah, a school doctor, says, "Eating well doesn't mean eating boring food. You can make healthy food tasty and fun. Try new recipes and mix different colors on your plate!"`,
      topic: "Health & Food"
    },
    comprehension: [
      { q: "Why is healthy eating important for young people?", type: "mc", options: ["To look good", "To get energy for study, sports, and growth", "To spend money", "To please their parents"], answer: 1, explanation: "The text says your body needs energy 'to study, play sports, and grow properly.'" },
      { q: "How many portions of fruit and vegetables should you eat daily?", type: "mc", options: ["Two", "Three", "Five", "Ten"], answer: 2, explanation: "The text says 'Try to eat at least five portions a day.'" },
      { q: "Protein helps your muscles grow. True or False?", type: "tf", answer: "true", explanation: "The text says 'Protein helps your muscles grow strong.'" },
      { q: "Which food group gives you energy?", type: "mc", options: ["Protein", "Dairy", "Carbohydrates", "Vitamins"], answer: 2, explanation: "The text says 'you need carbohydrates for energy.'" },
      { q: "How many glasses of water should you drink daily?", type: "mc", options: ["Two", "Four", "Six", "Eight"], answer: 2, explanation: "The text says 'drink at least six glasses of water every day.'" },
      { q: "What does Dr Sarah say about healthy food?", type: "mc", options: ["It is always boring", "It can be tasty and fun", "It is expensive", "You should eat less"], answer: 1, explanation: "Dr Sarah says 'You can make healthy food tasty and fun.'" }
    ],
    grammar: {
      explanation: "Countable nouns can be counted (one apple, two apples).\nUncountable nouns cannot be counted (water, rice, bread).\n\nWith countable nouns:\n• Use a/an: an apple, a carrot\n• Use many/few: many eggs, few tomatoes\n• Use numbers: three bananas\n\nWith uncountable nouns:\n• Don't use a/an\n• Use much/little: much water, little rice\n• Use some/any: some bread, any milk\n\nSome/any work with both:\n• some apples (countable) / some water (uncountable)\n• any questions (countable) / any sugar (uncountable)",
      exercises: [
        { q: "How ___ water do you drink every day?", options: ["many", "much", "few", "a"], answer: 1, explanation: "'Water' is uncountable → use 'much'. 'Many' is for countable nouns." },
        { q: "There are ___ apples in the basket.", options: ["much", "many", "a", "little"], answer: 1, explanation: "'Apples' is countable (you can count them) → use 'many'." },
        { q: "I don't have ___ milk in the fridge.", options: ["many", "much", "few", "a"], answer: 1, explanation: "'Milk' is uncountable → use 'much'. You can't say 'many milk'." },
        { q: "She eats ___ vegetables every day.", options: ["much", "a", "some", "little"], answer: 2, explanation: "'Some' works with both countable and uncountable nouns in positive sentences." },
        { q: "We need to buy ___ bread.", options: ["a", "an", "many", "some"], answer: 3, explanation: "'Bread' is uncountable → we can't use 'a bread' or 'many bread'. Use 'some'." }
      ]
    },
    vocabulary: [
      { word: "portions", meaning: "the amount of food served to one person", synonym: "servings", example: "Try to eat at least five portions a day." },
      { word: "protein", meaning: "a substance in food (like meat and eggs) that helps your body grow and stay strong", synonym: "nutrient", example: "You need protein to build strong muscles." },
      { word: "carbohydrates", meaning: "substances in food (like bread and rice) that give your body energy", synonym: "carbs", example: "Carbohydrates give you energy." },
      { word: "calcium", meaning: "a substance that makes bones and teeth strong", synonym: "mineral", example: "Dairy products contain calcium." },
      { word: "avoid", meaning: "to stay away from something; to not do something", synonym: "stay away from", example: "Try to avoid too much sugar." }
    ],
    quiz: [
      { q: "How ___ eggs do you want?", options: ["much", "many", "little"], answer: 1, explanation: "'Eggs' is countable (1 egg, 2 eggs) → use 'many'." },
      { q: "'Protein' helps your ___ grow strong.", options: ["bones", "muscles", "hair", "eyes"], answer: 1, explanation: "The text says 'Protein helps your muscles grow strong.'" },
      { q: "There isn't ___ rice left.", options: ["many", "much", "few"], answer: 1, explanation: "'Rice' is uncountable → use 'much'. 'Many' is for countable nouns only." },
      { q: "'Avoid' means to ___.", options: ["eat more", "stay away from", "cook well", "enjoy a lot"], answer: 1, explanation: "'Avoid' means to deliberately stay away from something." }
    ]
  },

  // DAY 11
  {
    day: 11, week: 2, title: "Amazing Animals",
    objective: "Read about animals and learn adjectives and comparisons",
    grammarFocus: "Adjectives and Comparatives",
    reading: {
      text: `The animal kingdom is full of amazing creatures. Each animal is special in its own way. Let's learn about some interesting facts.\n\nThe cheetah is the fastest land animal in the world. It can run at speeds of up to 112 kilometres per hour. That is faster than most cars in a city! However, cheetahs can only run fast for a short time. They get tired quickly.\n\nThe blue whale is the largest animal on Earth. It can be longer than 30 metres and heavier than 150 tonnes. Its heart is so big that a small child could crawl through its arteries! Blue whales eat tiny creatures called krill.\n\nElephants are the most intelligent land animals after humans and great apes. They have excellent memories. An elephant can remember places and other elephants for many years. They are also very social and live in family groups.\n\nThe Arctic fox is smaller than most other foxes. Its white fur helps it hide in the snow. In summer, its fur changes to brown or grey. This clever trick helps it stay safe from larger animals.\n\nNature is wonderful. Every animal, whether big or small, fast or slow, has something special that helps it survive.`,
      topic: "Animals & Nature"
    },
    comprehension: [
      { q: "What is the fastest land animal?", type: "mc", options: ["The lion", "The cheetah", "The horse", "The dog"], answer: 1, explanation: "The text says 'The cheetah is the fastest land animal in the world.'" },
      { q: "How fast can a cheetah run?", type: "mc", options: ["80 km/h", "100 km/h", "112 km/h", "150 km/h"], answer: 2, explanation: "The text says 'up to 112 kilometres per hour.'" },
      { q: "The blue whale is the smallest animal. True or False?", type: "tf", answer: "false", explanation: "The text says 'The blue whale is the largest animal on Earth' — the opposite of smallest." },
      { q: "What do blue whales eat?", type: "mc", options: ["Fish", "Seaweed", "Krill", "Sharks"], answer: 2, explanation: "The text says 'Blue whales eat tiny creatures called krill.'" },
      { q: "What is special about elephants?", type: "mc", options: ["They are very fast", "They have excellent memories", "They can fly", "They live alone"], answer: 1, explanation: "The text says 'They have excellent memories.'" },
      { q: "How does the Arctic fox stay safe?", type: "mc", options: ["By running fast", "By changing fur color", "By hiding in caves", "By fighting"], answer: 1, explanation: "The text says its fur changes color — white in winter, brown/grey in summer." }
    ],
    grammar: {
      explanation: "Adjectives describe nouns. We can compare things:\n\nShort adjectives (1 syllable):\n• fast → faster (than) → the fastest\n• big → bigger → the biggest\n• tall → taller → the tallest\n\nLonger adjectives (2+ syllables):\n• beautiful → more beautiful → the most beautiful\n• intelligent → more intelligent → the most intelligent\n\nIrregular:\n• good → better → the best\n• bad → worse → the worst",
      exercises: [
        { q: "The cheetah is ___ than the lion.", options: ["fast", "faster", "fastest", "more fast"], answer: 1, explanation: "Comparing two animals → use comparative: faster (not 'more fast' — 'fast' is short)." },
        { q: "The blue whale is the ___ animal on Earth.", options: ["large", "larger", "largest", "more large"], answer: 2, explanation: "The biggest of all → superlative: the largest. We use 'the' before superlatives." },
        { q: "Elephants are ___ than dogs.", options: ["intelligent", "more intelligent", "most intelligent", "intelligenter"], answer: 1, explanation: "'Intelligent' has 4 syllables → use 'more intelligent' (not 'intelligenter')." },
        { q: "The Arctic fox is ___ than other foxes.", options: ["small", "smaller", "smallest", "more small"], answer: 1, explanation: "Comparing two things → comparative: smaller (short adjective, add -er)." },
        { q: "This is the ___ book I have ever read.", options: ["good", "better", "best", "more good"], answer: 2, explanation: "'Good' is irregular: good → better → best. 'The best' is the superlative." }
      ]
    },
    vocabulary: [
      { word: "creatures", meaning: "living things, especially animals", synonym: "animals / beings", example: "The animal kingdom is full of amazing creatures." },
      { word: "speed", meaning: "how fast something moves", synonym: "pace", example: "It can run at speeds of up to 112 km/h." },
      { word: "intelligent", meaning: "able to learn and understand things quickly; smart", synonym: "clever / smart", example: "Elephants are very intelligent animals." },
      { word: "social", meaning: "enjoying being with others; living in groups", synonym: "friendly", example: "Elephants are very social and live in family groups." },
      { word: "survive", meaning: "to continue to live, especially in difficult conditions", synonym: "stay alive", example: "Every animal has something that helps it survive." }
    ],
    quiz: [
      { q: "A whale is ___ than an elephant.", options: ["big", "bigger", "biggest"], answer: 1, explanation: "Comparing two things → comparative: bigger. (big → bigger, double the 'g')" },
      { q: "'Intelligent' means ___.", options: ["strong", "fast", "smart", "small"], answer: 2, explanation: "Intelligent = smart = clever. It means able to learn and understand quickly." },
      { q: "She is the ___ student in the class.", options: ["tall", "taller", "tallest"], answer: 2, explanation: "The best of ALL (superlative) → the tallest." },
      { q: "'Survive' means to ___.", options: ["sleep well", "eat a lot", "stay alive", "run fast"], answer: 2, explanation: "Survive means to continue living, especially in difficult situations." }
    ]
  },

  // DAY 12
  {
    day: 12, week: 2, title: "The Science Fair",
    objective: "Read about a school science fair and learn present continuous tense",
    grammarFocus: "Present Continuous Tense",
    reading: {
      text: `Today is an exciting day at Maple School. The annual science fair is happening right now, and all the students are showing their projects to visitors and judges.\n\nIn the main hall, students are standing next to their display boards. They are explaining their experiments to everyone who passes by. The hall is buzzing with activity.\n\nLook at that table near the window. Sarah is demonstrating how a volcano model works. She is pouring vinegar into the model, and it is starting to bubble and overflow! The visitors are watching with amazement.\n\nAt the next table, two boys called Daniel and Yusuf are presenting a project about solar energy. They are using a small solar panel to power a toy car. "The sun is providing the energy," Daniel is explaining to a group of younger students.\n\nMs Collins, the science teacher, is walking around the hall. She is taking notes and smiling. "I am very proud of all my students," she says. "They are working so hard."\n\nThe judges are looking at each project carefully. They are asking questions and writing scores. At the end of the fair, they will announce the winners. Everyone is hoping for the best!`,
      topic: "School & Science"
    },
    comprehension: [
      { q: "What is happening at Maple School today?", type: "mc", options: ["A sports day", "A science fair", "A music concert", "A book fair"], answer: 1, explanation: "The text says 'The annual science fair is happening right now.'" },
      { q: "What is Sarah demonstrating?", type: "mc", options: ["A robot", "A volcano model", "A solar panel", "A telescope"], answer: 1, explanation: "The text says 'Sarah is demonstrating how a volcano model works.'" },
      { q: "Daniel and Yusuf are presenting a project about wind energy. True or False?", type: "tf", answer: "false", explanation: "They are presenting about solar energy, not wind energy." },
      { q: "What is Ms Collins doing?", type: "mc", options: ["Teaching a class", "Walking around and taking notes", "Cooking food", "Fixing computers"], answer: 1, explanation: "The text says 'Ms Collins is walking around the hall. She is taking notes.'" },
      { q: "What are the judges doing?", type: "mc", options: ["Playing games", "Eating lunch", "Asking questions and writing scores", "Sleeping"], answer: 2, explanation: "The text says 'They are asking questions and writing scores.'" },
      { q: "What will happen at the end of the fair?", type: "mc", options: ["The school will close", "Winners will be announced", "Students will go home early", "There will be a test"], answer: 1, explanation: "The text says 'they will announce the winners.'" }
    ],
    grammar: {
      explanation: "We use the Present Continuous to talk about things happening RIGHT NOW.\n\nStructure: am/is/are + verb + -ing\n\n• I am reading. (I'm reading.)\n• He is talking. (He's talking.)\n• She is writing. (She's writing.)\n• They are playing. (They're playing.)\n• We are studying. (We're studying.)\n\nSpelling:\n• Most verbs: add -ing (talk → talking)\n• Verbs ending in -e: remove -e, add -ing (make → making)\n• Short verbs (CVC): double last letter (run → running, sit → sitting)",
      exercises: [
        { q: "Sarah ___ how the volcano works. (demonstrate)", options: ["demonstrates", "is demonstrating", "demonstrated", "demonstrating"], answer: 1, explanation: "It's happening RIGHT NOW → present continuous: is + demonstrating." },
        { q: "The judges ___ at each project. (look)", options: ["look", "are looking", "looked", "looking"], answer: 1, explanation: "Happening now → 'are looking'. 'They' takes 'are' + verb-ing." },
        { q: "I ___ for the science fair now. (prepare)", options: ["prepare", "am preparing", "prepared", "prepares"], answer: 1, explanation: "'Now' = present continuous. 'I' takes 'am' + preparing." },
        { q: "They ___ their project to visitors. (show)", options: ["show", "are showing", "showed", "shows"], answer: 1, explanation: "Currently happening → 'are showing'. They + are + showing." },
        { q: "She ___ notes about each project. (take)", options: ["takes", "is taking", "took", "take"], answer: 1, explanation: "Happening at this moment → 'is taking'. She + is + taking." }
      ]
    },
    vocabulary: [
      { word: "annual", meaning: "happening once every year", synonym: "yearly", example: "The annual science fair is happening right now." },
      { word: "demonstrating", meaning: "showing how something works", synonym: "showing", example: "Sarah is demonstrating how the volcano works." },
      { word: "amazement", meaning: "a feeling of great surprise", synonym: "wonder", example: "The visitors are watching with amazement." },
      { word: "solar energy", meaning: "energy from the sun", synonym: "sun power", example: "Their project is about solar energy." },
      { word: "proud", meaning: "feeling happy about something you or someone else has done well", synonym: "pleased", example: "Ms Collins is very proud of her students." }
    ],
    quiz: [
      { q: "He ___ a book right now.", options: ["reads", "is reading", "read"], answer: 1, explanation: "'Right now' means it's happening at this moment → present continuous: is reading." },
      { q: "'Annual' means happening ___.", options: ["every day", "every month", "every year", "every week"], answer: 2, explanation: "Annual = once a year. An annual event happens every year." },
      { q: "They ___ football at the moment.", options: ["play", "are playing", "played"], answer: 1, explanation: "'At the moment' = now → present continuous: are playing." },
      { q: "'Proud' means feeling ___ about something done well.", options: ["sad", "angry", "happy", "worried"], answer: 2, explanation: "When you're proud, you feel happy and pleased about an achievement." }
    ]
  },

  // DAY 13
  {
    day: 13, week: 2, title: "A Letter from a Friend",
    objective: "Read an informal letter and learn pronouns",
    grammarFocus: "Personal and Possessive Pronouns",
    reading: {
      text: `Dear Zain,\n\nHow are you? I hope you and your family are doing well. I am writing to tell you about my new life in London.\n\nWe moved here last month, and everything is very different. Our new house is smaller than our old one, but I like it. It has a nice garden where my little sister plays every afternoon.\n\nMy new school is called Riverside Academy. The students are friendly, and they helped me a lot on my first day. One boy called Jack showed me around the school. He took me to all my classes and introduced me to his friends. They were very kind.\n\nThe teachers are good too. My English teacher, Mrs Parker, gives us interesting books to read. She says that reading is the best way to improve your English. I agree with her.\n\nI miss you and our friends back home. Do you still play football in the park after school? I play here too, but it isn't the same without you!\n\nPlease write back soon. I want to hear all about your news. Tell me about yourself and what you have been doing.\n\nYour friend,\nAdam`,
      topic: "Friendship & Communication"
    },
    comprehension: [
      { q: "Who is writing the letter?", type: "mc", options: ["Zain", "Jack", "Adam", "Mrs Parker"], answer: 2, explanation: "The letter is signed 'Your friend, Adam.'" },
      { q: "Where did Adam move to?", type: "mc", options: ["Paris", "London", "New York", "Dubai"], answer: 1, explanation: "Adam says 'I am writing to tell you about my new life in London.'" },
      { q: "Adam's new house is bigger than his old one. True or False?", type: "tf", answer: "false", explanation: "Adam says 'Our new house is smaller than our old one.'" },
      { q: "Who helped Adam on his first day?", type: "mc", options: ["Mrs Parker", "Zain", "Jack", "His sister"], answer: 2, explanation: "The text says 'One boy called Jack showed me around the school.'" },
      { q: "What does Mrs Parker say about reading?", type: "mc", options: ["It is boring", "It is the best way to improve English", "It takes too long", "It is difficult"], answer: 1, explanation: "Mrs Parker says 'reading is the best way to improve your English.'" },
      { q: "What does Adam miss?", type: "mc", options: ["His old school's food", "Zain and his friends back home", "London's weather", "His teacher"], answer: 1, explanation: "Adam says 'I miss you and our friends back home.'" }
    ],
    grammar: {
      explanation: "Pronouns replace nouns to avoid repetition.\n\nPersonal Pronouns (Subject): I, you, he, she, it, we, they\nPersonal Pronouns (Object): me, you, him, her, it, us, them\n\nPossessive Adjectives (before noun): my, your, his, her, its, our, their\nPossessive Pronouns (stand alone): mine, yours, his, hers, its, ours, theirs\n\nExamples:\n• Jack helped me. (object pronoun)\n• He took me to class. (subject pronoun)\n• That is my book. (possessive adjective)\n• That book is mine. (possessive pronoun)",
      exercises: [
        { q: "Jack showed ___ around the school.", options: ["I", "me", "my", "mine"], answer: 1, explanation: "'Me' is the object pronoun for 'I'. After a verb, use 'me' (not 'I')." },
        { q: "___ were very kind to Adam.", options: ["Them", "Their", "They", "Theirs"], answer: 2, explanation: "'They' is the subject pronoun — the people doing the action." },
        { q: "This is ___ new house.", options: ["we", "us", "our", "ours"], answer: 2, explanation: "'Our' is the possessive adjective (before a noun): our house." },
        { q: "The book is ___. (belongs to her)", options: ["her", "she", "hers", "herself"], answer: 2, explanation: "'Hers' is the possessive pronoun (stands alone, no noun after it)." },
        { q: "He introduced me to ___ friends.", options: ["he", "him", "his", "himself"], answer: 2, explanation: "'His' is the possessive adjective: his friends (his + noun)." }
      ]
    },
    vocabulary: [
      { word: "introduced", meaning: "told someone another person's name when they first meet", synonym: "presented", example: "Jack introduced me to his friends." },
      { word: "improve", meaning: "to make something better; to get better at something", synonym: "get better", example: "Reading is the best way to improve your English." },
      { word: "miss", meaning: "to feel sad because someone or something is not with you", synonym: "long for", example: "I miss you and our friends back home." },
      { word: "agree", meaning: "to have the same opinion as someone", synonym: "share the view", example: "I agree with her about reading." },
      { word: "friendly", meaning: "kind and nice to other people", synonym: "welcoming", example: "The students at the new school are friendly." }
    ],
    quiz: [
      { q: "She gave ___ the book.", options: ["I", "me", "my"], answer: 1, explanation: "After a verb, use the object pronoun: 'me' (not 'I'). 'She gave me.'" },
      { q: "'Improve' means to ___.", options: ["make worse", "make better", "make bigger", "make smaller"], answer: 1, explanation: "Improve means to get better or to make something better." },
      { q: "That bag is ___. (belongs to them)", options: ["their", "theirs", "them"], answer: 1, explanation: "'Theirs' is the possessive pronoun (no noun after it). 'Their' needs a noun: their bag." },
      { q: "'Miss' means to feel ___ because someone is not with you.", options: ["happy", "angry", "sad", "excited"], answer: 2, explanation: "When you miss someone, you feel sad because they are not there." }
    ]
  },

  // DAY 14 - WEEKLY REVIEW
  {
    day: 14, week: 2, title: "Week 2 Review & Mini Test",
    objective: "Review past simple, countable/uncountable, adjectives, present continuous, pronouns",
    grammarFocus: "Week 2 Review",
    reading: {
      text: `It was the last day of the school term, and the students at Brookfield School were celebrating. They had worked very hard this term, and now it was time to relax.\n\nThe headteacher, Mr Thompson, spoke to all the students in the assembly hall. "I am very proud of each and every one of you," he said. "You have shown great effort and determination this term."\n\nSeveral students received special awards. Maya won the Reading Champion award because she read more books than anyone else. She felt very happy and thanked her English teacher for encouraging her.\n\nOmar received the Science Star award for his excellent project at the science fair. His volcano model was more impressive than all the other projects. "I couldn't have done it without my parents' support," he said.\n\nThe most exciting moment was when the sports team received their trophy. They had won the inter-school basketball tournament last week. "We practised every day after school," said the team captain. "Hard work really pays off."\n\nAfter the assembly, students went to their classrooms for a small party. They ate cake, drank juice, and played games. Everyone was smiling and laughing. It was a wonderful way to end the term.`,
      topic: "School Achievements"
    },
    comprehension: [
      { q: "What were the students celebrating?", type: "mc", options: ["A birthday", "The last day of term", "A holiday", "A test result"], answer: 1, explanation: "The text says 'It was the last day of the school term, and the students were celebrating.'" },
      { q: "Who spoke to the students?", type: "mc", options: ["A teacher", "A parent", "The headteacher", "A student"], answer: 2, explanation: "The text says 'The headteacher, Mr Thompson, spoke to all the students.'" },
      { q: "Maya won an award for reading. True or False?", type: "tf", answer: "true", explanation: "The text says 'Maya won the Reading Champion award.'" },
      { q: "What award did Omar receive?", type: "mc", options: ["Reading Champion", "Science Star", "Best Athlete", "Music Award"], answer: 1, explanation: "The text says 'Omar received the Science Star award.'" },
      { q: "What sport did the team win a tournament in?", type: "mc", options: ["Football", "Basketball", "Cricket", "Tennis"], answer: 1, explanation: "The text says 'won the inter-school basketball tournament.'" },
      { q: "What did the students do after the assembly?", type: "mc", options: ["Went home", "Had a party", "Did homework", "Took a test"], answer: 1, explanation: "The text says 'students went to their classrooms for a small party.'" }
    ],
    grammar: {
      explanation: "Week 2 Review:\n\n1. Past Simple Regular: walked, played, arrived\n2. Past Simple Irregular: went, saw, took, ate, made\n3. Countable/Uncountable: many apples / much water\n4. Comparatives: faster, more intelligent, the best\n5. Present Continuous: I am reading, She is writing\n6. Pronouns: he/him/his, she/her/hers, they/them/their",
      exercises: [
        { q: "They ___ to the museum last week. (go)", options: ["go", "went", "going", "goes"], answer: 1, explanation: "'Last week' = past. 'Go' is irregular: go → went." },
        { q: "How ___ water did you drink?", options: ["many", "much", "few", "some"], answer: 1, explanation: "'Water' is uncountable → use 'much'." },
        { q: "This book is ___ than that one.", options: ["interesting", "more interesting", "most interesting", "interestinger"], answer: 1, explanation: "'Interesting' is a long word → use 'more interesting' for comparing two things." },
        { q: "She ___ a letter right now.", options: ["writes", "is writing", "wrote", "write"], answer: 1, explanation: "'Right now' = present continuous: she + is + writing." },
        { q: "He gave ___ the award.", options: ["she", "her", "hers", "herself"], answer: 1, explanation: "After a verb, use the object pronoun: 'her' (not 'she')." },
        { q: "Maya ___ more books than anyone else. (read - past)", options: ["read", "reads", "reading", "readed"], answer: 0, explanation: "'Read' is irregular: present 'read' and past 'read' (same spelling, different pronunciation)." }
      ]
    },
    vocabulary: [
      { word: "celebrating", meaning: "doing something special and fun for a happy event", synonym: "marking / honoring", example: "The students were celebrating the end of term." },
      { word: "determination", meaning: "the quality of continuing to try even when things are difficult", synonym: "persistence", example: "You have shown great effort and determination." },
      { word: "encouraging", meaning: "giving someone hope and support to do something", synonym: "motivating", example: "Maya thanked her teacher for encouraging her." },
      { word: "impressive", meaning: "something that makes you feel admiration; very good", synonym: "remarkable", example: "His volcano model was very impressive." },
      { word: "trophy", meaning: "a prize (usually a metal cup) given for winning a competition", synonym: "award / cup", example: "The sports team received their trophy." }
    ],
    quiz: [
      { q: "She ___ a cake yesterday. (make)", options: ["make", "made", "makes"], answer: 1, explanation: "'Yesterday' = past. 'Make' is irregular: make → made." },
      { q: "There isn't ___ milk left.", options: ["many", "much", "few"], answer: 1, explanation: "'Milk' is uncountable → use 'much'." },
      { q: "A cheetah is ___ than a horse.", options: ["fast", "faster", "fastest"], answer: 1, explanation: "Comparing two animals → use comparative: faster." },
      { q: "Look! He ___ now.", options: ["runs", "is running", "ran"], answer: 1, explanation: "'Look!' + 'now' = happening this moment → present continuous: is running." },
      { q: "That pen is ___. (belongs to me)", options: ["my", "me", "mine"], answer: 2, explanation: "'Mine' is the possessive pronoun (no noun after it). 'My' needs a noun: my pen." },
      { q: "'Determination' means ___.", options: ["giving up", "keeping trying", "being lazy", "being quiet"], answer: 1, explanation: "Determination means not giving up — you keep trying even when things are hard." }
    ]
  },

  // ===================== WEEK 3: EXPANDING SKILLS =====================
  // DAY 15
  {
    day: 15, week: 3, title: "Exploring Space",
    objective: "Read about space and learn modal verbs (can, could, must, should)",
    grammarFocus: "Modal Verbs – can, could, must, should",
    reading: {
      text: `Space has always fascinated humans. For thousands of years, people looked up at the stars and wondered what was out there. Today, scientists can explore space using powerful telescopes and spacecraft.\n\nThe International Space Station (ISS) is a large laboratory that orbits the Earth. Astronauts live and work on the ISS for months at a time. They must follow a strict daily schedule. They should exercise for two hours every day to keep their bodies healthy in space because there is no gravity.\n\nLife in space is very different from life on Earth. Astronauts can't walk normally because they float. They must attach themselves to a surface when they sleep, or they could float around the cabin! Eating is also different. Astronauts can't use plates because the food would float away. Instead, they eat from special packages.\n\nScientists believe that humans could travel to Mars in the future. However, the journey would take about seven months. Astronauts should be very fit and mentally strong for such a long trip.\n\n"Everyone can learn about space," says Dr Kim, an astrophysicist. "You should read books, watch documentaries, and stay curious. You never know — you could be the next astronaut!"`,
      topic: "Science & Space"
    },
    comprehension: [
      { q: "What is the ISS?", type: "mc", options: ["A planet", "A telescope", "A space laboratory", "A rocket"], answer: 2, explanation: "The text says 'The ISS is a large laboratory that orbits the Earth.'" },
      { q: "Why must astronauts exercise for two hours daily?", type: "mc", options: ["Because they are bored", "To keep healthy with no gravity", "Because the ISS is small", "To pass the time"], answer: 1, explanation: "The text says they exercise 'to keep their bodies healthy in space because there is no gravity.'" },
      { q: "Astronauts walk normally in space. True or False?", type: "tf", answer: "false", explanation: "The text says 'Astronauts can't walk normally because they float.'" },
      { q: "How long would a trip to Mars take?", type: "mc", options: ["One month", "Three months", "Seven months", "One year"], answer: 2, explanation: "The text says 'the journey would take about seven months.'" },
      { q: "What does Dr Kim advise?", type: "mc", options: ["Stop studying", "Read books and stay curious", "Only watch TV", "Don't dream big"], answer: 1, explanation: "Dr Kim says 'You should read books, watch documentaries, and stay curious.'" },
      { q: "What is the main idea of the text?", type: "mc", options: ["Space is dangerous", "Life in space is interesting and different", "Mars is close to Earth", "Everyone should be an astronaut"], answer: 1, explanation: "The text mainly describes how life in space is different from Earth and fascinating." }
    ],
    grammar: {
      explanation: "Modal verbs come before the main verb and add meaning:\n\n• can – ability or possibility: I can swim.\n• could – past ability or polite request: She could read at age 4. / Could you help me?\n• must – strong obligation or necessity: You must wear a seatbelt.\n• should – advice or recommendation: You should eat healthy food.\n\nRules:\n• Modal + base verb (no -s, no -ing, no 'to')\n• He can swim. (NOT: He can swims.)\n• She should go. (NOT: She should to go.)",
      exercises: [
        { q: "Astronauts ___ exercise for two hours every day.", options: ["can", "could", "must", "would"], answer: 2, explanation: "'Must' shows strong obligation — it's necessary, not optional." },
        { q: "You ___ read more books to improve.", options: ["must", "should", "can't", "couldn't"], answer: 1, explanation: "'Should' gives advice — a recommendation, not a strict rule." },
        { q: "She ___ speak three languages.", options: ["can", "must", "should", "could be"], answer: 0, explanation: "'Can' shows ability — she is able to speak three languages." },
        { q: "You ___ not eat in the laboratory.", options: ["could", "should", "must", "can be"], answer: 2, explanation: "'Must not' shows strong prohibition — it's not allowed." },
        { q: "___ you help me with this, please?", options: ["Must", "Should", "Could", "Can't"], answer: 2, explanation: "'Could you...' is a polite way to ask for help." }
      ]
    },
    vocabulary: [
      { word: "fascinated", meaning: "very interested in something", synonym: "captivated", example: "Space has always fascinated humans." },
      { word: "orbits", meaning: "moves in a circle around something (like a planet)", synonym: "circles", example: "The ISS orbits the Earth." },
      { word: "gravity", meaning: "the force that pulls things down towards the ground", synonym: "pull", example: "There is no gravity in space." },
      { word: "float", meaning: "to stay in the air or on water without falling", synonym: "drift", example: "Astronauts float because there is no gravity." },
      { word: "curious", meaning: "wanting to know or learn about things", synonym: "eager to know", example: "Stay curious about the world around you." }
    ],
    quiz: [
      { q: "You ___ wear your uniform to school. (obligation)", options: ["can", "should", "must"], answer: 2, explanation: "'Must' = obligation. You have no choice — it's a rule." },
      { q: "'Fascinated' means very ___.", options: ["bored", "interested", "tired", "scared"], answer: 1, explanation: "Fascinated = extremely interested and attracted by something." },
      { q: "She ___ play the guitar very well. (ability)", options: ["must", "should", "can"], answer: 2, explanation: "'Can' shows ability — she is able to play guitar well." },
      { q: "'Gravity' is the force that ___ things down.", options: ["pushes", "pulls", "lifts", "throws"], answer: 1, explanation: "Gravity is the invisible force that pulls everything downward toward Earth." }
    ]
  },

  // DAY 16
  {
    day: 16, week: 3, title: "The Environment and Us",
    objective: "Read about the environment and learn adverbs",
    grammarFocus: "Adverbs of Manner, Frequency, and Degree",
    reading: {
      text: `The environment is in danger, and everyone needs to act quickly. Climate change is happening now, and it is already affecting our planet seriously.\n\nOceans are warming slowly but steadily. Ice in the Arctic is melting rapidly. Many animals are losing their natural homes. Scientists have been studying these changes carefully for many years.\n\nWhat can young people do to help? Actually, quite a lot! You can easily reduce your waste by recycling paper, plastic, and glass regularly. You should also try hard to save water. For example, turn off the tap while you brush your teeth.\n\nSome students at Green Park School started an eco-club last year. They meet weekly to plan projects. They have already planted fifty trees in their neighbourhood. They also collected rubbish from a nearby beach very enthusiastically.\n\n"We always tell people to think about the environment," says Leila, the club leader. "Small actions can make a really big difference if everyone participates actively."\n\nYou don't have to do something huge. Simply being more careful about how you use energy and resources is extremely important. Together, we can protect our beautiful planet.`,
      topic: "Environment"
    },
    comprehension: [
      { q: "What is happening to the environment?", type: "mc", options: ["Nothing", "It is getting better", "It is in danger", "It is staying the same"], answer: 2, explanation: "First sentence: 'The environment is in danger.'" },
      { q: "What is melting in the Arctic?", type: "mc", options: ["Rocks", "Sand", "Ice", "Mountains"], answer: 2, explanation: "The text says 'Ice in the Arctic is melting rapidly.'" },
      { q: "Students at Green Park School planted fifty flowers. True or False?", type: "tf", answer: "false", explanation: "They planted fifty trees, not flowers." },
      { q: "How often does the eco-club meet?", type: "mc", options: ["Daily", "Weekly", "Monthly", "Yearly"], answer: 1, explanation: "The text says 'They meet weekly to plan projects.'" },
      { q: "What does Leila say about small actions?", type: "mc", options: ["They are useless", "They can make a big difference", "Only big actions help", "Don't bother"], answer: 1, explanation: "Leila says 'Small actions can make a really big difference.'" },
      { q: "What can you do to save water?", type: "mc", options: ["Leave the tap on", "Turn off the tap while brushing teeth", "Use more water", "Take longer showers"], answer: 1, explanation: "The text says 'turn off the tap while you brush your teeth.'" }
    ],
    grammar: {
      explanation: "Adverbs tell us HOW, HOW OFTEN, or HOW MUCH.\n\nAdverbs of Manner (how): quickly, slowly, carefully, easily\n• Usually add -ly to an adjective: quick → quickly\n• She speaks clearly.\n\nAdverbs of Frequency (how often): always, usually, often, sometimes, rarely, never\n• I always recycle.\n• She sometimes walks to school.\n\nAdverbs of Degree (how much): very, quite, really, extremely, too\n• It is very important.\n• She is extremely kind.",
      exercises: [
        { q: "Everyone needs to act ___. (quick)", options: ["quick", "quickly", "quicker", "quickest"], answer: 1, explanation: "We need an adverb (how?), not an adjective. Quick → quickly (add -ly)." },
        { q: "Scientists have been studying these changes ___. (careful)", options: ["careful", "carefully", "carefuler", "more careful"], answer: 1, explanation: "How did they study? → adverb of manner: carefully (careful + -ly)." },
        { q: "She ___ tells people about the environment.", options: ["always", "alway", "every", "each"], answer: 0, explanation: "'Always' is an adverb of frequency meaning 100% of the time." },
        { q: "Climate change is ___ important.", options: ["extreme", "extremely", "extremer", "most extreme"], answer: 1, explanation: "'Extremely' is an adverb of degree (how much). Extreme + -ly." },
        { q: "They collected rubbish very ___. (enthusiastic)", options: ["enthusiastic", "enthusiastically", "enthusiasm", "enthusiast"], answer: 1, explanation: "How did they collect? → adverb: enthusiastically (enthusiastic + -ally)." }
      ]
    },
    vocabulary: [
      { word: "climate change", meaning: "long-term changes in temperature and weather patterns on Earth", synonym: "global warming", example: "Climate change is happening now." },
      { word: "reduce", meaning: "to make something smaller or less", synonym: "decrease", example: "You can easily reduce your waste." },
      { word: "recycling", meaning: "the process of turning waste into new materials", synonym: "reusing", example: "Recycle paper, plastic, and glass regularly." },
      { word: "participate", meaning: "to take part in something", synonym: "join in", example: "Everyone should participate actively." },
      { word: "resources", meaning: "useful things like water, energy, and materials", synonym: "supplies", example: "Be careful about how you use resources." }
    ],
    quiz: [
      { q: "She sings ___. (beautiful)", options: ["beautiful", "beautifully", "more beautiful"], answer: 1, explanation: "How does she sing? → adverb: beautifully (beautiful + -ly)." },
      { q: "'Reduce' means to make something ___.", options: ["bigger", "smaller", "faster", "harder"], answer: 1, explanation: "Reduce means to decrease — make something smaller or less." },
      { q: "I ___ forget to do my homework.", options: ["never", "neverly", "not never"], answer: 0, explanation: "'Never' is an adverb of frequency (0% of the time). 'Neverly' doesn't exist." },
      { q: "'Participate' means to ___.", options: ["watch", "leave", "take part", "sleep"], answer: 2, explanation: "Participate = take part in = join in an activity." }
    ]
  },

  // DAY 17
  {
    day: 17, week: 3, title: "A Day in the City",
    objective: "Read about city life and learn question words",
    grammarFocus: "Question Words – What, Where, When, Who, Why, How",
    reading: {
      text: `London is one of the biggest and most exciting cities in the world. Every year, millions of tourists visit it to see its famous landmarks and experience its rich culture.\n\nBig Ben is one of London's most recognisable landmarks. It is actually the name of the large bell inside the Elizabeth Tower at the Houses of Parliament. Many people think the tower is called Big Ben, but that is only the bell's name.\n\nThe London Eye is a huge observation wheel on the South Bank of the River Thames. From the top, you can see almost the whole city. A full ride takes about thirty minutes.\n\nBuckingham Palace is where the King lives. Thousands of tourists stand outside the palace every day to watch the Changing of the Guard ceremony. It is a very popular attraction.\n\nTransport in London is easy. The Underground, also known as the Tube, is one of the oldest metro systems in the world. Millions of people use it every day to travel around the city. Red double-decker buses are also a famous symbol of London.\n\nWhether you are interested in history, art, food, or shopping, London has something for everyone. It is truly a city that never sleeps.`,
      topic: "Travel & Cities"
    },
    comprehension: [
      { q: "What is Big Ben actually?", type: "mc", options: ["A tower", "A bell", "A bridge", "A building"], answer: 1, explanation: "The text says 'It is actually the name of the large bell.' Not the tower!" },
      { q: "How long does a ride on the London Eye take?", type: "mc", options: ["15 minutes", "30 minutes", "45 minutes", "60 minutes"], answer: 1, explanation: "The text says 'A full ride takes about thirty minutes.'" },
      { q: "The Prime Minister lives in Buckingham Palace. True or False?", type: "tf", answer: "false", explanation: "The text says 'Buckingham Palace is where the King lives' — not the PM." },
      { q: "What is the Underground also called?", type: "mc", options: ["The Metro", "The Tube", "The Train", "The Bus"], answer: 1, explanation: "The text says 'The Underground, also known as the Tube.'" },
      { q: "What color are London's famous buses?", type: "mc", options: ["Blue", "Green", "Red", "Yellow"], answer: 2, explanation: "The text says 'Red double-decker buses.'" },
      { q: "What is the main idea of the text?", type: "mc", options: ["London is boring", "London is expensive", "London is exciting with many things to offer", "London has bad weather"], answer: 2, explanation: "The text describes London's landmarks, transport, and attractions — it's exciting and varied." }
    ],
    grammar: {
      explanation: "Question words help us ask specific questions:\n\n• What – asking about a thing: What is your name?\n• Where – asking about a place: Where do you live?\n• When – asking about time: When does the film start?\n• Who – asking about a person: Who is your teacher?\n• Why – asking about a reason: Why are you late?\n• How – asking about manner or amount: How do you get to school?\n• How many – number: How many students?\n• How much – amount: How much does it cost?\n• How long – duration: How long is the film?",
      exercises: [
        { q: "___ is Big Ben? – It's a bell.", options: ["Where", "What", "When", "Who"], answer: 1, explanation: "The answer is a thing (a bell) → 'What' asks about things." },
        { q: "___ does the King live? – At Buckingham Palace.", options: ["What", "When", "Where", "Who"], answer: 2, explanation: "The answer is a place → 'Where' asks about places." },
        { q: "___ long does the ride take? – 30 minutes.", options: ["What", "Where", "When", "How"], answer: 3, explanation: "'How long' asks about duration (time). Answer: 30 minutes." },
        { q: "___ is your favorite teacher? – Mrs Jones.", options: ["What", "Where", "When", "Who"], answer: 3, explanation: "The answer is a person → 'Who' asks about people." },
        { q: "___ do millions of tourists visit London? – Because it's exciting.", options: ["What", "Where", "When", "Why"], answer: 3, explanation: "The answer gives a reason (because...) → 'Why' asks for reasons." }
      ]
    },
    vocabulary: [
      { word: "landmarks", meaning: "famous buildings or places that are easy to recognize", synonym: "monuments", example: "London has many famous landmarks." },
      { word: "recognisable", meaning: "easy to identify or know", synonym: "identifiable", example: "Big Ben is one of London's most recognisable landmarks." },
      { word: "ceremony", meaning: "a formal event with special actions or rituals", synonym: "event / ritual", example: "Tourists watch the Changing of the Guard ceremony." },
      { word: "attraction", meaning: "a place that many people visit because it is interesting", synonym: "sight", example: "Buckingham Palace is a very popular attraction." },
      { word: "symbol", meaning: "a thing that represents or stands for something else", synonym: "sign / emblem", example: "Red buses are a famous symbol of London." }
    ],
    quiz: [
      { q: "___ did you go yesterday?", options: ["What", "Where", "Who"], answer: 1, explanation: "Asking about a place → 'Where' (Where did you go?)." },
      { q: "A 'landmark' is a famous ___.", options: ["person", "food", "place or building", "animal"], answer: 2, explanation: "Landmarks are famous places or buildings, like Big Ben or the Eiffel Tower." },
      { q: "___ is your best friend?", options: ["Where", "When", "Who"], answer: 2, explanation: "Asking about a person → 'Who'." },
      { q: "'Symbol' means something that ___ something else.", options: ["eats", "builds", "represents", "breaks"], answer: 2, explanation: "A symbol represents or stands for something — like a flag represents a country." }
    ]
  },

  // DAY 18
  {
    day: 18, week: 3, title: "Friendship Matters",
    objective: "Read about friendship and learn conjunctions",
    grammarFocus: "Conjunctions – and, but, or, so, because",
    reading: {
      text: `Friendship is one of the most important things in life. Good friends make us happy, support us when we are sad, and help us grow as people.\n\nHaving friends at school is especially important because it makes learning more enjoyable. When you have friends, you feel safe and comfortable. You can ask them for help, and they can ask you.\n\nBut sometimes friendships can be difficult. Friends may disagree or have arguments. This is normal because no two people think exactly the same way. The important thing is to talk about problems honestly and try to understand each other.\n\nWhat makes a good friend? A good friend is someone who listens to you and respects your feelings. They don't judge you or make fun of you. They are happy when good things happen to you, and they support you when things go wrong.\n\nGood friends don't have to be exactly like you. They can have different hobbies, different opinions, or different backgrounds. In fact, having friends who are different from you can be very interesting because you learn new things from each other.\n\nSo remember: be kind, be honest, and be there for your friends. True friendship is a treasure that lasts a lifetime.`,
      topic: "Friendship & Social Skills"
    },
    comprehension: [
      { q: "Why is having friends at school important?", type: "mc", options: ["To copy homework", "Because it makes learning more enjoyable", "To sit together", "To talk in class"], answer: 1, explanation: "The text says having friends 'makes learning more enjoyable.'" },
      { q: "Is it normal for friends to disagree sometimes?", type: "mc", options: ["No, never", "Yes, it is normal", "Only if they are not true friends", "It depends"], answer: 1, explanation: "The text says 'Friends may disagree... This is normal.'" },
      { q: "Good friends judge you and make fun of you. True or False?", type: "tf", answer: "false", explanation: "The text says 'They don't judge you or make fun of you.' The opposite!" },
      { q: "Do good friends have to be exactly like you?", type: "mc", options: ["Yes, always", "No, they can be different", "Only sometimes", "It doesn't matter"], answer: 1, explanation: "The text says 'Good friends don't have to be exactly like you.'" },
      { q: "What does the text call true friendship?", type: "mc", options: ["A problem", "A treasure", "A game", "A hobby"], answer: 1, explanation: "The text says 'True friendship is a treasure that lasts a lifetime.'" },
      { q: "What is the main message of the text?", type: "mc", options: ["Friends should be the same", "Be kind and honest with friends", "Don't make friends", "Friends always agree"], answer: 1, explanation: "The conclusion says 'be kind, be honest, and be there for your friends.'" }
    ],
    grammar: {
      explanation: "Conjunctions connect words, phrases, or sentences:\n\n• and – adds information: She is kind and helpful.\n• but – shows contrast: He is smart, but he doesn't study.\n• or – shows choice: Do you want tea or coffee?\n• so – shows result: It was raining, so we stayed inside.\n• because – shows reason: I was late because I missed the bus.",
      exercises: [
        { q: "Friends support us ___ help us grow.", options: ["but", "and", "or", "so"], answer: 1, explanation: "'And' adds similar information: support + help (both positive)." },
        { q: "He was tired, ___ he went to bed early.", options: ["and", "but", "or", "so"], answer: 3, explanation: "'So' shows result: Being tired → result = went to bed." },
        { q: "I was late ___ I missed the bus.", options: ["and", "but", "because", "or"], answer: 2, explanation: "'Because' gives the reason: Why late? → because missed the bus." },
        { q: "She is smart, ___ she doesn't study hard.", options: ["and", "but", "so", "because"], answer: 1, explanation: "'But' shows contrast: smart (positive) vs doesn't study (surprising/negative)." },
        { q: "Would you like juice ___ water?", options: ["and", "but", "so", "or"], answer: 3, explanation: "'Or' gives a choice between two options: juice or water." }
      ]
    },
    vocabulary: [
      { word: "support", meaning: "to help and encourage someone", synonym: "help", example: "Good friends support us when we are sad." },
      { word: "disagree", meaning: "to have a different opinion from someone", synonym: "differ", example: "Friends may disagree sometimes." },
      { word: "honestly", meaning: "in a truthful and open way", synonym: "truthfully", example: "Talk about problems honestly." },
      { word: "respect", meaning: "to treat someone's feelings and opinions as important", synonym: "value", example: "A good friend respects your feelings." },
      { word: "treasure", meaning: "something very valuable and special", synonym: "gem / prize", example: "True friendship is a treasure." }
    ],
    quiz: [
      { q: "I like pizza ___ I don't like pasta.", options: ["and", "but", "so"], answer: 1, explanation: "'But' shows contrast: like pizza (positive) vs don't like pasta (negative)." },
      { q: "'Disagree' means to have a ___ opinion.", options: ["same", "different", "similar", "good"], answer: 1, explanation: "Disagree = not agree = have a different opinion." },
      { q: "It was cold, ___ we wore jackets.", options: ["but", "or", "so"], answer: 2, explanation: "'So' shows result: It was cold → result = wore jackets." },
      { q: "'Support' means to ___.", options: ["ignore", "help and encourage", "laugh at", "leave"], answer: 1, explanation: "Support means to help someone and give them encouragement." }
    ]
  },

  // DAY 19
  {
    day: 19, week: 3, title: "Digital Safety Online",
    objective: "Read about internet safety and learn future with will and going to",
    grammarFocus: "Future – will and going to",
    reading: {
      text: `The internet is an amazing tool for learning, communication, and entertainment. However, it can also be dangerous if you don't use it safely. Here are some important tips for staying safe online.\n\nFirst, never share personal information with strangers online. This includes your full name, home address, phone number, or school name. Someone who asks for this information might not be who they say they are.\n\nSecond, be careful with passwords. A strong password is going to protect your accounts from hackers. Use a mix of letters, numbers, and symbols. Don't use the same password for everything.\n\nThird, think before you post. Anything you share online will stay there forever, even if you delete it later. Ask yourself: "Will I be happy if my teacher or parents see this?" If the answer is no, don't post it.\n\nFourth, if someone is being mean or threatening online, tell a trusted adult immediately. Cyberbullying is a serious problem. You are not going to solve it alone, and you don't have to.\n\nExperts say that schools will teach more about digital safety in the coming years. In the future, students are going to learn about online safety from a very young age.\n\n"The internet will continue to grow," says Ms Chen, a technology expert. "We are going to need smart, careful users."`,
      topic: "Technology & Safety"
    },
    comprehension: [
      { q: "What should you never share with strangers online?", type: "mc", options: ["Your hobbies", "Your favorite color", "Personal information like your address", "Your opinion about food"], answer: 2, explanation: "The text says 'never share personal information' like name, address, phone number." },
      { q: "What makes a strong password?", type: "mc", options: ["Your name", "A mix of letters, numbers, and symbols", "Simple words", "Your birthday"], answer: 1, explanation: "The text says 'Use a mix of letters, numbers, and symbols.'" },
      { q: "Things you post online can be fully deleted later. True or False?", type: "tf", answer: "false", explanation: "The text says things 'will stay there forever, even if you delete it later.'" },
      { q: "What should you do if someone bullies you online?", type: "mc", options: ["Bully them back", "Ignore it", "Tell a trusted adult", "Delete your account"], answer: 2, explanation: "The text says 'tell a trusted adult immediately.'" },
      { q: "What will schools teach more about?", type: "mc", options: ["Sport", "Music", "Digital safety", "Cooking"], answer: 2, explanation: "The text says 'schools will teach more about digital safety.'" },
      { q: "What is the main message of the text?", type: "mc", options: ["Don't use the internet", "Use the internet carefully and safely", "The internet is only for adults", "Social media is the best"], answer: 1, explanation: "The text gives tips for safe internet use — not avoiding it, but using it carefully." }
    ],
    grammar: {
      explanation: "To talk about the future, we use 'will' or 'going to':\n\nWill – predictions, promises, quick decisions:\n• It will rain tomorrow. (prediction)\n• I will help you. (promise)\n• I'll have the pizza. (quick decision)\n\nGoing to – plans and intentions, evidence:\n• She is going to study medicine. (plan)\n• Look at those clouds! It's going to rain. (evidence)\n\nStructure:\n• will + base verb: She will come.\n• am/is/are + going to + base verb: He is going to travel.",
      exercises: [
        { q: "Schools ___ teach more about digital safety. (prediction)", options: ["will", "going to", "are going to", "is going to"], answer: 0, explanation: "'Will' is used for general predictions about the future." },
        { q: "She ___ study for the test tonight. (plan)", options: ["will", "is going to", "going to", "will to"], answer: 1, explanation: "'Is going to' is used for planned intentions decided before now." },
        { q: "I think it ___ be sunny tomorrow.", options: ["is going to", "will", "goes to", "shall"], answer: 1, explanation: "'I think' + 'will' — personal predictions use 'will'." },
        { q: "They ___ visit London next summer. (plan)", options: ["will", "are going to", "is going to", "going"], answer: 1, explanation: "'Are going to' — a planned intention. 'They' takes 'are'." },
        { q: "Don't worry, I ___ help you with your homework.", options: ["am going to", "will", "going to", "do"], answer: 1, explanation: "'Will' — a promise or spontaneous offer made at the moment of speaking." }
      ]
    },
    vocabulary: [
      { word: "personal information", meaning: "private details about you, like your name, address, and phone number", synonym: "private details", example: "Never share personal information online." },
      { word: "strangers", meaning: "people you do not know", synonym: "unknown people", example: "Don't share information with strangers." },
      { word: "hackers", meaning: "people who break into computer systems illegally", synonym: "cybercriminals", example: "Strong passwords protect you from hackers." },
      { word: "cyberbullying", meaning: "using the internet to be cruel or mean to someone", synonym: "online bullying", example: "Cyberbullying is a serious problem." },
      { word: "trusted", meaning: "someone you believe in and feel safe with", synonym: "reliable", example: "Tell a trusted adult if something goes wrong." }
    ],
    quiz: [
      { q: "I ___ visit my grandparents next week. (plan)", options: ["will", "am going to", "would"], answer: 1, explanation: "'Am going to' — a plan already decided. Plans use 'going to'." },
      { q: "'Strangers' are people you ___.", options: ["know well", "don't know", "like a lot", "work with"], answer: 1, explanation: "Strangers are people you don't know — unknown people." },
      { q: "She ___ be a great doctor one day. (prediction)", options: ["is going to", "will", "going to"], answer: 1, explanation: "'Will' for general predictions about the future." },
      { q: "'Cyberbullying' means being mean ___.", options: ["at school", "at home", "online", "at work"], answer: 2, explanation: "Cyberbullying specifically means bullying that happens online / on the internet." }
    ]
  },

  // DAY 20
  {
    day: 20, week: 3, title: "World Cultures and Traditions",
    objective: "Read about different cultures and learn relative clauses",
    grammarFocus: "Relative Clauses – who, which, that, where",
    reading: {
      text: `The world is full of different cultures, and each one has unique traditions that make it special. Learning about other cultures helps us understand and respect people who are different from us.\n\nIn Japan, there is a beautiful tradition which is called Hanami. During spring, people gather under cherry blossom trees to enjoy their beauty. It is a time when families and friends come together, eat special food, and celebrate the arrival of spring.\n\nIn Brazil, the Carnival is a huge celebration that takes place every year before Easter. People who take part in the Carnival wear colorful costumes and dance in the streets. It is one of the biggest festivals in the world.\n\nIn Qatar, hospitality is a tradition which is deeply valued. When guests visit a Qatari home, they are offered Arabic coffee and dates. This is a sign of welcome and generosity. Majlis is a place where people gather to talk, share stories, and discuss important topics.\n\nIn India, Diwali is a festival of lights that lasts for five days. People who celebrate Diwali light candles and lamps to represent the victory of light over darkness.\n\nEvery culture has something beautiful to offer. People who travel and learn about different traditions become more open-minded and understanding.`,
      topic: "Culture & Global Awareness"
    },
    comprehension: [
      { q: "What is Hanami?", type: "mc", options: ["A Japanese food", "A tradition of enjoying cherry blossoms", "A martial art", "A type of clothing"], answer: 1, explanation: "The text says Hanami is a tradition where people enjoy cherry blossom trees." },
      { q: "When does the Carnival take place in Brazil?", type: "mc", options: ["After summer", "Before Easter", "In December", "In August"], answer: 1, explanation: "The text says 'Carnival takes place every year before Easter.'" },
      { q: "In Qatar, guests are offered coffee and pizza. True or False?", type: "tf", answer: "false", explanation: "The text says guests are offered 'Arabic coffee and dates' — not pizza." },
      { q: "What is a Majlis?", type: "mc", options: ["A type of food", "A place where people gather and talk", "A game", "A school"], answer: 1, explanation: "The text says 'Majlis is a place where people gather to talk and share stories.'" },
      { q: "How long does Diwali last?", type: "mc", options: ["One day", "Three days", "Five days", "Seven days"], answer: 2, explanation: "The text says 'Diwali is a festival of lights that lasts for five days.'" },
      { q: "What happens when people learn about different cultures?", type: "mc", options: ["They become confused", "They become more open-minded", "They forget their own culture", "Nothing"], answer: 1, explanation: "The text says people 'become more open-minded and understanding.'" }
    ],
    grammar: {
      explanation: "Relative clauses give more information about a noun:\n\n• who – for people: A teacher is a person who helps students learn.\n• which – for things: The book which I read was interesting.\n• that – for people or things: The student that won the prize is in Year 7.\n• where – for places: The school where I study is very big.",
      exercises: [
        { q: "A doctor is a person ___ helps sick people.", options: ["which", "who", "where", "when"], answer: 1, explanation: "'Who' is for people. A doctor is a person (person → who)." },
        { q: "The book ___ I'm reading is very good.", options: ["who", "which", "where", "when"], answer: 1, explanation: "'Which' is for things. A book is a thing (thing → which)." },
        { q: "The school ___ I study is near my house.", options: ["who", "which", "where", "when"], answer: 2, explanation: "'Where' is for places. A school is a place (place → where)." },
        { q: "People ___ are kind make the world better.", options: ["which", "who", "where", "what"], answer: 1, explanation: "'Who' is for people. People → who." },
        { q: "The tradition ___ they celebrate is very old.", options: ["who", "which", "where", "when"], answer: 1, explanation: "'Which' is for things. A tradition is a thing (thing → which)." }
      ]
    },
    vocabulary: [
      { word: "traditions", meaning: "customs and practices passed down through generations", synonym: "customs", example: "Every culture has unique traditions." },
      { word: "hospitality", meaning: "the friendly and generous treatment of visitors and guests", synonym: "welcome", example: "In Qatar, hospitality is deeply valued." },
      { word: "generosity", meaning: "being willing to give and share freely", synonym: "kindness", example: "Arabic coffee is a sign of generosity." },
      { word: "celebrate", meaning: "to do something special for an important event", synonym: "mark / honor", example: "People celebrate Diwali with lights and lamps." },
      { word: "open-minded", meaning: "willing to consider new ideas and respect other people's views", synonym: "tolerant", example: "Learning about cultures makes you open-minded." }
    ],
    quiz: [
      { q: "A teacher is a person ___ teaches students.", options: ["which", "who", "where"], answer: 1, explanation: "Person → 'who'. 'Which' is for things, 'where' is for places." },
      { q: "'Hospitality' means ___.", options: ["being angry", "being generous to guests", "being quiet", "being fast"], answer: 1, explanation: "Hospitality = welcoming and being generous to visitors and guests." },
      { q: "The city ___ I was born is very big.", options: ["who", "which", "where"], answer: 2, explanation: "City = a place → 'where'." },
      { q: "'Open-minded' means willing to consider ___.", options: ["only your own ideas", "new ideas", "old ideas", "no ideas"], answer: 1, explanation: "Open-minded means willing to listen to and consider new and different ideas." }
    ]
  },

  // DAY 21 - WEEKLY REVIEW
  {
    day: 21, week: 3, title: "Week 3 Review & Mini Test",
    objective: "Review modals, adverbs, question words, conjunctions, future tense, relative clauses",
    grammarFocus: "Week 3 Review",
    reading: {
      text: `It was Career Day at Lincoln School, and students were learning about different jobs. Several professionals came to talk about their work and answer questions.\n\nDr Patel, who is a dentist, spoke first. "I chose this career because I wanted to help people smile confidently," she said. "You should brush your teeth carefully, and you must visit the dentist regularly."\n\nNext, Mr Rodriguez, who is a firefighter, explained his job. "We will always be ready to help," he said. "Being a firefighter is difficult, but it is the most rewarding job in the world."\n\nMs Tanaka, a software engineer, talked about technology. "The world is going to need more tech experts in the future," she said. "If you are interested in coding, there are many websites where you can learn for free."\n\nFinally, Captain Lewis spoke about being a pilot. "I travel to many countries which have different cultures and languages. It's an amazing experience that teaches you a lot about the world."\n\nAfter the talks, the students asked questions enthusiastically. Many of them said they were going to think more seriously about their future careers.\n\n"Today was really helpful," said Amy. "I can't decide yet, so I'm going to try different things and see what I enjoy the most!"`,
      topic: "Careers & Future Plans"
    },
    comprehension: [
      { q: "What event is happening at Lincoln School?", type: "mc", options: ["Sports Day", "Career Day", "Science Fair", "Book Fair"], answer: 1, explanation: "The text says 'It was Career Day at Lincoln School.'" },
      { q: "What is Dr Patel's job?", type: "mc", options: ["A teacher", "A firefighter", "A dentist", "A pilot"], answer: 2, explanation: "The text says 'Dr Patel, who is a dentist.'" },
      { q: "Mr Rodriguez says firefighting is easy. True or False?", type: "tf", answer: "false", explanation: "He says 'Being a firefighter is difficult' — not easy." },
      { q: "What does Ms Tanaka think the world will need?", type: "mc", options: ["More doctors", "More teachers", "More tech experts", "More pilots"], answer: 2, explanation: "She says 'The world is going to need more tech experts.'" },
      { q: "What does Captain Lewis enjoy about being a pilot?", type: "mc", options: ["The food", "Travelling to different countries", "The uniform", "The money"], answer: 1, explanation: "He says 'I travel to many countries which have different cultures.'" },
      { q: "What will Amy do next?", type: "mc", options: ["Become a dentist", "Stop studying", "Try different things", "Become a pilot"], answer: 2, explanation: "Amy says 'I'm going to try different things and see what I enjoy.'" }
    ],
    grammar: {
      explanation: "Week 3 Review:\n\n1. Modals: can (ability), must (obligation), should (advice), could (polite/past)\n2. Adverbs: quickly, carefully, always, very\n3. Question Words: what, where, when, who, why, how\n4. Conjunctions: and, but, or, so, because\n5. Future: will (prediction/promise), going to (plan)\n6. Relative Clauses: who (people), which (things), where (places)",
      exercises: [
        { q: "You ___ brush your teeth every day. (advice)", options: ["can", "should", "could", "would"], answer: 1, explanation: "'Should' = advice. It's recommended, not a strict order." },
        { q: "She speaks English ___. (fluent)", options: ["fluent", "fluently", "fluenter", "most fluent"], answer: 1, explanation: "How does she speak? → adverb: fluently (fluent + -ly)." },
        { q: "___ did you choose this career? – Because I love helping people.", options: ["What", "Where", "Why", "When"], answer: 2, explanation: "The answer gives a reason (because...) → 'Why'." },
        { q: "I wanted to help, ___ I became a doctor.", options: ["but", "or", "because", "so"], answer: 3, explanation: "'So' shows result: wanting to help → result = became a doctor." },
        { q: "She ___ study medicine next year. (plan)", options: ["will", "is going to", "would", "can"], answer: 1, explanation: "'Is going to' = a plan already decided." },
        { q: "A firefighter is someone ___ helps people in emergencies.", options: ["which", "who", "where", "when"], answer: 1, explanation: "Person → 'who'. A firefighter is a person." }
      ]
    },
    vocabulary: [
      { word: "career", meaning: "a job or profession that someone does for a long time", synonym: "profession", example: "Students were learning about different careers." },
      { word: "confidently", meaning: "in a way that shows you believe in yourself", synonym: "self-assuredly", example: "I wanted to help people smile confidently." },
      { word: "rewarding", meaning: "giving you a feeling of satisfaction because you did something good", synonym: "fulfilling", example: "Being a firefighter is the most rewarding job." },
      { word: "experience", meaning: "something that happens to you and you learn from", synonym: "event", example: "It's an amazing experience." },
      { word: "seriously", meaning: "in a way that shows careful thought", synonym: "thoughtfully", example: "Students will think more seriously about their futures." }
    ],
    quiz: [
      { q: "You ___ wear a helmet when cycling. (obligation)", options: ["can", "should", "must"], answer: 2, explanation: "'Must' = obligation/rule. A helmet is required by law." },
      { q: "He runs very ___. (quick)", options: ["quick", "quickly", "quicker"], answer: 1, explanation: "How does he run? → adverb: quickly." },
      { q: "___ is your favorite subject?", options: ["Who", "What", "Where"], answer: 1, explanation: "A subject is a thing → 'What'." },
      { q: "I like football ___ tennis.", options: ["but", "and", "so"], answer: 1, explanation: "'And' adds two similar things you like: football + tennis." },
      { q: "We ___ travel to Japan next year. (plan)", options: ["will", "are going to", "would"], answer: 1, explanation: "'Are going to' = planned intention decided before now." },
      { q: "The restaurant ___ we ate was excellent.", options: ["who", "which", "where"], answer: 2, explanation: "Restaurant = a place → 'where'." }
    ]
  },

  // ===================== WEEK 4: INTEGRATION & MASTERY =====================
  // DAY 22
  {
    day: 22, week: 4, title: "The History of Football",
    objective: "Read a longer text and practice mixed grammar in context",
    grammarFocus: "Mixed Tenses Review – Present, Past, Future",
    reading: {
      text: `Football is the most popular sport in the world. About four billion people follow it, and it is played in almost every country on Earth. But where did this amazing sport begin?\n\nThe modern game of football started in England in the 19th century. In 1863, the Football Association (FA) was created, and the first official rules were written. Before that, different schools and clubs played their own versions of the game with different rules.\n\nThe first FIFA World Cup took place in Uruguay in 1930. Only thirteen countries participated. Uruguay won the tournament and became the first World Cup champions. Today, over 200 countries try to qualify for the World Cup, which takes place every four years.\n\nFootball has changed a lot over the years. In the past, players did not earn much money. Today, top players earn millions of pounds every year. Technology has also changed the game. VAR (Video Assistant Referee) now helps referees make better decisions during matches.\n\nIn the future, football will continue to grow. More countries are going to build modern stadiums, and women's football is becoming more popular every year. The 2023 Women's World Cup attracted record-breaking audiences.\n\nWhether you play football in a park or watch it on TV, one thing is certain: football brings people together like no other sport.`,
      topic: "Sports & History"
    },
    comprehension: [
      { q: "How many people follow football worldwide?", type: "mc", options: ["One billion", "Two billion", "Four billion", "Five billion"], answer: 2, explanation: "The text says 'About four billion people follow it.'" },
      { q: "When did modern football start?", type: "mc", options: ["16th century", "17th century", "18th century", "19th century"], answer: 3, explanation: "The text says 'football started in England in the 19th century.'" },
      { q: "The first World Cup took place in Brazil. True or False?", type: "tf", answer: "false", explanation: "The text says it took place in Uruguay, not Brazil." },
      { q: "What does VAR stand for?", type: "mc", options: ["Video Assistant Referee", "Very Active Referee", "Virtual Action Replay", "Video Action Referee"], answer: 0, explanation: "The text says 'VAR (Video Assistant Referee).'" },
      { q: "What is happening with women's football?", type: "mc", options: ["It is declining", "It is becoming more popular", "Nothing is changing", "It has been cancelled"], answer: 1, explanation: "The text says 'women's football is becoming more popular every year.'" },
      { q: "What does football bring people?", type: "mc", options: ["Money", "Problems", "Together", "Confusion"], answer: 2, explanation: "The last sentence says 'football brings people together like no other sport.'" }
    ],
    grammar: {
      explanation: "Let's review all three main tenses together:\n\nPresent Simple – regular habits, facts:\n• She plays football every weekend.\n\nPast Simple – finished actions in the past:\n• The first World Cup took place in 1930.\n\nFuture (will / going to) – predictions, plans:\n• Football will continue to grow.\n• They are going to build new stadiums.\n\nPresent Continuous – happening now:\n• Women's football is becoming more popular.",
      exercises: [
        { q: "Football ___ in 1863 in England. (start)", options: ["starts", "started", "is starting", "will start"], answer: 1, explanation: "'In 1863' = past time marker → past simple: started." },
        { q: "About four billion people ___ football. (follow)", options: ["follows", "followed", "follow", "are following"], answer: 2, explanation: "A general fact (always true) → present simple. 'People' is plural → no -s." },
        { q: "Women's football ___ more popular now. (become)", options: ["becomes", "became", "is becoming", "will become"], answer: 2, explanation: "'Now' = happening at this time → present continuous: is becoming." },
        { q: "More countries ___ modern stadiums in the future. (build)", options: ["built", "build", "are building", "will build"], answer: 3, explanation: "'In the future' → future tense: will build." },
        { q: "Uruguay ___ the first World Cup. (win)", options: ["win", "won", "wins", "is winning"], answer: 1, explanation: "The first World Cup was in 1930 (past) → past simple: won (irregular: win → won)." }
      ]
    },
    vocabulary: [
      { word: "tournament", meaning: "a series of games to decide a winner", synonym: "competition", example: "Uruguay won the first World Cup tournament." },
      { word: "qualify", meaning: "to reach the required standard to take part in something", synonym: "earn a place", example: "Over 200 countries try to qualify for the World Cup." },
      { word: "referees", meaning: "people who make sure players follow the rules in a sport", synonym: "officials", example: "VAR helps referees make better decisions." },
      { word: "audiences", meaning: "people who watch or listen to something", synonym: "viewers / spectators", example: "The Women's World Cup attracted record-breaking audiences." },
      { word: "certain", meaning: "sure; without any doubt", synonym: "definite", example: "One thing is certain: football brings people together." }
    ],
    quiz: [
      { q: "She ___ tennis every Saturday. (present)", options: ["played", "plays", "will play"], answer: 1, explanation: "'Every Saturday' = regular habit → present simple: plays (she + -s)." },
      { q: "They ___ to London last summer. (past)", options: ["travel", "are travelling", "travelled"], answer: 2, explanation: "'Last summer' = past → past simple: travelled." },
      { q: "A 'tournament' is a ___.", options: ["type of food", "series of games", "kind of music", "school subject"], answer: 1, explanation: "A tournament is a series of competitive games to find a winner." },
      { q: "He ___ become a doctor one day. (future)", options: ["will", "is", "was"], answer: 0, explanation: "'One day' = future prediction → will + base verb." }
    ]
  },

  // DAY 23
  {
    day: 23, week: 4, title: "Writing an Email",
    objective: "Read and understand email format and practice sentence structure",
    grammarFocus: "Basic Sentence Structure – Subject + Verb + Object",
    reading: {
      text: `Email is one of the most common ways to communicate today. At school, you might need to write emails to your teachers, classmates, or even to clubs you want to join. Here are some tips for writing a good email.\n\nEvery email has three main parts: the subject line, the greeting, and the body. The subject line tells the reader what the email is about. Keep it short and clear. For example: "Homework Question – Science" is better than just "Question".\n\nThe greeting is how you start the email. If you are writing to a teacher, use "Dear Mr/Mrs/Ms [name]." If you are writing to a friend, you can simply say "Hi [name]!"\n\nThe body is the main part of your email. Start by explaining why you are writing. Use clear and simple sentences. Each sentence should have a subject and a verb. For example: "I am writing to ask about the homework." Then give the details. Finally, end politely.\n\nHere is an example:\n\nSubject: Science Homework Question\nDear Mrs Johnson,\nI hope you are well. I am writing to ask about the science homework. I was absent yesterday, and I missed the instructions. Could you please tell me what I need to do?\nThank you very much for your help.\nBest wishes,\nAhmed\n\nNotice how Ahmed uses polite language and clear sentences. A well-written email shows respect and makes communication easier.`,
      topic: "Communication & Writing Skills"
    },
    comprehension: [
      { q: "What are the three main parts of an email?", type: "mc", options: ["Title, middle, end", "Subject line, greeting, body", "Name, address, message", "Header, footer, content"], answer: 1, explanation: "The text says 'three main parts: the subject line, the greeting, and the body.'" },
      { q: "What should the subject line be?", type: "mc", options: ["Long and detailed", "Short and clear", "Funny and creative", "Empty"], answer: 1, explanation: "The text says 'Keep it short and clear.'" },
      { q: "You should write 'Hey dude' to your teacher. True or False?", type: "tf", answer: "false", explanation: "The text says for teachers use formal greetings like 'Dear Mr/Mrs/Ms [name].'" },
      { q: "Why was Ahmed absent?", type: "mc", options: ["He was sick", "He was on holiday", "It doesn't say exactly", "He overslept"], answer: 2, explanation: "Ahmed says 'I was absent yesterday' but doesn't explain why — it's not stated." },
      { q: "How does Ahmed end his email?", type: "mc", options: ["See you later", "Best wishes", "Bye", "Love"], answer: 1, explanation: "Ahmed ends with 'Best wishes, Ahmed.'" },
      { q: "What does a well-written email show?", type: "mc", options: ["That you are clever", "Respect and good communication", "That you are busy", "Nothing special"], answer: 1, explanation: "The text says 'A well-written email shows respect and makes communication easier.'" }
    ],
    grammar: {
      explanation: "A basic English sentence has this structure:\n\nSubject + Verb + Object (SVO)\n\n• Ahmed (S) + wrote (V) + an email (O).\n• She (S) + studies (V) + English (O).\n• They (S) + play (V) + football (O).\n\nRemember:\n• Every sentence needs a subject and a verb.\n• The subject usually comes first.\n• Keep sentences clear and not too long.",
      exercises: [
        { q: "Which is the correct sentence order?", options: ["Wrote Ahmed an email.", "Ahmed wrote an email.", "An email Ahmed wrote.", "Email wrote Ahmed."], answer: 1, explanation: "English follows SVO: Ahmed (S) + wrote (V) + an email (O)." },
        { q: "She ___ English every day.", options: ["study", "studies", "studying", "studied"], answer: 1, explanation: "'She' + present simple → studies (add -es). Daily habit." },
        { q: "The students ___ the homework to the teacher.", options: ["gave", "give", "gived", "giving"], answer: 0, explanation: "Context implies past tense. Give is irregular: give → gave. 'Gived' doesn't exist." },
        { q: "Which sentence is correct?", options: ["Football they play.", "They play football.", "Play they football.", "Football play they."], answer: 1, explanation: "Correct SVO order: They (S) + play (V) + football (O)." },
        { q: "I ___ a question about the homework.", options: ["has", "have", "having", "haved"], answer: 1, explanation: "'I' takes 'have' (not 'has'). 'Has' is for he/she/it only." }
      ]
    },
    vocabulary: [
      { word: "communicate", meaning: "to share information or ideas with someone", synonym: "exchange / share", example: "Email is a common way to communicate." },
      { word: "subject line", meaning: "the short title of an email that says what it is about", synonym: "email title", example: "Keep the subject line short and clear." },
      { word: "greeting", meaning: "the way you say hello at the start of a message", synonym: "salutation", example: "The greeting is how you start the email." },
      { word: "absent", meaning: "not present; not at school", synonym: "away / missing", example: "I was absent yesterday." },
      { word: "polite", meaning: "showing good manners and respect", synonym: "courteous", example: "Ahmed uses polite language in his email." }
    ],
    quiz: [
      { q: "The correct order in English sentences is usually ___.", options: ["Verb + Subject + Object", "Object + Subject + Verb", "Subject + Verb + Object", "Subject + Object + Verb"], answer: 2, explanation: "English uses SVO order: Subject first, then Verb, then Object." },
      { q: "'Absent' means ___.", options: ["present", "not present", "early", "late"], answer: 1, explanation: "Absent means not there, not present, away from a place." },
      { q: "Which is correct?", options: ["They football play.", "They play football.", "Football they play."], answer: 1, explanation: "SVO: They (S) + play (V) + football (O)." },
      { q: "'Polite' means showing good ___.", options: ["speed", "manners", "strength", "memory"], answer: 1, explanation: "Polite = having good manners, being respectful and courteous." }
    ]
  },

  // DAY 24
  {
    day: 24, week: 4, title: "Inventions That Changed the World",
    objective: "Read about famous inventions and practice passive voice",
    grammarFocus: "Basic Passive Voice – is/was + past participle",
    reading: {
      text: `Throughout history, brilliant inventions have changed the way people live. Many of the things we use every day were invented hundreds of years ago.\n\nThe printing press was invented by Johannes Gutenberg in around 1440. Before the printing press, books were written by hand, which took a very long time. Gutenberg's invention meant that books could be produced much faster. Knowledge was shared more widely, and education was changed forever.\n\nThe telephone was invented by Alexander Graham Bell in 1876. Before the telephone, messages were sent by letter or telegraph. Bell's invention allowed people to speak to each other across long distances for the first time.\n\nElectricity was not invented by one person. Many scientists contributed to our understanding of electricity. However, Thomas Edison is remembered for inventing the practical light bulb in 1879. Streets and homes were lit up, and the modern world was born.\n\nThe internet was developed in the late 20th century. Today, it is used by billions of people around the world. Information is shared instantly, and people are connected across the globe.\n\nThese inventions remind us that one good idea can change the world. What will be invented next? Perhaps by someone just like you!`,
      topic: "History & Innovation"
    },
    comprehension: [
      { q: "Who invented the printing press?", type: "mc", options: ["Thomas Edison", "Alexander Graham Bell", "Johannes Gutenberg", "Albert Einstein"], answer: 2, explanation: "The text says 'The printing press was invented by Johannes Gutenberg.'" },
      { q: "When was the telephone invented?", type: "mc", options: ["1440", "1776", "1876", "1979"], answer: 2, explanation: "The text says 'The telephone was invented... in 1876.'" },
      { q: "Thomas Edison invented the telephone. True or False?", type: "tf", answer: "false", explanation: "Bell invented the telephone. Edison invented the light bulb." },
      { q: "What did the printing press change?", type: "mc", options: ["Transport", "Education and knowledge sharing", "Food production", "Sports"], answer: 1, explanation: "The text says 'Knowledge was shared more widely, and education was changed forever.'" },
      { q: "How many people use the internet today?", type: "mc", options: ["Millions", "Thousands", "Billions", "Hundreds"], answer: 2, explanation: "The text says 'it is used by billions of people.'" },
      { q: "What is the main idea of the text?", type: "mc", options: ["Inventions are useless", "One good idea can change the world", "The past was better", "Technology is bad"], answer: 1, explanation: "The conclusion says 'one good idea can change the world.'" }
    ],
    grammar: {
      explanation: "The passive voice is used when the action is more important than who does it.\n\nActive: Bell invented the telephone.\nPassive: The telephone was invented by Bell.\n\nStructure:\n• Present passive: is/are + past participle\n  - English is spoken around the world.\n\n• Past passive: was/were + past participle\n  - The telephone was invented in 1876.\n\nWe often use 'by' to say who did the action.",
      exercises: [
        { q: "The telephone ___ by Alexander Graham Bell.", options: ["invented", "was invented", "invents", "is inventing"], answer: 1, explanation: "Past passive: was + past participle. The telephone was invented (by Bell)." },
        { q: "English ___ in many countries.", options: ["speaks", "is spoken", "spoke", "speaking"], answer: 1, explanation: "Present passive: is + past participle. English is spoken (general fact)." },
        { q: "The books ___ by hand before the printing press.", options: ["write", "wrote", "were written", "are writing"], answer: 2, explanation: "Past passive (plural): were + written. Books (plural) → were." },
        { q: "The internet ___ by billions of people today.", options: ["uses", "used", "is used", "was used"], answer: 2, explanation: "Present passive: is used. It's happening now ('today')." },
        { q: "The light bulb ___ in 1879.", options: ["was invented", "is invented", "invents", "invented"], answer: 0, explanation: "Past passive: was invented. '1879' = past." }
      ]
    },
    vocabulary: [
      { word: "inventions", meaning: "new things that someone creates or makes for the first time", synonym: "creations", example: "Many inventions have changed the world." },
      { word: "printing press", meaning: "a machine that prints text onto paper", synonym: "press", example: "The printing press was invented by Gutenberg." },
      { word: "knowledge", meaning: "information and understanding you have about something", synonym: "learning", example: "Knowledge was shared more widely." },
      { word: "instantly", meaning: "immediately; without any delay", synonym: "right away", example: "Information is shared instantly on the internet." },
      { word: "globe", meaning: "the world; the Earth", synonym: "world", example: "People are connected across the globe." }
    ],
    quiz: [
      { q: "The Pyramids ___ thousands of years ago.", options: ["are built", "were built", "built"], answer: 1, explanation: "'Thousands of years ago' = past passive (plural): were built." },
      { q: "'Instantly' means ___.", options: ["slowly", "carefully", "immediately", "later"], answer: 2, explanation: "Instantly means right away, without any delay." },
      { q: "English ___ in many countries.", options: ["speaks", "is spoken", "spoke"], answer: 1, explanation: "Present passive: is spoken. English is spoken (by people) around the world." },
      { q: "'Knowledge' is information and ___.", options: ["money", "food", "understanding", "games"], answer: 2, explanation: "Knowledge = information + understanding you have about a subject." }
    ]
  },

  // DAYS 25-30 (keeping same content, adding explanations)
  {
    day: 25, week: 4, title: "A Short Story: The Lost Key",
    objective: "Read a short story and practice inference skills",
    grammarFocus: "Making Inferences from Text",
    reading: { text: `Sam arrived at school early on Monday morning. He reached into his pocket to get his locker key, but it was not there. He checked his other pocket. Nothing. He opened his bag and searched through it. Still nothing.\n\n"Oh no," Sam whispered to himself. He tried to remember the last time he had the key. He had opened his locker on Friday to get his PE kit. After PE, he had put the key... where? He couldn't remember.\n\nSam went to the school office. "Excuse me, I've lost my locker key," he said to the receptionist. She smiled kindly. "Don't worry, you're not the first. Let me check if anyone has handed in a key." She looked through a box of lost items. "Is this it?" she asked, holding up a small silver key with a blue tag.\n\n"Yes, that's mine!" Sam said, feeling relieved. "Where was it found?"\n\n"A student found it in the changing room on Friday afternoon and brought it here," the receptionist explained.\n\nSam thanked her and walked to his locker. He opened it and took out his books for the first lesson. From that day on, Sam always checked his pockets before leaving school. He even attached his key to a lanyard around his neck, so he would never lose it again.\n\nSometimes, small problems teach us the best lessons.`, topic: "School Life & Problem Solving" },
    comprehension: [
      { q: "What did Sam lose?", type: "mc", options: ["His phone", "His locker key", "His bag", "His books"], answer: 1, explanation: "The text says 'He reached into his pocket to get his locker key, but it was not there.'" },
      { q: "When did Sam last use his key?", type: "mc", options: ["Monday morning", "Thursday", "Friday", "Saturday"], answer: 2, explanation: "The text says 'He had opened his locker on Friday to get his PE kit.'" },
      { q: "Sam found the key himself. True or False?", type: "tf", answer: "false", explanation: "The receptionist found it for him in the lost items box." },
      { q: "Where was the key found?", type: "mc", options: ["In the classroom", "In the playground", "In the changing room", "In the canteen"], answer: 2, explanation: "The text says 'A student found it in the changing room on Friday afternoon.'" },
      { q: "What did Sam do to avoid losing the key again?", type: "mc", options: ["He got a new locker", "He attached it to a lanyard", "He gave it to his teacher", "He put it in his sock"], answer: 1, explanation: "The text says 'He even attached his key to a lanyard around his neck.'" },
      { q: "What lesson does the story teach?", type: "mc", options: ["Lockers are useless", "Small problems can teach good lessons", "School is boring", "Keys are expensive"], answer: 1, explanation: "The last line says 'Sometimes, small problems teach us the best lessons.'" }
    ],
    grammar: { explanation: "Making inferences means reading between the lines. The author doesn't tell you everything directly. You use clues to understand the full meaning.\n\nExample: 'Sam whispered to himself.' → We can infer he was worried and didn't want others to hear.\n\nHow to make inferences:\n1. Look for clues in the text.\n2. Think about what you already know.\n3. Put the clues together.",
      exercises: [
        { q: "Sam searched everywhere for his key. What can we infer?", options: ["He was calm", "He was worried and anxious", "He didn't care", "He was happy"], answer: 1, explanation: "Searching everywhere shows urgency and worry — he needed the key badly." },
        { q: "'You're not the first,' said the receptionist. What does this suggest?", options: ["Sam is special", "Other students have also lost keys", "Nobody loses keys", "The receptionist is new"], answer: 1, explanation: "'Not the first' means others have done this before — it happens often." },
        { q: "Sam attached his key to a lanyard. This shows he ___.", options: ["doesn't care about his key", "learned from the experience", "wants to show off", "is afraid of school"], answer: 1, explanation: "Taking action to prevent losing it again shows he learned from the mistake." },
        { q: "The receptionist 'smiled kindly.' This tells us she was ___.", options: ["angry", "bored", "understanding and helpful", "in a hurry"], answer: 2, explanation: "Smiling kindly = being warm and understanding, not judging Sam." },
        { q: "'Sam always checked his pockets before leaving.' What changed?", options: ["Nothing", "He became more responsible and careful", "He stopped using his locker", "He moved to a new school"], answer: 1, explanation: "'Always checked' = a new habit showing he became more responsible." }
      ]
    },
    vocabulary: [
      { word: "receptionist", meaning: "a person who works at a front desk and helps visitors", synonym: "front desk staff", example: "Sam spoke to the receptionist at the school office." },
      { word: "relieved", meaning: "feeling happy because a problem is solved", synonym: "glad", example: "Sam felt relieved when he found his key." },
      { word: "attached", meaning: "joined or connected something to another thing", synonym: "connected", example: "Sam attached his key to a lanyard." },
      { word: "lanyard", meaning: "a string or strap worn around the neck to hold something", synonym: "neck strap", example: "He put the key on a lanyard around his neck." },
      { word: "whispered", meaning: "spoke very quietly", synonym: "murmured", example: "Sam whispered to himself." }
    ],
    quiz: [
      { q: "If someone 'sighs deeply,' they are probably ___.", options: ["happy", "tired or frustrated", "excited", "sleeping"], answer: 1, explanation: "A deep sigh usually shows tiredness, frustration, or disappointment." },
      { q: "'Relieved' means feeling ___.", options: ["worried", "angry", "happy because a problem is solved", "confused"], answer: 2, explanation: "Relieved = the stress is gone because the problem has been fixed." },
      { q: "If a character 'runs without looking back,' they are probably ___.", options: ["relaxed", "scared or in a hurry", "tired", "hungry"], answer: 1, explanation: "Running without looking back suggests fear or urgency — wanting to get away fast." },
      { q: "'Whispered' means to speak very ___.", options: ["loudly", "quickly", "angrily", "quietly"], answer: 3, explanation: "Whisper = speak very quietly, so others nearby can't hear you." }
    ]
  },

  { day: 26, week: 4, title: "Travel Dreams", objective: "Read about different countries and practice first conditional", grammarFocus: "First Conditional – If + present, will + base verb",
    reading: { text: `Everyone has a dream destination — a place they would love to visit one day. In Mrs Rivera's English class, students are writing about where they want to travel and why.\n\nKarim writes: "If I save enough money, I will visit Japan. I love Japanese culture, especially anime and technology. If I go to Tokyo, I will visit Akihabara, the famous electronics district. I will also try sushi and ramen at a real Japanese restaurant!"\n\nSophie writes: "I want to visit Australia. If I travel there, I will see the Great Barrier Reef and learn to surf. If the weather is good, I will spend every day at the beach. Australia has amazing wildlife too. If I'm lucky, I will see kangaroos and koalas!"\n\nYasmin writes: "My dream is to visit Istanbul. If I go there, I will see the Hagia Sophia and the Grand Bazaar. My grandmother is from Turkey, so if I visit, I will also meet my cousins. If we have time, we will take a boat ride on the Bosphorus."\n\nMrs Rivera reads their essays and smiles. "If you work hard and follow your dreams, you will achieve them," she tells the class. "The world is a big, beautiful place. If you keep learning and stay curious, your opportunities will be endless."`, topic: "Travel & Dreams" },
    comprehension: [
      { q: "What are the students writing about?", type: "mc", options: ["Their families", "Their favorite food", "Their dream destinations", "Their hobbies"], answer: 2, explanation: "The text says students are writing about 'where they want to travel.'" },
      { q: "Where does Karim want to visit?", type: "mc", options: ["Australia", "Turkey", "Japan", "France"], answer: 2, explanation: "Karim says 'I will visit Japan.'" },
      { q: "Sophie wants to learn to surf. True or False?", type: "tf", answer: "true", explanation: "Sophie says 'I will see the Great Barrier Reef and learn to surf.'" },
      { q: "Why does Yasmin want to visit Istanbul?", type: "mc", options: ["For food only", "To see landmarks and meet family", "For shopping", "For school"], answer: 1, explanation: "She wants to see Hagia Sophia/Grand Bazaar AND meet her cousins." },
      { q: "What does Mrs Rivera tell the class?", type: "mc", options: ["Dreams are impossible", "Work hard and you will achieve your dreams", "Travel is too expensive", "Stay home"], answer: 1, explanation: "She says 'If you work hard and follow your dreams, you will achieve them.'" },
      { q: "What is the Bosphorus?", type: "mc", options: ["A building", "A type of food", "A waterway in Istanbul", "A mountain"], answer: 2, explanation: "They plan to 'take a boat ride on the Bosphorus' — it's a strait/waterway." }
    ],
    grammar: { explanation: "The First Conditional talks about possible future situations:\n\nStructure: If + Present Simple, will + base verb\n\n• If it rains, I will take an umbrella.\n• If you study hard, you will pass the test.\n\nThe 'if' part can come first or second:\n• I will take an umbrella if it rains.\n• If it rains, I will take an umbrella. (comma after 'if' clause)",
      exercises: [
        { q: "If I save enough money, I ___ visit Japan.", options: ["would", "will", "do", "can"], answer: 1, explanation: "First conditional: If + present, WILL + base verb." },
        { q: "If she ___ hard, she will pass the exam.", options: ["study", "studies", "will study", "studied"], answer: 1, explanation: "The 'if' clause uses present simple. 'She' → studies (add -s)." },
        { q: "If the weather ___ good, we will go to the beach.", options: ["is", "will be", "was", "were"], answer: 0, explanation: "The 'if' clause uses present simple: 'is' (not 'will be')." },
        { q: "They will be late if they ___ hurry.", options: ["don't", "won't", "didn't", "haven't"], answer: 0, explanation: "'If' clause = present simple. Negative = don't + base verb." },
        { q: "If you ___ your vegetables, you will be healthy.", options: ["eat", "ate", "will eat", "eating"], answer: 0, explanation: "'If' clause uses present simple: eat (base form)." }
      ]
    },
    vocabulary: [
      { word: "destination", meaning: "the place you are travelling to", synonym: "goal / end point", example: "Everyone has a dream destination." },
      { word: "culture", meaning: "the customs, arts, and way of life of a group of people", synonym: "traditions", example: "Karim loves Japanese culture." },
      { word: "wildlife", meaning: "animals and plants that live in nature", synonym: "nature / fauna", example: "Australia has amazing wildlife." },
      { word: "achieve", meaning: "to succeed in doing something after trying hard", synonym: "accomplish", example: "If you work hard, you will achieve your dreams." },
      { word: "opportunities", meaning: "chances to do something good or successful", synonym: "chances", example: "Your opportunities will be endless." }
    ],
    quiz: [
      { q: "If she studies, she ___ pass.", options: ["would", "will", "can"], answer: 1, explanation: "First conditional result clause: will + base verb." },
      { q: "'Destination' is the place you are ___.", options: ["leaving", "travelling to", "forgetting", "building"], answer: 1, explanation: "Your destination is where you're going — the end point of your journey." },
      { q: "If it ___, we will stay inside.", options: ["rains", "will rain", "rained"], answer: 0, explanation: "'If' clause uses present simple: rains (not 'will rain')." },
      { q: "'Achieve' means to ___.", options: ["fail", "give up", "succeed", "forget"], answer: 2, explanation: "Achieve = succeed in reaching a goal after effort." }
    ]
  },

  { day: 27, week: 4, title: "Solving Problems Together", objective: "Read about teamwork and practice all grammar", grammarFocus: "Comprehensive Grammar Practice",
    reading: { text: `Working together as a team is one of the most important skills you can learn. Whether at school, at home, or later at work, teamwork helps people solve problems more effectively.\n\nLast term, the Year 7 students at Hillside School faced a real challenge. The school library was old and needed new books, but there was not enough money in the budget. The headteacher asked the students: "What can we do?"\n\nThe students formed a committee. They met every Tuesday after school and discussed ideas. Some students suggested a bake sale. Others proposed a book swap event. A few creative students designed posters which were displayed around the school.\n\nIn the end, they organized a "Read-a-Thon." Students asked family and friends to sponsor them for every book they read in one month. The event was very successful. The students read over 200 books and raised £1,500!\n\nWith the money, new books were purchased for the library. The librarian, Ms Grant, was very happy. "The students should be extremely proud," she said. "They identified a problem, worked together, and found a solution. These are skills that will help them for the rest of their lives."\n\nThe students learned that when people collaborate and share their ideas, amazing things can happen.`, topic: "Teamwork & Problem Solving" },
    comprehension: [
      { q: "What problem did the school library have?", type: "mc", options: ["Too many books", "It was too small", "It needed new books but had no money", "It was too noisy"], answer: 2, explanation: "The text says the library 'needed new books, but there was not enough money.'" },
      { q: "What did the students form?", type: "mc", options: ["A sports team", "A committee", "A band", "A study group"], answer: 1, explanation: "The text says 'The students formed a committee.'" },
      { q: "The students organized a sports competition. True or False?", type: "tf", answer: "false", explanation: "They organized a 'Read-a-Thon,' not a sports competition." },
      { q: "How many books did the students read?", type: "mc", options: ["100", "150", "200", "300"], answer: 2, explanation: "The text says 'The students read over 200 books.'" },
      { q: "How much money did they raise?", type: "mc", options: ["£500", "£1,000", "£1,500", "£2,000"], answer: 2, explanation: "The text says 'raised £1,500.'" },
      { q: "What is the main lesson?", type: "mc", options: ["Reading is boring", "Money solves everything", "Teamwork helps solve problems", "Libraries are not important"], answer: 2, explanation: "The main message is that working together (teamwork) solves problems." }
    ],
    grammar: { explanation: "Let's use all grammar skills together:\n\n• Present Simple: The students meet every Tuesday.\n• Past Simple: They raised £1,500.\n• Future: These skills will help them.\n• Passive: New books were purchased.\n• Modals: The students should be proud.\n• Comparatives: Working together is more effective.\n• Conjunctions: They worked hard, and they succeeded.\n• Relative Clauses: Students who work together achieve more.",
      exercises: [
        { q: "The students ___ every Tuesday after school. (present habit)", options: ["met", "meet", "will meet", "are meeting"], answer: 1, explanation: "'Every Tuesday' = regular habit → present simple: meet." },
        { q: "New books ___ for the library. (passive)", options: ["purchased", "were purchased", "purchase", "are purchasing"], answer: 1, explanation: "Past passive: were purchased (the action happened in the past)." },
        { q: "If they work together, they ___ succeed. (future)", options: ["would", "will", "can't", "didn't"], answer: 1, explanation: "First conditional: If + present, will + base verb." },
        { q: "The event was very successful ___ the students worked hard.", options: ["but", "or", "because", "so"], answer: 2, explanation: "'Because' gives the reason WHY the event was successful." },
        { q: "Students ___ work together are more effective.", options: ["which", "who", "where", "when"], answer: 1, explanation: "Students = people → 'who'." }
      ]
    },
    vocabulary: [
      { word: "committee", meaning: "a group of people chosen to work together on a task", synonym: "team / group", example: "The students formed a committee." },
      { word: "proposed", meaning: "suggested an idea or plan", synonym: "suggested", example: "Others proposed a book swap event." },
      { word: "sponsor", meaning: "to give money to support an event or person", synonym: "fund", example: "Family members sponsored students for every book." },
      { word: "collaborate", meaning: "to work together with others", synonym: "cooperate", example: "When people collaborate, amazing things happen." },
      { word: "solution", meaning: "the answer to a problem", synonym: "answer / fix", example: "They worked together and found a solution." }
    ],
    quiz: [
      { q: "The books ___ by the librarian. (passive)", options: ["organized", "were organized", "organize"], answer: 1, explanation: "Past passive: were + past participle." },
      { q: "'Collaborate' means to ___.", options: ["work alone", "argue", "work together", "give up"], answer: 2, explanation: "Collaborate = cooperate = work together with other people." },
      { q: "If they practice, they ___ improve.", options: ["would", "will", "can"], answer: 1, explanation: "First conditional: will + base verb in the result clause." },
      { q: "A 'solution' is the ___ to a problem.", options: ["cause", "answer", "beginning", "name"], answer: 1, explanation: "A solution is the answer or fix for a problem." }
    ]
  },

  { day: 28, week: 4, title: "My Future Goals", objective: "Write and think about personal goals using all skills", grammarFocus: "All Grammar Review – Writing Practice",
    reading: { text: `Setting goals is an important part of growing up. Goals give you direction and help you stay focused on what you want to achieve. Whether your goals are big or small, having them makes a difference.\n\nThere are different types of goals. Short-term goals are things you want to achieve soon, like finishing a book this week or improving your test score this month. Long-term goals take more time, like becoming a doctor, learning a new language, or travelling the world.\n\nHow do you set good goals? Experts suggest using the SMART method:\n• Specific – Be clear about what you want.\n• Measurable – How will you know you've achieved it?\n• Achievable – Is it realistic?\n• Relevant – Does it matter to you?\n• Time-bound – When do you want to achieve it?\n\nFor example, instead of saying "I want to be better at English," a SMART goal would be: "I will learn ten new English words every week for the next month."\n\nHere is what some Year 7 students wrote:\n\nAisha: "I am going to read one English book every two weeks. If I do this, my reading will improve a lot by the end of the year."\n\nTom: "My goal is to get better at maths. I will practice for twenty minutes every day after school."\n\nRemember: every expert was once a beginner. If you set goals, work hard, and don't give up, you can achieve anything you set your mind to.`, topic: "Personal Development & Goals" },
    comprehension: [
      { q: "What do goals give you?", type: "mc", options: ["Money", "Direction and focus", "Free time", "More homework"], answer: 1, explanation: "The text says 'Goals give you direction and help you stay focused.'" },
      { q: "What is a short-term goal?", type: "mc", options: ["Becoming a doctor", "Travelling the world", "Finishing a book this week", "Learning a new language"], answer: 2, explanation: "Short-term = soon. 'Finishing a book this week' is achievable quickly." },
      { q: "SMART goals should be vague and unclear. True or False?", type: "tf", answer: "false", explanation: "The 'S' in SMART stands for Specific — goals should be clear, not vague." },
      { q: "What does the 'M' in SMART stand for?", type: "mc", options: ["Meaningful", "Measurable", "Modern", "Motivating"], answer: 1, explanation: "The text says 'Measurable – How will you know you've achieved it?'" },
      { q: "What is Aisha's goal?", type: "mc", options: ["Learn maths", "Read one English book every two weeks", "Join a sports team", "Write a story"], answer: 1, explanation: "Aisha says 'I am going to read one English book every two weeks.'" },
      { q: "What does the last line mean?", type: "mc", options: ["Beginners can't learn", "Everyone starts somewhere", "Experts don't need practice", "Goals are not important"], answer: 1, explanation: "'Every expert was once a beginner' means everyone starts at zero and improves." }
    ],
    grammar: { explanation: "Final Review — All Major Grammar Points:\n\n1. Present Simple: I study every day.\n2. Past Simple: She studied yesterday.\n3. Present Continuous: He is studying now.\n4. Future (will/going to): I will study. She is going to study.\n5. Modals: should, must, can\n6. Articles: a, an, the\n7. Prepositions: in, on, at\n8. Comparatives/Superlatives: better, the best\n9. Passive: English is spoken worldwide.\n10. Conditionals: If you study, you will improve.\n11. Conjunctions: and, but, or, so, because\n12. Relative Clauses: who, which, where",
      exercises: [
        { q: "She ___ English every day. (habit)", options: ["studies", "is studying", "studied", "will study"], answer: 0, explanation: "'Every day' = regular habit → present simple: studies." },
        { q: "They ___ to London last year. (past)", options: ["travel", "travelled", "will travel", "are travelling"], answer: 1, explanation: "'Last year' = past → past simple: travelled." },
        { q: "If you read more, your English ___ improve.", options: ["would", "will", "is", "was"], answer: 1, explanation: "First conditional: If + present, will + base verb." },
        { q: "English ___ by millions of people. (passive)", options: ["speaks", "is spoken", "spoke", "speaking"], answer: 1, explanation: "Present passive: is spoken. A general fact about English." },
        { q: "She is the ___ student in the class.", options: ["smart", "smarter", "smartest", "more smart"], answer: 2, explanation: "Superlative (the best of all) → the smartest. Short adjective → add -est." },
        { q: "I ___ finish this project by Friday. (plan)", options: ["will", "am going to", "would", "should"], answer: 1, explanation: "A plan already decided → 'am going to'." }
      ]
    },
    vocabulary: [
      { word: "direction", meaning: "the way you are going or the path you follow", synonym: "path / course", example: "Goals give you direction in life." },
      { word: "specific", meaning: "clear and exact; not general", synonym: "precise", example: "Be specific about what you want to achieve." },
      { word: "realistic", meaning: "something that is possible and can actually happen", synonym: "practical", example: "Make sure your goals are realistic." },
      { word: "achieve", meaning: "to successfully complete or reach a goal", synonym: "accomplish", example: "If you work hard, you can achieve anything." },
      { word: "beginner", meaning: "a person who is just starting to learn something", synonym: "learner", example: "Every expert was once a beginner." }
    ],
    quiz: [
      { q: "She ___ piano right now.", options: ["plays", "is playing", "played"], answer: 1, explanation: "'Right now' = this moment → present continuous: is playing." },
      { q: "'Specific' means clear and ___.", options: ["vague", "exact", "slow", "funny"], answer: 1, explanation: "Specific = clear and exact, the opposite of vague." },
      { q: "If you practice, you ___ get better.", options: ["would", "will", "are"], answer: 1, explanation: "First conditional: If + present, will + base verb." },
      { q: "A 'beginner' is someone who is just ___.", options: ["finishing", "starting", "sleeping", "leaving"], answer: 1, explanation: "A beginner is at the start of learning something new." }
    ]
  },

  { day: 29, week: 4, title: "Comprehensive Review Day", objective: "Review all skills from the entire program", grammarFocus: "Full Program Review",
    reading: { text: `Congratulations! You have been learning English for almost a month now. Let's look back at everything you have achieved.\n\nIn Week 1, you learned the basics. You practised the present simple tense, which is used for habits and facts. You also learned about articles (a, an, the), prepositions (in, on, at), and how subjects and verbs must agree.\n\nIn Week 2, you moved on to more challenging topics. You learned the past simple tense for both regular verbs (walked, played) and irregular verbs (went, saw). You discovered how to compare things using adjectives (bigger, more interesting) and started using the present continuous tense (I am reading).\n\nIn Week 3, your skills grew even more. You learned about modal verbs (can, must, should), adverbs (quickly, always, very), and how to ask questions with different question words. You also practised connecting ideas with conjunctions and talking about the future with "will" and "going to."\n\nIn Week 4, you put everything together. You practised mixed tenses, learned the passive voice, wrote emails, and even started using the first conditional.\n\nLook at all the vocabulary you have learned! You now know hundreds of new words and expressions. Your reading skills are stronger, your grammar is better, and your confidence has grown.\n\nTomorrow is your final test. Don't be nervous — you are ready! Just do your best, and remember: progress is more important than perfection.`, topic: "Review & Reflection" },
    comprehension: [
      { q: "How long has the student been learning?", type: "mc", options: ["One week", "Two weeks", "Almost a month", "Two months"], answer: 2, explanation: "The text says 'You have been learning English for almost a month now.'" },
      { q: "What was learned in Week 1?", type: "mc", options: ["Past tense", "Present simple and basics", "Advanced grammar", "Writing essays"], answer: 1, explanation: "Week 1 covered 'the basics': present simple, articles, prepositions." },
      { q: "Regular past simple verbs end in -ing. True or False?", type: "tf", answer: "false", explanation: "Regular past simple verbs end in -ed (walked, played), not -ing." },
      { q: "What did students learn in Week 3?", type: "mc", options: ["Only vocabulary", "Modal verbs, adverbs, and question words", "Nothing new", "Only reading"], answer: 1, explanation: "Week 3 covered 'modal verbs, adverbs, question words, conjunctions, and future tense.'" },
      { q: "What happens tomorrow?", type: "mc", options: ["A holiday", "The final test", "A school trip", "A party"], answer: 1, explanation: "The text says 'Tomorrow is your final test.'" },
      { q: "What is more important than perfection?", type: "mc", options: ["Speed", "Luck", "Progress", "Money"], answer: 2, explanation: "The last line: 'progress is more important than perfection.'" }
    ],
    grammar: { explanation: "This is your final grammar review. Make sure you understand all the topics from Weeks 1–4.",
      exercises: [
        { q: "She ___ tennis every Saturday.", options: ["play", "plays", "playing", "played"], answer: 1, explanation: "'Every Saturday' = present simple habit. 'She' → plays (+s)." },
        { q: "We ___ to the museum last week.", options: ["go", "went", "going", "goes"], answer: 1, explanation: "'Last week' = past. Go → went (irregular)." },
        { q: "Look! He ___ in the rain.", options: ["runs", "ran", "is running", "run"], answer: 2, explanation: "'Look!' = happening now → present continuous: is running." },
        { q: "You ___ eat more vegetables. (advice)", options: ["can", "should", "must", "would"], answer: 1, explanation: "'Should' = advice/recommendation." },
        { q: "If she studies, she ___ pass the test.", options: ["would", "will", "can", "should"], answer: 1, explanation: "First conditional: If + present, will + base verb." },
        { q: "The bridge ___ 100 years ago.", options: ["is built", "was built", "builds", "built"], answer: 1, explanation: "'100 years ago' = past passive: was built." }
      ]
    },
    vocabulary: [
      { word: "congratulations", meaning: "words used to tell someone they have done well", synonym: "well done", example: "Congratulations on completing the program!" },
      { word: "challenging", meaning: "difficult but interesting", synonym: "demanding", example: "Week 2 covered more challenging topics." },
      { word: "confidence", meaning: "belief in your own abilities", synonym: "self-belief", example: "Your confidence has grown over the month." },
      { word: "progress", meaning: "improvement; getting better over time", synonym: "improvement", example: "Progress is more important than perfection." },
      { word: "perfection", meaning: "the state of being without any mistakes", synonym: "flawlessness", example: "Don't aim for perfection; aim for progress." }
    ],
    quiz: [
      { q: "She ___ a song right now.", options: ["sings", "is singing", "sang"], answer: 1, explanation: "'Right now' → present continuous: is singing." },
      { q: "The homework ___ by the students.", options: ["completed", "was completed", "is completing"], answer: 1, explanation: "Past passive: was completed." },
      { q: "'Progress' means ___.", options: ["going backwards", "staying the same", "getting better", "getting worse"], answer: 2, explanation: "Progress = improvement = getting better over time." },
      { q: "If you read every day, you ___ improve.", options: ["would", "will", "could"], answer: 1, explanation: "First conditional: If + present, will + base verb." },
      { q: "He is the ___ player on the team.", options: ["good", "better", "best"], answer: 2, explanation: "Superlative (of ALL players) → the best. Good → better → best." },
      { q: "'Challenging' means difficult but ___.", options: ["boring", "interesting", "easy", "scary"], answer: 1, explanation: "Challenging = demanding but interesting — it pushes you to grow." }
    ]
  },

  // DAY 30 - FINAL TEST DAY
  { day: 30, week: 4, title: "Final Assessment Day", objective: "Complete the final test and see your progress", grammarFocus: "Final Assessment",
    reading: { text: `It is the final day of your learning journey. Over the past thirty days, you have worked incredibly hard. You have read many texts, learned new vocabulary, practised grammar, and completed quizzes every day.\n\nToday is your chance to show how much you have improved. The final assessment will test your reading, comprehension, grammar, and vocabulary — all the areas you have been working on.\n\nBefore you begin, here are some tips:\n\nFirst, read each question carefully. Don't rush. Take your time to understand what is being asked.\n\nSecond, if you are unsure about an answer, try to eliminate the wrong options first. This will help you make a better guess.\n\nThird, remember what you have learned. Think about the grammar rules, the vocabulary words, and the reading strategies you have practised.\n\nFinally, be proud of yourself. Whatever your score, you have already achieved something amazing. You committed to learning every day for a month, and that takes real dedication.\n\n"Success is not final, failure is not fatal: it is the courage to continue that counts." Remember these wise words as you begin.\n\nGood luck! You've got this!`, topic: "Assessment & Achievement" },
    comprehension: [
      { q: "How many days has the learning journey been?", type: "mc", options: ["Twenty", "Twenty-five", "Thirty", "Thirty-five"], answer: 2, explanation: "The text says 'Over the past thirty days.'" },
      { q: "What will the final assessment test?", type: "mc", options: ["Only reading", "Only grammar", "Reading, comprehension, grammar, and vocabulary", "Only vocabulary"], answer: 2, explanation: "The text says it tests 'reading, comprehension, grammar, and vocabulary.'" },
      { q: "You should rush through the test. True or False?", type: "tf", answer: "false", explanation: "The text says 'Don't rush. Take your time.'" },
      { q: "What should you do if you're unsure?", type: "mc", options: ["Skip it", "Eliminate wrong options first", "Guess randomly", "Leave it blank"], answer: 1, explanation: "The text says 'try to eliminate the wrong options first.'" },
      { q: "What does 'dedication' mean in this text?", type: "mc", options: ["Being lazy", "Giving up", "Committing to something with effort", "Being confused"], answer: 2, explanation: "'Dedication' means devoting time and energy — committing fully to something." },
      { q: "What is the main message of the text?", type: "mc", options: ["Tests are scary", "Be proud of your hard work", "Failure is bad", "Don't try"], answer: 1, explanation: "The text says 'be proud of yourself' and 'you have already achieved something amazing.'" }
    ],
    grammar: { explanation: "This is your final test. Apply everything you have learned.\n\nRemember all your grammar skills and give it your best effort!",
      exercises: [
        { q: "My sister ___ to university next year. (plan)", options: ["goes", "is going", "went", "go"], answer: 1, explanation: "'Next year' = future plan → 'is going to' (shortened here to 'is going')." },
        { q: "The Eiffel Tower ___ visited by millions every year. (passive)", options: ["is", "was", "were", "has"], answer: 0, explanation: "Present passive: is visited. 'Every year' = ongoing present fact." },
        { q: "I was tired, ___ I went to bed early.", options: ["but", "and", "so", "or"], answer: 2, explanation: "'So' shows result: tired → result = went to bed." },
        { q: "A chef is someone ___ cooks food professionally.", options: ["who", "which", "where", "when"], answer: 0, explanation: "A chef = a person → 'who'. 'Who' is for people." },
        { q: "She speaks English ___ than her brother. (good)", options: ["good", "better", "best", "more good"], answer: 1, explanation: "Comparing two people → comparative. Good is irregular: good → better." },
        { q: "___ did the match start? At 3 o'clock.", options: ["What", "Where", "When", "Who"], answer: 2, explanation: "The answer is a time (3 o'clock) → 'When' asks about time." }
      ]
    },
    vocabulary: [
      { word: "incredibly", meaning: "extremely; to a great degree", synonym: "amazingly", example: "You have worked incredibly hard." },
      { word: "assessment", meaning: "a test or evaluation of knowledge and skills", synonym: "test / exam", example: "The final assessment tests all areas." },
      { word: "eliminate", meaning: "to remove or get rid of something", synonym: "remove", example: "Try to eliminate the wrong options first." },
      { word: "committed", meaning: "dedicated to doing something with full effort", synonym: "devoted", example: "You committed to learning every day." },
      { word: "dedication", meaning: "giving a lot of time and energy to something important", synonym: "commitment", example: "Learning every day takes real dedication." }
    ],
    quiz: [
      { q: "She ___ never ___ to Paris. (has + been)", options: ["has / been", "have / been", "is / been", "was / been"], answer: 0, explanation: "'She' → has (not have). 'Has been' = present perfect for experience." },
      { q: "'Eliminate' means to ___.", options: ["add", "remove", "increase", "repeat"], answer: 1, explanation: "Eliminate = remove or get rid of something." },
      { q: "If you ___ hard, you ___ succeed.", options: ["work / will", "works / will", "worked / would", "work / would"], answer: 0, explanation: "First conditional: If + present simple (work), will + base verb (succeed)." },
      { q: "'Dedication' means giving a lot of ___.", options: ["money", "time and energy", "food", "gifts"], answer: 1, explanation: "Dedication = devoting your time and energy to something you care about." },
      { q: "The exam ___ taken by all students.", options: ["is", "are", "were", "am"], answer: 0, explanation: "Present passive: 'The exam' = singular → is taken." },
      { q: "He is the ___ intelligent student in Year 7.", options: ["more", "most", "much", "very"], answer: 1, explanation: "Superlative of long adjective: the most intelligent (the best of all)." }
    ]
  }
];

// Final Assessment
const FINAL_TEST = {
  reading: {
    passage: `Global warming is one of the biggest challenges facing our planet today. The Earth's temperature has been rising for many years because of human activities. Factories, cars, and power plants release gases into the atmosphere that trap heat from the sun. This is called the greenhouse effect.\n\nThe consequences of global warming are serious. Ice caps in the Arctic and Antarctic are melting, which causes sea levels to rise. Many coastal cities could be flooded in the future. Weather patterns are also changing. Some places are experiencing more droughts, while others face heavier rainfall and floods.\n\nAnimals and plants are affected too. Many species are losing their natural habitats. Polar bears, for example, need sea ice to hunt. As the ice melts, they find it harder to survive. Coral reefs, which are home to thousands of marine species, are being damaged by warmer ocean temperatures.\n\nWhat can we do to help? Scientists say we must reduce the amount of greenhouse gases we produce. We should use renewable energy sources like solar and wind power instead of fossil fuels. Planting trees is also helpful because trees absorb carbon dioxide from the air.\n\nYoung people around the world are taking action. Student groups are organising protests, cleaning beaches, and starting recycling programs at their schools. Every small action counts.\n\nThe fight against global warming is not easy, but if everyone works together, we can make a real difference. The future of our planet depends on the choices we make today.`,
    questions: [
      { q: "What causes the Earth's temperature to rise?", options: ["Natural events only", "Human activities", "The moon", "Animals"], answer: 1, explanation: "The text says temperature rises 'because of human activities' like factories and cars." },
      { q: "What is the greenhouse effect?", options: ["Plants growing in greenhouses", "Gases trapping heat from the sun", "A type of gardening", "Cold weather"], answer: 1, explanation: "The text defines it: gases 'trap heat from the sun. This is called the greenhouse effect.'" },
      { q: "Global warming causes sea levels to fall. True or False?", options: ["True", "False"], answer: 1, explanation: "The text says 'sea levels to rise' — not fall. Ice melting adds water to oceans." },
      { q: "Why are polar bears affected?", options: ["They don't like warm weather", "They need sea ice to hunt", "They can't swim", "They eat too much"], answer: 1, explanation: "The text says 'Polar bears need sea ice to hunt. As the ice melts, they find it harder.'" },
      { q: "What should we use instead of fossil fuels?", options: ["More coal", "Renewable energy like solar and wind", "Nuclear weapons", "Nothing"], answer: 1, explanation: "The text says 'use renewable energy sources like solar and wind power.'" },
      { q: "What are young people doing?", options: ["Nothing", "Only studying", "Organising protests and recycling", "Complaining"], answer: 2, explanation: "The text says students are 'organising protests, cleaning beaches, and starting recycling.'" },
      { q: "What is the main message?", options: ["Global warming is not real", "We can't do anything", "Everyone can help fight global warming", "Only scientists can help"], answer: 2, explanation: "The conclusion: 'if everyone works together, we can make a real difference.'" },
      { q: "What can you infer about the author's opinion?", options: ["They think it's a joke", "They believe action is needed urgently", "They don't care", "They think only governments should act"], answer: 1, explanation: "The urgent tone and call for action show the author believes we must act now." }
    ]
  },
  grammar: [
    { q: "She ___ to school every day.", options: ["go", "goes", "going", "gone"], answer: 1, explanation: "'She' + present simple habit → goes (+s)." },
    { q: "They ___ football yesterday.", options: ["play", "plays", "played", "playing"], answer: 2, explanation: "'Yesterday' = past → played (+ed)." },
    { q: "Look! The children ___ in the park.", options: ["play", "plays", "are playing", "played"], answer: 2, explanation: "'Look!' = happening now → present continuous: are playing." },
    { q: "You ___ drink more water. (advice)", options: ["can", "must", "should", "would"], answer: 2, explanation: "'Should' = advice. Recommended but not forced." },
    { q: "If it rains, we ___ stay inside.", options: ["would", "will", "can", "should"], answer: 1, explanation: "First conditional result: will + base verb." },
    { q: "English ___ spoken in many countries.", options: ["is", "are", "was", "were"], answer: 0, explanation: "Present passive (singular subject): English is spoken." },
    { q: "The book ___ she is reading is interesting.", options: ["who", "which", "where", "when"], answer: 1, explanation: "Book = thing → 'which'." },
    { q: "He runs ___ than his brother.", options: ["fast", "faster", "fastest", "more fast"], answer: 1, explanation: "Comparing two people → comparative: faster." },
    { q: "She ___ eat breakfast this morning.", options: ["don't", "doesn't", "didn't", "isn't"], answer: 2, explanation: "'This morning' (past) → past negative: didn't + base verb." },
    { q: "There are ___ students in the classroom.", options: ["much", "many", "little", "a"], answer: 1, explanation: "'Students' is countable → many. 'Much' is for uncountable nouns." },
    { q: "The cat is sitting ___ the chair.", options: ["in", "on", "at", "to"], answer: 1, explanation: "'On the chair' = on the surface of the chair." },
    { q: "I am tired, ___ I will rest now.", options: ["but", "because", "so", "or"], answer: 2, explanation: "'So' shows result: tired → result = will rest." }
  ],
  vocabulary: [
    { q: "'Fascinating' means very ___.", options: ["boring", "interesting", "scary", "ugly"], answer: 1, explanation: "Fascinating = extremely interesting and captivating." },
    { q: "A 'solution' is the ___ to a problem.", options: ["cause", "answer", "beginning", "question"], answer: 1, explanation: "A solution is the answer that solves a problem." },
    { q: "'Confident' means feeling ___.", options: ["nervous", "angry", "sure", "sleepy"], answer: 2, explanation: "Confident = sure of yourself and your abilities." },
    { q: "To 'collaborate' means to ___.", options: ["work alone", "fight", "work together", "rest"], answer: 2, explanation: "Collaborate = cooperate = work together with other people." },
    { q: "'Reduce' means to make something ___.", options: ["bigger", "smaller", "louder", "brighter"], answer: 1, explanation: "Reduce = decrease = make smaller or less." },
    { q: "An 'achievement' is something you ___.", options: ["lost", "forgot", "accomplished", "avoided"], answer: 2, explanation: "An achievement is something you accomplished or successfully completed." },
    { q: "'Instantly' means ___.", options: ["slowly", "eventually", "immediately", "never"], answer: 2, explanation: "Instantly = immediately = right away, without delay." },
    { q: "A 'tradition' is a custom passed down through ___.", options: ["shops", "generations", "computers", "animals"], answer: 1, explanation: "Traditions are customs that pass from parents to children through generations." }
  ]
};
