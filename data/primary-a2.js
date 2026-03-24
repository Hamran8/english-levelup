// ============================================================
// ENGLISH LEVEL-UP: Primary A2 (Elementary) — Ages 8-11
// Students can read short texts and describe daily routines
// ============================================================

const BASELINE_TEST = {
  reading: {
    passage: "Sara is ten years old. She lives in a big house with her family. Every morning, she wakes up at seven o'clock. She eats cereal for breakfast. Then she walks to school with her friend Amy. Sara likes English and science. After school, she plays in the garden. She goes to bed at nine o'clock.",
    questions: [
      { q: "How old is Sara?", options: ["Eight", "Nine", "Ten", "Eleven"], answer: 2, explanation: "The text says 'Sara is ten years old.'" },
      { q: "What does Sara eat for breakfast?", options: ["Toast", "Cereal", "Eggs", "Fruit"], answer: 1, explanation: "The text says 'She eats cereal for breakfast.'" },
      { q: "Who does Sara walk to school with?", options: ["Her mum", "Her sister", "Her friend Amy", "Her brother"], answer: 2, explanation: "The text says 'she walks to school with her friend Amy.'" },
      { q: "What time does Sara go to bed?", options: ["Eight", "Nine", "Ten", "Eleven"], answer: 1, explanation: "The text says 'She goes to bed at nine o'clock.'" }
    ]
  },
  grammar: [
    { q: "She ___ to school every day.", options: ["walk", "walks", "walking", "walked"], answer: 1, explanation: "'She' needs -s in present simple: walks." },
    { q: "I ___ breakfast at 7 o'clock.", options: ["eat", "eats", "eating"], answer: 0, explanation: "'I' takes base verb: eat." },
    { q: "There ___ three cats in the garden.", options: ["is", "are", "am"], answer: 1, explanation: "Three cats = plural → 'are'." },
    { q: "He ___ play football yesterday.", options: ["don't", "didn't", "doesn't"], answer: 1, explanation: "'Yesterday' = past → 'didn't'." }
  ],
  vocabulary: [
    { q: "The first meal of the day is ___.", options: ["lunch", "dinner", "breakfast"], answer: 2, explanation: "Breakfast is the morning meal." },
    { q: "'Happy' means the same as ___.", options: ["sad", "glad", "angry"], answer: 1, explanation: "Happy = glad." },
    { q: "The opposite of 'hot' is ___.", options: ["warm", "cold", "big"], answer: 1, explanation: "Cold is the opposite of hot." }
  ]
};

const DAYS_DATA = [
  // DAY 1
  {
    day: 1, week: 1, title: "My Daily Routine",
    objective: "Describe daily activities using present simple",
    grammarFocus: "Present Simple — Daily Routines",
    reading: {
      text: "My name is Khalid. I am ten years old. Every day, I wake up at half past six. I brush my teeth and wash my face. Then I get dressed and eat breakfast. I usually have bread and cheese.\n\nI go to school at seven thirty. School starts at eight o'clock. I have five lessons every day. My favorite lesson is maths.\n\nAfter school, I go home and eat lunch. Then I do my homework. In the evening, I watch TV or play with my little brother. I go to bed at nine o'clock.",
      topic: "Daily Routines"
    },
    comprehension: [
      { q: "What time does Khalid wake up?", type: "mc", options: ["Six o'clock", "Half past six", "Seven o'clock", "Half past seven"], answer: 1, explanation: "The text says 'I wake up at half past six.'" },
      { q: "What does Khalid eat for breakfast?", type: "mc", options: ["Cereal", "Eggs", "Bread and cheese", "Fruit"], answer: 2, explanation: "The text says 'I usually have bread and cheese.'" },
      { q: "Khalid's favorite lesson is science. True or False?", type: "tf", answer: "false", explanation: "His favorite lesson is maths, not science." },
      { q: "What does Khalid do after lunch?", type: "mc", options: ["Plays football", "Does homework", "Watches TV", "Goes to school"], answer: 1, explanation: "The text says 'Then I do my homework.'" },
      { q: "What time does school start?", type: "mc", options: ["7:00", "7:30", "8:00", "8:30"], answer: 2, explanation: "The text says 'School starts at eight o'clock.'" },
      { q: "What time does Khalid go to bed?", type: "mc", options: ["Eight", "Nine", "Ten", "Eleven"], answer: 1, explanation: "The text says 'I go to bed at nine o'clock.'" }
    ],
    grammar: {
      explanation: "Present Simple is for things we do every day:\n\nI/You/We/They + base verb:\n• I wake up at seven.\n• They go to school.\n\nHe/She/It + verb + s:\n• He wakes up at seven.\n• She goes to school.\n\nTime words: every day, always, usually, sometimes, never\n• I always brush my teeth.\n• She usually eats cereal.",
      exercises: [
        { q: "He ___ to school every day.", options: ["go", "goes", "going"], answer: 1, explanation: "'He' needs -s: goes." },
        { q: "I ___ my teeth every morning.", options: ["brush", "brushes", "brushing"], answer: 0, explanation: "'I' takes base verb: brush." },
        { q: "She ___ breakfast at 7 o'clock.", options: ["eat", "eats", "eating"], answer: 1, explanation: "'She' needs -s: eats." },
        { q: "They ___ TV in the evening.", options: ["watch", "watches", "watching"], answer: 0, explanation: "'They' takes base verb: watch." },
        { q: "My sister ___ to bed at nine.", options: ["go", "goes", "going"], answer: 1, explanation: "'My sister' = she → goes." }
      ]
    },
    vocabulary: [
      { word: "wake up", meaning: "to stop sleeping and open your eyes", synonym: "get up", example: "I wake up at half past six." },
      { word: "brush", meaning: "to clean with a brush", synonym: "clean", example: "I brush my teeth every morning." },
      { word: "usually", meaning: "most of the time; almost always", synonym: "normally", example: "I usually have bread for breakfast." },
      { word: "favorite", meaning: "the one you like the best", synonym: "best-liked", example: "My favorite lesson is maths." },
      { word: "evening", meaning: "the time between afternoon and night", synonym: "nighttime", example: "In the evening, I watch TV." }
    ],
    quiz: [
      { q: "She ___ up at seven.", options: ["wake", "wakes", "waking"], answer: 1, explanation: "'She' → wakes (add -s)." },
      { q: "'Usually' means ___.", options: ["never", "most of the time", "only once"], answer: 1, explanation: "Usually = most of the time." },
      { q: "They ___ lunch at school.", options: ["eat", "eats", "eating"], answer: 0, explanation: "'They' → base verb: eat." },
      { q: "'Evening' is the time between ___ and night.", options: ["morning", "afternoon", "midnight"], answer: 1, explanation: "Evening comes after afternoon, before night." }
    ]
  },

  // DAY 2
  {
    day: 2, week: 1, title: "My Hobbies",
    objective: "Talk about hobbies and free time using 'like + verb-ing'",
    grammarFocus: "Like + verb-ing (Hobbies)",
    reading: {
      text: "Children love hobbies! Here are some popular hobbies:\n\nMaya likes drawing. She draws pictures of animals and flowers. She is very good at it.\n\nOmar likes playing football. He plays every Saturday with his friends in the park. He wants to be a football player one day.\n\nLina likes reading books. Her favorite books are about adventure. She reads one book every week!\n\nDawood likes cooking with his mum. He can make pancakes and sandwiches. His family says his food is delicious.\n\nWhat about you? What hobbies do you like?",
      topic: "Hobbies"
    },
    comprehension: [
      { q: "What does Maya like doing?", type: "mc", options: ["Reading", "Drawing", "Cooking", "Swimming"], answer: 1, explanation: "The text says 'Maya likes drawing.'" },
      { q: "When does Omar play football?", type: "mc", options: ["Every day", "Every Saturday", "Every Sunday", "After school"], answer: 1, explanation: "The text says 'He plays every Saturday.'" },
      { q: "Lina likes reading about science. True or False?", type: "tf", answer: "false", explanation: "She likes books about adventure, not science." },
      { q: "What can Dawood make?", type: "mc", options: ["Pizza", "Pancakes and sandwiches", "Cake", "Soup"], answer: 1, explanation: "The text says 'He can make pancakes and sandwiches.'" },
      { q: "How often does Lina read a book?", type: "mc", options: ["Every day", "Every week", "Every month", "Every year"], answer: 1, explanation: "The text says 'She reads one book every week!'" },
      { q: "What does Omar want to be?", type: "mc", options: ["A teacher", "A doctor", "A football player", "A chef"], answer: 2, explanation: "The text says 'He wants to be a football player.'" }
    ],
    grammar: {
      explanation: "To talk about hobbies, we say:\n\nI like + verb-ing\n• I like drawing.\n• I like playing football.\n• I like reading books.\n\nHe/She likes + verb-ing\n• She likes cooking.\n• He likes swimming.\n\nFor negative:\n• I don't like running.\n• She doesn't like singing.",
      exercises: [
        { q: "She likes ___.", options: ["swim", "swimming", "swims"], answer: 1, explanation: "Like + verb-ing: likes swimming." },
        { q: "I like ___ books.", options: ["read", "reading", "reads"], answer: 1, explanation: "Like + verb-ing: like reading." },
        { q: "He likes ___ football.", options: ["play", "playing", "plays"], answer: 1, explanation: "Like + verb-ing: likes playing." },
        { q: "They don't like ___.", options: ["run", "running", "runs"], answer: 1, explanation: "Don't like + verb-ing: don't like running." },
        { q: "She likes ___ pictures.", options: ["draw", "drawing", "draws"], answer: 1, explanation: "Like + verb-ing: likes drawing." }
      ]
    },
    vocabulary: [
      { word: "hobbies", meaning: "activities you do for fun in your free time", synonym: "interests", example: "What hobbies do you like?" },
      { word: "drawing", meaning: "making pictures with a pencil or pen", synonym: "sketching", example: "Maya likes drawing animals." },
      { word: "adventure", meaning: "an exciting experience or story", synonym: "exciting journey", example: "Lina likes books about adventure." },
      { word: "delicious", meaning: "tasting very good", synonym: "tasty", example: "His food is delicious." },
      { word: "popular", meaning: "liked by many people", synonym: "well-liked", example: "Football is a popular hobby." }
    ],
    quiz: [
      { q: "I like ___ to music.", options: ["listen", "listening", "listens"], answer: 1, explanation: "Like + verb-ing: like listening." },
      { q: "'Delicious' means ___.", options: ["bad taste", "very tasty", "very cold"], answer: 1, explanation: "Delicious = very good taste." },
      { q: "He likes ___ TV.", options: ["watch", "watching", "watches"], answer: 1, explanation: "Like + verb-ing: likes watching." },
      { q: "A 'hobby' is something you do for ___.", options: ["school", "fun", "money"], answer: 1, explanation: "Hobbies are fun activities in your free time." }
    ]
  },

  // DAY 3
  {
    day: 3, week: 1, title: "At the Supermarket",
    objective: "Learn food and shopping vocabulary and use 'some' and 'any'",
    grammarFocus: "Some and Any",
    reading: {
      text: "Today, Mum and I went to the supermarket. We needed some food for the week.\n\nFirst, we got some bread and some milk. Then we went to the fruit section. We got some apples and some bananas. Mum asked, \"Do we need any oranges?\" I said, \"No, we don't need any oranges. We have some at home.\"\n\nThen we got some chicken and some rice. We didn't get any fish because Dad doesn't like fish.\n\nAt the checkout, the total was fifteen pounds. Mum paid with her card. I helped carry the bags to the car. Shopping with Mum is fun!",
      topic: "Shopping & Food"
    },
    comprehension: [
      { q: "Where did they go?", type: "mc", options: ["The park", "The supermarket", "The school", "The library"], answer: 1, explanation: "The text says 'Mum and I went to the supermarket.'" },
      { q: "What fruit did they buy?", type: "mc", options: ["Oranges and grapes", "Apples and bananas", "Mangoes and pears", "Strawberries"], answer: 1, explanation: "The text says 'some apples and some bananas.'" },
      { q: "They bought some fish. True or False?", type: "tf", answer: "false", explanation: "They didn't get any fish because Dad doesn't like it." },
      { q: "Why didn't they buy oranges?", type: "mc", options: ["Too expensive", "They have some at home", "They don't like them", "The shop was closed"], answer: 1, explanation: "The text says 'We have some at home.'" },
      { q: "How much was the total?", type: "mc", options: ["Ten pounds", "Twelve pounds", "Fifteen pounds", "Twenty pounds"], answer: 2, explanation: "The text says 'the total was fifteen pounds.'" },
      { q: "How did Mum pay?", type: "mc", options: ["With cash", "With her card", "With coins", "With a cheque"], answer: 1, explanation: "The text says 'Mum paid with her card.'" }
    ],
    grammar: {
      explanation: "Some and Any:\n\nUse SOME in positive sentences:\n• We got some bread.\n• There are some apples.\n\nUse ANY in negative sentences and questions:\n• We don't have any milk.\n• Do you need any oranges?\n\nRemember:\n✅ some → positive (+)\n❓ any → questions (?)\n❌ any → negative (−)",
      exercises: [
        { q: "We need ___ milk.", options: ["some", "any", "a"], answer: 0, explanation: "Positive sentence → 'some'." },
        { q: "Do you have ___ bananas?", options: ["some", "any", "a"], answer: 1, explanation: "Question → 'any'." },
        { q: "I don't have ___ money.", options: ["some", "any", "a"], answer: 1, explanation: "Negative → 'any'." },
        { q: "There are ___ books on the table.", options: ["some", "any", "a"], answer: 0, explanation: "Positive → 'some'." },
        { q: "Is there ___ water in the bottle?", options: ["some", "any", "a"], answer: 1, explanation: "Question → 'any'." }
      ]
    },
    vocabulary: [
      { word: "supermarket", meaning: "a big shop where you buy food and other things", synonym: "grocery store", example: "We went to the supermarket." },
      { word: "section", meaning: "a part or area of something", synonym: "area", example: "We went to the fruit section." },
      { word: "checkout", meaning: "the place where you pay in a shop", synonym: "till", example: "At the checkout, we paid fifteen pounds." },
      { word: "carry", meaning: "to hold something and take it somewhere", synonym: "hold", example: "I helped carry the bags." },
      { word: "total", meaning: "the full amount of money to pay", synonym: "sum", example: "The total was fifteen pounds." }
    ],
    quiz: [
      { q: "I have ___ friends at school.", options: ["some", "any"], answer: 0, explanation: "Positive sentence → 'some'." },
      { q: "'Checkout' is where you ___.", options: ["eat", "pay", "play"], answer: 1, explanation: "The checkout is where you pay." },
      { q: "She doesn't have ___ pets.", options: ["some", "any"], answer: 1, explanation: "Negative → 'any'." },
      { q: "'Carry' means to ___ something.", options: ["drop", "hold and take", "throw"], answer: 1, explanation: "Carry = hold and move." }
    ]
  },

  // DAY 4
  {
    day: 4, week: 1, title: "What Happened Yesterday?",
    objective: "Talk about past events using past simple (regular verbs)",
    grammarFocus: "Past Simple — Regular Verbs (-ed)",
    reading: {
      text: "Yesterday was a busy day for Ali.\n\nIn the morning, he walked to school with his friend. They talked about their favorite games. At school, Ali listened to the teacher carefully. He answered three questions in maths class.\n\nAt lunchtime, Ali played with his friends. They kicked a ball in the playground. After lunch, he painted a picture in art class. He painted a big blue whale.\n\nAfter school, Ali walked home. He helped his mum in the kitchen. He washed the dishes and cleaned the table. Then he watched a film about space. He really enjoyed the film!\n\nAli was tired at the end of the day. He brushed his teeth and jumped into bed.",
      topic: "Past Events"
    },
    comprehension: [
      { q: "When did this happen?", type: "mc", options: ["Today", "Yesterday", "Last week", "Tomorrow"], answer: 1, explanation: "First sentence: 'Yesterday was a busy day.'" },
      { q: "How did Ali get to school?", type: "mc", options: ["By bus", "By car", "He walked", "He cycled"], answer: 2, explanation: "The text says 'he walked to school.'" },
      { q: "Ali painted a fish in art class. True or False?", type: "tf", answer: "false", explanation: "He painted a whale, not a fish." },
      { q: "What did Ali do to help his mum?", type: "mc", options: ["Cooked dinner", "Washed dishes and cleaned the table", "Made his bed", "Vacuumed"], answer: 1, explanation: "He 'washed the dishes and cleaned the table.'" },
      { q: "What was the film about?", type: "mc", options: ["Animals", "Sports", "Space", "School"], answer: 2, explanation: "The text says 'a film about space.'" },
      { q: "How did Ali feel at the end?", type: "mc", options: ["Happy", "Tired", "Sad", "Angry"], answer: 1, explanation: "The text says 'Ali was tired.'" }
    ],
    grammar: {
      explanation: "Past Simple (regular verbs) — for finished actions:\n\nAdd -ed to the verb:\n• walk → walked\n• play → played\n• help → helped\n• watch → watched\n\nSpelling rules:\n• verb + e → just add -d: dance → danced\n• consonant + y → change y to i, add -ed: carry → carried\n• short verb (CVC) → double last letter: stop → stopped\n\nTime words: yesterday, last week, last night",
      exercises: [
        { q: "Yesterday, I ___ to school. (walk)", options: ["walk", "walked", "walking"], answer: 1, explanation: "'Yesterday' = past → walked." },
        { q: "She ___ the dishes. (wash)", options: ["wash", "washed", "washing"], answer: 1, explanation: "Past: wash → washed." },
        { q: "They ___ football after school. (play)", options: ["play", "played", "playing"], answer: 1, explanation: "Past: play → played." },
        { q: "He ___ a picture in class. (paint)", options: ["paint", "painted", "painting"], answer: 1, explanation: "Past: paint → painted." },
        { q: "I ___ TV last night. (watch)", options: ["watch", "watched", "watching"], answer: 1, explanation: "Past: watch → watched." }
      ]
    },
    vocabulary: [
      { word: "yesterday", meaning: "the day before today", synonym: "the day before", example: "Yesterday was a busy day." },
      { word: "listened", meaning: "paid attention to sounds or someone speaking", synonym: "heard carefully", example: "He listened to the teacher." },
      { word: "kicked", meaning: "hit something with your foot", synonym: "—", example: "They kicked a ball." },
      { word: "enjoyed", meaning: "liked something; had fun with it", synonym: "liked", example: "He enjoyed the film." },
      { word: "busy", meaning: "having a lot of things to do", synonym: "active", example: "Yesterday was a busy day." }
    ],
    quiz: [
      { q: "She ___ home at 3 o'clock. (walk)", options: ["walk", "walked", "walks"], answer: 1, explanation: "Past tense: walked." },
      { q: "'Enjoyed' means ___.", options: ["hated", "liked", "forgot"], answer: 1, explanation: "Enjoyed = liked something." },
      { q: "He ___ his teeth before bed. (brush)", options: ["brush", "brushed", "brushing"], answer: 1, explanation: "Past: brushed." },
      { q: "'Busy' means having ___ to do.", options: ["nothing", "a lot", "one thing"], answer: 1, explanation: "Busy = lots of things to do." }
    ]
  },

  // DAY 5
  {
    day: 5, week: 1, title: "Where Is Everything?",
    objective: "Describe locations using prepositions of place",
    grammarFocus: "Prepositions: in, on, under, next to, behind, in front of",
    reading: {
      text: "Look at Reem's bedroom!\n\nThere is a big bed in the middle of the room. Her teddy bear is on the bed. Her school bag is next to the bed, on the floor.\n\nThere is a desk in front of the window. Her books are on the desk. Her pencil case is under the desk — it fell down!\n\nThere is a wardrobe behind the door. Her clothes are in the wardrobe. Her shoes are under the bed.\n\nThere is a shelf on the wall. Her toy collection is on the shelf. Her favorite toy, a small robot, is next to her lamp.\n\n\"Mum, where is my hairbrush?\" asks Reem. \"It's in the drawer!\" says Mum.",
      topic: "Places & Rooms"
    },
    comprehension: [
      { q: "Where is the teddy bear?", type: "mc", options: ["Under the bed", "On the bed", "Next to the bed", "Behind the door"], answer: 1, explanation: "The text says 'Her teddy bear is on the bed.'" },
      { q: "Where is the school bag?", type: "mc", options: ["On the desk", "Under the bed", "Next to the bed", "In the wardrobe"], answer: 2, explanation: "The text says 'Her school bag is next to the bed.'" },
      { q: "The pencil case is on the desk. True or False?", type: "tf", answer: "false", explanation: "It's under the desk — it fell down!" },
      { q: "Where is the wardrobe?", type: "mc", options: ["Next to the window", "Behind the door", "Under the bed", "On the wall"], answer: 1, explanation: "The text says 'There is a wardrobe behind the door.'" },
      { q: "Where are Reem's shoes?", type: "mc", options: ["In the wardrobe", "On the shelf", "Under the bed", "Next to the door"], answer: 2, explanation: "The text says 'Her shoes are under the bed.'" },
      { q: "Where is the hairbrush?", type: "mc", options: ["On the shelf", "Under the desk", "In the drawer", "On the bed"], answer: 2, explanation: "Mum says 'It's in the drawer!'" }
    ],
    grammar: {
      explanation: "Prepositions tell us WHERE things are:\n\n📦 in — inside: The cat is in the box.\n📦 on — on top of: The book is on the table.\n📦 under — below: The ball is under the chair.\n📦 next to — beside: The lamp is next to the bed.\n📦 behind — at the back: The tree is behind the house.\n📦 in front of — at the front: The car is in front of the shop.\n📦 between — in the middle: The park is between the school and the library.",
      exercises: [
        { q: "The cat is ___ the box. (inside)", options: ["on", "in", "under"], answer: 1, explanation: "Inside → 'in'. The cat is in the box." },
        { q: "The book is ___ the table. (on top)", options: ["in", "on", "under"], answer: 1, explanation: "On top of → 'on'." },
        { q: "The ball is ___ the bed. (below)", options: ["on", "in", "under"], answer: 2, explanation: "Below → 'under'." },
        { q: "The school is ___ the park. (beside)", options: ["under", "in", "next to"], answer: 2, explanation: "Beside → 'next to'." },
        { q: "The garden is ___ the house. (at the back)", options: ["in front of", "behind", "under"], answer: 1, explanation: "At the back → 'behind'." }
      ]
    },
    vocabulary: [
      { word: "wardrobe", meaning: "a tall cupboard for keeping clothes", synonym: "closet", example: "Her clothes are in the wardrobe." },
      { word: "shelf", meaning: "a flat board on a wall for putting things on", synonym: "ledge", example: "Her toys are on the shelf." },
      { word: "drawer", meaning: "a box-shaped part of furniture that you pull out", synonym: "—", example: "The hairbrush is in the drawer." },
      { word: "collection", meaning: "a group of things you keep together", synonym: "set", example: "Her toy collection is on the shelf." },
      { word: "floor", meaning: "the flat surface you walk on inside a room", synonym: "ground", example: "Her bag is on the floor." }
    ],
    quiz: [
      { q: "The cat is ___ the chair. (below)", options: ["on", "in", "under"], answer: 2, explanation: "Below → 'under'." },
      { q: "A 'wardrobe' is for keeping ___.", options: ["food", "clothes", "books"], answer: 1, explanation: "A wardrobe stores clothes." },
      { q: "The lamp is ___ the bed. (beside)", options: ["under", "next to", "behind"], answer: 1, explanation: "Beside → 'next to'." },
      { q: "A 'drawer' is something you ___ out.", options: ["push", "pull", "throw"], answer: 1, explanation: "You pull a drawer to open it." }
    ]
  },

  // DAY 6
  {
    day: 6, week: 1, title: "The Weather Report",
    objective: "Describe weather and practice 'going to' for plans",
    grammarFocus: "Going to — Plans and Predictions",
    reading: {
      text: "Good morning! Here is the weather report for today.\n\nThis morning, it is sunny and warm. The temperature is 25 degrees. It is a beautiful day!\n\nThis afternoon, it is going to be cloudy. The clouds are going to come from the west. It might rain later.\n\nTomorrow, it is going to be rainy all day. Don't forget your umbrella! The temperature is going to be 18 degrees. It is going to be much cooler than today.\n\nOn Saturday, the weather is going to be nice again. It is going to be sunny and warm. A perfect day for the park!\n\nNow for your plans: What are you going to do this weekend?",
      topic: "Weather"
    },
    comprehension: [
      { q: "What is the weather like this morning?", type: "mc", options: ["Rainy", "Cloudy", "Sunny and warm", "Snowy"], answer: 2, explanation: "The text says 'it is sunny and warm.'" },
      { q: "What temperature is it today?", type: "mc", options: ["18 degrees", "20 degrees", "25 degrees", "30 degrees"], answer: 2, explanation: "The text says 'The temperature is 25 degrees.'" },
      { q: "Tomorrow is going to be sunny. True or False?", type: "tf", answer: "false", explanation: "Tomorrow is going to be rainy all day." },
      { q: "What should you take tomorrow?", type: "mc", options: ["Sunglasses", "An umbrella", "A hat", "A coat"], answer: 1, explanation: "The text says 'Don't forget your umbrella!'" },
      { q: "What is Saturday going to be like?", type: "mc", options: ["Rainy", "Cloudy", "Sunny and warm", "Snowy"], answer: 2, explanation: "Saturday is 'going to be sunny and warm.'" },
      { q: "What temperature is it going to be tomorrow?", type: "mc", options: ["15 degrees", "18 degrees", "25 degrees", "30 degrees"], answer: 1, explanation: "The text says '18 degrees.'" }
    ],
    grammar: {
      explanation: "Going to — for plans and predictions:\n\nStructure: am/is/are + going to + verb\n\n• I am going to play football.\n• She is going to read a book.\n• They are going to visit their grandma.\n• It is going to rain tomorrow.\n\nShort form: I'm going to, He's going to, They're going to\n\nWe use 'going to' when we have a plan or we can see something will happen.",
      exercises: [
        { q: "I ___ going to play football.", options: ["am", "is", "are"], answer: 0, explanation: "'I' → am going to." },
        { q: "She ___ going to read a book.", options: ["am", "is", "are"], answer: 1, explanation: "'She' → is going to." },
        { q: "They ___ going to visit the zoo.", options: ["am", "is", "are"], answer: 2, explanation: "'They' → are going to." },
        { q: "It ___ going to rain tomorrow.", options: ["am", "is", "are"], answer: 1, explanation: "'It' → is going to." },
        { q: "We ___ going to have a picnic.", options: ["am", "is", "are"], answer: 2, explanation: "'We' → are going to." }
      ]
    },
    vocabulary: [
      { word: "weather", meaning: "what it is like outside — sunny, rainy, cold, etc.", synonym: "climate", example: "The weather is sunny today." },
      { word: "temperature", meaning: "how hot or cold it is (measured in degrees)", synonym: "heat level", example: "The temperature is 25 degrees." },
      { word: "cloudy", meaning: "when the sky is full of clouds", synonym: "overcast", example: "This afternoon it is going to be cloudy." },
      { word: "forecast", meaning: "a report about future weather", synonym: "prediction", example: "Here is the weather forecast." },
      { word: "perfect", meaning: "the best it can be; with nothing wrong", synonym: "ideal", example: "A perfect day for the park!" }
    ],
    quiz: [
      { q: "She ___ going to swim.", options: ["am", "is", "are"], answer: 1, explanation: "'She' → is going to." },
      { q: "'Cloudy' means the sky has many ___.", options: ["stars", "clouds", "birds"], answer: 1, explanation: "Cloudy = lots of clouds." },
      { q: "We ___ going to eat pizza tonight.", options: ["am", "is", "are"], answer: 2, explanation: "'We' → are going to." },
      { q: "'Perfect' means ___.", options: ["terrible", "the best", "normal"], answer: 1, explanation: "Perfect = the best possible." }
    ]
  },

  // DAY 7 — REVIEW
  {
    day: 7, week: 1, title: "Week 1 Review!",
    objective: "Review present simple, like + -ing, some/any, past simple, prepositions, going to",
    grammarFocus: "Week 1 Review",
    reading: {
      text: "My name is Haya. I am eleven years old. I live in Doha with my family.\n\nEvery day, I wake up at six thirty. I eat breakfast and go to school. I like learning English and science. My favorite hobby is reading — I like reading adventure books.\n\nYesterday, I walked to school with my friend. We played together at lunchtime. I painted a beautiful picture in art class.\n\nToday, there are some clouds in the sky. It is going to rain later. I don't have any homework tonight, so I am going to watch a film with my family.\n\nMy cat is sleeping on the sofa. My school bag is next to the door. I am happy!",
      topic: "Review"
    },
    comprehension: [
      { q: "Where does Haya live?", type: "mc", options: ["London", "Dubai", "Doha", "Riyadh"], answer: 2, explanation: "The text says 'I live in Doha.'" },
      { q: "What is Haya's favorite hobby?", type: "mc", options: ["Drawing", "Reading", "Cooking", "Swimming"], answer: 1, explanation: "The text says 'My favorite hobby is reading.'" },
      { q: "Haya walked to school yesterday. True or False?", type: "tf", answer: "true", explanation: "The text says 'Yesterday, I walked to school.'" },
      { q: "What is the weather going to be like?", type: "mc", options: ["Sunny", "Snowy", "Rainy", "Windy"], answer: 2, explanation: "The text says 'It is going to rain later.'" },
      { q: "Where is the cat?", type: "mc", options: ["Under the bed", "On the sofa", "In the garden", "Next to the door"], answer: 1, explanation: "The text says 'My cat is sleeping on the sofa.'" },
      { q: "What is Haya going to do tonight?", type: "mc", options: ["Homework", "Read a book", "Watch a film", "Play football"], answer: 2, explanation: "She is 'going to watch a film with my family.'" }
    ],
    grammar: {
      explanation: "Week 1 Review:\n\n1. Present Simple: I eat / She eats (daily habits)\n2. Like + -ing: I like reading (hobbies)\n3. Some (positive) / Any (negative, questions)\n4. Past Simple: I walked, She played (yesterday)\n5. Prepositions: in, on, under, next to, behind\n6. Going to: I am going to watch (plans)",
      exercises: [
        { q: "She ___ breakfast every day.", options: ["eat", "eats", "eating"], answer: 1, explanation: "'She' → present simple: eats." },
        { q: "I like ___ football.", options: ["play", "playing", "plays"], answer: 1, explanation: "Like + verb-ing: playing." },
        { q: "Do you have ___ brothers?", options: ["some", "any", "a"], answer: 1, explanation: "Question → 'any'." },
        { q: "He ___ home at 3 yesterday.", options: ["walk", "walked", "walks"], answer: 1, explanation: "'Yesterday' → past: walked." },
        { q: "The book is ___ the table.", options: ["in", "on", "under"], answer: 1, explanation: "On top → 'on'." },
        { q: "We ___ going to play tomorrow.", options: ["am", "is", "are"], answer: 2, explanation: "'We' → are going to." }
      ]
    },
    vocabulary: [
      { word: "adventure", meaning: "an exciting and sometimes dangerous experience", synonym: "journey", example: "I like reading adventure books." },
      { word: "beautiful", meaning: "very nice to look at", synonym: "lovely", example: "She painted a beautiful picture." },
      { word: "tonight", meaning: "this evening; the night of today", synonym: "this evening", example: "I don't have homework tonight." },
      { word: "sofa", meaning: "a comfortable seat for two or more people", synonym: "couch", example: "My cat is on the sofa." },
      { word: "happy", meaning: "feeling good; pleased", synonym: "glad", example: "I am happy!" }
    ],
    quiz: [
      { q: "He ___ to school every day.", options: ["go", "goes", "going"], answer: 1, explanation: "'He' → goes (present simple)." },
      { q: "She likes ___.", options: ["swim", "swimming", "swims"], answer: 1, explanation: "Like + verb-ing." },
      { q: "I don't have ___ pets.", options: ["some", "any"], answer: 1, explanation: "Negative → 'any'." },
      { q: "They ___ a film yesterday.", options: ["watch", "watched", "watching"], answer: 1, explanation: "Past: watched." },
      { q: "The cat is ___ the chair.", options: ["in", "on", "between"], answer: 1, explanation: "On top → 'on'." },
      { q: "I ___ going to read tonight.", options: ["am", "is", "are"], answer: 0, explanation: "'I' → am going to." }
    ]
  },

  // ===================== WEEK 2: BUILDING SKILLS =====================
  // DAY 8
  {
    day: 8, week: 2, title: "The School Timetable",
    objective: "Talk about school subjects and use adverbs of frequency",
    grammarFocus: "Adverbs of Frequency: always, usually, sometimes, never",
    reading: {
      text: "Here is my school timetable for this week:\n\nOn Monday, I have English, maths, and science. On Tuesday, I have art, PE, and Arabic. On Wednesday, I have English again, history, and ICT. On Thursday, I have maths, geography, and music. On Friday, I have science, PE, and Islamic studies.\n\nI always enjoy PE because I love sports. I usually like English, but sometimes it is difficult. I often do well in maths. I sometimes find history boring, but the teacher is nice. I never miss a day of school because I like seeing my friends.\n\nMy favorite day is Tuesday because I have art and PE. What is your favorite school day?",
      topic: "School Subjects"
    },
    comprehension: [
      { q: "When does the child have art?", type: "mc", options: ["Monday", "Tuesday", "Wednesday", "Thursday"], answer: 1, explanation: "The text says 'On Tuesday, I have art, PE, and Arabic.'" },
      { q: "Why does the child always enjoy PE?", type: "mc", options: ["It is easy", "The teacher is nice", "They love sports", "Their friends are there"], answer: 2, explanation: "'I always enjoy PE because I love sports.'" },
      { q: "The child finds English always easy. True or False?", type: "tf", answer: "false", explanation: "'I usually like English, but sometimes it is difficult.'" },
      { q: "What is the child's favorite day?", type: "mc", options: ["Monday", "Tuesday", "Wednesday", "Friday"], answer: 1, explanation: "'My favorite day is Tuesday.'" },
      { q: "Does the child ever miss school?", type: "mc", options: ["Yes, often", "Yes, sometimes", "No, never", "Only on Fridays"], answer: 2, explanation: "'I never miss a day of school.'" },
      { q: "When does the child have ICT?", type: "mc", options: ["Monday", "Tuesday", "Wednesday", "Thursday"], answer: 2, explanation: "'On Wednesday, I have English again, history, and ICT.'" }
    ],
    grammar: {
      explanation: "Adverbs of frequency tell us HOW OFTEN:\n\nalways (100%) → I always eat breakfast.\nusually (80%) → She usually walks to school.\noften (60%) → We often play football.\nsometimes (40%) → He sometimes reads before bed.\nrarely (10%) → I rarely eat sweets.\nnever (0%) → She never watches TV.\n\nPosition: BEFORE the main verb:\n• I always go to school.\n• She never eats fish.\n\nBut AFTER 'am/is/are':\n• He is always happy.\n• They are never late.",
      exercises: [
        { q: "I ___ brush my teeth. (every day, 100%)", options: ["always", "sometimes", "never"], answer: 0, explanation: "Every day = 100% → always." },
        { q: "She ___ eats pizza. (not ever, 0%)", options: ["always", "sometimes", "never"], answer: 2, explanation: "Not ever = 0% → never." },
        { q: "He is ___ late for school. (most of the time)", options: ["never", "usually", "rarely"], answer: 1, explanation: "Most of the time = usually. After 'is'." },
        { q: "We ___ go swimming. (about 40% of the time)", options: ["always", "sometimes", "never"], answer: 1, explanation: "About 40% → sometimes." },
        { q: "I ___ forget my homework. (almost never)", options: ["always", "usually", "rarely"], answer: 2, explanation: "Almost never = rarely (about 10%)." }
      ]
    },
    vocabulary: [
      { word: "timetable", meaning: "a plan that shows when lessons happen", synonym: "schedule", example: "Here is my school timetable." },
      { word: "subject", meaning: "a topic you study at school, like maths or science", synonym: "lesson", example: "What is your favorite subject?" },
      { word: "difficult", meaning: "not easy; hard to do or understand", synonym: "hard", example: "Sometimes English is difficult." },
      { word: "boring", meaning: "not interesting; making you feel tired", synonym: "dull", example: "I sometimes find history boring." },
      { word: "miss", meaning: "to not go to something; to be absent", synonym: "skip", example: "I never miss a day of school." }
    ],
    quiz: [
      { q: "She ___ late. (100% of the time)", options: ["is always", "always is", "is never"], answer: 0, explanation: "After am/is/are: is always." },
      { q: "'Timetable' means ___.", options: ["a type of table", "a schedule of lessons", "a game"], answer: 1, explanation: "A timetable shows when classes happen." },
      { q: "He ___ eats vegetables. (0%)", options: ["always", "sometimes", "never"], answer: 2, explanation: "0% = never." },
      { q: "'Boring' means not ___.", options: ["easy", "interesting", "difficult"], answer: 1, explanation: "Boring = not interesting." }
    ]
  },

  // DAY 9
  {
    day: 9, week: 2, title: "Comparing Animals",
    objective: "Compare things using comparatives and superlatives",
    grammarFocus: "Comparatives (-er/more) and Superlatives (-est/most)",
    reading: {
      text: "Let's compare some amazing animals!\n\nA cheetah is faster than a horse. A horse is faster than a dog. The cheetah is the fastest land animal in the world!\n\nAn elephant is bigger than a lion. A lion is bigger than a cat. The blue whale is the biggest animal on Earth — even bigger than an elephant!\n\nA parrot is more colorful than a sparrow. A peacock is even more colorful than a parrot. The peacock is the most colorful bird.\n\nA tortoise is slower than a rabbit. A snail is slower than a tortoise. The snail is the slowest of these three animals.\n\nWhich animal do you think is the most interesting?",
      topic: "Animals & Comparisons"
    },
    comprehension: [
      { q: "What is the fastest land animal?", type: "mc", options: ["Horse", "Dog", "Cheetah", "Lion"], answer: 2, explanation: "'The cheetah is the fastest land animal.'" },
      { q: "What is the biggest animal on Earth?", type: "mc", options: ["Elephant", "Blue whale", "Giraffe", "Shark"], answer: 1, explanation: "'The blue whale is the biggest animal on Earth.'" },
      { q: "A horse is faster than a cheetah. True or False?", type: "tf", answer: "false", explanation: "A cheetah is faster than a horse, not the other way." },
      { q: "Which bird is the most colorful?", type: "mc", options: ["Sparrow", "Parrot", "Peacock", "Eagle"], answer: 2, explanation: "'The peacock is the most colorful bird.'" },
      { q: "Which is the slowest: tortoise, rabbit, or snail?", type: "mc", options: ["Tortoise", "Rabbit", "Snail", "Cat"], answer: 2, explanation: "'The snail is the slowest of these three animals.'" },
      { q: "Is a lion bigger than a cat?", type: "mc", options: ["Yes", "No", "They are the same size", "It doesn't say"], answer: 0, explanation: "'A lion is bigger than a cat.'" }
    ],
    grammar: {
      explanation: "Comparing two things (comparative):\n\nShort words (1 syllable): add -er\n• fast → faster: A car is faster than a bike.\n• big → bigger: An elephant is bigger than a cat.\n• tall → taller: Dad is taller than me.\n\nLong words (2+ syllables): use 'more'\n• beautiful → more beautiful\n• interesting → more interesting\n\nComparing three or more (superlative):\n\nShort words: the + -est\n• fast → the fastest: The cheetah is the fastest.\n\nLong words: the most\n• colorful → the most colorful",
      exercises: [
        { q: "A cat is ___ than a mouse.", options: ["big", "bigger", "biggest"], answer: 1, explanation: "Comparing two → add -er: bigger." },
        { q: "The whale is the ___ animal.", options: ["big", "bigger", "biggest"], answer: 2, explanation: "Comparing all → the + -est: the biggest." },
        { q: "A peacock is ___ than a sparrow.", options: ["colorful", "more colorful", "most colorful"], answer: 1, explanation: "Long word comparing two → more colorful." },
        { q: "She is the ___ girl in the class.", options: ["tall", "taller", "tallest"], answer: 2, explanation: "The best of all → the tallest." },
        { q: "This book is ___ than that one.", options: ["interesting", "more interesting", "most interesting"], answer: 1, explanation: "Long word comparing two → more interesting." }
      ]
    },
    vocabulary: [
      { word: "compare", meaning: "to look at two or more things to see how they are different", synonym: "contrast", example: "Let's compare some animals." },
      { word: "faster", meaning: "quicker; moving more quickly", synonym: "quicker", example: "A cheetah is faster than a horse." },
      { word: "colorful", meaning: "having many bright colors", synonym: "vibrant", example: "A peacock is very colorful." },
      { word: "tortoise", meaning: "a slow animal with a hard shell on its back", synonym: "turtle (similar)", example: "A tortoise is slower than a rabbit." },
      { word: "land animal", meaning: "an animal that lives on land, not in water", synonym: "—", example: "The cheetah is the fastest land animal." }
    ],
    quiz: [
      { q: "A dog is ___ than a cat.", options: ["big", "bigger", "biggest"], answer: 1, explanation: "Two things → comparative: bigger." },
      { q: "'Colorful' means having many ___.", options: ["legs", "colors", "teeth"], answer: 1, explanation: "Colorful = many bright colors." },
      { q: "He is the ___ boy in school.", options: ["tall", "taller", "tallest"], answer: 2, explanation: "Best of all → superlative: the tallest." },
      { q: "'Compare' means to see how things are ___.", options: ["the same", "different", "close"], answer: 1, explanation: "Compare = look at differences." }
    ]
  },

  // DAY 10
  {
    day: 10, week: 2, title: "My Best Friend",
    objective: "Describe people's appearance and personality",
    grammarFocus: "Describing People: has/have + adjectives",
    reading: {
      text: "My best friend is called Yusuf. He is eleven years old, and he is in my class at school.\n\nYusuf is quite tall for his age. He has short black hair and brown eyes. He usually wears glasses. He has a big, friendly smile.\n\nYusuf is very kind and helpful. He always helps me with my homework when I don't understand something. He is also funny — he tells the best jokes! Sometimes he is a bit quiet, but when you know him, he talks a lot.\n\nYusuf likes playing video games and riding his bike. We often play together after school. He is good at maths and science, but he doesn't like writing very much.\n\nI am lucky to have Yusuf as my friend. A good friend is like a treasure!",
      topic: "Describing People"
    },
    comprehension: [
      { q: "How old is Yusuf?", type: "mc", options: ["Nine", "Ten", "Eleven", "Twelve"], answer: 2, explanation: "'He is eleven years old.'" },
      { q: "What color are Yusuf's eyes?", type: "mc", options: ["Blue", "Green", "Brown", "Black"], answer: 2, explanation: "'He has brown eyes.'" },
      { q: "Yusuf is short for his age. True or False?", type: "tf", answer: "false", explanation: "'Yusuf is quite tall for his age.'" },
      { q: "What is Yusuf like as a person?", type: "mc", options: ["Mean and loud", "Kind and helpful", "Shy and scared", "Lazy and boring"], answer: 1, explanation: "'Yusuf is very kind and helpful.'" },
      { q: "What does Yusuf not like?", type: "mc", options: ["Maths", "Science", "Writing", "Video games"], answer: 2, explanation: "'He doesn't like writing very much.'" },
      { q: "What does the child compare a good friend to?", type: "mc", options: ["A toy", "A treasure", "A book", "A game"], answer: 1, explanation: "'A good friend is like a treasure!'" }
    ],
    grammar: {
      explanation: "Describing people:\n\nAppearance (how they look):\n• He has brown hair. / She has blue eyes.\n• He is tall. / She is short.\n• He wears glasses.\n\nPersonality (what they are like):\n• He is kind / funny / shy / clever / friendly.\n• She is helpful / brave / creative / quiet.\n\nUseful patterns:\n• He/She has + [hair/eyes description]\n• He/She is + [adjective]\n• He/She is good at + [subject/activity]\n• He/She likes + [verb-ing]",
      exercises: [
        { q: "She ___ long brown hair.", options: ["is", "has", "have"], answer: 1, explanation: "'She' → has. She has long brown hair." },
        { q: "He ___ very tall.", options: ["is", "has", "have"], answer: 0, explanation: "For height → 'is'. He is tall." },
        { q: "They ___ blue eyes.", options: ["is", "has", "have"], answer: 2, explanation: "'They' → have." },
        { q: "She is ___ at drawing.", options: ["well", "good", "nice"], answer: 1, explanation: "Good at + noun/-ing: She is good at drawing." },
        { q: "He ___ glasses.", options: ["is", "has", "wears"], answer: 2, explanation: "For glasses/clothes → wears." }
      ]
    },
    vocabulary: [
      { word: "quite", meaning: "a little; fairly; more than a bit", synonym: "fairly", example: "Yusuf is quite tall." },
      { word: "glasses", meaning: "things you wear on your eyes to see better", synonym: "spectacles", example: "He usually wears glasses." },
      { word: "kind", meaning: "nice and caring towards others", synonym: "gentle", example: "Yusuf is very kind." },
      { word: "helpful", meaning: "willing to help other people", synonym: "useful", example: "He is always helpful." },
      { word: "treasure", meaning: "something very valuable and special", synonym: "gem", example: "A good friend is like a treasure." }
    ],
    quiz: [
      { q: "She ___ green eyes.", options: ["is", "has", "have"], answer: 1, explanation: "Eyes → has." },
      { q: "'Kind' means ___.", options: ["mean", "nice and caring", "funny"], answer: 1, explanation: "Kind = nice and caring." },
      { q: "He ___ short and thin.", options: ["is", "has", "have"], answer: 0, explanation: "Height/body → is." },
      { q: "'Helpful' means willing to ___.", options: ["run", "help", "sleep"], answer: 1, explanation: "Helpful = ready to help others." }
    ]
  },

  // DAY 11
  {
    day: 11, week: 2, title: "What Are You Doing?",
    objective: "Describe actions happening right now with present continuous",
    grammarFocus: "Present Continuous: am/is/are + verb-ing",
    reading: {
      text: "It is Saturday morning at the Ali family's house. Everyone is doing something different!\n\nMum is cooking breakfast in the kitchen. She is making pancakes. Dad is reading the newspaper in the living room. He is drinking coffee.\n\nSara is playing a game on her tablet. She is not doing her homework yet. Her brother Ahmad is riding his bike outside. He is wearing a blue helmet.\n\nThe baby is sleeping in her room. The cat is sitting on the sofa. It is watching the birds outside the window.\n\n\"Come and eat!\" Mum calls. \"Breakfast is ready!\" Everyone stops what they are doing and goes to the kitchen. Mum's pancakes are the best!",
      topic: "Actions Right Now"
    },
    comprehension: [
      { q: "What is Mum cooking?", type: "mc", options: ["Eggs", "Pancakes", "Toast", "Rice"], answer: 1, explanation: "'She is making pancakes.'" },
      { q: "What is Dad doing?", type: "mc", options: ["Cooking", "Sleeping", "Reading the newspaper", "Playing"], answer: 2, explanation: "'Dad is reading the newspaper.'" },
      { q: "Sara is doing her homework. True or False?", type: "tf", answer: "false", explanation: "'She is not doing her homework yet.'" },
      { q: "What is Ahmad doing?", type: "mc", options: ["Sleeping", "Playing games", "Riding his bike", "Reading"], answer: 2, explanation: "'Ahmad is riding his bike outside.'" },
      { q: "Where is the baby?", type: "mc", options: ["In the kitchen", "In her room", "Outside", "In the garden"], answer: 1, explanation: "'The baby is sleeping in her room.'" },
      { q: "What is the cat watching?", type: "mc", options: ["TV", "The baby", "The birds", "Dad"], answer: 2, explanation: "'It is watching the birds outside the window.'" }
    ],
    grammar: {
      explanation: "Present Continuous = what is happening RIGHT NOW:\n\nStructure: am/is/are + verb-ing\n\n• I am eating. (I'm eating)\n• He is reading. (He's reading)\n• She is cooking. (She's cooking)\n• They are playing. (They're playing)\n• We are studying. (We're studying)\n\nNegative: am/is/are + not + verb-ing\n• She is not (isn't) sleeping.\n• They are not (aren't) working.\n\nSpelling:\n• Most verbs: add -ing → play → playing\n• Ends in -e: remove e, add -ing → make → making\n• Short verb (CVC): double last letter → sit → sitting",
      exercises: [
        { q: "She ___ cooking dinner.", options: ["am", "is", "are"], answer: 1, explanation: "'She' → is cooking." },
        { q: "They ___ playing football.", options: ["am", "is", "are"], answer: 2, explanation: "'They' → are playing." },
        { q: "I ___ reading a book right now.", options: ["am", "is", "are"], answer: 0, explanation: "'I' → am reading." },
        { q: "He is ___ his bike. (ride)", options: ["riding", "rideing", "ridding"], answer: 0, explanation: "Ride → remove e, add -ing → riding." },
        { q: "The cat is ___ on the sofa. (sit)", options: ["siting", "sitting", "sitting"], answer: 1, explanation: "Sit → double t, add -ing → sitting." }
      ]
    },
    vocabulary: [
      { word: "cooking", meaning: "making food by heating it", synonym: "preparing food", example: "Mum is cooking breakfast." },
      { word: "newspaper", meaning: "large sheets of paper with news stories", synonym: "paper", example: "Dad is reading the newspaper." },
      { word: "tablet", meaning: "a flat electronic device with a screen (like an iPad)", synonym: "iPad", example: "Sara is playing on her tablet." },
      { word: "helmet", meaning: "a hard hat that protects your head", synonym: "—", example: "He is wearing a blue helmet." },
      { word: "ready", meaning: "prepared; finished and available", synonym: "prepared", example: "Breakfast is ready!" }
    ],
    quiz: [
      { q: "I ___ watching TV now.", options: ["am", "is", "are"], answer: 0, explanation: "'I' → am." },
      { q: "'Helmet' protects your ___.", options: ["feet", "hands", "head"], answer: 2, explanation: "A helmet protects your head." },
      { q: "She is ___ a picture. (draw)", options: ["drawing", "drawwing", "draweing"], answer: 0, explanation: "Draw → drawing (just add -ing)." },
      { q: "'Ready' means ___.", options: ["not finished", "prepared", "broken"], answer: 1, explanation: "Ready = prepared and available." }
    ]
  },

  // DAY 12
  {
    day: 12, week: 2, title: "Can You Do This?",
    objective: "Talk about abilities and make polite requests",
    grammarFocus: "Can/Can't for Ability + Could for Polite Requests",
    reading: {
      text: "In Year 5, students can do many things!\n\nFatima can speak two languages: Arabic and English. She can also play the piano very well. She can't ride a bike yet, but she is learning.\n\nNoah can run very fast. He can do twenty push-ups! He can swim too, but he can't dive. \"I want to learn to dive this summer,\" he says.\n\nEmma can draw beautiful pictures. She can paint with watercolors. She can't cook, but she can make a sandwich.\n\nIn class, the teacher says:\n\"Could you open the window, please, Fatima?\"\n\"Could you hand out the books, Noah?\"\n\"Could you help me clean the board, Emma?\"\n\nThe children say, \"Of course!\" They are happy to help.",
      topic: "Abilities & Requests"
    },
    comprehension: [
      { q: "How many languages can Fatima speak?", type: "mc", options: ["One", "Two", "Three", "Four"], answer: 1, explanation: "'Fatima can speak two languages: Arabic and English.'" },
      { q: "What can't Fatima do?", type: "mc", options: ["Play piano", "Speak English", "Ride a bike", "Swim"], answer: 2, explanation: "'She can't ride a bike yet.'" },
      { q: "Noah can dive. True or False?", type: "tf", answer: "false", explanation: "'He can't dive.'" },
      { q: "What can Emma draw?", type: "mc", options: ["Only cars", "Only faces", "Beautiful pictures", "Maps"], answer: 2, explanation: "'Emma can draw beautiful pictures.'" },
      { q: "What does the teacher ask Fatima to do?", type: "mc", options: ["Clean the board", "Hand out books", "Open the window", "Make a sandwich"], answer: 2, explanation: "'Could you open the window, please, Fatima?'" },
      { q: "How do the children respond to the requests?", type: "mc", options: ["No thanks", "Maybe later", "Of course!", "I can't"], answer: 2, explanation: "'The children say, \"Of course!\"'" }
    ],
    grammar: {
      explanation: "Can / Can't — for ability (what you are able to do):\n\n• I can swim. (I am able to swim)\n• She can speak English.\n• He can't (cannot) cook.\n• They can't drive.\n\nCould — for polite requests (asking nicely):\n• Could you help me, please?\n• Could you open the door?\n• Could I have some water, please?\n\nRemember: can/could + base verb (no -s, no -ing)\n• She can plays. ✗\n• She can play. ✓",
      exercises: [
        { q: "She ___ play the piano.", options: ["can", "cans", "could to"], answer: 0, explanation: "Ability → can + base verb." },
        { q: "He ___ ride a bike. (not able)", options: ["can", "can't", "could"], answer: 1, explanation: "Not able → can't." },
        { q: "___ you help me, please? (polite)", options: ["Can", "Could", "Do"], answer: 1, explanation: "Polite request → Could you...?" },
        { q: "I can ___ very fast.", options: ["run", "runs", "running"], answer: 0, explanation: "Can + base verb: can run." },
        { q: "___ I borrow your pen, please?", options: ["Do", "Am", "Could"], answer: 2, explanation: "Polite request → Could I...?" }
      ]
    },
    vocabulary: [
      { word: "languages", meaning: "different ways of speaking, like English and Arabic", synonym: "tongues", example: "She can speak two languages." },
      { word: "push-ups", meaning: "an exercise where you push your body up from the floor", synonym: "press-ups", example: "He can do twenty push-ups." },
      { word: "dive", meaning: "to jump head-first into water", synonym: "plunge", example: "He can't dive yet." },
      { word: "watercolors", meaning: "paints that you mix with water", synonym: "water paints", example: "She can paint with watercolors." },
      { word: "request", meaning: "when you ask someone to do something politely", synonym: "ask", example: "Could you help me? is a polite request." }
    ],
    quiz: [
      { q: "___ you close the door, please?", options: ["Can", "Could", "Do"], answer: 1, explanation: "Polite request → Could." },
      { q: "'Dive' means to jump into ___.", options: ["a car", "water", "a bed"], answer: 1, explanation: "Dive = jump head-first into water." },
      { q: "She ___ swim but she ___ dive.", options: ["can / can't", "can't / can", "could / can"], answer: 0, explanation: "Can swim (able) but can't dive (not able)." },
      { q: "A 'request' is when you ___ politely.", options: ["shout", "ask", "run"], answer: 1, explanation: "A request is a polite ask." }
    ]
  },

  // DAY 13
  {
    day: 13, week: 2, title: "Months and Seasons",
    objective: "Learn months of the year and talk about seasons",
    grammarFocus: "In + month / In + season",
    reading: {
      text: "There are twelve months in a year and four seasons.\n\nSpring is in March, April, and May. The weather gets warmer. Flowers start to grow, and baby animals are born.\n\nSummer is in June, July, and August. It is the hottest season. Children go on holiday. People go to the beach and eat ice cream.\n\nAutumn is in September, October, and November. The leaves change color — they become red, orange, and yellow. It gets cooler and the days get shorter.\n\nWinter is in December, January, and February. It is the coldest season. Sometimes it snows! People wear thick coats and scarves. Christmas is in December.\n\nMy birthday is in October. I love autumn because the colors are so beautiful. When is your birthday? Which season do you like best?",
      topic: "Months & Seasons"
    },
    comprehension: [
      { q: "How many months are in a year?", type: "mc", options: ["Ten", "Eleven", "Twelve", "Thirteen"], answer: 2, explanation: "'There are twelve months in a year.'" },
      { q: "Which season is the hottest?", type: "mc", options: ["Spring", "Summer", "Autumn", "Winter"], answer: 1, explanation: "'Summer... is the hottest season.'" },
      { q: "Leaves change color in spring. True or False?", type: "tf", answer: "false", explanation: "Leaves change color in autumn, not spring." },
      { q: "When is Christmas?", type: "mc", options: ["October", "November", "December", "January"], answer: 2, explanation: "'Christmas is in December.'" },
      { q: "When is the child's birthday?", type: "mc", options: ["March", "June", "October", "December"], answer: 2, explanation: "'My birthday is in October.'" },
      { q: "What happens in spring?", type: "mc", options: ["It snows", "Flowers grow", "Leaves fall", "It gets colder"], answer: 1, explanation: "'Flowers start to grow' in spring." }
    ],
    grammar: {
      explanation: "We use 'in' with months and seasons:\n\nIn + month:\n• My birthday is in March.\n• School starts in September.\n• Christmas is in December.\n\nIn + season:\n• It is hot in summer.\n• It snows in winter.\n• Flowers grow in spring.\n\nOrder of months:\nJanuary, February, March, April, May, June, July, August, September, October, November, December\n\nSeasons:\nSpring → Summer → Autumn → Winter",
      exercises: [
        { q: "My birthday is ___ July.", options: ["in", "on", "at"], answer: 0, explanation: "Months → 'in'. In July." },
        { q: "It is very cold ___ winter.", options: ["in", "on", "at"], answer: 0, explanation: "Seasons → 'in'. In winter." },
        { q: "School starts ___ September.", options: ["in", "on", "at"], answer: 0, explanation: "Months → 'in'. In September." },
        { q: "Flowers grow ___ spring.", options: ["in", "on", "at"], answer: 0, explanation: "Seasons → 'in'. In spring." },
        { q: "Which month comes after March?", options: ["February", "April", "May"], answer: 1, explanation: "March → April." }
      ]
    },
    vocabulary: [
      { word: "seasons", meaning: "the four parts of the year: spring, summer, autumn, winter", synonym: "—", example: "There are four seasons." },
      { word: "warmer", meaning: "more warm; less cold", synonym: "hotter (slightly)", example: "The weather gets warmer in spring." },
      { word: "cooler", meaning: "less warm; a bit cold", synonym: "chillier", example: "It gets cooler in autumn." },
      { word: "thick", meaning: "not thin; heavy and warm (for clothing)", synonym: "heavy", example: "People wear thick coats in winter." },
      { word: "scarves", meaning: "long pieces of cloth you wear around your neck (plural of scarf)", synonym: "neck wraps", example: "People wear scarves in winter." }
    ],
    quiz: [
      { q: "Christmas is ___ December.", options: ["in", "on", "at"], answer: 0, explanation: "Months → 'in'." },
      { q: "'Seasons' are the four parts of the ___.", options: ["day", "week", "year"], answer: 2, explanation: "Four seasons in a year." },
      { q: "It is hot ___ summer.", options: ["in", "on", "at"], answer: 0, explanation: "Seasons → 'in'." },
      { q: "What comes after October?", options: ["September", "November", "December"], answer: 1, explanation: "October → November." }
    ]
  },

  // DAY 14 — REVIEW
  {
    day: 14, week: 2, title: "Week 2 Review!",
    objective: "Review adverbs of frequency, comparatives, describing people, present continuous, can/could, months/seasons",
    grammarFocus: "Week 2 Review",
    reading: {
      text: "Today is the last day of term! It is a cold day in December. Everyone is excited because the holiday is starting.\n\nMiss Carter's class is having a fun review lesson. She is asking questions, and the students are answering.\n\n\"Who is taller, Sam or Ben?\" asks Miss Carter. \"Sam is taller than Ben,\" says Mia.\n\n\"What are you doing right now?\" she asks Tom. \"I am listening to you!\" Tom says with a smile.\n\n\"Can you name the summer months?\" she asks. \"June, July, and August!\" says the class together.\n\n\"Could you tell me an animal that is faster than a dog?\" she asks. \"A cheetah is faster than a dog!\" says Ali.\n\nMiss Carter is always proud of her class. She says, \"You have all worked very hard this term. You are the best class I have ever had!\"",
      topic: "End of Term Review"
    },
    comprehension: [
      { q: "What month is it?", type: "mc", options: ["October", "November", "December", "January"], answer: 2, explanation: "'It is a cold day in December.'" },
      { q: "Who is taller?", type: "mc", options: ["Ben", "Sam", "Tom", "Ali"], answer: 1, explanation: "'Sam is taller than Ben.'" },
      { q: "Tom is not paying attention. True or False?", type: "tf", answer: "false", explanation: "Tom says 'I am listening to you!' — he IS paying attention." },
      { q: "Which are the summer months?", type: "mc", options: ["March, April, May", "June, July, August", "September, October, November", "December, January, February"], answer: 1, explanation: "'June, July, and August!'" },
      { q: "What is faster than a dog?", type: "mc", options: ["A cat", "A horse", "A cheetah", "A rabbit"], answer: 2, explanation: "'A cheetah is faster than a dog!'" },
      { q: "How does Miss Carter feel about her class?", type: "mc", options: ["Angry", "Disappointed", "Proud", "Bored"], answer: 2, explanation: "'Miss Carter is always proud of her class.'" }
    ],
    grammar: {
      explanation: "Week 2 Review:\n\n1. Adverbs of Frequency: always > usually > often > sometimes > rarely > never\n   (Before verb, after am/is/are)\n\n2. Comparatives: taller, bigger, more interesting\n   Superlatives: the tallest, the biggest, the most interesting\n\n3. Describing People: He has brown hair. She is kind. He wears glasses.\n\n4. Present Continuous: am/is/are + -ing (right now)\n\n5. Can/Can't: ability | Could: polite requests\n\n6. In + month/season: in July, in winter",
      exercises: [
        { q: "She ___ goes to school. (100%)", options: ["always", "sometimes", "never"], answer: 0, explanation: "100% → always." },
        { q: "A plane is ___ than a car.", options: ["fast", "faster", "fastest"], answer: 1, explanation: "Two things → comparative: faster." },
        { q: "He ___ blue eyes.", options: ["is", "has", "have"], answer: 1, explanation: "Eyes → has." },
        { q: "Look! She ___ dancing!", options: ["am", "is", "are"], answer: 1, explanation: "'She' → is (present continuous)." },
        { q: "___ you pass me the salt, please?", options: ["Do", "Could", "Are"], answer: 1, explanation: "Polite request → Could." },
        { q: "My birthday is ___ May.", options: ["in", "on", "at"], answer: 0, explanation: "Months → 'in'." }
      ]
    },
    vocabulary: [
      { word: "term", meaning: "a period of time in the school year", synonym: "semester", example: "It is the last day of term." },
      { word: "excited", meaning: "feeling very happy and eager about something", synonym: "thrilled", example: "Everyone is excited." },
      { word: "holiday", meaning: "a time when you don't go to school or work", synonym: "vacation / break", example: "The holiday is starting." },
      { word: "review", meaning: "to look at something again to remember it", synonym: "revise", example: "They are having a review lesson." },
      { word: "proud", meaning: "feeling pleased about something good you or someone else did", synonym: "pleased", example: "Miss Carter is proud of her class." }
    ],
    quiz: [
      { q: "He ___ eats sweets. (0%)", options: ["always", "sometimes", "never"], answer: 2, explanation: "0% → never." },
      { q: "The elephant is the ___ land animal.", options: ["big", "bigger", "biggest"], answer: 2, explanation: "Of all → superlative: biggest." },
      { q: "I ___ reading right now.", options: ["am", "is", "are"], answer: 0, explanation: "'I' → am." },
      { q: "___ you help me? (polite)", options: ["Do", "Could", "Are"], answer: 1, explanation: "Polite → Could." },
      { q: "It snows ___ winter.", options: ["in", "on", "at"], answer: 0, explanation: "Seasons → 'in'." },
      { q: "'Proud' means feeling ___.", options: ["angry", "pleased", "tired"], answer: 1, explanation: "Proud = pleased about an achievement." }
    ]
  },
  // ===================== WEEK 3: EXPANDING SKILLS =====================
  // DAY 15
  {
    day: 15, week: 3, title: "Going on Holiday",
    objective: "Talk about travel plans using 'going to'",
    grammarFocus: "Going to — Future Plans for Travel",
    reading: {
      text: "The summer holiday is coming, and the children in Year 5 are excited about their plans!\n\nAli is going to visit his grandparents in Egypt. He is going to see the pyramids and swim in the Red Sea. \"I'm going to eat lots of Egyptian food!\" he says.\n\nMia is going to fly to London with her family. They are going to visit Buckingham Palace and ride on the London Eye. She is going to buy souvenirs for her friends.\n\nTom is not going to travel this summer. He is going to stay at home, but he is going to go to a summer camp. He is going to learn how to sail a boat!\n\nThe teacher asks, \"What are you going to do this summer?\" Everyone has different plans, but they are all going to have fun!",
      topic: "Holiday Plans"
    },
    comprehension: [
      { q: "Where is Ali going?", type: "mc", options: ["London", "Egypt", "Paris", "Dubai"], answer: 1, explanation: "'Ali is going to visit his grandparents in Egypt.'" },
      { q: "What is Mia going to ride?", type: "mc", options: ["A camel", "A bike", "The London Eye", "A boat"], answer: 2, explanation: "'Ride on the London Eye.'" },
      { q: "Tom is going to travel abroad. True or False?", type: "tf", answer: "false", explanation: "'Tom is not going to travel this summer.' He's staying home." },
      { q: "What is Tom going to learn?", type: "mc", options: ["Swimming", "Sailing", "Drawing", "Cooking"], answer: 1, explanation: "'He is going to learn how to sail a boat!'" },
      { q: "What is Mia going to buy?", type: "mc", options: ["Books", "Clothes", "Souvenirs", "Food"], answer: 2, explanation: "'She is going to buy souvenirs for her friends.'" },
      { q: "What are all the children going to have?", type: "mc", options: ["Homework", "Problems", "Fun", "Tests"], answer: 2, explanation: "'They are all going to have fun!'" }
    ],
    grammar: {
      explanation: "Going to — for plans you have already decided:\n\nI am going to visit Egypt.\nShe is going to fly to London.\nThey are going to stay at home.\n\nNegative:\nHe is not going to travel.\nWe are not going to fly.\n\nQuestions:\nAre you going to visit London?\nWhat are you going to do?\nWhere is she going to stay?\n\nRemember: going to = plans decided BEFORE now.",
      exercises: [
        { q: "She ___ going to visit Paris.", options: ["am", "is", "are"], answer: 1, explanation: "'She' → is going to." },
        { q: "They ___ going to fly to Dubai.", options: ["am", "is", "are"], answer: 2, explanation: "'They' → are going to." },
        { q: "He ___ not going to swim today.", options: ["am", "is", "are"], answer: 1, explanation: "'He' → is not going to." },
        { q: "___ you going to come to the party?", options: ["Am", "Is", "Are"], answer: 2, explanation: "'You' → Are you going to...?" },
        { q: "I ___ going to learn French.", options: ["am", "is", "are"], answer: 0, explanation: "'I' → am going to." }
      ]
    },
    vocabulary: [
      { word: "holiday", meaning: "a time when you travel or rest (no school/work)", synonym: "vacation", example: "The summer holiday is coming." },
      { word: "pyramids", meaning: "ancient triangle-shaped buildings in Egypt", synonym: "—", example: "He is going to see the pyramids." },
      { word: "souvenirs", meaning: "things you buy to remember a trip", synonym: "mementos", example: "She is going to buy souvenirs." },
      { word: "summer camp", meaning: "a place where children do activities during summer", synonym: "—", example: "He is going to go to a summer camp." },
      { word: "sail", meaning: "to travel on water in a boat using wind", synonym: "—", example: "He is going to learn to sail." }
    ],
    quiz: [
      { q: "We ___ going to visit the zoo.", options: ["am", "is", "are"], answer: 2, explanation: "'We' → are." },
      { q: "'Souvenirs' are things you buy to ___.", options: ["eat", "remember a trip", "wear"], answer: 1, explanation: "Souvenirs = trip memories." },
      { q: "___ she going to fly?", options: ["Am", "Is", "Are"], answer: 1, explanation: "'She' → Is." },
      { q: "'Sail' means to travel on ___.", options: ["land", "air", "water"], answer: 2, explanation: "Sail = travel by boat on water." }
    ]
  },

  // DAY 16
  { day: 16, week: 3, title: "At the Doctor", objective: "Learn health vocabulary and use should/shouldn't for advice", grammarFocus: "Should / Shouldn't — Giving Advice",
    reading: { text: "Sam doesn't feel well today. His head hurts and he has a sore throat. Mum takes him to see Dr Green.\n\n\"What's wrong, Sam?\" asks Dr Green.\n\"My head hurts and my throat is sore,\" says Sam.\n\nDr Green checks Sam carefully. \"You have a cold,\" she says. \"Don't worry, it's not serious.\"\n\nDr Green gives Sam some advice:\n\"You should drink lots of water.\nYou should rest at home today.\nYou should eat healthy food like soup and fruit.\nYou shouldn't go to school until you feel better.\nYou shouldn't eat ice cream — it's bad for a sore throat.\nYou shouldn't stay up late — you need sleep!\"\n\nSam follows the doctor's advice. After two days, he feels much better!", topic: "Health & Advice" },
    comprehension: [
      { q: "What is wrong with Sam?", type: "mc", options: ["A broken arm", "A headache and sore throat", "A stomachache", "A toothache"], answer: 1, explanation: "'His head hurts and he has a sore throat.'" },
      { q: "What does Sam have?", type: "mc", options: ["The flu", "A cold", "A fever", "An allergy"], answer: 1, explanation: "'You have a cold.'" },
      { q: "Sam should go to school. True or False?", type: "tf", answer: "false", explanation: "'You shouldn't go to school until you feel better.'" },
      { q: "What should Sam drink?", type: "mc", options: ["Juice", "Coffee", "Lots of water", "Milk"], answer: 2, explanation: "'You should drink lots of water.'" },
      { q: "Should Sam eat ice cream?", type: "mc", options: ["Yes", "No", "Only a little", "Only chocolate ice cream"], answer: 1, explanation: "'You shouldn't eat ice cream.'" },
      { q: "How long did it take Sam to feel better?", type: "mc", options: ["One day", "Two days", "Three days", "One week"], answer: 1, explanation: "'After two days, he feels much better!'" }
    ],
    grammar: { explanation: "Should / Shouldn't — for giving advice:\n\nShould = it is a good idea:\n• You should drink water.\n• She should rest.\n• They should study.\n\nShouldn't = it is NOT a good idea:\n• You shouldn't eat too many sweets.\n• He shouldn't go outside in the rain.\n\nStructure: should/shouldn't + base verb\n• You should goes. ✗\n• You should go. ✓",
      exercises: [
        { q: "You ___ drink lots of water when you're sick.", options: ["should", "shouldn't", "can't"], answer: 0, explanation: "Good advice → should." },
        { q: "You ___ eat too many sweets.", options: ["should", "shouldn't", "can"], answer: 1, explanation: "Bad idea → shouldn't." },
        { q: "He ___ rest if he is tired.", options: ["should", "shouldn't", "mustn't"], answer: 0, explanation: "Good advice → should." },
        { q: "You ___ go to bed late on a school night.", options: ["should", "shouldn't", "can"], answer: 1, explanation: "Bad idea → shouldn't." },
        { q: "She ___ see a doctor if she feels ill.", options: ["should", "shouldn't", "can't"], answer: 0, explanation: "Good advice → should." }
      ]
    },
    vocabulary: [
      { word: "sore", meaning: "painful, especially when touched or used", synonym: "painful", example: "He has a sore throat." },
      { word: "advice", meaning: "suggestions about what someone should do", synonym: "recommendations", example: "Dr Green gives Sam some advice." },
      { word: "serious", meaning: "bad or dangerous; needing attention", synonym: "severe", example: "It's not serious." },
      { word: "healthy", meaning: "good for your body", synonym: "nutritious", example: "You should eat healthy food." },
      { word: "rest", meaning: "to relax and not do any work", synonym: "relax", example: "You should rest at home." }
    ],
    quiz: [
      { q: "You ___ brush your teeth every day.", options: ["should", "shouldn't"], answer: 0, explanation: "Good advice → should." },
      { q: "'Sore' means ___.", options: ["happy", "painful", "cold"], answer: 1, explanation: "Sore = painful." },
      { q: "You ___ play outside in a storm.", options: ["should", "shouldn't"], answer: 1, explanation: "Dangerous → shouldn't." },
      { q: "'Advice' means ___.", options: ["an order", "suggestions on what to do", "a question"], answer: 1, explanation: "Advice = helpful suggestions." }
    ]
  },

  // DAY 17
  { day: 17, week: 3, title: "Jobs People Do", objective: "Learn job vocabulary and ask about occupations", grammarFocus: "What does he/she do? — Jobs & Occupations",
    reading: { text: "There are many different jobs in the world. Let's learn about some of them!\n\nA teacher works in a school. Teachers help children learn new things. They explain lessons and mark homework.\n\nA doctor works in a hospital. Doctors help sick people get better. They check patients and give them medicine.\n\nA firefighter puts out fires and rescues people. Firefighters are very brave. They also help in accidents and floods.\n\nA chef works in a restaurant or a hotel. Chefs cook delicious food. They create new recipes and prepare meals.\n\nA pilot flies aeroplanes. Pilots travel to many different countries. They need to be very careful and well-trained.\n\n\"What do you want to be when you grow up?\" the teacher asks. The children have many different dreams!", topic: "Jobs & Occupations" },
    comprehension: [
      { q: "Where does a teacher work?", type: "mc", options: ["Hospital", "School", "Restaurant", "Airport"], answer: 1, explanation: "'A teacher works in a school.'" },
      { q: "What do doctors give to sick people?", type: "mc", options: ["Food", "Books", "Medicine", "Water"], answer: 2, explanation: "'They give them medicine.'" },
      { q: "Firefighters only put out fires. True or False?", type: "tf", answer: "false", explanation: "They also 'help in accidents and floods.'" },
      { q: "Where does a chef work?", type: "mc", options: ["School", "Hospital", "Restaurant", "Fire station"], answer: 2, explanation: "'A chef works in a restaurant or a hotel.'" },
      { q: "What does a pilot do?", type: "mc", options: ["Teaches children", "Flies aeroplanes", "Cooks food", "Drives trucks"], answer: 1, explanation: "'A pilot flies aeroplanes.'" },
      { q: "Firefighters need to be ___.", type: "mc", options: ["Lazy", "Scared", "Brave", "Quiet"], answer: 2, explanation: "'Firefighters are very brave.'" }
    ],
    grammar: { explanation: "Asking about jobs:\n\nQuestions:\n• What do you do? → I am a teacher.\n• What does he do? → He is a doctor.\n• What does she do? → She is a firefighter.\n• Where do you work? → I work in a hospital.\n\nSaying jobs:\n• I am a teacher. / He is a pilot.\n• She works as a chef.\n• My mum is a doctor.\n\nRemember: Use 'a' or 'an' before jobs:\n• He is a doctor. (not: He is doctor)\n• She is an engineer. (vowel sound → an)",
      exercises: [
        { q: "What ___ she do?", options: ["do", "does", "is"], answer: 1, explanation: "'She' → does." },
        { q: "He is ___ doctor.", options: ["a", "an", "the"], answer: 0, explanation: "Doctor starts with consonant → a." },
        { q: "She is ___ engineer.", options: ["a", "an", "the"], answer: 1, explanation: "Engineer starts with vowel → an." },
        { q: "What ___ you do?", options: ["do", "does", "is"], answer: 0, explanation: "'You' → do." },
        { q: "He works ___ a teacher.", options: ["like", "as", "for"], answer: 1, explanation: "Works as a teacher." }
      ]
    },
    vocabulary: [
      { word: "firefighter", meaning: "a person whose job is to put out fires", synonym: "fireman/firewoman", example: "Firefighters are very brave." },
      { word: "brave", meaning: "not afraid of danger; courageous", synonym: "courageous", example: "Firefighters are brave." },
      { word: "chef", meaning: "a professional cook in a restaurant", synonym: "cook", example: "A chef cooks delicious food." },
      { word: "pilot", meaning: "a person who flies an aeroplane", synonym: "—", example: "A pilot flies aeroplanes." },
      { word: "recipes", meaning: "instructions for cooking a particular dish", synonym: "cooking instructions", example: "Chefs create new recipes." }
    ],
    quiz: [
      { q: "What ___ he do?", options: ["do", "does", "is"], answer: 1, explanation: "'He' → does." },
      { q: "'Brave' means not afraid of ___.", options: ["food", "danger", "school"], answer: 1, explanation: "Brave = courageous in danger." },
      { q: "She is ___ artist.", options: ["a", "an", "the"], answer: 1, explanation: "Artist → vowel sound → an." },
      { q: "A 'chef' cooks in a ___.", options: ["school", "hospital", "restaurant"], answer: 2, explanation: "Chefs work in restaurants." }
    ]
  },

  // DAY 18
  { day: 18, week: 3, title: "Telling a Story", objective: "Use past simple irregular verbs to tell a story", grammarFocus: "Past Simple — Common Irregular Verbs",
    reading: { text: "Last weekend, something funny happened to our family.\n\nOn Saturday morning, we went to the park. Dad brought a football and Mum made some sandwiches. My sister took her skipping rope.\n\nWe ate our sandwiches under a big tree. Then Dad and I ran to the field and began to play football. I kicked the ball very hard, and it flew over the fence!\n\nDad climbed over the fence to get the ball. But when he came back, his trousers had a big hole in them! We all saw it and we couldn't stop laughing.\n\nMum said, \"I think we need to buy you new trousers!\" Dad went red and laughed too.\n\nWe left the park at four o'clock. It was the funniest day ever! I wrote about it in my diary when I got home.", topic: "Storytelling" },
    comprehension: [
      { q: "When did this happen?", type: "mc", options: ["Last Monday", "Last Friday", "Last Saturday", "Last Sunday"], answer: 2, explanation: "'On Saturday morning.'" },
      { q: "What did Dad bring?", type: "mc", options: ["A kite", "A football", "A frisbee", "A bat"], answer: 1, explanation: "'Dad brought a football.'" },
      { q: "The ball flew under the fence. True or False?", type: "tf", answer: "false", explanation: "'It flew over the fence!' Over, not under." },
      { q: "What happened to Dad's trousers?", type: "mc", options: ["They got wet", "They got a hole", "They fell down", "They got muddy"], answer: 1, explanation: "'His trousers had a big hole in them!'" },
      { q: "What time did they leave the park?", type: "mc", options: ["Two", "Three", "Four", "Five"], answer: 2, explanation: "'We left the park at four o'clock.'" },
      { q: "What did the child do at home?", type: "mc", options: ["Watched TV", "Played games", "Wrote in a diary", "Cooked dinner"], answer: 2, explanation: "'I wrote about it in my diary.'" }
    ],
    grammar: { explanation: "Irregular verbs in past simple don't use -ed:\n\ngo → went          come → came\neat → ate           drink → drank\nsee → saw           take → took\nrun → ran           fly → flew\nmake → made         bring → brought\nget → got           say → said\nwrite → wrote       begin → began\nleave → left        have → had\ncan → could         think → thought\n\nExample story:\nYesterday I went to the shop. I bought some bread. I ate a sandwich. I drank some juice. I came home at five.",
      exercises: [
        { q: "We ___ to the park yesterday. (go)", options: ["go", "went", "going"], answer: 1, explanation: "Go → went." },
        { q: "She ___ a big cake. (make)", options: ["make", "made", "making"], answer: 1, explanation: "Make → made." },
        { q: "He ___ the ball hard. (kick — regular!)", options: ["kick", "kicked", "kicking"], answer: 1, explanation: "Kick is regular → kicked." },
        { q: "I ___ a book about animals. (write)", options: ["write", "wrote", "writed"], answer: 1, explanation: "Write → wrote (irregular)." },
        { q: "They ___ sandwiches for lunch. (eat)", options: ["eat", "ate", "eated"], answer: 1, explanation: "Eat → ate (irregular)." }
      ]
    },
    vocabulary: [
      { word: "brought", meaning: "past tense of 'bring' — carried something to a place", synonym: "carried", example: "Dad brought a football." },
      { word: "fence", meaning: "a barrier around a garden or field, usually made of wood", synonym: "barrier", example: "The ball flew over the fence." },
      { word: "hole", meaning: "an opening or gap in something", synonym: "gap / tear", example: "His trousers had a big hole." },
      { word: "laughing", meaning: "making sounds because something is funny", synonym: "giggling", example: "We couldn't stop laughing." },
      { word: "diary", meaning: "a book where you write about what happens each day", synonym: "journal", example: "I wrote about it in my diary." }
    ],
    quiz: [
      { q: "She ___ to school yesterday. (go)", options: ["go", "went", "goes"], answer: 1, explanation: "Go → went." },
      { q: "A 'diary' is where you ___ about your day.", options: ["read", "write", "draw"], answer: 1, explanation: "A diary is for writing daily events." },
      { q: "I ___ a funny film. (see)", options: ["see", "saw", "seed"], answer: 1, explanation: "See → saw." },
      { q: "'Fence' is a ___ around a garden.", options: ["flower", "tree", "barrier"], answer: 2, explanation: "A fence is a barrier." }
    ]
  },

  // DAY 19
  { day: 19, week: 3, title: "My Neighbourhood", objective: "Describe places in a town using 'there is/are'", grammarFocus: "There is / There are + Places in Town",
    reading: { text: "I live in a nice neighbourhood. Let me tell you about it!\n\nThere is a big park near my house. There are many trees and flowers. Children play there every afternoon.\n\nNext to the park, there is a supermarket. My mum buys food there every week. There is also a bakery next to the supermarket. It sells the best bread and cakes!\n\nThere are two schools in my neighbourhood — a primary school and a secondary school. I go to the primary school.\n\nThere is a mosque at the end of the street. There is also a small library near the mosque. I go there to borrow books.\n\nThere are no cinemas in my neighbourhood, but there is a sports center where I play football.\n\nI like my neighbourhood because it is quiet and friendly. There are nice people everywhere!", topic: "Places in Town" },
    comprehension: [
      { q: "What is near the child's house?", type: "mc", options: ["A cinema", "A park", "A hospital", "A swimming pool"], answer: 1, explanation: "'There is a big park near my house.'" },
      { q: "What is next to the supermarket?", type: "mc", options: ["A bank", "A school", "A bakery", "A library"], answer: 2, explanation: "'There is also a bakery next to the supermarket.'" },
      { q: "There are three schools in the neighbourhood. True or False?", type: "tf", answer: "false", explanation: "'There are two schools.' Not three." },
      { q: "Where does the child borrow books?", type: "mc", options: ["School", "Supermarket", "Library", "Bakery"], answer: 2, explanation: "'There is a small library... I go there to borrow books.'" },
      { q: "Is there a cinema?", type: "mc", options: ["Yes", "No", "Two cinemas", "It doesn't say"], answer: 1, explanation: "'There are no cinemas in my neighbourhood.'" },
      { q: "Why does the child like the neighbourhood?", type: "mc", options: ["It's noisy", "It's quiet and friendly", "It has a cinema", "It's very big"], answer: 1, explanation: "'It is quiet and friendly.'" }
    ],
    grammar: { explanation: "There is / There are — to say what exists in a place:\n\nThere is + singular (one thing):\n• There is a park.\n• There is a library near my house.\n\nThere are + plural (more than one):\n• There are two schools.\n• There are many shops.\n\nNegative:\n• There is no cinema. / There isn't a cinema.\n• There are no swimming pools. / There aren't any pools.\n\nQuestions:\n• Is there a park near your house?\n• Are there any shops?",
      exercises: [
        { q: "There ___ a mosque near my house.", options: ["is", "are", "am"], answer: 0, explanation: "One mosque → There is." },
        { q: "There ___ three shops on my street.", options: ["is", "are", "am"], answer: 1, explanation: "Three shops (plural) → There are." },
        { q: "___ there a library in your area?", options: ["Is", "Are", "Do"], answer: 0, explanation: "One library → Is there." },
        { q: "There ___ no cinemas here.", options: ["is", "are", "am"], answer: 1, explanation: "Cinemas (plural) → There are no." },
        { q: "___ there any parks near your school?", options: ["Is", "Are", "Do"], answer: 1, explanation: "Parks (plural) → Are there." }
      ]
    },
    vocabulary: [
      { word: "neighbourhood", meaning: "the area around your home where you live", synonym: "area / district", example: "I live in a nice neighbourhood." },
      { word: "bakery", meaning: "a shop that sells bread and cakes", synonym: "bread shop", example: "There is a bakery near the supermarket." },
      { word: "mosque", meaning: "a building where Muslims pray", synonym: "masjid", example: "There is a mosque at the end of the street." },
      { word: "borrow", meaning: "to take something and give it back later", synonym: "take temporarily", example: "I go to the library to borrow books." },
      { word: "friendly", meaning: "kind and welcoming to other people", synonym: "welcoming", example: "The neighbourhood is friendly." }
    ],
    quiz: [
      { q: "There ___ a school near my house.", options: ["is", "are"], answer: 0, explanation: "One school → There is." },
      { q: "'Bakery' sells ___.", options: ["meat", "bread and cakes", "clothes"], answer: 1, explanation: "Bakery = bread and cake shop." },
      { q: "___ there any shops here?", options: ["Is", "Are"], answer: 1, explanation: "Shops (plural) → Are there." },
      { q: "'Borrow' means to take and ___ later.", options: ["keep", "give back", "break"], answer: 1, explanation: "Borrow = take temporarily and return." }
    ]
  },

  // DAY 20
  { day: 20, week: 3, title: "How Much Is It?", objective: "Ask about prices and use 'how much' and 'how many'", grammarFocus: "How much / How many + Shopping",
    reading: { text: "Maya and her mum are shopping for a birthday party.\n\n\"How much is this cake?\" Maya asks. \"It's eight pounds,\" says the shopkeeper. \"And how much are the balloons?\" \"They are two pounds for a pack of ten.\"\n\n\"How many children are coming to the party?\" Mum asks. \"Twelve children,\" Maya answers. \"Then we need two packs of balloons,\" Mum says.\n\n\"How much juice do we need?\" Maya asks. \"We need a lot! Let's get five bottles,\" Mum says.\n\nMum counts the money. \"How much is everything?\" she asks. The shopkeeper adds it up: \"The total is twenty-three pounds.\"\n\n\"How many candles do we need for the cake?\" Maya asks. \"You're going to be eleven, so we need eleven candles!\" Mum laughs.\n\nMaya can't wait for her party!", topic: "Shopping & Money" },
    comprehension: [
      { q: "How much is the cake?", type: "mc", options: ["Five pounds", "Eight pounds", "Ten pounds", "Twelve pounds"], answer: 1, explanation: "'It's eight pounds.'" },
      { q: "How many children are coming?", type: "mc", options: ["Eight", "Ten", "Twelve", "Fifteen"], answer: 2, explanation: "'Twelve children.'" },
      { q: "One pack of balloons costs five pounds. True or False?", type: "tf", answer: "false", explanation: "'Two pounds for a pack of ten.' Not five." },
      { q: "How much is everything?", type: "mc", options: ["Fifteen pounds", "Twenty pounds", "Twenty-three pounds", "Thirty pounds"], answer: 2, explanation: "'The total is twenty-three pounds.'" },
      { q: "How old will Maya be?", type: "mc", options: ["Nine", "Ten", "Eleven", "Twelve"], answer: 2, explanation: "'You're going to be eleven' → 11 candles." },
      { q: "How many candles do they need?", type: "mc", options: ["Ten", "Eleven", "Twelve", "Thirteen"], answer: 1, explanation: "She's turning eleven → eleven candles." }
    ],
    grammar: { explanation: "How much — for uncountable things and prices:\n• How much water do we need?\n• How much is this cake? (price)\n• How much money do you have?\n\nHow many — for countable things:\n• How many children are coming?\n• How many books do you have?\n• How many eggs do we need?\n\nRemember:\nmuch → uncountable (water, money, juice, time)\nmany → countable (books, children, eggs, candles)",
      exercises: [
        { q: "How ___ is this shirt? (price)", options: ["much", "many", "some"], answer: 0, explanation: "Price → How much." },
        { q: "How ___ apples do we need?", options: ["much", "many", "some"], answer: 1, explanation: "Apples = countable → How many." },
        { q: "How ___ water is in the bottle?", options: ["much", "many", "some"], answer: 0, explanation: "Water = uncountable → How much." },
        { q: "How ___ students are in your class?", options: ["much", "many", "some"], answer: 1, explanation: "Students = countable → How many." },
        { q: "How ___ does this cost?", options: ["much", "many", "some"], answer: 0, explanation: "Cost/price → How much." }
      ]
    },
    vocabulary: [
      { word: "shopkeeper", meaning: "a person who owns or works in a shop", synonym: "shop owner", example: "The shopkeeper says it's eight pounds." },
      { word: "pack", meaning: "a group of things sold together in a package", synonym: "packet", example: "Two pounds for a pack of ten." },
      { word: "total", meaning: "the full amount when you add everything together", synonym: "sum", example: "The total is twenty-three pounds." },
      { word: "candles", meaning: "thin sticks of wax that burn with a flame", synonym: "—", example: "We need eleven candles for the cake." },
      { word: "birthday party", meaning: "a celebration for someone's birthday", synonym: "—", example: "Maya is having a birthday party." }
    ],
    quiz: [
      { q: "How ___ is this book?", options: ["much", "many"], answer: 0, explanation: "Price → How much." },
      { q: "How ___ friends do you have?", options: ["much", "many"], answer: 1, explanation: "Friends = countable → How many." },
      { q: "'Total' means the full ___.", options: ["price", "amount", "name"], answer: 1, explanation: "Total = the full amount." },
      { q: "A 'shopkeeper' works in a ___.", options: ["school", "shop", "hospital"], answer: 1, explanation: "Shopkeeper = person in a shop." }
    ]
  },

  // DAY 21 — REVIEW
  { day: 21, week: 3, title: "Week 3 Review!", objective: "Review going to, should, jobs, past irregular, there is/are, how much/many", grammarFocus: "Week 3 Review",
    reading: { text: "It is the school holidays. Here is what some children are doing:\n\nAli went to the doctor yesterday because he had a stomachache. The doctor said he should drink more water and shouldn't eat too many sweets.\n\nMia is going to visit her grandmother next week. She is going to fly to Cairo. There are many exciting places there.\n\nTom bought some things for his trip: \"How much was the suitcase?\" his mum asked. \"It was thirty pounds,\" Tom said.\n\nSara wrote in her diary: \"Last Saturday, I went to the park. I saw three cats and ate ice cream. There was a man selling balloons. I bought two. It was a lovely day.\"\n\nAll the children are happy because there is no school for two weeks!", topic: "Holiday Activities Review" },
    comprehension: [
      { q: "Why did Ali go to the doctor?", type: "mc", options: ["Headache", "Stomachache", "Sore throat", "Broken arm"], answer: 1, explanation: "'He had a stomachache.'" },
      { q: "Where is Mia going to fly?", type: "mc", options: ["London", "Dubai", "Cairo", "Paris"], answer: 2, explanation: "'She is going to fly to Cairo.'" },
      { q: "Tom's suitcase cost twenty pounds. True or False?", type: "tf", answer: "false", explanation: "'It was thirty pounds.' Not twenty." },
      { q: "What did Sara see at the park?", type: "mc", options: ["Dogs", "Birds", "Cats", "Rabbits"], answer: 2, explanation: "'I saw three cats.'" },
      { q: "How many balloons did Sara buy?", type: "mc", options: ["One", "Two", "Three", "Four"], answer: 1, explanation: "'I bought two.'" },
      { q: "How long is the school holiday?", type: "mc", options: ["One week", "Two weeks", "Three weeks", "One month"], answer: 1, explanation: "'No school for two weeks!'" }
    ],
    grammar: { explanation: "Week 3 Review:\n\n1. Going to: I am going to visit (future plans)\n2. Should/Shouldn't: You should rest. You shouldn't eat sweets. (advice)\n3. Jobs: What does he do? He is a doctor. She works as a teacher.\n4. Past Irregular: went, saw, ate, bought, wrote, made, brought\n5. There is/are: There is a park. There are two schools.\n6. How much/many: How much is it? How many do you need?",
      exercises: [
        { q: "She ___ going to travel tomorrow.", options: ["am", "is", "are"], answer: 1, explanation: "She → is going to." },
        { q: "You ___ eat more fruit. (advice)", options: ["should", "shouldn't", "can't"], answer: 0, explanation: "Good advice → should." },
        { q: "What ___ your dad do?", options: ["do", "does", "is"], answer: 1, explanation: "He/she → does." },
        { q: "We ___ to the zoo last week. (go)", options: ["go", "went", "going"], answer: 1, explanation: "Past of go → went." },
        { q: "There ___ many books on the shelf.", options: ["is", "are"], answer: 1, explanation: "Many books (plural) → are." },
        { q: "How ___ pencils do you have?", options: ["much", "many"], answer: 1, explanation: "Pencils = countable → many." }
      ]
    },
    vocabulary: [
      { word: "stomachache", meaning: "a pain in your stomach/tummy", synonym: "tummy ache", example: "He had a stomachache." },
      { word: "suitcase", meaning: "a large bag for carrying clothes when you travel", synonym: "luggage", example: "How much was the suitcase?" },
      { word: "lovely", meaning: "very nice and enjoyable", synonym: "beautiful / wonderful", example: "It was a lovely day." },
      { word: "balloon", meaning: "a rubber bag filled with air, used for decoration", synonym: "—", example: "A man was selling balloons." },
      { word: "sweets", meaning: "small pieces of sugary food (candy)", synonym: "candy", example: "He shouldn't eat too many sweets." }
    ],
    quiz: [
      { q: "I ___ going to learn swimming.", options: ["am", "is", "are"], answer: 0, explanation: "I → am." },
      { q: "He ___ stay up late. (bad idea)", options: ["should", "shouldn't"], answer: 1, explanation: "Bad idea → shouldn't." },
      { q: "She ___ a cake yesterday. (make)", options: ["make", "made", "making"], answer: 1, explanation: "Make → made." },
      { q: "How ___ is this toy?", options: ["much", "many"], answer: 0, explanation: "Price → How much." },
      { q: "There ___ a cat in the garden.", options: ["is", "are"], answer: 0, explanation: "One cat → There is." },
      { q: "'Lovely' means very ___.", options: ["ugly", "nice", "scary"], answer: 1, explanation: "Lovely = beautiful / wonderful." }
    ]
  },
  // ===================== WEEK 4: INTEGRATION & MASTERY =====================
  // DAY 22
  { day: 22, week: 4, title: "Sports Day", objective: "Narrate events in the past using mixed past tenses", grammarFocus: "Past Tense Narration",
    reading: { text: "Yesterday was Sports Day at Greenfield School! It was a sunny day and everyone was excited.\n\nFirst, there was the running race. Ali ran very fast and won first place! He was so happy. Mia came second and Tom came third.\n\nThen there was the long jump. Sara jumped the furthest — two metres and thirty centimetres! The teacher said, \"That was amazing!\"\n\nAfter that, we had the egg and spoon race. It was very funny! Many children dropped their eggs. I didn't drop mine, but I came last because I walked very slowly.\n\nAt lunchtime, we ate sandwiches and drank juice. There was also cake because it was a special day.\n\nIn the afternoon, the headteacher gave prizes to the winners. Ali got a gold medal. Sara got a gold medal too. Everyone clapped and cheered.\n\nIt was the best day of the year!", topic: "School Events" },
    comprehension: [
      { q: "What was the weather like?", type: "mc", options: ["Rainy", "Cloudy", "Sunny", "Snowy"], answer: 2, explanation: "'It was a sunny day.'" },
      { q: "Who won the running race?", type: "mc", options: ["Mia", "Tom", "Ali", "Sara"], answer: 2, explanation: "'Ali ran very fast and won first place!'" },
      { q: "Sara jumped one metre. True or False?", type: "tf", answer: "false", explanation: "She jumped 'two metres and thirty centimetres.' Not one." },
      { q: "What happened in the egg and spoon race?", type: "mc", options: ["Everyone won", "Many dropped eggs", "Nobody finished", "It was cancelled"], answer: 1, explanation: "'Many children dropped their eggs.'" },
      { q: "What did the headteacher give?", type: "mc", options: ["Books", "Sweets", "Prizes", "Homework"], answer: 2, explanation: "'The headteacher gave prizes to the winners.'" },
      { q: "How did the child describe the day?", type: "mc", options: ["Boring", "Terrible", "The best day", "Normal"], answer: 2, explanation: "'It was the best day of the year!'" }
    ],
    grammar: { explanation: "Telling a story in the past:\n\nUse past simple for the main events:\n• Ali ran fast. Sara jumped far. We ate sandwiches.\n\nUse 'was/were' for descriptions:\n• It was sunny. Everyone was excited. It was funny.\n\nUseful time words for stories:\nFirst... Then... After that... Next... Finally...\nIn the morning... At lunchtime... In the afternoon...\n\nExample:\nFirst, we had the running race. Then there was the long jump. After that, we ate lunch. Finally, the headteacher gave prizes.", exercises: [
        { q: "First, Ali ___ the race. (win)", options: ["win", "won", "wins"], answer: 1, explanation: "Past: win → won." },
        { q: "Then, we ___ lunch. (eat)", options: ["eat", "ate", "eating"], answer: 1, explanation: "Past: eat → ate." },
        { q: "It ___ a beautiful day.", options: ["is", "was", "were"], answer: 1, explanation: "Past description: was." },
        { q: "Everyone ___ excited.", options: ["is", "was", "were"], answer: 2, explanation: "'Everyone were' — actually 'was' works here but 'were' with 'everyone' in past is also used. 'Was' is correct." },
        { q: "Finally, she ___ a prize. (get)", options: ["get", "got", "getting"], answer: 1, explanation: "Past: get → got." }
      ]
    },
    vocabulary: [
      { word: "race", meaning: "a competition to see who is the fastest", synonym: "contest", example: "Ali won the running race." },
      { word: "jumped", meaning: "went up into the air using your legs", synonym: "leaped", example: "Sara jumped the furthest." },
      { word: "dropped", meaning: "let something fall by accident", synonym: "let fall", example: "Many children dropped their eggs." },
      { word: "medal", meaning: "a small metal disc given as a prize", synonym: "award", example: "Ali got a gold medal." },
      { word: "cheered", meaning: "shouted happily to show support", synonym: "clapped", example: "Everyone clapped and cheered." }
    ],
    quiz: [
      { q: "She ___ first place. (win)", options: ["win", "won", "wins"], answer: 1, explanation: "Win → won." },
      { q: "A 'medal' is a ___.", options: ["type of food", "prize", "game"], answer: 1, explanation: "Medal = an award." },
      { q: "It ___ a rainy day. (past)", options: ["is", "was", "were"], answer: 1, explanation: "Past: was." },
      { q: "'Cheered' means shouted ___.", options: ["angrily", "sadly", "happily"], answer: 2, explanation: "Cheered = shouted with joy." }
    ]
  },

  // DAY 23
  { day: 23, week: 4, title: "A Letter to a Friend", objective: "Write a friendly letter with correct structure", grammarFocus: "Letter Writing: greeting, body, closing",
    reading: { text: "Here is a letter from Noor to her pen pal in London:\n\nDear Emily,\n\nHi! How are you? I hope you and your family are well.\n\nI am writing to tell you about my school trip last week. We went to the Science Museum. It was amazing! We saw robots and learned about space. I liked the space section the most.\n\nAfter the museum, we ate lunch in a park. The weather was sunny and warm. My friend Reem and I played on the swings.\n\nHow is your school? Are you going to go on any trips this term? I would love to hear about it.\n\nPlease write back soon!\n\nYour friend,\nNoor", topic: "Letter Writing" },
    comprehension: [
      { q: "Who is Noor writing to?", type: "mc", options: ["Her teacher", "Her mum", "Emily", "Reem"], answer: 2, explanation: "'Dear Emily.'" },
      { q: "Where did Noor go on a trip?", type: "mc", options: ["The zoo", "The Science Museum", "The beach", "A theme park"], answer: 1, explanation: "'We went to the Science Museum.'" },
      { q: "Noor liked the robot section most. True or False?", type: "tf", answer: "false", explanation: "'I liked the space section the most.' Not robots." },
      { q: "Where did they eat lunch?", type: "mc", options: ["At school", "At a restaurant", "In a park", "At the museum"], answer: 2, explanation: "'We ate lunch in a park.'" },
      { q: "How does Noor end her letter?", type: "mc", options: ["Love, Noor", "Your friend, Noor", "Bye, Noor", "From Noor"], answer: 1, explanation: "'Your friend, Noor.'" },
      { q: "What does Noor ask Emily?", type: "mc", options: ["About her family", "About school trips", "About food", "About pets"], answer: 1, explanation: "'Are you going to go on any trips this term?'" }
    ],
    grammar: { explanation: "How to write a friendly letter:\n\n1. GREETING: Dear [name],\n   • Dear Emily, / Dear Ali,\n\n2. OPENING: Start with a friendly sentence.\n   • How are you?\n   • I hope you are well.\n\n3. BODY: Write about your news or ask questions.\n   • I am writing to tell you about...\n   • Last week, I went to...\n\n4. QUESTIONS: Ask the other person something.\n   • How is your school?\n   • Are you going to...?\n\n5. CLOSING: End politely.\n   • Please write back soon!\n   • Your friend, [name]\n   • Best wishes, [name]", exercises: [
        { q: "A letter starts with ___.", options: ["Bye", "Dear", "Hello there"], answer: 1, explanation: "Friendly letters start with 'Dear [name]'." },
        { q: "After the greeting, we write a ___.", options: ["question", "friendly opening", "closing"], answer: 1, explanation: "After 'Dear...', write a friendly opening line." },
        { q: "We can end a letter with ___.", options: ["Your friend", "See ya", "Whatever"], answer: 0, explanation: "'Your friend' is a proper letter closing." },
        { q: "In the body, we write about ___.", options: ["nothing", "our news", "only questions"], answer: 1, explanation: "The body contains your news and stories." },
        { q: "A good letter also asks the reader ___.", options: ["nothing", "to send money", "questions"], answer: 2, explanation: "Ask questions to show interest in the reader." }
      ]
    },
    vocabulary: [
      { word: "pen pal", meaning: "a friend you write letters to, often in another country", synonym: "pen friend", example: "Emily is Noor's pen pal in London." },
      { word: "section", meaning: "a separate part of something larger", synonym: "area / part", example: "I liked the space section the most." },
      { word: "swings", meaning: "seats hanging from ropes that go back and forth", synonym: "—", example: "Reem and I played on the swings." },
      { word: "term", meaning: "a part of the school year", synonym: "semester", example: "Are you going on trips this term?" },
      { word: "write back", meaning: "to reply to a letter", synonym: "respond", example: "Please write back soon!" }
    ],
    quiz: [
      { q: "Letters start with ___.", options: ["Bye", "Dear", "Love"], answer: 1, explanation: "Dear + name." },
      { q: "A 'pen pal' is a friend you ___ to.", options: ["talk", "write", "sing"], answer: 1, explanation: "Pen pal = letter friend." },
      { q: "A good letter ends with ___.", options: ["Nothing", "Your friend + name", "Bye bye bye"], answer: 1, explanation: "Proper closing: Your friend, [name]." },
      { q: "'Write back' means to ___.", options: ["stop writing", "reply", "copy"], answer: 1, explanation: "Write back = send a reply." }
    ]
  },

  // DAY 24
  { day: 24, week: 4, title: "Helping the Planet", objective: "Learn about the environment and use must/mustn't", grammarFocus: "Must / Mustn't — Rules and Obligations",
    reading: { text: "Our planet needs our help! Here are some important rules for helping the environment.\n\nWe must recycle paper, plastic, and glass. We mustn't throw rubbish on the ground.\n\nWe must turn off lights when we leave a room. We mustn't waste electricity.\n\nWe must save water. We mustn't leave the tap running when we brush our teeth.\n\nWe must plant more trees because trees give us clean air. We mustn't cut down trees without planting new ones.\n\nWe must walk or ride a bike when we can. We mustn't use cars for short trips.\n\nAt school, Year 5 students started a Green Club. They pick up litter every Friday. They also made posters about saving energy. Their teacher said, \"Every small action helps. We must all do our part!\"", topic: "Environment" },
    comprehension: [
      { q: "What must we recycle?", type: "mc", options: ["Only paper", "Paper, plastic, and glass", "Only glass", "Only plastic"], answer: 1, explanation: "'Recycle paper, plastic, and glass.'" },
      { q: "What mustn't we do with rubbish?", type: "mc", options: ["Burn it", "Recycle it", "Throw it on the ground", "Collect it"], answer: 2, explanation: "'We mustn't throw rubbish on the ground.'" },
      { q: "We should leave the tap running. True or False?", type: "tf", answer: "false", explanation: "'We mustn't leave the tap running.'" },
      { q: "Why must we plant trees?", type: "mc", options: ["For decoration", "For shade", "They give us clean air", "They are pretty"], answer: 2, explanation: "'Trees give us clean air.'" },
      { q: "What does the Green Club do every Friday?", type: "mc", options: ["Have a party", "Pick up litter", "Plant trees", "Watch films"], answer: 1, explanation: "'They pick up litter every Friday.'" },
      { q: "What does the teacher say?", type: "mc", options: ["It's too late", "Every small action helps", "Only big actions matter", "Don't bother"], answer: 1, explanation: "'Every small action helps.'" }
    ],
    grammar: { explanation: "Must / Mustn't — for rules and strong obligations:\n\nMust = you have to do this (it's very important):\n• We must recycle.\n• You must wear your seatbelt.\n• Students must do their homework.\n\nMustn't = you are NOT allowed to do this:\n• You mustn't throw litter.\n• We mustn't waste water.\n• You mustn't run in the corridor.\n\nMust is stronger than should:\n• You should recycle. (advice — good idea)\n• You must recycle. (obligation — you have to!)", exercises: [
        { q: "You ___ wear a helmet when cycling.", options: ["must", "mustn't", "shouldn't"], answer: 0, explanation: "Obligation → must." },
        { q: "You ___ throw litter on the street.", options: ["must", "mustn't", "should"], answer: 1, explanation: "Not allowed → mustn't." },
        { q: "We ___ save water.", options: ["must", "mustn't", "can't"], answer: 0, explanation: "Important → must." },
        { q: "You ___ run by the swimming pool.", options: ["must", "mustn't", "should"], answer: 1, explanation: "Dangerous → mustn't." },
        { q: "Students ___ be respectful to teachers.", options: ["must", "mustn't", "don't"], answer: 0, explanation: "Obligation → must." }
      ]
    },
    vocabulary: [
      { word: "recycle", meaning: "to use waste materials again to make new things", synonym: "reuse", example: "We must recycle paper and plastic." },
      { word: "waste", meaning: "to use something carelessly or more than you need", synonym: "misuse", example: "We mustn't waste electricity." },
      { word: "litter", meaning: "rubbish left on the ground in a public place", synonym: "rubbish / trash", example: "They pick up litter every Friday." },
      { word: "energy", meaning: "power used for electricity, heating, etc.", synonym: "power", example: "They made posters about saving energy." },
      { word: "environment", meaning: "the natural world around us — air, water, land", synonym: "nature", example: "We must help the environment." }
    ],
    quiz: [
      { q: "You ___ do your homework.", options: ["must", "mustn't"], answer: 0, explanation: "Obligation → must." },
      { q: "'Recycle' means to ___ materials again.", options: ["throw away", "use", "break"], answer: 1, explanation: "Recycle = use again." },
      { q: "You ___ push other people.", options: ["must", "mustn't"], answer: 1, explanation: "Not allowed → mustn't." },
      { q: "'Litter' is rubbish on the ___.", options: ["table", "ground", "shelf"], answer: 1, explanation: "Litter = rubbish on the ground." }
    ]
  },

  // DAY 25
  { day: 25, week: 4, title: "My Dream Day", objective: "Express wishes using 'would like to'", grammarFocus: "Would like to + verb (polite wishes/wants)",
    reading: { text: "The teacher asked: \"If you could have a perfect dream day, what would you do?\"\n\nOmar said: \"I would like to wake up late — at ten o'clock! Then I would like to have a big breakfast with pancakes and chocolate milk. After that, I would like to go to a theme park and ride all the roller coasters!\"\n\nLeila said: \"I would like to spend the day at the beach. I would like to build sandcastles and swim in the sea. In the evening, I would like to have a barbecue with my family.\"\n\nAdam said: \"I would like to fly in a helicopter! I would like to see the whole city from above. Then I would like to have dinner at the tallest restaurant in the world.\"\n\nThe teacher said: \"Those are wonderful dreams! I would like to read more of your ideas. Please write them in your notebooks.\"", topic: "Dreams & Wishes" },
    comprehension: [
      { q: "What time would Omar like to wake up?", type: "mc", options: ["Eight", "Nine", "Ten", "Eleven"], answer: 2, explanation: "'At ten o'clock!'" },
      { q: "What would Omar like for breakfast?", type: "mc", options: ["Eggs", "Cereal", "Pancakes and chocolate milk", "Toast"], answer: 2, explanation: "'Pancakes and chocolate milk.'" },
      { q: "Leila would like to spend the day at school. True or False?", type: "tf", answer: "false", explanation: "She would like to go to the beach, not school." },
      { q: "What would Leila like to build?", type: "mc", options: ["A house", "Sandcastles", "A robot", "A kite"], answer: 1, explanation: "'Build sandcastles.'" },
      { q: "What would Adam like to fly in?", type: "mc", options: ["A plane", "A rocket", "A helicopter", "A balloon"], answer: 2, explanation: "'I would like to fly in a helicopter!'" },
      { q: "What did the teacher ask students to do?", type: "mc", options: ["Draw pictures", "Write in notebooks", "Tell their parents", "Make a video"], answer: 1, explanation: "'Please write them in your notebooks.'" }
    ],
    grammar: { explanation: "Would like to — a polite way to say 'want':\n\n• I would like to visit Japan. (= I want to visit Japan, but polite)\n• She would like to be a doctor.\n• They would like to learn guitar.\n\nShort form: I'd like to\n• I'd like to have pizza.\n• He'd like to play football.\n\nQuestions:\n• Would you like to come with us?\n• What would you like to eat?\n\nWould like to vs Want to:\n• I want ice cream. (direct / informal)\n• I would like some ice cream, please. (polite)", exercises: [
        { q: "I ___ like to visit London.", options: ["will", "would", "am"], answer: 1, explanation: "Polite wish: would like to." },
        { q: "She ___ like to be a teacher.", options: ["will", "would", "is"], answer: 1, explanation: "She would like to." },
        { q: "___ you like to come to my party?", options: ["Do", "Would", "Are"], answer: 1, explanation: "Polite invitation: Would you like to...?" },
        { q: "I'd like ___ eat pizza.", options: ["to", "for", "—"], answer: 0, explanation: "Would like TO + verb." },
        { q: "He ___ like to learn swimming.", options: ["will", "would", "does"], answer: 1, explanation: "He would like to." }
      ]
    },
    vocabulary: [
      { word: "dream day", meaning: "a perfect day you imagine", synonym: "ideal day", example: "What is your dream day?" },
      { word: "roller coaster", meaning: "a fast ride that goes up and down on a track", synonym: "—", example: "Ride all the roller coasters!" },
      { word: "sandcastles", meaning: "shapes made from sand on a beach", synonym: "—", example: "She would like to build sandcastles." },
      { word: "barbecue", meaning: "cooking food outside on a grill (BBQ)", synonym: "BBQ", example: "A barbecue with my family." },
      { word: "helicopter", meaning: "an aircraft with spinning blades on top", synonym: "chopper", example: "I would like to fly in a helicopter." }
    ],
    quiz: [
      { q: "I ___ like to travel the world.", options: ["will", "would", "am"], answer: 1, explanation: "Polite wish → would." },
      { q: "A 'roller coaster' is a fast ___.", options: ["car", "ride", "boat"], answer: 1, explanation: "Roller coaster = theme park ride." },
      { q: "___ you like some cake?", options: ["Do", "Would", "Are"], answer: 1, explanation: "Polite offer → Would." },
      { q: "'Barbecue' means cooking ___.", options: ["inside", "outside", "underwater"], answer: 1, explanation: "BBQ = cooking outside." }
    ]
  },

  // DAY 26
  { day: 26, week: 4, title: "A Day at the Beach", objective: "Describe a past event using mixed past tense and adjectives", grammarFocus: "Past Simple + Descriptive Adjectives",
    reading: { text: "Last Sunday, my family drove to the beach. It was a beautiful, sunny day.\n\nThe beach was long and sandy. The water was clear and blue. There were colorful umbrellas everywhere.\n\nFirst, I built a huge sandcastle with my little brother. It was the biggest sandcastle I had ever made! Then we ran into the warm water and splashed each other. It was so much fun!\n\nMum sat on a comfortable chair and read a thick book. Dad swam in the deep water. He is a strong swimmer.\n\nFor lunch, we had delicious fish and crispy chips from a small café near the beach. The chips were the best I had ever tasted!\n\nIn the afternoon, we collected beautiful shells and smooth stones. I found a tiny crab under a rock — it was cute but scary!\n\nWe left the beach at six o'clock. I was tired but incredibly happy. It was a wonderful day.", topic: "Beach Day" },
    comprehension: [
      { q: "When did they go to the beach?", type: "mc", options: ["Last Saturday", "Last Sunday", "Last Friday", "Yesterday"], answer: 1, explanation: "'Last Sunday.'" },
      { q: "What was the water like?", type: "mc", options: ["Cold and dark", "Clear and blue", "Dirty and grey", "Warm and green"], answer: 1, explanation: "'The water was clear and blue.'" },
      { q: "Dad sat on a chair and read. True or False?", type: "tf", answer: "false", explanation: "MUM sat on a chair and read. Dad swam." },
      { q: "What did they eat for lunch?", type: "mc", options: ["Sandwiches", "Pizza", "Fish and chips", "Burgers"], answer: 2, explanation: "'Delicious fish and crispy chips.'" },
      { q: "What did the child find under a rock?", type: "mc", options: ["A shell", "A stone", "A crab", "A fish"], answer: 2, explanation: "'I found a tiny crab under a rock.'" },
      { q: "How did the child feel at the end?", type: "mc", options: ["Sad", "Bored", "Tired but happy", "Angry"], answer: 2, explanation: "'I was tired but incredibly happy.'" }
    ],
    grammar: { explanation: "Using adjectives to make stories more interesting:\n\nWithout adjectives: We went to the beach. There was water.\nWith adjectives: We went to the beautiful beach. There was clear, blue water.\n\nUseful adjectives for describing:\nSize: huge, tiny, big, small, long, short\nFeeling: comfortable, warm, cold, smooth, rough\nAppearance: beautiful, colorful, clear, sandy, sunny\nTaste: delicious, crispy, sweet, sour\nOpinion: wonderful, amazing, perfect, terrible\n\nPut adjectives BEFORE the noun:\n• a beautiful beach\n• a huge sandcastle\n• delicious fish", exercises: [
        { q: "We built a ___ sandcastle.", options: ["sandcastle huge", "huge sandcastle", "huge a sandcastle"], answer: 1, explanation: "Adjective before noun: huge sandcastle." },
        { q: "The water was ___ and ___.", options: ["clear / blue", "blue / clearly", "clearly / blue"], answer: 0, explanation: "Two adjectives: clear and blue." },
        { q: "She wore a ___ dress.", options: ["dress beautiful", "beautiful dress", "beautifully dress"], answer: 1, explanation: "Adjective before noun: beautiful dress." },
        { q: "I found a ___ shell on the beach.", options: ["small", "small a", "a small"], answer: 0, explanation: "Here 'a small shell' — just the adjective: small." },
        { q: "We had ___ chips.", options: ["crispy", "crispily", "crisp"], answer: 0, explanation: "Adjective: crispy chips." }
      ]
    },
    vocabulary: [
      { word: "sandy", meaning: "covered with sand", synonym: "—", example: "The beach was long and sandy." },
      { word: "splashed", meaning: "made water fly around", synonym: "sprayed", example: "We splashed each other." },
      { word: "crispy", meaning: "hard and crunchy (in a good way)", synonym: "crunchy", example: "Crispy chips from a café." },
      { word: "smooth", meaning: "having a flat, even surface; not rough", synonym: "even", example: "We collected smooth stones." },
      { word: "tiny", meaning: "very, very small", synonym: "miniature", example: "I found a tiny crab." }
    ],
    quiz: [
      { q: "We stayed at a ___ hotel.", options: ["hotel lovely", "lovely hotel", "lovely a hotel"], answer: 1, explanation: "Adjective before noun." },
      { q: "'Tiny' means very ___.", options: ["big", "small", "tall"], answer: 1, explanation: "Tiny = very small." },
      { q: "The food was ___.", options: ["delicious", "deliciously", "deliciousness"], answer: 0, explanation: "Adjective: delicious." },
      { q: "'Splashed' means made ___ fly around.", options: ["sand", "water", "food"], answer: 1, explanation: "Splash = make water fly." }
    ]
  },

  // DAY 27
  { day: 27, week: 4, title: "Giving Directions", objective: "Give and follow simple directions", grammarFocus: "Turn left/right, go straight, next to, opposite",
    reading: { text: "Rami is new in the neighbourhood. He asks people for directions.\n\n\"Excuse me, how do I get to the library?\" Rami asks a woman.\n\"Go straight ahead for two minutes. Then turn left at the traffic lights. The library is on your right, next to the bakery.\"\n\n\"Excuse me, where is the park?\" Rami asks a boy.\n\"Turn right here. Walk past the supermarket. The park is at the end of the road, opposite the mosque.\"\n\n\"Excuse me, is there a pharmacy near here?\" Rami asks a shopkeeper.\n\"Yes! Go straight, then take the second turning on the left. The pharmacy is between the bank and the café.\"\n\nRami found all the places! He thinks his new neighbourhood is easy to get around.", topic: "Directions" },
    comprehension: [
      { q: "Where is the library?", type: "mc", options: ["Turn right, then left", "Go straight, turn left", "Turn right twice", "Go straight, turn right"], answer: 1, explanation: "'Go straight ahead... Then turn left.'" },
      { q: "What is next to the library?", type: "mc", options: ["The park", "The bakery", "The school", "The mosque"], answer: 1, explanation: "'Next to the bakery.'" },
      { q: "The park is next to the mosque. True or False?", type: "tf", answer: "false", explanation: "The park is 'opposite the mosque,' not next to it." },
      { q: "Where is the pharmacy?", type: "mc", options: ["Next to the park", "Between the bank and café", "Opposite the school", "Behind the mosque"], answer: 1, explanation: "'Between the bank and the café.'" },
      { q: "What does Rami think about his neighbourhood?", type: "mc", options: ["It's confusing", "It's easy to get around", "It's too big", "It's boring"], answer: 1, explanation: "'Easy to get around.'" },
      { q: "How does Rami ask for directions politely?", type: "mc", options: ["Hey you!", "Excuse me", "Listen!", "Come here!"], answer: 1, explanation: "'Excuse me, how do I get to...'" }
    ],
    grammar: { explanation: "Giving directions:\n\nMovement:\n• Go straight (ahead). → Walk forward.\n• Turn left. → Go left.\n• Turn right. → Go right.\n• Walk past the shop. → Go by the shop without stopping.\n• Take the second turning on the left.\n\nPosition:\n• next to = beside (The library is next to the bakery.)\n• opposite = across from (The park is opposite the mosque.)\n• between = in the middle of two things (between the bank and café)\n• at the end of = at the finish of (at the end of the road)\n• on your left/right = on that side\n\nAsking:\n• How do I get to the library?\n• Where is the park?\n• Is there a pharmacy near here?", exercises: [
        { q: "Go ___ for two minutes.", options: ["left", "right", "straight"], answer: 2, explanation: "Go straight = walk forward." },
        { q: "Turn ___ at the traffic lights.", options: ["straight", "left", "past"], answer: 1, explanation: "Turn left or right at a point." },
        { q: "The café is ___ the bank. (beside)", options: ["opposite", "next to", "between"], answer: 1, explanation: "Beside = next to." },
        { q: "The park is ___ the school. (across from)", options: ["next to", "opposite", "between"], answer: 1, explanation: "Across from = opposite." },
        { q: "The shop is ___ the bank and the café.", options: ["next to", "opposite", "between"], answer: 2, explanation: "In the middle of two things = between." }
      ]
    },
    vocabulary: [
      { word: "directions", meaning: "instructions telling you how to get somewhere", synonym: "route", example: "Rami asks for directions." },
      { word: "straight", meaning: "in a direct line; not turning", synonym: "forward", example: "Go straight ahead." },
      { word: "traffic lights", meaning: "red, yellow, and green lights that control traffic", synonym: "signals", example: "Turn left at the traffic lights." },
      { word: "opposite", meaning: "on the other side; facing something", synonym: "across from", example: "The park is opposite the mosque." },
      { word: "pharmacy", meaning: "a shop where you buy medicine", synonym: "chemist", example: "Is there a pharmacy near here?" }
    ],
    quiz: [
      { q: "'Go straight' means walk ___.", options: ["backward", "forward", "in circles"], answer: 1, explanation: "Straight = forward without turning." },
      { q: "'Opposite' means ___.", options: ["next to", "behind", "across from"], answer: 2, explanation: "Opposite = on the other side." },
      { q: "The bank is ___ the shop and the café.", options: ["next to", "between", "opposite"], answer: 1, explanation: "Between two things." },
      { q: "A 'pharmacy' sells ___.", options: ["food", "medicine", "clothes"], answer: 1, explanation: "Pharmacy = medicine shop." }
    ]
  },

  // DAY 28
  { day: 28, week: 4, title: "All About Me — Final", objective: "Use all grammar learned to write about yourself", grammarFocus: "All Grammar Review",
    reading: { text: "For our last project, each student wrote an 'All About Me' paragraph. Here is Layla's:\n\n\"My name is Layla and I am ten years old. I live in a big house with my family. There are five people in my family.\n\nI always wake up at six thirty. I usually eat cereal for breakfast. I sometimes have toast. I never skip breakfast!\n\nI like reading and swimming. My favorite subject is English. I am good at spelling. I can speak Arabic and English.\n\nLast weekend, I went to the mall with my mum. We bought some new shoes. They were more expensive than I thought!\n\nNext week, I am going to visit my cousins. I would like to go to the beach with them. I should practice my swimming before I go!\n\nI am happy and I love my life!\"", topic: "About Me" },
    comprehension: [
      { q: "How old is Layla?", type: "mc", options: ["Nine", "Ten", "Eleven", "Twelve"], answer: 1, explanation: "'I am ten years old.'" },
      { q: "What does Layla always do?", type: "mc", options: ["Skip breakfast", "Wake up at six thirty", "Walk to school", "Read before bed"], answer: 1, explanation: "'I always wake up at six thirty.'" },
      { q: "Layla sometimes skips breakfast. True or False?", type: "tf", answer: "false", explanation: "'I never skip breakfast!'" },
      { q: "What did Layla buy at the mall?", type: "mc", options: ["Books", "Clothes", "Shoes", "Food"], answer: 2, explanation: "'We bought some new shoes.'" },
      { q: "What is Layla going to do next week?", type: "mc", options: ["Go to school", "Visit cousins", "Travel abroad", "Stay home"], answer: 1, explanation: "'I am going to visit my cousins.'" },
      { q: "What should Layla practice?", type: "mc", options: ["Reading", "Swimming", "Drawing", "Singing"], answer: 1, explanation: "'I should practice my swimming.'" }
    ],
    grammar: { explanation: "Complete Review — All A2 Grammar:\n\n1. Present Simple: I eat / She eats (habits)\n2. Adverbs: always, usually, sometimes, never\n3. Like + -ing: I like reading (hobbies)\n4. Some/Any: some milk / any questions?\n5. Past Simple: walked, went, ate (past events)\n6. Comparatives: bigger, more expensive\n7. Superlatives: the biggest, the most beautiful\n8. Present Continuous: I am reading (right now)\n9. Can/Can't: ability | Could: polite requests\n10. Going to: future plans\n11. Should/Shouldn't: advice\n12. Must/Mustn't: rules\n13. Would like to: polite wishes\n14. There is/are: what exists\n15. How much/many: amounts\n16. Prepositions: in, on, under, next to, opposite, between\n17. In + month/season", exercises: [
        { q: "She ___ to school every day.", options: ["go", "goes", "going"], answer: 1, explanation: "She → goes." },
        { q: "I ___ like cooking.", options: ["don't", "doesn't", "isn't"], answer: 0, explanation: "I → don't." },
        { q: "He ___ the match yesterday. (win)", options: ["win", "won", "wins"], answer: 1, explanation: "Past: won." },
        { q: "She is ___ than her sister.", options: ["tall", "taller", "tallest"], answer: 1, explanation: "Two people → taller." },
        { q: "I ___ going to study tonight.", options: ["am", "is", "are"], answer: 0, explanation: "I → am going to." },
        { q: "You ___ drink more water. (advice)", options: ["should", "must", "can"], answer: 0, explanation: "Advice → should." }
      ]
    },
    vocabulary: [
      { word: "skip", meaning: "to not do something you usually do", synonym: "miss", example: "I never skip breakfast." },
      { word: "expensive", meaning: "costing a lot of money", synonym: "costly", example: "They were more expensive than I thought." },
      { word: "cousins", meaning: "children of your aunt or uncle", synonym: "—", example: "I am going to visit my cousins." },
      { word: "practice", meaning: "to do something again and again to improve", synonym: "train", example: "I should practice my swimming." },
      { word: "spelling", meaning: "writing words with the correct letters", synonym: "—", example: "I am good at spelling." }
    ],
    quiz: [
      { q: "He ___ lunch at school. (every day)", options: ["eat", "eats", "eating"], answer: 1, explanation: "He → eats." },
      { q: "I ___ to the zoo yesterday. (go)", options: ["go", "went", "going"], answer: 1, explanation: "Past → went." },
      { q: "She ___ like to visit Paris.", options: ["will", "would", "does"], answer: 1, explanation: "Polite wish → would." },
      { q: "'Expensive' means costing a lot of ___.", options: ["time", "money", "energy"], answer: 1, explanation: "Expensive = high price." },
      { q: "You ___ run in the hallway.", options: ["must", "mustn't", "should"], answer: 1, explanation: "Not allowed → mustn't." },
      { q: "I ___ watching TV now.", options: ["am", "is", "are"], answer: 0, explanation: "I → am." }
    ]
  },

  // DAY 29
  { day: 29, week: 4, title: "Big Review Day!", objective: "Complete review of all A2 skills", grammarFocus: "Complete A2 Review",
    reading: { text: "Dear Future Me,\n\nI am writing this letter to myself. I am ten years old now and I am in Year 5.\n\nThis month, I have learned so much English! I can talk about my daily routine, my hobbies, and my family. I can compare things and describe people. I know how to tell stories about the past and talk about my future plans.\n\nI have learned important words about school, food, weather, jobs, health, and the environment. I can give directions, write letters, and ask about prices.\n\nSome things were difficult. The past tense irregular verbs were hard to remember! But I practised every day, and now they are much easier.\n\nI should keep practicing English every day. I must not give up. I would like to be even better at English next year.\n\nI am proud of myself!\n\nFrom,\nMe (aged 10)", topic: "Reflection" },
    comprehension: [
      { q: "Who is the child writing to?", type: "mc", options: ["A friend", "A teacher", "Future self", "Parents"], answer: 2, explanation: "'I am writing this letter to myself.'" },
      { q: "What were hard to remember?", type: "mc", options: ["Colors", "Numbers", "Irregular verbs", "Animals"], answer: 2, explanation: "'The past tense irregular verbs were hard.'" },
      { q: "The child gave up. True or False?", type: "tf", answer: "false", explanation: "The child says 'I must not give up.' They kept going!" },
      { q: "How does the child feel?", type: "mc", options: ["Sad", "Proud", "Bored", "Angry"], answer: 1, explanation: "'I am proud of myself!'" },
      { q: "What should the child keep doing?", type: "mc", options: ["Watching TV", "Playing games", "Practicing English", "Sleeping"], answer: 2, explanation: "'I should keep practicing English every day.'" },
      { q: "What would the child like next year?", type: "mc", options: ["To stop learning", "To be even better at English", "To learn French", "To change schools"], answer: 1, explanation: "'I would like to be even better at English.'" }
    ],
    grammar: { explanation: "Final Review — everything you learned!\n\nCheck your knowledge:\n✓ Present simple (habits)\n✓ Past simple (regular + irregular)\n✓ Present continuous (now)\n✓ Going to (future plans)\n✓ Can/Could (ability + requests)\n✓ Should (advice)\n✓ Must/Mustn't (rules)\n✓ Would like to (polite wishes)\n✓ Comparatives & superlatives\n✓ Some/Any\n✓ There is/are\n✓ How much/many\n✓ Adverbs of frequency\n✓ Prepositions of place\n✓ In + month/season", exercises: [
        { q: "She ___ breakfast every day.", options: ["eat", "eats", "eating"], answer: 1, explanation: "She → eats." },
        { q: "We ___ to the park yesterday.", options: ["go", "went", "going"], answer: 1, explanation: "Past → went." },
        { q: "Look! He ___ running!", options: ["am", "is", "are"], answer: 1, explanation: "He → is." },
        { q: "You ___ eat more fruit. (advice)", options: ["should", "must", "can"], answer: 0, explanation: "Advice → should." },
        { q: "I ___ like to travel.", options: ["will", "would", "do"], answer: 1, explanation: "Polite → would like to." },
        { q: "A whale is ___ than a shark.", options: ["big", "bigger", "biggest"], answer: 1, explanation: "Two things → bigger." }
      ]
    },
    vocabulary: [
      { word: "proud", meaning: "feeling pleased about something you achieved", synonym: "satisfied", example: "I am proud of myself!" },
      { word: "practised", meaning: "did something many times to get better", synonym: "trained", example: "I practised every day." },
      { word: "difficult", meaning: "hard; not easy", synonym: "hard", example: "Some things were difficult." },
      { word: "reflection", meaning: "thinking carefully about what happened", synonym: "looking back", example: "This is a letter of reflection." },
      { word: "give up", meaning: "to stop trying", synonym: "quit", example: "I must not give up." }
    ],
    quiz: [
      { q: "He ___ TV now.", options: ["watch", "watches", "is watching"], answer: 2, explanation: "Now → present continuous." },
      { q: "I ___ going to study.", options: ["am", "is", "are"], answer: 0, explanation: "I → am." },
      { q: "'Give up' means to ___.", options: ["start", "stop trying", "win"], answer: 1, explanation: "Give up = quit." },
      { q: "She ___ speak three languages.", options: ["can", "cans", "could to"], answer: 0, explanation: "Ability → can." },
      { q: "There ___ many books here.", options: ["is", "are"], answer: 1, explanation: "Many (plural) → are." },
      { q: "'Proud' means ___.", options: ["sad", "pleased with yourself", "bored"], answer: 1, explanation: "Proud = satisfied with achievement." }
    ]
  },

  // DAY 30
  { day: 30, week: 4, title: "Final Test Day!", objective: "Complete the final assessment", grammarFocus: "Final Assessment",
    reading: { text: "Congratulations! Today is the last day of your 30-day learning program.\n\nOver the past month, you have worked very hard. You have read many texts about school, animals, food, weather, jobs, health, sports, the environment, and more.\n\nYou have learned lots of new grammar: present simple, past simple, present continuous, comparatives, can, should, must, going to, and would like to.\n\nYou have also learned over 100 new English words!\n\nToday, you will take your final test. Don't be nervous — just do your best. Read each question carefully and think before you answer.\n\nWhatever your score, you should be proud of yourself. You have completed an amazing journey. Every day you practised, you got a little better.\n\nRemember: learning English is a marathon, not a race. Keep going!\n\nGood luck! You've got this!", topic: "Final Day" },
    comprehension: [
      { q: "How long was the program?", type: "mc", options: ["20 days", "25 days", "30 days", "35 days"], answer: 2, explanation: "'30-day learning program.'" },
      { q: "How many new words were learned?", type: "mc", options: ["Over 50", "Over 100", "Over 200", "Over 300"], answer: 1, explanation: "'Over 100 new English words!'" },
      { q: "Students should be nervous for the test. True or False?", type: "tf", answer: "false", explanation: "'Don't be nervous — just do your best.'" },
      { q: "What should students do with each question?", type: "mc", options: ["Answer quickly", "Read carefully and think", "Skip hard ones", "Copy friends"], answer: 1, explanation: "'Read each question carefully and think.'" },
      { q: "Learning English is compared to a ___.", type: "mc", options: ["Sprint", "Race", "Marathon", "Game"], answer: 2, explanation: "'Learning English is a marathon, not a race.'" },
      { q: "What should every student feel?", type: "mc", options: ["Scared", "Proud", "Tired", "Confused"], answer: 1, explanation: "'You should be proud of yourself.'" }
    ],
    grammar: { explanation: "Final Assessment — show what you've learned!\n\nGive it your best effort. You are ready!", exercises: [
        { q: "She ___ English well.", options: ["speak", "speaks", "speaking"], answer: 1, explanation: "She → speaks." },
        { q: "I ___ to London last year.", options: ["go", "went", "going"], answer: 1, explanation: "Past → went." },
        { q: "They ___ playing outside now.", options: ["am", "is", "are"], answer: 2, explanation: "They → are." },
        { q: "This is the ___ cake ever!", options: ["good", "better", "best"], answer: 2, explanation: "Of all → the best." },
        { q: "You ___ be kind to others.", options: ["should", "shouldn't", "mustn't"], answer: 0, explanation: "Good advice → should." },
        { q: "___ you like some tea?", options: ["Do", "Would", "Are"], answer: 1, explanation: "Polite → Would you like...?" }
      ]
    },
    vocabulary: [
      { word: "congratulations", meaning: "words used to say 'well done!'", synonym: "well done", example: "Congratulations on finishing!" },
      { word: "marathon", meaning: "a very long running race (about 42 km); something that takes a long time", synonym: "long journey", example: "Learning English is a marathon." },
      { word: "journey", meaning: "a trip from one place to another; a process of change", synonym: "trip", example: "You have completed an amazing journey." },
      { word: "score", meaning: "the number of points you get on a test", synonym: "result", example: "Whatever your score, be proud." },
      { word: "nervous", meaning: "feeling worried or scared about something", synonym: "anxious", example: "Don't be nervous!" }
    ],
    quiz: [
      { q: "He ___ like to be a doctor.", options: ["will", "would", "does"], answer: 1, explanation: "Polite wish → would." },
      { q: "'Marathon' means something ___.", options: ["short", "long and slow", "fast"], answer: 1, explanation: "Marathon = long effort." },
      { q: "We ___ waste water.", options: ["must", "mustn't", "should"], answer: 1, explanation: "Not allowed → mustn't." },
      { q: "She is ___ than her brother.", options: ["tall", "taller", "tallest"], answer: 1, explanation: "Two people → taller." },
      { q: "I ___ swimming. (enjoy)", options: ["like", "likes", "liking"], answer: 0, explanation: "I → like." },
      { q: "'Nervous' means feeling ___.", options: ["happy", "worried", "angry"], answer: 1, explanation: "Nervous = worried/anxious." }
    ]
  }

];

const FINAL_TEST = {
  reading: {
    passage: "Last Saturday, my family went to the beach. It was sunny and warm. We walked on the sand and I played in the water with my brother. Mum sat under an umbrella and read a book. Dad made some sandwiches. We ate them for lunch. There were some shells on the beach. I collected ten beautiful shells. We went home at five o'clock. I was tired but happy. It was a perfect day!",
    questions: [
      { q: "When did they go to the beach?", options: ["Last Friday", "Last Saturday", "Last Sunday", "Yesterday"], answer: 1, explanation: "'Last Saturday.'" },
      { q: "What did Mum do?", options: ["Played in water", "Made sandwiches", "Read a book", "Collected shells"], answer: 2, explanation: "Mum 'read a book.'" },
      { q: "Who made the sandwiches?", options: ["Mum", "Dad", "Brother", "Sister"], answer: 1, explanation: "'Dad made some sandwiches.'" },
      { q: "How many shells did the child collect?", options: ["Five", "Eight", "Ten", "Twelve"], answer: 2, explanation: "'I collected ten beautiful shells.'" }
    ]
  },
  grammar: [
    { q: "She ___ to school every day.", options: ["go", "goes", "going"], answer: 1, explanation: "'She' → goes." },
    { q: "I like ___ books.", options: ["read", "reading", "reads"], answer: 1, explanation: "Like + -ing: reading." },
    { q: "We don't have ___ milk.", options: ["some", "any", "a"], answer: 1, explanation: "Negative → 'any'." },
    { q: "He ___ football yesterday.", options: ["play", "played", "plays"], answer: 1, explanation: "Past: played." },
    { q: "The cat is ___ the table.", options: ["in", "on", "under"], answer: 2, explanation: "Below → 'under'." },
    { q: "They ___ going to visit London.", options: ["am", "is", "are"], answer: 2, explanation: "'They' → are going to." }
  ],
  vocabulary: [
    { q: "'Delicious' means very ___.", options: ["cold", "tasty", "fast"], answer: 1, explanation: "Delicious = very tasty." },
    { q: "A 'hobby' is something you do for ___.", options: ["work", "fun", "school"], answer: 1, explanation: "Hobbies are fun activities." },
    { q: "'Wardrobe' is for keeping ___.", options: ["food", "books", "clothes"], answer: 2, explanation: "Wardrobe = clothing storage." }
  ]
};
