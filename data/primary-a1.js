// ============================================================
// ENGLISH LEVEL-UP: Primary A1 (Beginner) — Ages 8-11
// ============================================================

const BASELINE_TEST = {
  reading: {
    passage: "My name is Lily. I am nine years old. I have a cat. My cat is white. I go to school every day. I like maths and art. After school, I play with my friends. We play in the garden. I am happy.",
    questions: [
      { q: "How old is Lily?", options: ["Seven", "Eight", "Nine", "Ten"], answer: 2, explanation: "The text says 'I am nine years old.'" },
      { q: "What color is her cat?", options: ["Black", "Brown", "White", "Grey"], answer: 2, explanation: "The text says 'My cat is white.'" },
      { q: "What does Lily like at school?", options: ["Science and PE", "Maths and art", "English and music", "History and sport"], answer: 1, explanation: "The text says 'I like maths and art.'" },
      { q: "Where does Lily play?", options: ["In the house", "At school", "In the garden", "In the park"], answer: 2, explanation: "The text says 'We play in the garden.'" }
    ]
  },
  grammar: [
    { q: "I ___ a student.", options: ["am", "is", "are"], answer: 0, explanation: "'I' always goes with 'am'." },
    { q: "She ___ a red dress.", options: ["have", "has", "having"], answer: 1, explanation: "'She' goes with 'has'. We say 'I have' but 'she has'." },
    { q: "The dogs ___ in the park.", options: ["is", "am", "are"], answer: 2, explanation: "'Dogs' is plural (more than one) → use 'are'." },
    { q: "He ___ to school.", options: ["go", "goes", "going"], answer: 1, explanation: "'He' needs -s at the end: goes." }
  ],
  vocabulary: [
    { q: "A ___ gives us milk.", options: ["cat", "dog", "cow", "fish"], answer: 2, explanation: "Cows give us milk." },
    { q: "We use our ___ to see.", options: ["ears", "nose", "eyes", "mouth"], answer: 2, explanation: "Eyes are for seeing things." },
    { q: "The opposite of 'hot' is ___.", options: ["warm", "cold", "big", "fast"], answer: 1, explanation: "'Cold' is the opposite of 'hot'." }
  ]
};

const DAYS_DATA = [
  // DAY 1
  {
    day: 1, week: 1, title: "Hello! My Name Is...",
    objective: "Learn to introduce yourself and use 'am', 'is', 'are'",
    grammarFocus: "Verb 'to be' — am, is, are",
    reading: {
      text: "Hello! My name is Sam. I am ten years old. I am from London. My teacher is Mrs Green. She is very nice. My best friend is Tom. He is funny. We are in the same class. We are happy at school.",
      topic: "Introductions"
    },
    comprehension: [
      { q: "What is the boy's name?", type: "mc", options: ["Tom", "Sam", "Ben", "Max"], answer: 1, explanation: "The text says 'My name is Sam.'" },
      { q: "How old is Sam?", type: "mc", options: ["Eight", "Nine", "Ten", "Eleven"], answer: 2, explanation: "The text says 'I am ten years old.'" },
      { q: "Who is Mrs Green?", type: "mc", options: ["Sam's mum", "Sam's teacher", "Sam's friend", "Sam's sister"], answer: 1, explanation: "The text says 'My teacher is Mrs Green.'" },
      { q: "Sam and Tom are in different classes. True or False?", type: "tf", answer: "false", explanation: "The text says 'We are in the same class' — not different." },
      { q: "What is Tom like?", type: "mc", options: ["Quiet", "Funny", "Tall", "Sad"], answer: 1, explanation: "The text says 'He is funny.'" },
      { q: "How do Sam and Tom feel at school?", type: "mc", options: ["Sad", "Scared", "Happy", "Bored"], answer: 2, explanation: "The text says 'We are happy at school.'" }
    ],
    grammar: {
      explanation: "We use 'am', 'is', and 'are' to describe things:\n\n• I am (I'm) — only with 'I'\n• He is (He's) — for one boy or man\n• She is (She's) — for one girl or woman\n• It is (It's) — for one thing or animal\n• We are (We're) — for us\n• They are (They're) — for them\n• You are (You're) — for you\n\nExamples:\n• I am ten years old.\n• She is my teacher.\n• We are friends.",
      exercises: [
        { q: "I ___ a student.", options: ["am", "is", "are"], answer: 0, explanation: "'I' always goes with 'am'. I am a student." },
        { q: "She ___ my friend.", options: ["am", "is", "are"], answer: 1, explanation: "'She' is one person → use 'is'. She is my friend." },
        { q: "We ___ happy.", options: ["am", "is", "are"], answer: 2, explanation: "'We' means more than one → use 'are'. We are happy." },
        { q: "Tom ___ funny.", options: ["am", "is", "are"], answer: 1, explanation: "'Tom' = he = one person → use 'is'." },
        { q: "They ___ in class 3.", options: ["am", "is", "are"], answer: 2, explanation: "'They' means more than one → use 'are'." }
      ]
    },
    vocabulary: [
      { word: "name", meaning: "what people call you", synonym: "—", example: "My name is Sam." },
      { word: "friend", meaning: "a person you like and play with", synonym: "pal", example: "Tom is my best friend." },
      { word: "teacher", meaning: "a person who helps you learn at school", synonym: "—", example: "Mrs Green is my teacher." },
      { word: "funny", meaning: "making you laugh", synonym: "silly", example: "Tom is very funny." },
      { word: "same", meaning: "not different; equal", synonym: "—", example: "We are in the same class." }
    ],
    quiz: [
      { q: "He ___ my brother.", options: ["am", "is", "are"], answer: 1, explanation: "'He' = one person → 'is'." },
      { q: "'Friend' means someone you ___.", options: ["don't like", "like and play with", "teach", "are scared of"], answer: 1, explanation: "A friend is someone you like and enjoy being with." },
      { q: "I ___ from London.", options: ["am", "is", "are"], answer: 0, explanation: "'I' always goes with 'am'." },
      { q: "They ___ at school.", options: ["am", "is", "are"], answer: 2, explanation: "'They' = more than one → 'are'." }
    ]
  },

  // DAY 2
  {
    day: 2, week: 1, title: "My Family",
    objective: "Learn family words and practice 'have' and 'has'",
    grammarFocus: "Have and Has",
    reading: {
      text: "I have a big family. I have a mum and a dad. I have one brother and two sisters. My brother's name is Ali. He has brown hair. My sisters are Mia and Zara. They have long hair. We have a pet cat too. Our cat has green eyes. I love my family!",
      topic: "Family"
    },
    comprehension: [
      { q: "How many sisters does the child have?", type: "mc", options: ["One", "Two", "Three", "Four"], answer: 1, explanation: "The text says 'I have two sisters.'" },
      { q: "What is the brother's name?", type: "mc", options: ["Sam", "Tom", "Ali", "Max"], answer: 2, explanation: "The text says 'My brother's name is Ali.'" },
      { q: "What color is Ali's hair?", type: "mc", options: ["Black", "Brown", "Blond", "Red"], answer: 1, explanation: "The text says 'He has brown hair.'" },
      { q: "The family has a pet dog. True or False?", type: "tf", answer: "false", explanation: "The text says 'We have a pet cat' — not a dog." },
      { q: "What color are the cat's eyes?", type: "mc", options: ["Blue", "Brown", "Green", "Yellow"], answer: 2, explanation: "The text says 'Our cat has green eyes.'" },
      { q: "How does the child feel about the family?", type: "mc", options: ["Sad", "Angry", "Loves them", "Bored"], answer: 2, explanation: "The last sentence says 'I love my family!'" }
    ],
    grammar: {
      explanation: "We use 'have' and 'has' to say what we own or what belongs to us:\n\n• I have\n• You have\n• We have\n• They have\n• He has\n• She has\n• It has\n\nExamples:\n• I have a cat.\n• She has brown eyes.\n• They have two children.",
      exercises: [
        { q: "I ___ a red bag.", options: ["have", "has", "having"], answer: 0, explanation: "'I' goes with 'have'. I have a red bag." },
        { q: "She ___ blue eyes.", options: ["have", "has", "having"], answer: 1, explanation: "'She' goes with 'has'. She has blue eyes." },
        { q: "They ___ a big house.", options: ["have", "has", "having"], answer: 0, explanation: "'They' goes with 'have'. They have a big house." },
        { q: "He ___ a new bike.", options: ["have", "has", "having"], answer: 1, explanation: "'He' goes with 'has'. He has a new bike." },
        { q: "We ___ three cats.", options: ["have", "has", "having"], answer: 0, explanation: "'We' goes with 'have'. We have three cats." }
      ]
    },
    vocabulary: [
      { word: "family", meaning: "your mum, dad, brothers, and sisters", synonym: "—", example: "I have a big family." },
      { word: "brother", meaning: "a boy who has the same parents as you", synonym: "—", example: "My brother is Ali." },
      { word: "sister", meaning: "a girl who has the same parents as you", synonym: "—", example: "I have two sisters." },
      { word: "pet", meaning: "an animal you keep at home and care for", synonym: "—", example: "We have a pet cat." },
      { word: "love", meaning: "to like someone or something very, very much", synonym: "adore", example: "I love my family!" }
    ],
    quiz: [
      { q: "He ___ a big dog.", options: ["have", "has"], answer: 1, explanation: "'He' goes with 'has'." },
      { q: "A 'pet' is an animal you ___.", options: ["eat", "keep at home", "see at the zoo", "draw"], answer: 1, explanation: "A pet is an animal that lives with you at home." },
      { q: "We ___ many friends.", options: ["have", "has"], answer: 0, explanation: "'We' goes with 'have'." },
      { q: "'Brother' means a ___ with the same parents.", options: ["girl", "boy", "teacher", "friend"], answer: 1, explanation: "A brother is a boy from the same family." }
    ]
  },

  // DAY 3
  {
    day: 3, week: 1, title: "Colors and Clothes",
    objective: "Learn color words and practice describing what people wear",
    grammarFocus: "Adjectives before Nouns",
    reading: {
      text: "Today is Monday. I am wearing my school uniform. I have a white shirt and grey trousers. My shoes are black. My friend Lina is wearing a blue dress. She has white socks and black shoes. Our teacher, Mr Ali, is wearing a green tie. It is a nice tie! We all look smart today.",
      topic: "Clothes & Colors"
    },
    comprehension: [
      { q: "What day is it?", type: "mc", options: ["Sunday", "Monday", "Friday", "Saturday"], answer: 1, explanation: "The text says 'Today is Monday.'" },
      { q: "What color is the child's shirt?", type: "mc", options: ["Blue", "White", "Grey", "Green"], answer: 1, explanation: "The text says 'I have a white shirt.'" },
      { q: "What is Lina wearing?", type: "mc", options: ["A skirt", "Trousers", "A blue dress", "A red shirt"], answer: 2, explanation: "The text says 'Lina is wearing a blue dress.'" },
      { q: "Mr Ali is wearing a red tie. True or False?", type: "tf", answer: "false", explanation: "The text says Mr Ali has 'a green tie' — not red." },
      { q: "What color are the child's shoes?", type: "mc", options: ["White", "Brown", "Black", "Blue"], answer: 2, explanation: "The text says 'My shoes are black.'" },
      { q: "How do they all look today?", type: "mc", options: ["Messy", "Tired", "Smart", "Funny"], answer: 2, explanation: "The text says 'We all look smart today.'" }
    ],
    grammar: {
      explanation: "Adjectives are words that describe things. In English, the adjective comes BEFORE the noun:\n\n• a red car (NOT: a car red)\n• a big house (NOT: a house big)\n• a white shirt (NOT: a shirt white)\n\nColor words are adjectives:\n• red, blue, green, yellow, white, black, brown, grey, pink, orange\n\nExamples:\n• She has a blue dress.\n• I like the green tie.\n• He has brown hair.",
      exercises: [
        { q: "She has a ___ dress.", options: ["dress blue", "blue dress", "blue a dress"], answer: 1, explanation: "Adjective before noun: blue (adjective) + dress (noun) = blue dress." },
        { q: "I see a ___ cat.", options: ["big", "cat big", "a big"], answer: 0, explanation: "'Big' is the adjective that goes before 'cat': a big cat." },
        { q: "He is wearing ___ shoes.", options: ["shoes black", "black shoes", "a black shoe"], answer: 1, explanation: "Color before noun: black shoes." },
        { q: "It is a ___ day.", options: ["nice", "day nice", "nice a"], answer: 0, explanation: "'Nice' is the adjective before 'day': a nice day." },
        { q: "She has ___ eyes.", options: ["eyes green", "green eyes", "greens eye"], answer: 1, explanation: "Adjective before noun: green eyes." }
      ]
    },
    vocabulary: [
      { word: "uniform", meaning: "special clothes you wear at school", synonym: "school clothes", example: "I am wearing my school uniform." },
      { word: "wearing", meaning: "having clothes on your body", synonym: "dressed in", example: "She is wearing a blue dress." },
      { word: "trousers", meaning: "clothes for your legs (British English)", synonym: "pants", example: "I have grey trousers." },
      { word: "smart", meaning: "looking neat and tidy", synonym: "neat", example: "We all look smart today." },
      { word: "tie", meaning: "a long thin piece of cloth worn around the neck", synonym: "necktie", example: "Mr Ali is wearing a green tie." }
    ],
    quiz: [
      { q: "The adjective goes ___ the noun.", options: ["after", "before", "inside"], answer: 1, explanation: "In English, adjectives come before nouns: 'big house' not 'house big'." },
      { q: "A 'uniform' is special clothes for ___.", options: ["sleeping", "school", "swimming", "cooking"], answer: 1, explanation: "A school uniform is the special clothes students wear at school." },
      { q: "I have a ___ bag.", options: ["bag red", "red bag", "red a bag"], answer: 1, explanation: "Adjective before noun: red bag." },
      { q: "'Smart' means looking ___.", options: ["messy", "neat and tidy", "funny", "angry"], answer: 1, explanation: "Looking smart = looking neat, tidy, and well-dressed." }
    ]
  },

  // DAYS 4-6: Generated with template
  { day: 4, week: 1, title: "Numbers and Counting", objective: "Learn numbers 1-20 and practice 'there is' and 'there are'", grammarFocus: "There is / There are",
    reading: { text: "Look at my classroom! There is one teacher and there are twenty students. There are four windows. There is one door. There are many desks. There is a big whiteboard on the wall. There are two clocks. There is a map of the world too. I like my classroom. It is a nice room.", topic: "Classroom" },
    comprehension: [
      { q: "How many students are there?", type: "mc", options: ["Ten", "Fifteen", "Twenty", "Thirty"], answer: 2, explanation: "The text says 'there are twenty students.'" },
      { q: "How many windows are there?", type: "mc", options: ["Two", "Three", "Four", "Five"], answer: 2, explanation: "The text says 'There are four windows.'" },
      { q: "There are two doors. True or False?", type: "tf", answer: "false", explanation: "The text says 'There is one door' — not two." },
      { q: "What is on the wall?", type: "mc", options: ["A picture", "A whiteboard", "A clock", "A mirror"], answer: 1, explanation: "The text says 'There is a big whiteboard on the wall.'" },
      { q: "How many clocks are there?", type: "mc", options: ["One", "Two", "Three", "Four"], answer: 1, explanation: "The text says 'There are two clocks.'" },
      { q: "How does the child feel about the classroom?", type: "mc", options: ["Sad", "Bored", "Likes it", "Scared"], answer: 2, explanation: "The text says 'I like my classroom.'" }
    ],
    grammar: { explanation: "We use 'there is' for ONE thing and 'there are' for MORE THAN ONE:\n\n• There is a cat. (one cat)\n• There are three cats. (more than one)\n• There is a book on the desk.\n• There are many students in the class.\n\nShort forms: There's = There is",
      exercises: [
        { q: "There ___ one teacher.", options: ["is", "are", "am"], answer: 0, explanation: "One teacher = singular → 'there is'." },
        { q: "There ___ many desks.", options: ["is", "are", "am"], answer: 1, explanation: "Many desks = plural → 'there are'." },
        { q: "There ___ a map on the wall.", options: ["is", "are", "am"], answer: 0, explanation: "One map = singular → 'there is'." },
        { q: "There ___ two clocks.", options: ["is", "are", "am"], answer: 1, explanation: "Two clocks = plural → 'there are'." },
        { q: "There ___ a big window.", options: ["is", "are", "am"], answer: 0, explanation: "One window = singular → 'there is'." }
      ]
    },
    vocabulary: [
      { word: "classroom", meaning: "a room in school where you learn", synonym: "class", example: "Look at my classroom!" },
      { word: "whiteboard", meaning: "a big white board on the wall for writing", synonym: "board", example: "There is a big whiteboard." },
      { word: "desk", meaning: "a table where you sit and write at school", synonym: "table", example: "There are many desks." },
      { word: "map", meaning: "a picture that shows countries and places", synonym: "—", example: "There is a map of the world." },
      { word: "wall", meaning: "the side of a room", synonym: "—", example: "The whiteboard is on the wall." }
    ],
    quiz: [
      { q: "There ___ five books.", options: ["is", "are"], answer: 1, explanation: "Five books = more than one → 'there are'." },
      { q: "A 'desk' is where you ___ at school.", options: ["sleep", "sit and write", "cook", "swim"], answer: 1, explanation: "You sit at a desk to write and study." },
      { q: "There ___ a cat in the garden.", options: ["is", "are"], answer: 0, explanation: "One cat = singular → 'there is'." },
      { q: "A 'map' shows ___.", options: ["numbers", "countries and places", "food", "animals"], answer: 1, explanation: "A map is a picture showing countries, cities, and places." }
    ]
  },

  { day: 5, week: 1, title: "Food I Like", objective: "Learn food words and practice 'like' and 'don't like'", grammarFocus: "I like / I don't like",
    reading: { text: "I like food! For breakfast, I like eggs and toast. I like orange juice too. I don't like coffee. It is yucky! For lunch, I like chicken and rice. I don't like fish very much. For dinner, I like pasta. My favorite food is pizza! I like it with cheese. I don't like vegetables, but my mum says I must eat them.", topic: "Food" },
    comprehension: [
      { q: "What does the child like for breakfast?", type: "mc", options: ["Cereal", "Eggs and toast", "Pancakes", "Fruit"], answer: 1, explanation: "The text says 'I like eggs and toast.'" },
      { q: "The child likes coffee. True or False?", type: "tf", answer: "false", explanation: "The text says 'I don't like coffee.'" },
      { q: "What is the child's favorite food?", type: "mc", options: ["Chicken", "Pasta", "Pizza", "Rice"], answer: 2, explanation: "The text says 'My favorite food is pizza!'" },
      { q: "What does the child like on pizza?", type: "mc", options: ["Tomato", "Cheese", "Olives", "Peppers"], answer: 1, explanation: "The text says 'I like it with cheese.'" },
      { q: "Does the child like vegetables?", type: "mc", options: ["Yes", "No", "Sometimes", "Only carrots"], answer: 1, explanation: "The text says 'I don't like vegetables.'" },
      { q: "What does the child like for dinner?", type: "mc", options: ["Fish", "Pasta", "Salad", "Soup"], answer: 1, explanation: "The text says 'For dinner, I like pasta.'" }
    ],
    grammar: { explanation: "To talk about things you like or don't like:\n\n• I like pizza. ✓\n• I like swimming. ✓\n• I don't like fish. ✗\n• I don't like running. ✗\n\nFor he/she:\n• He likes pizza.\n• She doesn't like fish.\n\nWe say 'I like' + noun or 'I like' + verb-ing.",
      exercises: [
        { q: "I ___ chocolate.", options: ["like", "likes", "liking"], answer: 0, explanation: "'I' goes with 'like' (no -s)." },
        { q: "She ___ strawberries.", options: ["like", "likes", "liking"], answer: 1, explanation: "'She' needs -s: likes." },
        { q: "I ___ like spiders.", options: ["don't", "doesn't", "isn't"], answer: 0, explanation: "'I' → 'don't' for negative." },
        { q: "He ___ like vegetables.", options: ["don't", "doesn't", "isn't"], answer: 1, explanation: "'He' → 'doesn't' for negative." },
        { q: "They ___ ice cream.", options: ["like", "likes", "liking"], answer: 0, explanation: "'They' goes with 'like' (no -s)." }
      ]
    },
    vocabulary: [
      { word: "breakfast", meaning: "the first meal of the day, in the morning", synonym: "—", example: "I like eggs for breakfast." },
      { word: "lunch", meaning: "the meal in the middle of the day", synonym: "—", example: "For lunch, I like chicken." },
      { word: "dinner", meaning: "the meal in the evening", synonym: "supper", example: "For dinner, I like pasta." },
      { word: "favorite", meaning: "the one you like the most", synonym: "best", example: "My favorite food is pizza." },
      { word: "yucky", meaning: "tasting very bad (informal)", synonym: "disgusting", example: "Coffee is yucky!" }
    ],
    quiz: [
      { q: "She ___ bananas.", options: ["like", "likes"], answer: 1, explanation: "'She' needs -s: likes." },
      { q: "'Breakfast' is the ___ meal of the day.", options: ["last", "first", "middle", "big"], answer: 1, explanation: "Breakfast is the first meal, eaten in the morning." },
      { q: "I ___ like snakes.", options: ["don't", "doesn't"], answer: 0, explanation: "'I' → 'don't'." },
      { q: "'Favorite' means the one you like ___.", options: ["least", "most", "never", "sometimes"], answer: 1, explanation: "Favorite = the one you like the most." }
    ]
  },

  { day: 6, week: 1, title: "Animals Around Us", objective: "Learn animal words and practice 'can' and 'can't'", grammarFocus: "Can / Can't (ability)",
    reading: { text: "Animals are amazing! Dogs can run fast. Cats can climb trees. Birds can fly in the sky. Fish can swim in the water. But dogs can't fly, and fish can't walk! Elephants are very big. They can't climb trees, but they can swim. My favorite animal is the parrot. Parrots can talk! They can say words like 'hello' and 'goodbye'. That is so cool!", topic: "Animals" },
    comprehension: [
      { q: "What can dogs do?", type: "mc", options: ["Fly", "Run fast", "Swim deep", "Climb trees"], answer: 1, explanation: "The text says 'Dogs can run fast.'" },
      { q: "What can birds do?", type: "mc", options: ["Swim", "Fly", "Talk", "Run"], answer: 1, explanation: "The text says 'Birds can fly in the sky.'" },
      { q: "Fish can walk. True or False?", type: "tf", answer: "false", explanation: "The text says 'fish can't walk!'" },
      { q: "What can elephants do?", type: "mc", options: ["Climb trees", "Fly", "Swim", "Talk"], answer: 2, explanation: "The text says 'they can swim.'" },
      { q: "What is the child's favorite animal?", type: "mc", options: ["Dog", "Cat", "Parrot", "Elephant"], answer: 2, explanation: "The text says 'My favorite animal is the parrot.'" },
      { q: "What can parrots do that is special?", type: "mc", options: ["Swim", "Run fast", "Talk", "Climb"], answer: 2, explanation: "The text says 'Parrots can talk!'" }
    ],
    grammar: { explanation: "We use 'can' to say what someone or something is able to do:\n\n• I can swim. (I am able to swim)\n• She can sing. (She is able to sing)\n• Dogs can run fast.\n\nWe use 'can't' (cannot) to say what someone cannot do:\n• I can't fly. (I am not able to fly)\n• Fish can't walk.\n\nRules:\n• can + base verb (no -s, no -ing)\n• He can swim. (NOT: He can swims)",
      exercises: [
        { q: "Birds ___ fly.", options: ["can", "can't", "is"], answer: 0, explanation: "Birds are able to fly → 'can'." },
        { q: "Fish ___ walk.", options: ["can", "can't", "is"], answer: 1, explanation: "Fish are not able to walk → 'can't'." },
        { q: "I ___ speak English.", options: ["can", "can't", "am"], answer: 0, explanation: "You are able to speak English → 'can'." },
        { q: "Cats ___ climb trees.", options: ["can", "can't", "is"], answer: 0, explanation: "Cats are able to climb → 'can'." },
        { q: "Dogs ___ fly.", options: ["can", "can't", "is"], answer: 1, explanation: "Dogs are not able to fly → 'can't'." }
      ]
    },
    vocabulary: [
      { word: "climb", meaning: "to go up something using your hands and feet", synonym: "go up", example: "Cats can climb trees." },
      { word: "fly", meaning: "to move through the air with wings", synonym: "—", example: "Birds can fly." },
      { word: "swim", meaning: "to move through water", synonym: "—", example: "Fish can swim." },
      { word: "parrot", meaning: "a colorful bird that can copy words", synonym: "—", example: "Parrots can talk." },
      { word: "amazing", meaning: "very good; wonderful", synonym: "wonderful", example: "Animals are amazing!" }
    ],
    quiz: [
      { q: "Elephants ___ swim.", options: ["can", "can't"], answer: 0, explanation: "The text says elephants can swim." },
      { q: "'Climb' means to go ___.", options: ["down", "up", "fast", "slow"], answer: 1, explanation: "Climb means to go up using hands and feet." },
      { q: "Fish ___ fly.", options: ["can", "can't"], answer: 1, explanation: "Fish cannot fly — they live in water." },
      { q: "'Amazing' means very ___.", options: ["bad", "good", "small", "old"], answer: 1, explanation: "Amazing means wonderful, very good." }
    ]
  },

  // DAY 7 — REVIEW
  { day: 7, week: 1, title: "Week 1 Review!", objective: "Review am/is/are, have/has, adjectives, there is/are, like, can", grammarFocus: "Week 1 Review",
    reading: { text: "My name is Nadia. I am nine years old. I have a brother and a sister. My brother is tall. He has brown eyes. My sister is small. She has a pink dress. We have a pet rabbit. There are two fish in our house too. I like animals. I can draw them very well. I can't draw cars, but I can draw cats and dogs. School is fun. There is a nice garden. I like playing there.", topic: "Review" },
    comprehension: [
      { q: "How old is Nadia?", type: "mc", options: ["Eight", "Nine", "Ten", "Eleven"], answer: 1, explanation: "The text says 'I am nine years old.'" },
      { q: "What pet does Nadia have?", type: "mc", options: ["A cat", "A dog", "A rabbit", "A bird"], answer: 2, explanation: "The text says 'We have a pet rabbit.'" },
      { q: "Nadia can draw cars. True or False?", type: "tf", answer: "false", explanation: "The text says 'I can't draw cars.'" },
      { q: "How many fish are in the house?", type: "mc", options: ["One", "Two", "Three", "Four"], answer: 1, explanation: "The text says 'There are two fish.'" },
      { q: "What can Nadia draw well?", type: "mc", options: ["Cars", "Houses", "Cats and dogs", "Flowers"], answer: 2, explanation: "The text says 'I can draw cats and dogs.'" },
      { q: "What does Nadia like doing at school?", type: "mc", options: ["Reading", "Playing in the garden", "Drawing", "Singing"], answer: 1, explanation: "The text says 'I like playing there' (in the garden)." }
    ],
    grammar: { explanation: "Week 1 Review:\n\n1. am/is/are: I am, He is, They are\n2. have/has: I have, She has\n3. Adjectives before nouns: a big house, blue eyes\n4. There is/are: There is one. There are many.\n5. like/don't like: I like pizza. I don't like fish.\n6. can/can't: I can swim. I can't fly.",
      exercises: [
        { q: "She ___ tall.", options: ["am", "is", "are"], answer: 1, explanation: "'She' → 'is'." },
        { q: "We ___ a dog.", options: ["have", "has"], answer: 0, explanation: "'We' → 'have'." },
        { q: "It is a ___ car.", options: ["car red", "red car"], answer: 1, explanation: "Adjective before noun: red car." },
        { q: "There ___ three books.", options: ["is", "are"], answer: 1, explanation: "Three books = plural → 'there are'." },
        { q: "I ___ swimming.", options: ["like", "likes"], answer: 0, explanation: "'I' → 'like' (no -s)." },
        { q: "Cats ___ climb trees.", options: ["can", "can't"], answer: 0, explanation: "Cats are able to climb → 'can'." }
      ]
    },
    vocabulary: [
      { word: "tall", meaning: "having a big height", synonym: "high", example: "My brother is tall." },
      { word: "small", meaning: "not big; little", synonym: "little", example: "My sister is small." },
      { word: "garden", meaning: "a place outside with grass and plants", synonym: "yard", example: "There is a nice garden." },
      { word: "draw", meaning: "to make pictures with a pencil or pen", synonym: "sketch", example: "I can draw cats and dogs." },
      { word: "fun", meaning: "something that makes you happy and you enjoy", synonym: "enjoyable", example: "School is fun." }
    ],
    quiz: [
      { q: "They ___ students.", options: ["am", "is", "are"], answer: 2, explanation: "'They' → 'are'." },
      { q: "He ___ a bike.", options: ["have", "has"], answer: 1, explanation: "'He' → 'has'." },
      { q: "There ___ one door.", options: ["is", "are"], answer: 0, explanation: "One door → 'there is'." },
      { q: "She ___ like spiders.", options: ["don't", "doesn't"], answer: 1, explanation: "'She' → 'doesn't'." },
      { q: "I ___ run fast.", options: ["can", "can't"], answer: 0, explanation: "If you are able to → 'can'." },
      { q: "'Fun' means something you ___.", options: ["hate", "enjoy", "forget", "break"], answer: 1, explanation: "Fun = enjoyable, something that makes you happy." }
    ]
  }
,
  // ===================== WEEK 2: MORE BASICS =====================
  // DAY 8
  { day: 8, week: 2, title: "My School Day", objective: "Describe school activities with present simple", grammarFocus: "Present Simple — he/she + s",
    reading: { text: "This is Ben. He goes to school every day. He wakes up at seven o'clock. He eats toast for breakfast. He walks to school with his mum.\n\nAt school, Ben sits next to his friend Lily. He reads books in English class. He writes numbers in maths class. He draws pictures in art class.\n\nAt lunchtime, Ben eats a sandwich. He drinks water. He plays with his friends.\n\nAfter school, Ben goes home. He watches TV. Then he does his homework. He goes to bed at eight o'clock.\n\nBen likes school. He is a good student!", topic: "School Day" },
    comprehension: [
      { q: "What does Ben eat for breakfast?", type: "mc", options: ["Cereal", "Toast", "Eggs", "Fruit"], answer: 1, explanation: "'He eats toast for breakfast.'" },
      { q: "Who does Ben sit next to?", type: "mc", options: ["Tom", "Lily", "Sam", "Mia"], answer: 1, explanation: "'He sits next to his friend Lily.'" },
      { q: "Ben drives to school. True or False?", type: "tf", answer: "false", explanation: "'He walks to school.' Not drives." },
      { q: "What does Ben do in art class?", type: "mc", options: ["Reads", "Writes", "Draws", "Sings"], answer: 2, explanation: "'He draws pictures in art class.'" },
      { q: "What does Ben drink at lunch?", type: "mc", options: ["Juice", "Milk", "Water", "Tea"], answer: 2, explanation: "'He drinks water.'" },
      { q: "What time does Ben go to bed?", type: "mc", options: ["Seven", "Eight", "Nine", "Ten"], answer: 1, explanation: "'He goes to bed at eight o'clock.'" }
    ],
    grammar: { explanation: "Present Simple — for things that happen every day:\n\nWith I / you / we / they → base verb:\n• I eat toast. You walk to school. They play.\n\nWith he / she / it → add -s:\n• He eats toast. She walks to school. It starts at 8.\n\nSpecial: go → goes, do → does, watch → watches\n\nExamples:\n• He goes to school. (not: He go)\n• She watches TV. (not: She watch)", exercises: [
        { q: "He ___ to school every day.", options: ["go", "goes"], answer: 1, explanation: "He → add -s: goes." },
        { q: "She ___ her homework.", options: ["do", "does"], answer: 1, explanation: "She → does." },
        { q: "They ___ football.", options: ["play", "plays"], answer: 0, explanation: "They → no -s: play." },
        { q: "He ___ TV after school.", options: ["watch", "watches"], answer: 1, explanation: "He → watches (add -es after ch)." },
        { q: "I ___ toast for breakfast.", options: ["eat", "eats"], answer: 0, explanation: "I → no -s: eat." }
      ]
    },
    vocabulary: [
      { word: "wakes up", meaning: "stops sleeping and opens eyes", synonym: "gets up", example: "He wakes up at seven." },
      { word: "walks", meaning: "moves by putting one foot in front of the other", synonym: "goes on foot", example: "He walks to school." },
      { word: "reads", meaning: "looks at words and understands them", synonym: "—", example: "He reads books." },
      { word: "writes", meaning: "puts words or numbers on paper", synonym: "—", example: "He writes numbers." },
      { word: "homework", meaning: "school work you do at home", synonym: "—", example: "He does his homework." }
    ],
    quiz: [
      { q: "She ___ to school.", options: ["go", "goes"], answer: 1, explanation: "She → goes." },
      { q: "'Homework' is work you do at ___.", options: ["school", "home", "the park"], answer: 1, explanation: "Homework = work done at home." },
      { q: "He ___ pictures.", options: ["draw", "draws"], answer: 1, explanation: "He → draws." },
      { q: "I ___ breakfast every morning.", options: ["eat", "eats"], answer: 0, explanation: "I → eat (no -s)." }
    ]
  },

  // DAY 9
  { day: 9, week: 2, title: "Parts of the Body", objective: "Learn body parts and practice plurals", grammarFocus: "Plural Nouns: add -s, -es",
    reading: { text: "Let's learn about our body!\n\nWe have one head and one neck. We have two arms and two legs. At the end of our arms, we have hands. We have five fingers on each hand.\n\nOn our face, we have two eyes, one nose, and one mouth. We have two ears — one on each side of our head.\n\nWe have lots of teeth in our mouth. Baby teeth fall out and new teeth grow. We also have one tongue. We use it to taste food!\n\nInside our body, we have bones. Bones are hard and white. They help us stand up. We have over 200 bones!\n\nOur body is amazing. We must take care of it!", topic: "Body" },
    comprehension: [
      { q: "How many arms do we have?", type: "mc", options: ["One", "Two", "Three", "Four"], answer: 1, explanation: "'We have two arms.'" },
      { q: "How many fingers on each hand?", type: "mc", options: ["Three", "Four", "Five", "Six"], answer: 2, explanation: "'Five fingers on each hand.'" },
      { q: "We have three ears. True or False?", type: "tf", answer: "false", explanation: "We have two ears, not three." },
      { q: "What do we use our tongue for?", type: "mc", options: ["To see", "To hear", "To taste food", "To smell"], answer: 2, explanation: "'We use it to taste food!'" },
      { q: "How many bones do we have?", type: "mc", options: ["Over 100", "Over 200", "Over 300", "Over 400"], answer: 1, explanation: "'We have over 200 bones!'" },
      { q: "What are bones like?", type: "mc", options: ["Soft and red", "Hard and white", "Soft and blue", "Hard and black"], answer: 1, explanation: "'Bones are hard and white.'" }
    ],
    grammar: { explanation: "Plural nouns = more than one:\n\nMost nouns: add -s\n• arm → arms\n• leg → legs\n• finger → fingers\n\nNouns ending in -s, -sh, -ch, -x: add -es\n• bus → buses\n• brush → brushes\n• watch → watches\n• box → boxes\n\nSpecial plurals (irregular):\n• tooth → teeth\n• foot → feet\n• child → children\n• man → men\n• woman → women", exercises: [
        { q: "One hand, two ___.", options: ["hand", "hands", "handes"], answer: 1, explanation: "Add -s: hands." },
        { q: "One tooth, many ___.", options: ["tooths", "toothes", "teeth"], answer: 2, explanation: "Irregular: tooth → teeth." },
        { q: "One box, three ___.", options: ["boxs", "boxes", "box"], answer: 1, explanation: "Ends in -x → add -es: boxes." },
        { q: "One foot, two ___.", options: ["foots", "feet", "feets"], answer: 1, explanation: "Irregular: foot → feet." },
        { q: "One eye, two ___.", options: ["eye", "eyes", "eies"], answer: 1, explanation: "Add -s: eyes." }
      ]
    },
    vocabulary: [
      { word: "neck", meaning: "the part between your head and body", synonym: "—", example: "We have one neck." },
      { word: "tongue", meaning: "the soft pink part inside your mouth", synonym: "—", example: "We use our tongue to taste." },
      { word: "bones", meaning: "the hard white parts inside your body", synonym: "skeleton", example: "We have over 200 bones." },
      { word: "teeth", meaning: "the hard white things in your mouth for biting", synonym: "—", example: "We have lots of teeth." },
      { word: "taste", meaning: "to feel the flavour of food in your mouth", synonym: "—", example: "We use our tongue to taste food." }
    ],
    quiz: [
      { q: "One child, two ___.", options: ["childs", "children", "childes"], answer: 1, explanation: "Irregular: child → children." },
      { q: "'Tongue' is inside your ___.", options: ["ear", "hand", "mouth"], answer: 2, explanation: "The tongue is in your mouth." },
      { q: "One brush, two ___.", options: ["brushs", "brushes", "brush"], answer: 1, explanation: "Ends in -sh → add -es: brushes." },
      { q: "We have over 200 ___.", options: ["teeth", "bones", "fingers"], answer: 1, explanation: "Over 200 bones!" }
    ]
  },

  // DAY 10
  { day: 10, week: 2, title: "Toys and Games", objective: "Learn toy words and use this/that/these/those", grammarFocus: "This / That / These / Those",
    reading: { text: "Look at all these toys!\n\nThis is my teddy bear. It is brown and soft. I sleep with it every night.\n\nThat is my brother's car. It is red and fast. He plays with it on the floor.\n\nThese are my building blocks. They are colorful. I can build a tall tower!\n\nThose are my sister's dolls. They are on the shelf. She has five dolls.\n\nMy favorite game is hide and seek. I also like board games. My family plays a board game every Friday.\n\nWhat is your favorite toy?", topic: "Toys" },
    comprehension: [
      { q: "What color is the teddy bear?", type: "mc", options: ["White", "Brown", "Grey", "Black"], answer: 1, explanation: "'It is brown and soft.'" },
      { q: "What color is the brother's car?", type: "mc", options: ["Blue", "Green", "Red", "Yellow"], answer: 2, explanation: "'It is red and fast.'" },
      { q: "The building blocks are all one color. True or False?", type: "tf", answer: "false", explanation: "'They are colorful.' That means many colors." },
      { q: "How many dolls does the sister have?", type: "mc", options: ["Three", "Four", "Five", "Six"], answer: 2, explanation: "'She has five dolls.'" },
      { q: "What is the child's favorite game?", type: "mc", options: ["Football", "Tag", "Hide and seek", "Cards"], answer: 2, explanation: "'My favorite game is hide and seek.'" },
      { q: "When does the family play board games?", type: "mc", options: ["Monday", "Wednesday", "Friday", "Sunday"], answer: 2, explanation: "'Every Friday.'" }
    ],
    grammar: { explanation: "This / That / These / Those:\n\n📍 NEAR you:\n• This (one thing near): This is my pen.\n• These (many things near): These are my books.\n\n📍 FAR from you:\n• That (one thing far): That is your bag.\n• Those (many things far): Those are your shoes.\n\nRemember:\nNear + one = THIS\nNear + many = THESE\nFar + one = THAT\nFar + many = THOSE", exercises: [
        { q: "___ is my pencil. (one, near me)", options: ["This", "That", "These", "Those"], answer: 0, explanation: "One + near → This." },
        { q: "___ are my books. (many, near me)", options: ["This", "That", "These", "Those"], answer: 2, explanation: "Many + near → These." },
        { q: "___ is your house. (one, far away)", options: ["This", "That", "These", "Those"], answer: 1, explanation: "One + far → That." },
        { q: "___ are the birds in the tree. (many, far)", options: ["This", "That", "These", "Those"], answer: 3, explanation: "Many + far → Those." },
        { q: "___ is my teddy bear here.", options: ["This", "That", "These", "Those"], answer: 0, explanation: "One + near (here) → This." }
      ]
    },
    vocabulary: [
      { word: "teddy bear", meaning: "a soft toy that looks like a bear", synonym: "cuddly bear", example: "This is my teddy bear." },
      { word: "soft", meaning: "not hard; nice to touch", synonym: "fluffy", example: "It is brown and soft." },
      { word: "building blocks", meaning: "small pieces you put together to make things", synonym: "bricks / Lego", example: "These are my building blocks." },
      { word: "dolls", meaning: "small toy people, usually for girls", synonym: "—", example: "Those are my sister's dolls." },
      { word: "board game", meaning: "a game you play on a flat board with pieces", synonym: "—", example: "We play a board game every Friday." }
    ],
    quiz: [
      { q: "___ is my bag here.", options: ["This", "That", "These"], answer: 0, explanation: "One + near → This." },
      { q: "'Soft' means not ___.", options: ["big", "hard", "old"], answer: 1, explanation: "Soft = not hard." },
      { q: "___ are the stars in the sky.", options: ["This", "These", "Those"], answer: 2, explanation: "Many + far → Those." },
      { q: "A 'board game' is played on a ___.", options: ["phone", "flat board", "field"], answer: 1, explanation: "Board game = game on a flat board." }
    ]
  },

  // DAY 11
  { day: 11, week: 2, title: "In the Park", objective: "Learn place words and prepositions", grammarFocus: "Prepositions: in, on, under, next to",
    reading: { text: "It is a sunny day. The children are in the park.\n\nLook! A bird is in the tree. A squirrel is on the branch. There are flowers under the tree.\n\nThe ball is on the grass. The dog is next to the ball. The cat is under the bench.\n\nTom is on the swing. Sara is next to the slide. Ali is under the big umbrella because it is hot.\n\nThere is a pond in the park. There are ducks on the water. There are fish in the pond.\n\nThe park is a wonderful place! Everyone is happy here.", topic: "The Park" },
    comprehension: [
      { q: "Where is the bird?", type: "mc", options: ["On the grass", "In the tree", "Under the bench", "Next to the ball"], answer: 1, explanation: "'A bird is in the tree.'" },
      { q: "Where is the cat?", type: "mc", options: ["On the bench", "Next to the bench", "Under the bench", "In the tree"], answer: 2, explanation: "'The cat is under the bench.'" },
      { q: "The dog is on the bench. True or False?", type: "tf", answer: "false", explanation: "'The dog is next to the ball.' Not on the bench." },
      { q: "Why is Ali under the umbrella?", type: "mc", options: ["It is raining", "It is hot", "He is tired", "He is hiding"], answer: 1, explanation: "'Because it is hot.'" },
      { q: "Where are the ducks?", type: "mc", options: ["In the tree", "On the grass", "On the water", "Under the bench"], answer: 2, explanation: "'There are ducks on the water.'" },
      { q: "Where are the fish?", type: "mc", options: ["On the water", "In the pond", "Next to the pond", "Under the bridge"], answer: 1, explanation: "'There are fish in the pond.'" }
    ],
    grammar: { explanation: "Prepositions tell us WHERE things are:\n\n📦 in = inside\n• The bird is in the tree.\n• The fish are in the pond.\n\n📦 on = on top of\n• The ball is on the grass.\n• Tom is on the swing.\n\n📦 under = below\n• The cat is under the bench.\n• The flowers are under the tree.\n\n📦 next to = beside\n• Sara is next to the slide.\n• The dog is next to the ball.", exercises: [
        { q: "The bird is ___ the tree.", options: ["in", "on", "under"], answer: 0, explanation: "Inside → in." },
        { q: "The ball is ___ the table.", options: ["in", "on", "under"], answer: 1, explanation: "On top → on." },
        { q: "The cat is ___ the bed.", options: ["in", "on", "under"], answer: 2, explanation: "Below → under." },
        { q: "The chair is ___ the desk.", options: ["in", "on", "next to"], answer: 2, explanation: "Beside → next to." },
        { q: "The fish is ___ the water.", options: ["in", "on", "next to"], answer: 0, explanation: "Inside → in." }
      ]
    },
    vocabulary: [
      { word: "park", meaning: "a green area where people play and relax", synonym: "garden", example: "The children are in the park." },
      { word: "bench", meaning: "a long seat in a park or garden", synonym: "seat", example: "The cat is under the bench." },
      { word: "swing", meaning: "a seat on ropes that goes back and forth", synonym: "—", example: "Tom is on the swing." },
      { word: "pond", meaning: "a small area of still water", synonym: "lake (small)", example: "There is a pond in the park." },
      { word: "squirrel", meaning: "a small animal with a big fluffy tail", synonym: "—", example: "A squirrel is on the branch." }
    ],
    quiz: [
      { q: "The book is ___ the bag.", options: ["in", "on", "under"], answer: 0, explanation: "Inside → in." },
      { q: "A 'bench' is a long ___.", options: ["table", "seat", "tree"], answer: 1, explanation: "Bench = a seat in a park." },
      { q: "The shoes are ___ the bed.", options: ["in", "on", "under"], answer: 2, explanation: "Below → under." },
      { q: "A 'pond' is a small area of ___.", options: ["sand", "water", "grass"], answer: 1, explanation: "Pond = small body of water." }
    ]
  },

  // DAY 12
  { day: 12, week: 2, title: "Weather Words", objective: "Describe the weather using 'It is + adjective'", grammarFocus: "It is + weather adjective",
    reading: { text: "What is the weather like today?\n\nOn Monday, it is sunny. ☀️ The sky is blue. It is hot. We can play outside!\n\nOn Tuesday, it is cloudy. ☁️ There are many grey clouds. It is not very warm.\n\nOn Wednesday, it is rainy. 🌧️ We need an umbrella. It is wet and cold.\n\nOn Thursday, it is windy. 💨 The wind blows the leaves. Hold on to your hat!\n\nOn Friday, it is snowy. ❄️ Everything is white. It is very cold. We can make a snowman!\n\nI like sunny days the best. What is your favorite weather?", topic: "Weather" },
    comprehension: [
      { q: "What is the weather on Monday?", type: "mc", options: ["Rainy", "Sunny", "Snowy", "Cloudy"], answer: 1, explanation: "'On Monday, it is sunny.'" },
      { q: "What do you need on a rainy day?", type: "mc", options: ["Sunglasses", "A hat", "An umbrella", "A scarf"], answer: 2, explanation: "'We need an umbrella.'" },
      { q: "On Thursday it is snowy. True or False?", type: "tf", answer: "false", explanation: "Thursday is windy, not snowy. Friday is snowy." },
      { q: "What can you make when it snows?", type: "mc", options: ["A sandcastle", "A cake", "A snowman", "A kite"], answer: 2, explanation: "'We can make a snowman!'" },
      { q: "What color are clouds on a cloudy day?", type: "mc", options: ["White", "Blue", "Grey", "Yellow"], answer: 2, explanation: "'Many grey clouds.'" },
      { q: "What weather does the child like best?", type: "mc", options: ["Rainy", "Sunny", "Snowy", "Windy"], answer: 1, explanation: "'I like sunny days the best.'" }
    ],
    grammar: { explanation: "Talking about weather:\n\nWe use 'It is' + adjective:\n• It is sunny. ☀️\n• It is cloudy. ☁️\n• It is rainy. 🌧️\n• It is windy. 💨\n• It is snowy. ❄️\n• It is hot. 🥵\n• It is cold. 🥶\n• It is warm.\n• It is wet.\n\nQuestion: What is the weather like today?\nAnswer: It is sunny and warm.\n\nWe can also say:\n• It is raining. (right now)\n• It is snowing. (right now)", exercises: [
        { q: "Look at the sun! It is ___.", options: ["rainy", "sunny", "snowy"], answer: 1, explanation: "Sun → sunny." },
        { q: "I need an umbrella. It is ___.", options: ["sunny", "windy", "rainy"], answer: 2, explanation: "Umbrella → rainy." },
        { q: "There is snow everywhere. It is ___.", options: ["hot", "snowy", "cloudy"], answer: 1, explanation: "Snow → snowy." },
        { q: "The wind is very strong. It is ___.", options: ["sunny", "windy", "rainy"], answer: 1, explanation: "Wind → windy." },
        { q: "It is 35 degrees. It is very ___.", options: ["cold", "warm", "hot"], answer: 2, explanation: "35 degrees → very hot." }
      ]
    },
    vocabulary: [
      { word: "sunny", meaning: "when the sun is shining ☀️", synonym: "bright", example: "It is sunny today." },
      { word: "cloudy", meaning: "when the sky is full of clouds ☁️", synonym: "overcast", example: "It is cloudy and grey." },
      { word: "rainy", meaning: "when water falls from the sky 🌧️", synonym: "wet", example: "It is rainy. Take an umbrella!" },
      { word: "windy", meaning: "when the air moves fast 💨", synonym: "breezy", example: "It is windy today." },
      { word: "snowy", meaning: "when white snow falls from the sky ❄️", synonym: "—", example: "It is snowy and cold." }
    ],
    quiz: [
      { q: "It is ___ today. ☀️", options: ["rainy", "sunny", "snowy"], answer: 1, explanation: "☀️ = sunny." },
      { q: "'Windy' means the ___ is moving.", options: ["water", "air", "ground"], answer: 1, explanation: "Wind = moving air." },
      { q: "It is cold and ___. ❄️", options: ["sunny", "hot", "snowy"], answer: 2, explanation: "❄️ = snowy." },
      { q: "What is the weather like? → It ___ rainy.", options: ["am", "is", "are"], answer: 1, explanation: "It is + weather word." }
    ]
  },

  // DAY 13
  { day: 13, week: 2, title: "Days and Months", objective: "Learn days of the week and months", grammarFocus: "On + day, In + month",
    reading: { text: "There are seven days in a week:\nMonday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.\n\nMonday to Friday are school days. Saturday and Sunday are the weekend.\n\nI go to school on Monday. I have PE on Wednesday. I visit my grandma on Saturday.\n\nThere are twelve months in a year:\nJanuary, February, March, April, May, June, July, August, September, October, November, December.\n\nMy birthday is in April. School starts in September. Christmas is in December.\n\nWhat day is it today? What month is it?", topic: "Days & Months" },
    comprehension: [
      { q: "How many days in a week?", type: "mc", options: ["Five", "Six", "Seven", "Eight"], answer: 2, explanation: "'Seven days in a week.'" },
      { q: "Which days are the weekend?", type: "mc", options: ["Monday and Tuesday", "Friday and Saturday", "Saturday and Sunday", "Sunday and Monday"], answer: 2, explanation: "'Saturday and Sunday are the weekend.'" },
      { q: "School starts in October. True or False?", type: "tf", answer: "false", explanation: "'School starts in September.' Not October." },
      { q: "When is the child's birthday?", type: "mc", options: ["March", "April", "May", "June"], answer: 1, explanation: "'My birthday is in April.'" },
      { q: "When is Christmas?", type: "mc", options: ["November", "December", "January", "February"], answer: 1, explanation: "'Christmas is in December.'" },
      { q: "When does the child visit grandma?", type: "mc", options: ["Monday", "Wednesday", "Friday", "Saturday"], answer: 3, explanation: "'I visit my grandma on Saturday.'" }
    ],
    grammar: { explanation: "On + days:\n• on Monday\n• on Friday\n• on Saturday\n• I go to school on Monday.\n\nIn + months:\n• in January\n• in April\n• in September\n• My birthday is in April.\n\nIn + seasons:\n• in summer\n• in winter\n\nRemember:\nDays → on\nMonths → in\nSeasons → in", exercises: [
        { q: "I have PE ___ Wednesday.", options: ["in", "on", "at"], answer: 1, explanation: "Day → on Wednesday." },
        { q: "My birthday is ___ March.", options: ["in", "on", "at"], answer: 0, explanation: "Month → in March." },
        { q: "We go to the park ___ Saturday.", options: ["in", "on", "at"], answer: 1, explanation: "Day → on Saturday." },
        { q: "It is cold ___ winter.", options: ["in", "on", "at"], answer: 0, explanation: "Season → in winter." },
        { q: "School starts ___ September.", options: ["in", "on", "at"], answer: 0, explanation: "Month → in September." }
      ]
    },
    vocabulary: [
      { word: "weekend", meaning: "Saturday and Sunday — days off from school", synonym: "—", example: "Saturday and Sunday are the weekend." },
      { word: "birthday", meaning: "the day you were born (celebrated every year)", synonym: "—", example: "My birthday is in April." },
      { word: "month", meaning: "one of 12 parts of a year (January to December)", synonym: "—", example: "What month is it?" },
      { word: "week", meaning: "seven days (Monday to Sunday)", synonym: "—", example: "There are seven days in a week." },
      { word: "visit", meaning: "to go and see someone or a place", synonym: "go to see", example: "I visit my grandma on Saturday." }
    ],
    quiz: [
      { q: "I have art ___ Thursday.", options: ["in", "on", "at"], answer: 1, explanation: "Day → on." },
      { q: "How many months in a year?", options: ["10", "11", "12"], answer: 2, explanation: "12 months in a year." },
      { q: "Christmas is ___ December.", options: ["in", "on", "at"], answer: 0, explanation: "Month → in." },
      { q: "'Weekend' means ___ and ___.", options: ["Monday and Tuesday", "Saturday and Sunday", "Friday and Saturday"], answer: 1, explanation: "Weekend = Saturday + Sunday." }
    ]
  },

  // DAY 14 — REVIEW
  { day: 14, week: 2, title: "Week 2 Review!", objective: "Review present simple, plurals, this/that/these/those, prepositions, weather, days/months", grammarFocus: "Week 2 Review",
    reading: { text: "Dear Diary,\n\nToday is Friday. It is sunny and warm. I am happy because it is the weekend tomorrow!\n\nThis week was fun. On Monday, I played in the park. The ball was on the grass and the cat was under the bench. On Wednesday, it was rainy, so I stayed inside. I played with these building blocks and made a castle!\n\nAt school, I learned about the body. We have 206 bones! Teeth are bones too. I also learned the months — there are twelve months in a year.\n\nMy brother goes to school every day. He reads books and writes stories. He has many friends.\n\nMy birthday is in June. That is next month! I can't wait!\n\nGoodnight, Diary!", topic: "Review" },
    comprehension: [
      { q: "What day is it?", type: "mc", options: ["Monday", "Wednesday", "Friday", "Sunday"], answer: 2, explanation: "'Today is Friday.'" },
      { q: "What is the weather like?", type: "mc", options: ["Rainy", "Cloudy", "Sunny and warm", "Snowy"], answer: 2, explanation: "'It is sunny and warm.'" },
      { q: "On Wednesday it was sunny. True or False?", type: "tf", answer: "false", explanation: "'On Wednesday, it was rainy.'" },
      { q: "How many bones do we have?", type: "mc", options: ["106", "156", "206", "306"], answer: 2, explanation: "'We have 206 bones!'" },
      { q: "When is the child's birthday?", type: "mc", options: ["May", "June", "July", "August"], answer: 1, explanation: "'My birthday is in June.'" },
      { q: "What did the child build with blocks?", type: "mc", options: ["A house", "A tower", "A castle", "A car"], answer: 2, explanation: "'Made a castle!'" }
    ],
    grammar: { explanation: "Week 2 Review:\n\n1. Present Simple: He goes / She reads / I play\n2. Plurals: hand → hands, tooth → teeth, box → boxes\n3. This (one, near) / That (one, far) / These (many, near) / Those (many, far)\n4. Prepositions: in, on, under, next to\n5. Weather: It is sunny / rainy / windy / snowy / hot / cold\n6. Days: on Monday | Months: in June | Seasons: in summer", exercises: [
        { q: "She ___ books every day.", options: ["read", "reads"], answer: 1, explanation: "She → reads." },
        { q: "One foot, two ___.", options: ["foots", "feet", "feets"], answer: 1, explanation: "Irregular: foot → feet." },
        { q: "___ is my pencil here.", options: ["This", "That", "Those"], answer: 0, explanation: "One + near → This." },
        { q: "The cat is ___ the table.", options: ["in", "on", "under"], answer: 2, explanation: "Below → under." },
        { q: "It is ☀️. It is ___.", options: ["rainy", "sunny", "snowy"], answer: 1, explanation: "☀️ = sunny." },
        { q: "My birthday is ___ May.", options: ["in", "on", "at"], answer: 0, explanation: "Month → in." }
      ]
    },
    vocabulary: [
      { word: "diary", meaning: "a book where you write about your day", synonym: "journal", example: "Dear Diary..." },
      { word: "castle", meaning: "a large strong building with tall walls", synonym: "fort", example: "I made a castle with blocks." },
      { word: "stayed", meaning: "did not leave; remained in a place", synonym: "remained", example: "I stayed inside because of rain." },
      { word: "inside", meaning: "in a room or building; not outside", synonym: "indoors", example: "I stayed inside." },
      { word: "can't wait", meaning: "very excited about something coming soon", synonym: "excited", example: "I can't wait for my birthday!" }
    ],
    quiz: [
      { q: "He ___ football every day.", options: ["play", "plays"], answer: 1, explanation: "He → plays." },
      { q: "One child, two ___.", options: ["childs", "children"], answer: 1, explanation: "Irregular: children." },
      { q: "___ are my shoes over there.", options: ["This", "These", "Those"], answer: 2, explanation: "Many + far → Those." },
      { q: "It is 🌧️. It is ___.", options: ["sunny", "rainy", "windy"], answer: 1, explanation: "🌧️ = rainy." },
      { q: "I play football ___ Saturday.", options: ["in", "on", "at"], answer: 1, explanation: "Day → on." },
      { q: "The bird is ___ the tree.", options: ["in", "on", "under"], answer: 0, explanation: "Inside → in." }
    ]
  },
  // ===================== WEEK 3: GROWING SKILLS =====================
  // DAY 15
  { day: 15, week: 3, title: "My House", objective: "Learn room names and use there is/are", grammarFocus: "Rooms + There is/are",
    reading: { text: "This is my house. It is not very big, but I like it.\n\nThere are six rooms in my house. There is a living room. We watch TV there. There is a kitchen. Mum cooks there. There are three bedrooms. I share a bedroom with my brother.\n\nThere is one bathroom. There is a bath and a shower in the bathroom. There is also a small garden outside.\n\nIn my bedroom, there is a bed, a desk, and a wardrobe. There are some posters on the wall. My favorite poster is a picture of a football player.\n\nI like my house because my family is there!", topic: "Home" },
    comprehension: [
      { q: "How many rooms are in the house?", type: "mc", options: ["Four", "Five", "Six", "Seven"], answer: 2, explanation: "'There are six rooms.'" },
      { q: "Who does the child share a room with?", type: "mc", options: ["Sister", "Brother", "Nobody", "Dog"], answer: 1, explanation: "'I share a bedroom with my brother.'" },
      { q: "There are two bathrooms. True or False?", type: "tf", answer: "false", explanation: "'There is one bathroom.' Only one." },
      { q: "What is on the wall in the bedroom?", type: "mc", options: ["Photos", "Posters", "Paintings", "Maps"], answer: 1, explanation: "'There are some posters on the wall.'" },
      { q: "What is the favorite poster of?", type: "mc", options: ["A singer", "A car", "A football player", "An animal"], answer: 2, explanation: "'A picture of a football player.'" },
      { q: "Why does the child like the house?", type: "mc", options: ["It is big", "It has a pool", "Family is there", "It is new"], answer: 2, explanation: "'My family is there!'" }
    ],
    grammar: { explanation: "Rooms in a house:\n🛋️ living room — where you sit and watch TV\n🍳 kitchen — where you cook food\n🛏️ bedroom — where you sleep\n🚿 bathroom — where you wash\n🌳 garden — outside area with grass\n\nThere is + one thing:\n• There is a kitchen.\nThere are + more than one:\n• There are three bedrooms.", exercises: [
        { q: "There ___ a kitchen in my house.", options: ["is", "are"], answer: 0, explanation: "One kitchen → is." },
        { q: "There ___ two bedrooms.", options: ["is", "are"], answer: 1, explanation: "Two → are." },
        { q: "There ___ a garden outside.", options: ["is", "are"], answer: 0, explanation: "One garden → is." },
        { q: "There ___ five rooms.", options: ["is", "are"], answer: 1, explanation: "Five → are." },
        { q: "We cook in the ___.", options: ["bedroom", "kitchen", "bathroom"], answer: 1, explanation: "Kitchen = where we cook." }
      ]
    },
    vocabulary: [
      { word: "living room", meaning: "room where you sit, relax, and watch TV", synonym: "lounge", example: "We watch TV in the living room." },
      { word: "kitchen", meaning: "room where you cook food", synonym: "—", example: "Mum cooks in the kitchen." },
      { word: "bedroom", meaning: "room where you sleep", synonym: "—", example: "I share a bedroom with my brother." },
      { word: "bathroom", meaning: "room with a bath, shower, and toilet", synonym: "—", example: "There is one bathroom." },
      { word: "garden", meaning: "area outside with grass and plants", synonym: "yard", example: "There is a small garden." }
    ],
    quiz: [
      { q: "There ___ three cats.", options: ["is", "are"], answer: 1, explanation: "Three → are." },
      { q: "You sleep in a ___.", options: ["kitchen", "bathroom", "bedroom"], answer: 2, explanation: "Bedroom = where you sleep." },
      { q: "There ___ a table in the kitchen.", options: ["is", "are"], answer: 0, explanation: "One table → is." },
      { q: "You cook in a ___.", options: ["living room", "kitchen", "garden"], answer: 1, explanation: "Kitchen = cooking room." }
    ]
  },

  // DAY 16
  { day: 16, week: 3, title: "Shopping", objective: "Buy things and ask about prices", grammarFocus: "How much is it? + Numbers 11-100",
    reading: { text: "Mia goes to the shop with her dad.\n\n\"How much is this notebook?\" Mia asks. \"It is two pounds,\" says the shopkeeper.\n\n\"How much are these pencils?\" \"They are one pound for five pencils.\"\n\n\"How much is that ruler?\" \"It is fifty pence.\"\n\nMia buys the notebook, the pencils, and the ruler. The total is three pounds fifty.\n\nDad also buys a newspaper. It costs one pound. And some milk — that is one pound twenty.\n\n\"How much is everything?\" Dad asks. \"Five pounds seventy, please,\" says the shopkeeper. Dad pays with a ten pound note and gets change.", topic: "Shopping" },
    comprehension: [
      { q: "How much is the notebook?", type: "mc", options: ["One pound", "Two pounds", "Three pounds", "Five pounds"], answer: 1, explanation: "'It is two pounds.'" },
      { q: "How much is the ruler?", type: "mc", options: ["20p", "50p", "75p", "£1"], answer: 1, explanation: "'Fifty pence.'" },
      { q: "Five pencils cost two pounds. True or False?", type: "tf", answer: "false", explanation: "'One pound for five pencils.' Not two." },
      { q: "How much is everything?", type: "mc", options: ["£3.50", "£4.70", "£5.70", "£7.50"], answer: 2, explanation: "'Five pounds seventy.'" },
      { q: "What does Dad buy?", type: "mc", options: ["A book and juice", "A newspaper and milk", "Bread and cheese", "A pen and paper"], answer: 1, explanation: "'A newspaper and some milk.'" },
      { q: "How does Dad pay?", type: "mc", options: ["With coins", "With a card", "With a ten pound note", "With a five pound note"], answer: 2, explanation: "'Dad pays with a ten pound note.'" }
    ],
    grammar: { explanation: "Asking about prices:\n\nHow much is + one thing:\n• How much is this book?\n• It is three pounds.\n\nHow much are + many things:\n• How much are these pens?\n• They are two pounds.\n\nBig numbers:\n11 eleven, 12 twelve, 13 thirteen, 14 fourteen, 15 fifteen\n20 twenty, 30 thirty, 40 forty, 50 fifty\n60 sixty, 70 seventy, 80 eighty, 90 ninety, 100 one hundred\n\nPrices: £2.50 = two pounds fifty", exercises: [
        { q: "How much ___ this book?", options: ["is", "are"], answer: 0, explanation: "One book → is." },
        { q: "How much ___ these shoes?", options: ["is", "are"], answer: 1, explanation: "Shoes (many) → are." },
        { q: "30 = ___.", options: ["thirteen", "thirty", "three"], answer: 1, explanation: "30 = thirty." },
        { q: "50 = ___.", options: ["fifteen", "fifty", "five"], answer: 1, explanation: "50 = fifty." },
        { q: "£4.20 = four pounds ___.", options: ["twelve", "twenty", "two"], answer: 1, explanation: "£4.20 = four pounds twenty." }
      ]
    },
    vocabulary: [
      { word: "shopkeeper", meaning: "person who works in a shop", synonym: "shop assistant", example: "The shopkeeper says hello." },
      { word: "total", meaning: "the full price of everything", synonym: "sum", example: "The total is five pounds." },
      { word: "costs", meaning: "has a price of", synonym: "is priced at", example: "The newspaper costs one pound." },
      { word: "change", meaning: "money you get back when you pay too much", synonym: "—", example: "Dad gets change." },
      { word: "pence", meaning: "small British money (100 pence = 1 pound)", synonym: "p", example: "The ruler is fifty pence." }
    ],
    quiz: [
      { q: "How much ___ this toy?", options: ["is", "are"], answer: 0, explanation: "One → is." },
      { q: "20 = ___.", options: ["twelve", "twenty", "two"], answer: 1, explanation: "20 = twenty." },
      { q: "'Total' means the ___ price.", options: ["small", "full", "first"], answer: 1, explanation: "Total = everything added up." },
      { q: "100 pence = ___ pound.", options: ["one", "ten", "fifty"], answer: 0, explanation: "100p = £1." }
    ]
  },

  // DAY 17
  { day: 17, week: 3, title: "Sports I Play", objective: "Talk about sports using play/go/do", grammarFocus: "I play / I go / I do + sport",
    reading: { text: "Children love sports! But which word do we use — play, go, or do?\n\nWe say PLAY for ball sports and team sports:\nI play football. She plays basketball. They play tennis.\n\nWe say GO for sports ending in -ing:\nI go swimming. He goes running. We go cycling.\n\nWe say DO for other sports and activities:\nI do karate. She does gymnastics. They do yoga.\n\nAli plays football every Saturday. He is in the school team. Mia goes swimming three times a week. She is a fast swimmer. Tom does karate on Mondays. He has a yellow belt.\n\nSports are good for your body and your mind!", topic: "Sports" },
    comprehension: [
      { q: "Which word do we use with football?", type: "mc", options: ["Go", "Do", "Play", "Make"], answer: 2, explanation: "'We say PLAY for ball sports: play football.'" },
      { q: "Which word do we use with swimming?", type: "mc", options: ["Play", "Go", "Do", "Have"], answer: 1, explanation: "'We say GO for -ing sports: go swimming.'" },
      { q: "We say 'play karate'. True or False?", type: "tf", answer: "false", explanation: "We say 'do karate,' not 'play karate.'" },
      { q: "How often does Ali play football?", type: "mc", options: ["Every day", "Every Saturday", "Every Sunday", "Twice a week"], answer: 1, explanation: "'Ali plays football every Saturday.'" },
      { q: "How often does Mia swim?", type: "mc", options: ["Once a week", "Twice a week", "Three times a week", "Every day"], answer: 2, explanation: "'Three times a week.'" },
      { q: "What color belt does Tom have?", type: "mc", options: ["White", "Yellow", "Green", "Black"], answer: 1, explanation: "'He has a yellow belt.'" }
    ],
    grammar: { explanation: "Sports verbs:\n\nPLAY + ball/team sports:\n⚽ play football\n🏀 play basketball\n🎾 play tennis\n🏐 play volleyball\n\nGO + -ing sports:\n🏊 go swimming\n🏃 go running\n🚴 go cycling\n⛷️ go skiing\n\nDO + other sports:\n🥋 do karate\n🤸 do gymnastics\n🧘 do yoga\n🥊 do boxing", exercises: [
        { q: "I ___ football.", options: ["play", "go", "do"], answer: 0, explanation: "Ball sport → play football." },
        { q: "She ___ swimming.", options: ["plays", "goes", "does"], answer: 1, explanation: "-ing sport → goes swimming." },
        { q: "He ___ karate.", options: ["plays", "goes", "does"], answer: 2, explanation: "Other sport → does karate." },
        { q: "We ___ tennis every week.", options: ["play", "go", "do"], answer: 0, explanation: "Ball sport → play tennis." },
        { q: "I ___ cycling on Saturdays.", options: ["play", "go", "do"], answer: 1, explanation: "-ing sport → go cycling." }
      ]
    },
    vocabulary: [
      { word: "team", meaning: "a group of people who play together", synonym: "squad", example: "He is in the school team." },
      { word: "swimming", meaning: "moving through water using your body", synonym: "—", example: "Mia goes swimming." },
      { word: "cycling", meaning: "riding a bicycle", synonym: "biking", example: "I go cycling." },
      { word: "karate", meaning: "a sport from Japan where you kick and punch", synonym: "martial art", example: "Tom does karate." },
      { word: "gymnastics", meaning: "a sport with jumping, rolling, and balancing", synonym: "—", example: "She does gymnastics." }
    ],
    quiz: [
      { q: "I ___ basketball.", options: ["play", "go", "do"], answer: 0, explanation: "Ball sport → play." },
      { q: "She ___ running.", options: ["plays", "goes", "does"], answer: 1, explanation: "-ing → goes." },
      { q: "A 'team' is a ___ of players.", options: ["pair", "group", "family"], answer: 1, explanation: "Team = group playing together." },
      { q: "He ___ yoga.", options: ["plays", "goes", "does"], answer: 2, explanation: "Other sport → does." }
    ]
  },

  // DAY 18
  { day: 18, week: 3, title: "Telling the Time", objective: "Tell the time using o'clock and half past", grammarFocus: "What time is it? + o'clock, half past",
    reading: { text: "Can you tell the time? Let's learn!\n\nIt is seven o'clock. 🕖 Time to wake up!\nIt is half past seven. 🕢 Time for breakfast.\nIt is eight o'clock. 🕗 Time to go to school.\nIt is half past twelve. 🕧 Time for lunch!\nIt is three o'clock. 🕒 School is finished.\nIt is half past five. 🕠 Time for dinner.\nIt is eight o'clock. 🕗 Time for bed!\n\nWe use 'o'clock' for the exact hour: 2:00, 3:00, 4:00.\nWe use 'half past' for thirty minutes past: 2:30, 3:30, 4:30.\n\nWhat time do you wake up? What time do you go to bed?", topic: "Time" },
    comprehension: [
      { q: "What time is breakfast?", type: "mc", options: ["7:00", "7:30", "8:00", "8:30"], answer: 1, explanation: "'Half past seven' = 7:30." },
      { q: "What time does school start?", type: "mc", options: ["7:30", "8:00", "8:30", "9:00"], answer: 1, explanation: "'Eight o'clock' = 8:00." },
      { q: "Lunch is at half past eleven. True or False?", type: "tf", answer: "false", explanation: "Lunch is at 'half past twelve' = 12:30." },
      { q: "What time does school finish?", type: "mc", options: ["2:00", "2:30", "3:00", "3:30"], answer: 2, explanation: "'Three o'clock.'" },
      { q: "'Half past five' means ___.", options: ["5:00", "5:15", "5:30", "5:45"], answer: 2, explanation: "Half past = :30. So 5:30." },
      { q: "What time is bedtime?", type: "mc", options: ["7:00", "7:30", "8:00", "8:30"], answer: 2, explanation: "'Eight o'clock' for bed." }
    ],
    grammar: { explanation: "Telling the time:\n\nO'clock = exact hour (:00)\n• 1:00 = one o'clock\n• 3:00 = three o'clock\n• 7:00 = seven o'clock\n\nHalf past = thirty minutes (:30)\n• 1:30 = half past one\n• 3:30 = half past three\n• 7:30 = half past seven\n\nQuestion: What time is it?\nAnswer: It is three o'clock. / It is half past three.\n\nQuestion: What time do you wake up?\nAnswer: I wake up at seven o'clock.", exercises: [
        { q: "3:00 = three ___.", options: ["half past", "o'clock", "thirty"], answer: 1, explanation: "Exact hour → o'clock." },
        { q: "6:30 = half past ___.", options: ["five", "six", "seven"], answer: 1, explanation: "6:30 = half past six." },
        { q: "What time is it? 9:00 = ___.", options: ["half past nine", "nine o'clock", "nine thirty"], answer: 1, explanation: "9:00 = nine o'clock." },
        { q: "What time is it? 2:30 = ___.", options: ["two o'clock", "half past two", "half past twelve"], answer: 1, explanation: "2:30 = half past two." },
        { q: "I go to school ___ eight o'clock.", options: ["in", "on", "at"], answer: 2, explanation: "Time → 'at': at eight o'clock." }
      ]
    },
    vocabulary: [
      { word: "o'clock", meaning: "used to say the exact hour", synonym: "—", example: "It is seven o'clock." },
      { word: "half past", meaning: "thirty minutes after the hour", synonym: "—", example: "It is half past three." },
      { word: "wake up", meaning: "stop sleeping", synonym: "get up", example: "I wake up at seven." },
      { word: "time", meaning: "what a clock shows (hours and minutes)", synonym: "—", example: "What time is it?" },
      { word: "bedtime", meaning: "the time you go to sleep", synonym: "—", example: "Bedtime is at eight o'clock." }
    ],
    quiz: [
      { q: "4:00 = four ___.", options: ["half past", "o'clock"], answer: 1, explanation: "Exact hour → o'clock." },
      { q: "10:30 = ___ past ten.", options: ["quarter", "half", "full"], answer: 1, explanation: ":30 = half past." },
      { q: "I wake up ___ seven.", options: ["in", "on", "at"], answer: 2, explanation: "Time → at." },
      { q: "'Half past' means ___ minutes.", options: ["15", "30", "45"], answer: 1, explanation: "Half past = 30 minutes." }
    ]
  },

  // DAY 19
  { day: 19, week: 3, title: "Feelings and Emotions", objective: "Express feelings using 'I am/feel + adjective'", grammarFocus: "I am / I feel + feeling adjective",
    reading: { text: "How are you feeling today?\n\nAli is happy because it is his birthday! 😊\nMia is sad because her cat is sick. 😢\nTom is scared because there is a spider! 😱\nSara is angry because her brother broke her toy. 😠\nNoah is tired because he slept late. 😴\nLina is excited because she is going to the cinema! 🤩\nAdam is hungry because he didn't eat breakfast. 🍽️\nZara is bored because there is nothing to do. 😐\n\nFeelings change during the day. In the morning you might feel tired. After breakfast, you feel better. After playing with friends, you feel happy!", topic: "Feelings" },
    comprehension: [
      { q: "Why is Ali happy?", type: "mc", options: ["He got a gift", "It is his birthday", "School is finished", "He won a game"], answer: 1, explanation: "'Because it is his birthday!'" },
      { q: "Why is Mia sad?", type: "mc", options: ["She lost her phone", "Her friend moved", "Her cat is sick", "She failed a test"], answer: 2, explanation: "'Because her cat is sick.'" },
      { q: "Tom is excited. True or False?", type: "tf", answer: "false", explanation: "'Tom is scared because there is a spider.' Not excited." },
      { q: "Why is Noah tired?", type: "mc", options: ["He ran a lot", "He slept late", "He worked hard", "He is sick"], answer: 1, explanation: "'Because he slept late.'" },
      { q: "Why is Lina excited?", type: "mc", options: ["Going to school", "Going to the cinema", "Going to the park", "Going home"], answer: 1, explanation: "'Going to the cinema!'" },
      { q: "Do feelings change during the day?", type: "mc", options: ["No, never", "Yes, they do", "Only sometimes", "Only for children"], answer: 1, explanation: "'Feelings change during the day.'" }
    ],
    grammar: { explanation: "Talking about feelings:\n\nI am + feeling word:\n• I am happy. 😊\n• She is sad. 😢\n• He is tired. 😴\n\nI feel + feeling word:\n• I feel happy.\n• She feels scared.\n• He feels hungry.\n\nFeeling words:\nhappy 😊 sad 😢 angry 😠 scared 😱\ntired 😴 excited 🤩 bored 😐 hungry 🍽️\nthirsty 🥤 worried 😟 surprised 😲 proud 🏆\n\nAsking: How are you? / How do you feel?", exercises: [
        { q: "She is ___. 😢", options: ["happy", "sad", "angry"], answer: 1, explanation: "😢 = sad." },
        { q: "He feels ___. 😴", options: ["excited", "tired", "scared"], answer: 1, explanation: "😴 = tired." },
        { q: "I am ___ because I have no food.", options: ["thirsty", "hungry", "tired"], answer: 1, explanation: "No food → hungry." },
        { q: "She is ___ because she got a surprise. 😲", options: ["bored", "angry", "surprised"], answer: 2, explanation: "Got a surprise → surprised." },
        { q: "He is ___ because he won the race. 🏆", options: ["sad", "scared", "proud"], answer: 2, explanation: "Won → proud." }
      ]
    },
    vocabulary: [
      { word: "happy", meaning: "feeling good and pleased 😊", synonym: "glad", example: "Ali is happy." },
      { word: "sad", meaning: "not happy; feeling bad 😢", synonym: "unhappy", example: "Mia is sad." },
      { word: "scared", meaning: "afraid; feeling fear 😱", synonym: "frightened", example: "Tom is scared." },
      { word: "excited", meaning: "very happy about something coming 🤩", synonym: "thrilled", example: "Lina is excited!" },
      { word: "bored", meaning: "not interested; nothing fun to do 😐", synonym: "dull", example: "Zara is bored." }
    ],
    quiz: [
      { q: "😊 = ___.", options: ["sad", "happy", "angry"], answer: 1, explanation: "😊 = happy." },
      { q: "'Scared' means ___.", options: ["happy", "afraid", "tired"], answer: 1, explanation: "Scared = afraid." },
      { q: "I feel ___ because I want water.", options: ["hungry", "thirsty", "tired"], answer: 1, explanation: "Want water → thirsty." },
      { q: "'Excited' means very happy about ___.", options: ["the past", "nothing", "something coming"], answer: 2, explanation: "Excited = happy about something ahead." }
    ]
  },

  // DAY 20
  { day: 20, week: 3, title: "Helping at Home", objective: "Describe what is happening now", grammarFocus: "Present Continuous: am/is/are + -ing",
    reading: { text: "The Ali family is very busy today. Everyone is helping at home.\n\nMum is cleaning the kitchen. She is washing the dishes. Dad is fixing the garden fence. He is using a hammer.\n\nSara is tidying her bedroom. She is putting her clothes in the wardrobe. Her brother Omar is vacuuming the living room.\n\nThe baby is not helping — she is sleeping! The cat is sitting on the sofa, watching everyone.\n\n\"What are you doing?\" Mum asks Sara. \"I am cleaning my room!\" Sara says proudly.\n\nAfter cleaning, they all sit together and eat cake. Hard work deserves a reward!", topic: "Home Chores" },
    comprehension: [
      { q: "What is Mum doing?", type: "mc", options: ["Cooking", "Cleaning the kitchen", "Reading", "Sleeping"], answer: 1, explanation: "'Mum is cleaning the kitchen.'" },
      { q: "What is Dad fixing?", type: "mc", options: ["The car", "The door", "The fence", "The roof"], answer: 2, explanation: "'Dad is fixing the garden fence.'" },
      { q: "The baby is helping too. True or False?", type: "tf", answer: "false", explanation: "'The baby is not helping — she is sleeping!'" },
      { q: "What is Omar doing?", type: "mc", options: ["Cooking", "Tidying", "Vacuuming", "Sleeping"], answer: 2, explanation: "'Omar is vacuuming the living room.'" },
      { q: "What is the cat doing?", type: "mc", options: ["Running", "Sleeping", "Sitting and watching", "Eating"], answer: 2, explanation: "'The cat is sitting on the sofa, watching everyone.'" },
      { q: "What do they eat after cleaning?", type: "mc", options: ["Pizza", "Biscuits", "Cake", "Sandwiches"], answer: 2, explanation: "'They eat cake.'" }
    ],
    grammar: { explanation: "Present Continuous = happening RIGHT NOW:\n\nam/is/are + verb-ing\n\n• I am cleaning. (I'm cleaning)\n• He is cooking. (He's cooking)\n• She is reading. (She's reading)\n• They are playing. (They're playing)\n\nSpelling:\n• Most verbs: add -ing → wash → washing\n• Ends in -e: remove e → make → making\n• Short verbs: double last letter → sit → sitting\n\nQuestion: What are you doing?\nAnswer: I am reading a book.", exercises: [
        { q: "She ___ the dishes.", options: ["is washing", "are washing", "am washing"], answer: 0, explanation: "She → is washing." },
        { q: "They ___ football.", options: ["is playing", "are playing", "am playing"], answer: 1, explanation: "They → are playing." },
        { q: "I ___ a book.", options: ["is reading", "are reading", "am reading"], answer: 2, explanation: "I → am reading." },
        { q: "He is ___ the floor. (mop)", options: ["mopping", "moping", "moping"], answer: 0, explanation: "Mop → mopping (double p)." },
        { q: "She is ___ a cake. (make)", options: ["makeing", "making", "makking"], answer: 1, explanation: "Make → remove e → making." }
      ]
    },
    vocabulary: [
      { word: "cleaning", meaning: "making something not dirty", synonym: "tidying", example: "Mum is cleaning the kitchen." },
      { word: "washing", meaning: "using water to clean something", synonym: "—", example: "She is washing the dishes." },
      { word: "fixing", meaning: "making something broken work again", synonym: "repairing", example: "Dad is fixing the fence." },
      { word: "vacuuming", meaning: "using a machine to clean the floor", synonym: "hoovering", example: "Omar is vacuuming the living room." },
      { word: "reward", meaning: "something nice you get for doing well", synonym: "prize", example: "Hard work deserves a reward!" }
    ],
    quiz: [
      { q: "She ___ cooking.", options: ["am", "is", "are"], answer: 1, explanation: "She → is." },
      { q: "'Fixing' means ___.", options: ["breaking", "repairing", "buying"], answer: 1, explanation: "Fixing = repairing." },
      { q: "I ___ homework now.", options: ["am doing", "is doing", "are doing"], answer: 0, explanation: "I → am doing." },
      { q: "'Reward' is something nice for ___.", options: ["being bad", "doing well", "sleeping"], answer: 1, explanation: "Reward = prize for good work." }
    ]
  },

  // DAY 21 — REVIEW
  { day: 21, week: 3, title: "Week 3 Review!", objective: "Review rooms, shopping, sports, time, feelings, present continuous", grammarFocus: "Week 3 Review",
    reading: { text: "It is Saturday morning. It is half past nine. The weather is sunny.\n\nI am sitting in the living room. I feel happy because there is no school today!\n\nMy brother is playing football in the garden. He plays football every Saturday. He goes swimming on Tuesdays too.\n\nMy mum is in the kitchen. She is making sandwiches. \"How much milk do we have?\" she asks Dad. \"There is one bottle,\" he says.\n\nLater, we are going to the shop. I want to buy a new book. Books are usually three or four pounds. I have five pounds, so I have enough!\n\nI am excited about today. We are going to do many fun things!", topic: "Review" },
    comprehension: [
      { q: "What time is it?", type: "mc", options: ["9:00", "9:30", "10:00", "10:30"], answer: 1, explanation: "'Half past nine' = 9:30." },
      { q: "How does the child feel?", type: "mc", options: ["Sad", "Tired", "Happy", "Scared"], answer: 2, explanation: "'I feel happy.'" },
      { q: "The brother is playing basketball. True or False?", type: "tf", answer: "false", explanation: "He is playing football, not basketball." },
      { q: "Where is Mum?", type: "mc", options: ["Living room", "Kitchen", "Bedroom", "Garden"], answer: 1, explanation: "'My mum is in the kitchen.'" },
      { q: "How much money does the child have?", type: "mc", options: ["Three pounds", "Four pounds", "Five pounds", "Six pounds"], answer: 2, explanation: "'I have five pounds.'" },
      { q: "When does the brother go swimming?", type: "mc", options: ["Mondays", "Tuesdays", "Wednesdays", "Thursdays"], answer: 1, explanation: "'On Tuesdays.'" }
    ],
    grammar: { explanation: "Week 3 Review:\n\n1. Rooms: living room, kitchen, bedroom, bathroom, garden\n2. There is (one) / There are (many)\n3. How much is...? Prices and numbers to 100\n4. Sports: play football, go swimming, do karate\n5. Time: o'clock (3:00) / half past (3:30) / at + time\n6. Feelings: happy, sad, scared, tired, excited, bored\n7. Present continuous: I am reading / She is cooking (now)", exercises: [
        { q: "There ___ a book on the desk.", options: ["is", "are"], answer: 0, explanation: "One → is." },
        { q: "How much ___ these shoes?", options: ["is", "are"], answer: 1, explanation: "Many → are." },
        { q: "I ___ football.", options: ["play", "go", "do"], answer: 0, explanation: "Ball sport → play." },
        { q: "5:30 = half past ___.", options: ["four", "five", "six"], answer: 1, explanation: "5:30 = half past five." },
        { q: "She feels ___. 😢", options: ["happy", "sad", "excited"], answer: 1, explanation: "😢 = sad." },
        { q: "He ___ cooking now.", options: ["am", "is", "are"], answer: 1, explanation: "He → is." }
      ]
    },
    vocabulary: [
      { word: "enough", meaning: "as much as you need", synonym: "sufficient", example: "I have enough money!" },
      { word: "bottle", meaning: "a container for liquids", synonym: "—", example: "There is one bottle of milk." },
      { word: "later", meaning: "after some time; not now", synonym: "after", example: "Later, we are going to the shop." },
      { word: "usually", meaning: "most of the time", synonym: "normally", example: "Books usually cost three pounds." },
      { word: "fun", meaning: "enjoyable; making you happy", synonym: "enjoyable", example: "We are going to do fun things!" }
    ],
    quiz: [
      { q: "We cook in the ___.", options: ["bedroom", "kitchen", "garden"], answer: 1, explanation: "Kitchen = cooking room." },
      { q: "8:00 = eight ___.", options: ["half past", "o'clock", "thirty"], answer: 1, explanation: "Exact hour → o'clock." },
      { q: "She ___ swimming.", options: ["plays", "goes", "does"], answer: 1, explanation: "-ing sport → goes." },
      { q: "I ___ cleaning right now.", options: ["am", "is", "are"], answer: 0, explanation: "I → am." },
      { q: "😱 = ___.", options: ["happy", "tired", "scared"], answer: 2, explanation: "😱 = scared." },
      { q: "There ___ five books.", options: ["is", "are"], answer: 1, explanation: "Five → are." }
    ]
  },

  // ===================== WEEK 4: PUTTING IT TOGETHER =====================
  // DAYS 22-30 (same quality, completing the 30)
  { day: 22, week: 4, title: "A Trip to the Zoo", objective: "Tell a story about the past using was/were", grammarFocus: "Past Simple: was / were",
    reading: { text: "Last Saturday, our class went to the zoo. It was a sunny day and we were very excited!\n\nFirst, we saw the lions. They were big and strong. One lion was sleeping under a tree. It was very lazy!\n\nThen we went to see the penguins. They were funny! They were walking in a line. The water in their pool was very cold.\n\nThe monkeys were the best! They were jumping and playing. One baby monkey was sitting on its mum's back. It was so cute!\n\nWe were at the zoo for four hours. It was a wonderful day. Everyone was happy. Our teacher, Miss Brown, was proud of us because we were well-behaved.\n\n\"That was the best trip ever!\" said my friend Tom.", topic: "Trips" },
    comprehension: [
      { q: "When did they go to the zoo?", type: "mc", options: ["Last Friday", "Last Saturday", "Last Sunday", "Last Monday"], answer: 1, explanation: "'Last Saturday.'" },
      { q: "What was the lion doing?", type: "mc", options: ["Eating", "Running", "Sleeping", "Swimming"], answer: 2, explanation: "'One lion was sleeping.'" },
      { q: "The monkeys were boring. True or False?", type: "tf", answer: "false", explanation: "'The monkeys were the best!' Not boring." },
      { q: "How long were they at the zoo?", type: "mc", options: ["Two hours", "Three hours", "Four hours", "Five hours"], answer: 2, explanation: "'Four hours.'" },
      { q: "Why was Miss Brown proud?", type: "mc", options: ["They were fast", "They were well-behaved", "They were quiet", "They were smart"], answer: 1, explanation: "'Because we were well-behaved.'" },
      { q: "Who said it was the best trip?", type: "mc", options: ["The teacher", "Tom", "The child", "Mum"], answer: 1, explanation: "'Said my friend Tom.'" }
    ],
    grammar: { explanation: "Was / Were — past of am/is/are:\n\nI was → I was happy.\nHe was → He was tired.\nShe was → She was excited.\nIt was → It was sunny.\n\nWe were → We were at the zoo.\nYou were → You were brave.\nThey were → They were funny.\n\nNegative: was not (wasn't) / were not (weren't)\n• It wasn't cold.\n• They weren't sad.", exercises: [
        { q: "It ___ a sunny day.", options: ["was", "were"], answer: 0, explanation: "It → was." },
        { q: "They ___ very excited.", options: ["was", "were"], answer: 1, explanation: "They → were." },
        { q: "The lion ___ sleeping.", options: ["was", "were"], answer: 0, explanation: "The lion = it → was." },
        { q: "We ___ at the zoo for four hours.", options: ["was", "were"], answer: 1, explanation: "We → were." },
        { q: "I ___ very happy.", options: ["was", "were"], answer: 0, explanation: "I → was." }
      ]
    },
    vocabulary: [
      { word: "zoo", meaning: "a place where wild animals are kept for people to see", synonym: "animal park", example: "We went to the zoo." },
      { word: "penguins", meaning: "black and white birds that swim but can't fly", synonym: "—", example: "The penguins were funny." },
      { word: "monkeys", meaning: "animals that can climb trees and are very playful", synonym: "—", example: "The monkeys were jumping." },
      { word: "well-behaved", meaning: "acting nicely and following rules", synonym: "good", example: "We were well-behaved." },
      { word: "cute", meaning: "attractive in a sweet way", synonym: "adorable", example: "The baby monkey was cute!" }
    ],
    quiz: [
      { q: "She ___ happy yesterday.", options: ["was", "were"], answer: 0, explanation: "She → was." },
      { q: "'Well-behaved' means ___.", options: ["naughty", "acting nicely", "tired"], answer: 1, explanation: "Well-behaved = good behavior." },
      { q: "We ___ at school.", options: ["was", "were"], answer: 1, explanation: "We → were." },
      { q: "'Cute' means ___.", options: ["ugly", "sweet and adorable", "big"], answer: 1, explanation: "Cute = sweet-looking." }
    ]
  },

  { day: 23, week: 4, title: "My Birthday", objective: "Tell stories about the past using regular -ed verbs", grammarFocus: "Past Simple: regular verbs (-ed)",
    reading: { text: "Yesterday was my birthday! I turned nine years old.\n\nIn the morning, Mum cooked a special breakfast. She made pancakes with chocolate. I opened my presents before school. I received a new football and a book.\n\nAt school, my friends wished me happy birthday. My teacher, Mr Ali, smiled and said, \"Happy birthday!\" We played games at lunchtime.\n\nAfter school, we had a party at home. My friends arrived at four o'clock. We played musical chairs and danced to music. Mum baked a big chocolate cake with nine candles. I closed my eyes and wished for something special. Then I blowed — I mean blew — out all the candles!\n\nEveryone clapped and cheered. We all enjoyed the cake. It was delicious! My friends stayed until six o'clock.\n\nIt was the best birthday ever!", topic: "Celebrations" },
    comprehension: [
      { q: "How old did the child turn?", type: "mc", options: ["Eight", "Nine", "Ten", "Eleven"], answer: 1, explanation: "'I turned nine years old.'" },
      { q: "What did Mum cook?", type: "mc", options: ["Eggs", "Toast", "Pancakes", "Cereal"], answer: 2, explanation: "'She made pancakes with chocolate.'" },
      { q: "The party was at a restaurant. True or False?", type: "tf", answer: "false", explanation: "'We had a party at home.' Not a restaurant." },
      { q: "What time did friends arrive?", type: "mc", options: ["3:00", "4:00", "5:00", "6:00"], answer: 1, explanation: "'Four o'clock.'" },
      { q: "How many candles were on the cake?", type: "mc", options: ["Eight", "Nine", "Ten", "Eleven"], answer: 1, explanation: "'Nine candles' (turning 9)." },
      { q: "What time did friends leave?", type: "mc", options: ["5:00", "5:30", "6:00", "7:00"], answer: 2, explanation: "'Stayed until six o'clock.'" }
    ],
    grammar: { explanation: "Past Simple with regular verbs → add -ed:\n\n• play → played\n• open → opened\n• arrive → arrived\n• dance → danced\n• clap → clapped\n• enjoy → enjoyed\n• wish → wished\n• stay → stayed\n• cook → cooked\n• smile → smiled\n\nRemember: For verbs ending in -e, just add -d:\ndance → danced, arrive → arrived, smile → smiled", exercises: [
        { q: "We ___ games at the party. (play)", options: ["play", "played", "playing"], answer: 1, explanation: "Past → played." },
        { q: "She ___ a cake. (bake)", options: ["bake", "baked", "baking"], answer: 1, explanation: "Past → baked." },
        { q: "I ___ my presents. (open)", options: ["open", "opened", "opening"], answer: 1, explanation: "Past → opened." },
        { q: "They ___ at four o'clock. (arrive)", options: ["arrive", "arrived", "arriving"], answer: 1, explanation: "Past → arrived." },
        { q: "Everyone ___ and cheered. (clap)", options: ["clap", "clapped", "clapping"], answer: 1, explanation: "Past → clapped (double p)." }
      ]
    },
    vocabulary: [
      { word: "presents", meaning: "gifts you receive on special days", synonym: "gifts", example: "I opened my presents." },
      { word: "candles", meaning: "thin sticks that burn with a flame on a cake", synonym: "—", example: "Nine candles on the cake." },
      { word: "musical chairs", meaning: "a party game with chairs and music", synonym: "—", example: "We played musical chairs." },
      { word: "wished", meaning: "wanted something to happen; hoped for", synonym: "hoped", example: "I wished for something special." },
      { word: "delicious", meaning: "very tasty and good to eat", synonym: "yummy", example: "The cake was delicious!" }
    ],
    quiz: [
      { q: "She ___ to music. (dance)", options: ["dance", "danced", "dancing"], answer: 1, explanation: "Past → danced." },
      { q: "'Presents' are ___.", options: ["food", "gifts", "games"], answer: 1, explanation: "Presents = gifts." },
      { q: "They ___ the cake. (enjoy)", options: ["enjoy", "enjoyed", "enjoying"], answer: 1, explanation: "Past → enjoyed." },
      { q: "'Delicious' means very ___.", options: ["cold", "tasty", "hot"], answer: 1, explanation: "Delicious = yummy." }
    ]
  },

  { day: 24, week: 4, title: "Seasons of the Year", objective: "Describe seasons and review adjectives", grammarFocus: "In + season + descriptive adjectives",
    reading: { text: "There are four seasons in the year. Each season is different and special.\n\nSpring is warm and fresh. The trees grow new green leaves. Beautiful flowers bloom. Baby lambs are born. I like spring because everything comes alive!\n\nSummer is hot and sunny. The days are long. We go to the beach and eat cold ice cream. I love summer because we have a long holiday!\n\nAutumn is cool and colorful. The leaves turn red, orange, and yellow. They fall from the trees. We collect them and make pictures. I like the beautiful colors.\n\nWinter is cold and dark. The days are short. Sometimes it snows! We wear warm coats, hats, and gloves. I like winter because of Christmas!\n\nEvery season is beautiful in its own way.", topic: "Seasons" },
    comprehension: [
      { q: "How is spring described?", type: "mc", options: ["Hot and dry", "Warm and fresh", "Cold and dark", "Cool and windy"], answer: 1, explanation: "'Spring is warm and fresh.'" },
      { q: "What happens to leaves in autumn?", type: "mc", options: ["They grow", "They stay green", "They change color and fall", "They become bigger"], answer: 2, explanation: "Leaves 'turn red, orange, and yellow. They fall.'" },
      { q: "Summer days are short. True or False?", type: "tf", answer: "false", explanation: "'The days are long' in summer. Short in winter." },
      { q: "What do we eat in summer?", type: "mc", options: ["Hot soup", "Cold ice cream", "Warm cake", "Hot chocolate"], answer: 1, explanation: "'We eat cold ice cream.'" },
      { q: "Why does the child like winter?", type: "mc", options: ["Swimming", "Long days", "Christmas", "Flowers"], answer: 2, explanation: "'Because of Christmas!'" },
      { q: "How are winter days described?", type: "mc", options: ["Long and hot", "Short and dark", "Warm and sunny", "Cool and colorful"], answer: 1, explanation: "'Cold and dark. The days are short.'" }
    ],
    grammar: { explanation: "Describing seasons with adjectives:\n\n🌸 Spring: warm, fresh, new, green, beautiful\n☀️ Summer: hot, sunny, long, bright\n🍂 Autumn: cool, colorful, windy, orange\n❄️ Winter: cold, dark, short, snowy\n\nWe use 'in' with seasons:\n• In spring, flowers bloom.\n• In summer, it is hot.\n\nTwo adjectives together:\n• Spring is warm and fresh.\n• Winter is cold and dark.", exercises: [
        { q: "Summer is ___ and sunny.", options: ["cold", "hot", "cool"], answer: 1, explanation: "Summer → hot." },
        { q: "Winter is cold and ___.", options: ["bright", "warm", "dark"], answer: 2, explanation: "Winter → cold and dark." },
        { q: "Leaves change color ___ autumn.", options: ["in", "on", "at"], answer: 0, explanation: "Season → in." },
        { q: "Autumn leaves are ___.", options: ["green", "blue", "colorful"], answer: 2, explanation: "Red, orange, yellow → colorful." },
        { q: "___ spring, flowers bloom.", options: ["In", "On", "At"], answer: 0, explanation: "Season → In spring." }
      ]
    },
    vocabulary: [
      { word: "bloom", meaning: "when flowers open up and show their colors", synonym: "blossom", example: "Flowers bloom in spring." },
      { word: "fresh", meaning: "new and clean feeling", synonym: "crisp", example: "Spring is warm and fresh." },
      { word: "collect", meaning: "to gather things together", synonym: "gather", example: "We collect leaves." },
      { word: "gloves", meaning: "things you wear on your hands to keep warm", synonym: "mittens", example: "We wear warm gloves." },
      { word: "alive", meaning: "living; full of life and energy", synonym: "living", example: "Everything comes alive in spring!" }
    ],
    quiz: [
      { q: "It is very hot ___ summer.", options: ["in", "on", "at"], answer: 0, explanation: "Season → in." },
      { q: "'Bloom' means flowers ___.", options: ["die", "open up", "fall"], answer: 1, explanation: "Bloom = flowers opening." },
      { q: "Autumn is ___ and colorful.", options: ["hot", "cool", "cold"], answer: 1, explanation: "Autumn → cool." },
      { q: "We wear ___ in winter to keep warm.", options: ["shorts", "sandals", "gloves"], answer: 2, explanation: "Gloves keep hands warm." }
    ]
  },

  { day: 25, week: 4, title: "Should and Shouldn't", objective: "Give advice about good habits", grammarFocus: "Should / Shouldn't — Advice",
    reading: { text: "Here are some rules for a healthy and happy life:\n\nYou should eat fruit and vegetables every day. You shouldn't eat too many sweets.\n\nYou should drink lots of water. You shouldn't drink too much fizzy juice.\n\nYou should exercise every day. You shouldn't sit all day watching TV.\n\nYou should brush your teeth twice a day. You shouldn't go to bed without brushing.\n\nYou should be kind to everyone. You shouldn't say mean things.\n\nYou should read books. You shouldn't spend all your time on screens.\n\nYou should sleep for ten hours every night. You shouldn't stay up too late.\n\nFollowing these rules will make you healthy and happy!", topic: "Health & Advice" },
    comprehension: [
      { q: "How often should you eat fruit?", type: "mc", options: ["Once a week", "Every day", "Only sometimes", "Never"], answer: 1, explanation: "'Eat fruit and vegetables every day.'" },
      { q: "Should you drink lots of fizzy juice?", type: "mc", options: ["Yes", "No", "Only at weekends", "Only at school"], answer: 1, explanation: "'You shouldn't drink too much fizzy juice.'" },
      { q: "You should sit all day watching TV. True or False?", type: "tf", answer: "false", explanation: "'You shouldn't sit all day watching TV.'" },
      { q: "How often should you brush your teeth?", type: "mc", options: ["Once", "Twice a day", "Three times", "Only at night"], answer: 1, explanation: "'Twice a day.'" },
      { q: "How many hours should you sleep?", type: "mc", options: ["Six", "Eight", "Ten", "Twelve"], answer: 2, explanation: "'Sleep for ten hours every night.'" },
      { q: "Should you be kind to people?", type: "mc", options: ["No", "Only to friends", "Yes, to everyone", "Only to family"], answer: 2, explanation: "'You should be kind to everyone.'" }
    ],
    grammar: { explanation: "Should — giving advice (good idea):\n• You should eat vegetables.\n• She should drink water.\n• They should exercise.\n\nShouldn't — giving advice (bad idea):\n• You shouldn't eat too many sweets.\n• He shouldn't stay up late.\n• We shouldn't waste water.\n\nShould + base verb (no -s, no -ing):\n• She should eats. ✗\n• She should eat. ✓", exercises: [
        { q: "You ___ brush your teeth.", options: ["should", "shouldn't"], answer: 0, explanation: "Good idea → should." },
        { q: "You ___ eat too many sweets.", options: ["should", "shouldn't"], answer: 1, explanation: "Bad idea → shouldn't." },
        { q: "She ___ drink water.", options: ["should", "shouldn't"], answer: 0, explanation: "Good → should." },
        { q: "He ___ stay up very late.", options: ["should", "shouldn't"], answer: 1, explanation: "Bad → shouldn't." },
        { q: "You ___ be kind to others.", options: ["should", "shouldn't"], answer: 0, explanation: "Good → should." }
      ]
    },
    vocabulary: [
      { word: "healthy", meaning: "good for your body; not sick", synonym: "fit", example: "Fruit is healthy for you." },
      { word: "exercise", meaning: "physical activity to keep your body strong", synonym: "work out", example: "You should exercise every day." },
      { word: "fizzy", meaning: "a drink with bubbles in it", synonym: "carbonated", example: "Don't drink too much fizzy juice." },
      { word: "screens", meaning: "TVs, phones, tablets, computers", synonym: "devices", example: "Don't spend all your time on screens." },
      { word: "mean", meaning: "unkind; not nice to others", synonym: "unkind", example: "You shouldn't say mean things." }
    ],
    quiz: [
      { q: "You ___ eat vegetables.", options: ["should", "shouldn't"], answer: 0, explanation: "Good advice → should." },
      { q: "'Mean' means ___.", options: ["kind", "unkind", "funny"], answer: 1, explanation: "Mean = not nice." },
      { q: "You ___ watch TV all day.", options: ["should", "shouldn't"], answer: 1, explanation: "Bad → shouldn't." },
      { q: "'Exercise' keeps your body ___.", options: ["weak", "strong", "tired"], answer: 1, explanation: "Exercise → strong body." }
    ]
  },

  { day: 26, week: 4, title: "I Want To...", objective: "Express wishes using 'want to + verb'", grammarFocus: "I want to + base verb",
    reading: { text: "What do you want to do when you grow up?\n\nOmar wants to be a pilot. He wants to fly big planes. He wants to visit many countries.\n\nLina wants to be a doctor. She wants to help sick people. She wants to work in a big hospital.\n\nAdam wants to be a chef. He wants to cook delicious food. He wants to open his own restaurant.\n\nMaya doesn't want to decide yet. \"I want to try many things first!\" she says. \"I want to travel, learn languages, and meet people from all over the world.\"\n\nTheir teacher says, \"You can be anything you want to be. But you need to work hard and never give up!\"", topic: "Dreams" },
    comprehension: [
      { q: "What does Omar want to be?", type: "mc", options: ["A doctor", "A pilot", "A chef", "A teacher"], answer: 1, explanation: "'Omar wants to be a pilot.'" },
      { q: "What does Lina want to do?", type: "mc", options: ["Cook food", "Fly planes", "Help sick people", "Teach children"], answer: 2, explanation: "'She wants to help sick people.'" },
      { q: "Adam wants to be a doctor. True or False?", type: "tf", answer: "false", explanation: "Adam wants to be a chef, not a doctor." },
      { q: "What does Adam want to open?", type: "mc", options: ["A school", "A hospital", "A restaurant", "A shop"], answer: 2, explanation: "'He wants to open his own restaurant.'" },
      { q: "What does Maya want to do first?", type: "mc", options: ["Decide now", "Try many things", "Stay at school", "Nothing"], answer: 1, explanation: "'I want to try many things first!'" },
      { q: "What does the teacher say you need?", type: "mc", options: ["Money", "Luck", "Hard work", "Friends"], answer: 2, explanation: "'You need to work hard and never give up!'" }
    ],
    grammar: { explanation: "Want to + base verb:\n\n• I want to be a doctor.\n• She wants to fly planes.\n• They want to travel.\n• He wants to cook food.\n\nDon't want to:\n• I don't want to decide yet.\n• She doesn't want to go home.\n\nQuestions:\n• What do you want to be?\n• Do you want to play?\n\nRemember: want + to + base verb\n• I want to goes. ✗\n• I want to go. ✓", exercises: [
        { q: "I want ___ a teacher.", options: ["be", "to be", "being"], answer: 1, explanation: "Want + to + base verb: to be." },
        { q: "She wants ___ a book.", options: ["read", "to read", "reading"], answer: 1, explanation: "Wants + to + base: to read." },
        { q: "He doesn't want ___ go home.", options: ["—", "to", "for"], answer: 1, explanation: "Want + to: doesn't want to go." },
        { q: "They want ___ football.", options: ["play", "to play", "playing"], answer: 1, explanation: "Want + to: to play." },
        { q: "Do you want ___ come?", options: ["—", "to", "for"], answer: 1, explanation: "Want + to: want to come." }
      ]
    },
    vocabulary: [
      { word: "pilot", meaning: "a person who flies an aeroplane", synonym: "—", example: "Omar wants to be a pilot." },
      { word: "chef", meaning: "a person who cooks food professionally", synonym: "cook", example: "Adam wants to be a chef." },
      { word: "restaurant", meaning: "a place where you pay to eat food", synonym: "eatery", example: "He wants to open a restaurant." },
      { word: "decide", meaning: "to choose; to make up your mind", synonym: "choose", example: "Maya doesn't want to decide yet." },
      { word: "give up", meaning: "to stop trying", synonym: "quit", example: "Never give up!" }
    ],
    quiz: [
      { q: "I want ___ swim.", options: ["—", "to", "for"], answer: 1, explanation: "Want + to + verb." },
      { q: "A 'chef' cooks in a ___.", options: ["school", "hospital", "restaurant"], answer: 2, explanation: "Chef → restaurant." },
      { q: "She wants ___ be a doctor.", options: ["—", "to", "for"], answer: 1, explanation: "Wants + to + be." },
      { q: "'Give up' means to stop ___.", options: ["eating", "trying", "running"], answer: 1, explanation: "Give up = quit trying." }
    ]
  },

  { day: 27, week: 4, title: "Asking Questions", objective: "Ask questions using question words", grammarFocus: "What / Where / When / Who / How",
    reading: { text: "Questions help us learn! Let's practice asking questions.\n\nWhat is your name? My name is Sara.\nWhere do you live? I live in London.\nWhen is your birthday? My birthday is in March.\nWho is your best friend? My best friend is Ali.\nHow old are you? I am ten years old.\n\nWhat is your favorite color? Blue!\nWhere is your school? It is near the park.\nWhen do you wake up? At seven o'clock.\nWho is your teacher? Mrs Green.\nHow do you go to school? I walk.\n\nAsking questions is important. When you don't understand something, always ask!", topic: "Questions" },
    comprehension: [
      { q: "Where does Sara live?", type: "mc", options: ["Paris", "Dubai", "London", "Cairo"], answer: 2, explanation: "'I live in London.'" },
      { q: "When is Sara's birthday?", type: "mc", options: ["January", "February", "March", "April"], answer: 2, explanation: "'In March.'" },
      { q: "Sara's best friend is Mia. True or False?", type: "tf", answer: "false", explanation: "Sara's best friend is Ali, not Mia." },
      { q: "How old is Sara?", type: "mc", options: ["Eight", "Nine", "Ten", "Eleven"], answer: 2, explanation: "'I am ten years old.'" },
      { q: "How does Sara go to school?", type: "mc", options: ["By bus", "By car", "She walks", "By bike"], answer: 2, explanation: "'I walk.'" },
      { q: "Where is Sara's school?", type: "mc", options: ["Near the shops", "Near the park", "Near the library", "Near her house"], answer: 1, explanation: "'Near the park.'" }
    ],
    grammar: { explanation: "Question words:\n\n❓ What = asking about a thing\n• What is your name?\n• What is your favorite food?\n\n📍 Where = asking about a place\n• Where do you live?\n• Where is the school?\n\n🕐 When = asking about time\n• When is your birthday?\n• When do you wake up?\n\n👤 Who = asking about a person\n• Who is your friend?\n• Who is the teacher?\n\n🔢 How = asking about manner/amount\n• How old are you?\n• How do you go to school?", exercises: [
        { q: "___ is your name?", options: ["What", "Where", "When"], answer: 0, explanation: "Asking about a thing → What." },
        { q: "___ do you live?", options: ["What", "Where", "Who"], answer: 1, explanation: "Asking about a place → Where." },
        { q: "___ is your birthday?", options: ["What", "Where", "When"], answer: 2, explanation: "Asking about time → When." },
        { q: "___ is your teacher?", options: ["What", "When", "Who"], answer: 2, explanation: "Asking about a person → Who." },
        { q: "___ do you go to school?", options: ["What", "Who", "How"], answer: 2, explanation: "Asking about manner → How." }
      ]
    },
    vocabulary: [
      { word: "question", meaning: "something you ask to get information", synonym: "query", example: "Let's practice asking questions." },
      { word: "understand", meaning: "to know the meaning of something", synonym: "get it", example: "When you don't understand, ask!" },
      { word: "favorite", meaning: "the one you like the most", synonym: "best-liked", example: "What is your favorite color?" },
      { word: "practice", meaning: "to do something again to get better", synonym: "train", example: "Let's practice asking questions." },
      { word: "important", meaning: "having great value; mattering a lot", synonym: "valuable", example: "Asking questions is important." }
    ],
    quiz: [
      { q: "___ is your favorite animal?", options: ["Where", "What", "When"], answer: 1, explanation: "Thing → What." },
      { q: "___ is the library?", options: ["What", "Where", "Who"], answer: 1, explanation: "Place → Where." },
      { q: "___ is your best friend?", options: ["What", "Where", "Who"], answer: 2, explanation: "Person → Who." },
      { q: "'Important' means having great ___.", options: ["size", "value", "color"], answer: 1, explanation: "Important = valuable, matters a lot." }
    ]
  },

  { day: 28, week: 4, title: "All About Me", objective: "Write about yourself using all grammar learned", grammarFocus: "All A1 Grammar Review",
    reading: { text: "Hello! My name is Zain. I am nine years old. I live in a big house with my family. I have a mum, a dad, and two sisters.\n\nI am tall and I have brown eyes. I like playing football and reading books. I can swim and ride a bike. I can't play the piano, but I want to learn!\n\nMy favorite color is green. My favorite food is chicken and rice. I don't like fish.\n\nYesterday, I played in the park. It was sunny and warm. I was very happy.\n\nTomorrow, I want to go to the library. I want to find a new book.\n\nI should do my homework now! I shouldn't watch TV before I finish.", topic: "About Me" },
    comprehension: [
      { q: "How old is Zain?", type: "mc", options: ["Eight", "Nine", "Ten", "Eleven"], answer: 1, explanation: "'I am nine years old.'" },
      { q: "How many sisters does Zain have?", type: "mc", options: ["One", "Two", "Three", "None"], answer: 1, explanation: "'Two sisters.'" },
      { q: "Zain can play the piano. True or False?", type: "tf", answer: "false", explanation: "'I can't play the piano.'" },
      { q: "What is Zain's favorite food?", type: "mc", options: ["Pizza", "Fish", "Chicken and rice", "Pasta"], answer: 2, explanation: "'Chicken and rice.'" },
      { q: "What does Zain want to do tomorrow?", type: "mc", options: ["Play football", "Go to the library", "Watch TV", "Swim"], answer: 1, explanation: "'I want to go to the library.'" },
      { q: "What should Zain do now?", type: "mc", options: ["Watch TV", "Play games", "Do homework", "Sleep"], answer: 2, explanation: "'I should do my homework now!'" }
    ],
    grammar: { explanation: "All A1 Grammar:\n1. am/is/are: I am 9. She is tall. They are happy.\n2. have/has: I have 2 sisters. He has brown eyes.\n3. Adjectives before nouns: a big house, blue eyes\n4. There is/are: There is a park. There are 3 rooms.\n5. like/don't like: I like pizza. I don't like fish.\n6. can/can't: I can swim. I can't fly.\n7. Present simple: He goes / She reads\n8. Plurals: hands, teeth, children\n9. this/that/these/those\n10. Prepositions: in, on, under, next to\n11. Weather: It is sunny/rainy/cold\n12. Days: on Monday / Months: in June\n13. Present continuous: I am reading now\n14. was/were: It was sunny yesterday\n15. Past -ed: I played, she walked\n16. should/shouldn't: You should eat fruit\n17. want to: I want to learn\n18. Questions: What/Where/When/Who/How", exercises: [
        { q: "She ___ two cats.", options: ["have", "has"], answer: 1, explanation: "She → has." },
        { q: "I ___ swim.", options: ["can", "cans"], answer: 0, explanation: "Can + base verb." },
        { q: "He ___ to school every day.", options: ["go", "goes"], answer: 1, explanation: "He → goes." },
        { q: "It ___ rainy yesterday.", options: ["was", "were"], answer: 0, explanation: "It → was." },
        { q: "I ___ in the park yesterday.", options: ["play", "played"], answer: 1, explanation: "Past → played." },
        { q: "You ___ eat vegetables.", options: ["should", "shouldn't"], answer: 0, explanation: "Good advice → should." }
      ]
    },
    vocabulary: [
      { word: "tall", meaning: "high; above average height", synonym: "high", example: "I am tall." },
      { word: "library", meaning: "a place where you can read and borrow books", synonym: "—", example: "I want to go to the library." },
      { word: "finish", meaning: "to complete something; to reach the end", synonym: "complete", example: "Finish your homework first." },
      { word: "learn", meaning: "to get new knowledge or a new skill", synonym: "study", example: "I want to learn piano." },
      { word: "tomorrow", meaning: "the day after today", synonym: "—", example: "Tomorrow, I want to go to the library." }
    ],
    quiz: [
      { q: "She ___ happy.", options: ["am", "is", "are"], answer: 1, explanation: "She → is." },
      { q: "I ___ play yesterday.", options: ["—", "played", "playing"], answer: 1, explanation: "Past → played." },
      { q: "He ___ to read.", options: ["want", "wants"], answer: 1, explanation: "He → wants." },
      { q: "'Library' is for ___.", options: ["swimming", "reading books", "cooking"], answer: 1, explanation: "Library = books." },
      { q: "___ is your teacher?", options: ["What", "Where", "Who"], answer: 2, explanation: "Person → Who." },
      { q: "You ___ stay up late.", options: ["should", "shouldn't"], answer: 1, explanation: "Bad → shouldn't." }
    ]
  },

  { day: 29, week: 4, title: "Big Review Day!", objective: "Complete review of all A1 grammar and vocabulary", grammarFocus: "Full A1 Review",
    reading: { text: "Wow! You have learned so much in 30 days!\n\nYou can say: I am ten. She has blue eyes. There are five books. I like pizza. He can swim. She goes to school. I played yesterday. It was sunny. You should eat fruit. I want to be a doctor.\n\nYou know rooms in a house, days of the week, months of the year, weather words, feelings, sports, body parts, and many more!\n\nYou can ask questions: What? Where? When? Who? How?\nYou can tell the time: It is three o'clock. It is half past five.\nYou can use prepositions: The cat is under the table.\n\nYou are becoming a better English speaker every day. Keep practicing and you will keep improving.\n\nYou should be very proud of yourself. Well done! ⭐", topic: "Review" },
    comprehension: [
      { q: "How long has the child been learning?", type: "mc", options: ["20 days", "25 days", "30 days", "35 days"], answer: 2, explanation: "'30 days!'" },
      { q: "What can the child do now?", type: "mc", options: ["Only read", "Many things in English", "Only write", "Only count"], answer: 1, explanation: "The text lists many skills learned." },
      { q: "The child only learned grammar. True or False?", type: "tf", answer: "false", explanation: "They also learned vocabulary about rooms, days, weather, feelings, sports, etc." },
      { q: "What should the child keep doing?", type: "mc", options: ["Stopping", "Practicing", "Forgetting", "Sleeping"], answer: 1, explanation: "'Keep practicing.'" },
      { q: "What will happen if they keep practicing?", type: "mc", options: ["Nothing", "They will improve", "They will forget", "They will be bored"], answer: 1, explanation: "'You will keep improving.'" },
      { q: "How should the child feel?", type: "mc", options: ["Sad", "Scared", "Proud", "Bored"], answer: 2, explanation: "'You should be very proud!'" }
    ],
    grammar: { explanation: "FINAL REVIEW — All A1 Grammar:\n✓ am/is/are + have/has\n✓ Adjectives before nouns\n✓ There is / There are\n✓ like + don't like\n✓ can / can't\n✓ Present simple (he goes)\n✓ Plurals (-s, -es, irregular)\n✓ this/that/these/those\n✓ Prepositions (in, on, under, next to)\n✓ Weather (It is sunny)\n✓ on + day / in + month\n✓ Present continuous (am/is/are + -ing)\n✓ was / were\n✓ Past simple (-ed)\n✓ should / shouldn't\n✓ want to + verb\n✓ Question words (What, Where, When, Who, How)\n✓ Time (o'clock, half past)", exercises: [
        { q: "She ___ a cat.", options: ["have", "has"], answer: 1, explanation: "She → has." },
        { q: "There ___ two dogs.", options: ["is", "are"], answer: 1, explanation: "Two → are." },
        { q: "He ___ swim.", options: ["can", "cans"], answer: 0, explanation: "Can + base verb." },
        { q: "I ___ football yesterday.", options: ["play", "played"], answer: 1, explanation: "Past → played." },
        { q: "It ___ sunny yesterday.", options: ["was", "were"], answer: 0, explanation: "It → was." },
        { q: "___ do you live?", options: ["What", "Where", "Who"], answer: 1, explanation: "Place → Where." }
      ]
    },
    vocabulary: [
      { word: "proud", meaning: "pleased with yourself for doing well", synonym: "satisfied", example: "You should be proud!" },
      { word: "practicing", meaning: "doing something repeatedly to improve", synonym: "training", example: "Keep practicing!" },
      { word: "improving", meaning: "getting better", synonym: "progressing", example: "You will keep improving." },
      { word: "speaker", meaning: "a person who speaks a language", synonym: "—", example: "You are becoming a better English speaker." },
      { word: "well done", meaning: "used to say someone did a good job", synonym: "great job", example: "Well done! ⭐" }
    ],
    quiz: [
      { q: "I ___ tired now.", options: ["am", "is", "are"], answer: 0, explanation: "I → am." },
      { q: "She ___ TV every day.", options: ["watch", "watches"], answer: 1, explanation: "She → watches." },
      { q: "We ___ happy yesterday.", options: ["was", "were"], answer: 1, explanation: "We → were." },
      { q: "___ is your birthday?", options: ["What", "When", "Who"], answer: 1, explanation: "Time → When." },
      { q: "You ___ be kind.", options: ["should", "shouldn't"], answer: 0, explanation: "Good → should." },
      { q: "'Proud' means ___.", options: ["sad", "pleased with yourself", "scared"], answer: 1, explanation: "Proud = happy about achievement." }
    ]
  },

  // DAY 30 — FINAL
  { day: 30, week: 4, title: "Final Test Day!", objective: "Show what you have learned!", grammarFocus: "Final Assessment",
    reading: { text: "Today is the last day! You have worked very hard for 30 days.\n\nYou started with letters and numbers. Now you can read stories, answer questions, and use grammar correctly!\n\nToday you will take your final test. Don't be nervous. Just do your best.\n\nRemember:\n- Read each question carefully.\n- Think before you answer.\n- If you don't know, try your best guess.\n\nWhatever your score, you should be proud. You have learned SO much!\n\nYour teacher, your family, and everyone is proud of you.\n\nGood luck! You can do it! ⭐", topic: "Final Day" },
    comprehension: [
      { q: "How many days did the child learn?", type: "mc", options: ["20", "25", "30", "35"], answer: 2, explanation: "'30 days.'" },
      { q: "What should you do before answering?", type: "mc", options: ["Rush", "Think", "Copy", "Skip"], answer: 1, explanation: "'Think before you answer.'" },
      { q: "You should be nervous. True or False?", type: "tf", answer: "false", explanation: "'Don't be nervous. Just do your best.'" },
      { q: "How should the child feel?", type: "mc", options: ["Sad", "Scared", "Proud", "Angry"], answer: 2, explanation: "'You should be proud.'" },
      { q: "What should you do if you don't know?", type: "mc", options: ["Leave it blank", "Try your best guess", "Cry", "Give up"], answer: 1, explanation: "'Try your best guess.'" },
      { q: "Who is proud of the child?", type: "mc", options: ["Nobody", "Only the teacher", "Teacher, family, everyone", "Only friends"], answer: 2, explanation: "'Your teacher, your family, and everyone.'" }
    ],
    grammar: { explanation: "This is your final test! Use everything you have learned. Good luck!", exercises: [
        { q: "He ___ a dog.", options: ["have", "has"], answer: 1, explanation: "He → has." },
        { q: "She ___ to school. (every day)", options: ["go", "goes"], answer: 1, explanation: "She → goes." },
        { q: "I ___ drawing.", options: ["like", "likes"], answer: 0, explanation: "I → like." },
        { q: "They ___ in the park yesterday.", options: ["was", "were"], answer: 1, explanation: "They → were." },
        { q: "She ___ a book last night.", options: ["read", "readed"], answer: 0, explanation: "Irregular: read → read." },
        { q: "You ___ drink water.", options: ["should", "shouldn't"], answer: 0, explanation: "Good → should." }
      ]
    },
    vocabulary: [
      { word: "nervous", meaning: "worried or scared about something", synonym: "anxious", example: "Don't be nervous." },
      { word: "carefully", meaning: "with attention; not rushing", synonym: "slowly", example: "Read each question carefully." },
      { word: "guess", meaning: "to try to answer when you're not sure", synonym: "estimate", example: "Try your best guess." },
      { word: "score", meaning: "the number of points you get", synonym: "result", example: "Whatever your score, be proud." },
      { word: "luck", meaning: "good things happening by chance", synonym: "fortune", example: "Good luck!" }
    ],
    quiz: [
      { q: "There ___ a cat on the chair.", options: ["is", "are"], answer: 0, explanation: "One cat → is." },
      { q: "___ is your name?", options: ["Where", "What", "When"], answer: 1, explanation: "Thing → What." },
      { q: "I want ___ swim.", options: ["—", "to", "for"], answer: 1, explanation: "Want + to." },
      { q: "3:00 = three ___.", options: ["half past", "o'clock"], answer: 1, explanation: "Exact hour → o'clock." },
      { q: "He ___ football.", options: ["play", "plays"], answer: 1, explanation: "He → plays." },
      { q: "'Proud' means feeling ___.", options: ["sad", "pleased", "tired"], answer: 1, explanation: "Proud = pleased with yourself." }
    ]
  }

];

const FINAL_TEST = {
  reading: {
    passage: "My name is Hana. I am ten years old. I have brown eyes and black hair. I live with my family. I have one brother and one sister. There are five people in my family. My favorite color is purple. I like reading and swimming. I can ride a bike but I can't play the piano. Yesterday, I went to the park. It was sunny. I played with my friends. Today it is rainy. I am at home. I am reading a book. Tomorrow, I want to go to the library. I should do my homework first!",
    questions: [
      { q: "How old is Hana?", options: ["Nine", "Ten", "Eleven", "Twelve"], answer: 1, explanation: "'I am ten years old.'" },
      { q: "How many people in her family?", options: ["Three", "Four", "Five", "Six"], answer: 2, explanation: "'Five people in my family.'" },
      { q: "Hana can play the piano. True or False?", options: ["True", "False"], answer: 1, explanation: "'I can't play the piano.'" },
      { q: "What is Hana doing now?", options: ["Playing", "Sleeping", "Reading", "Cooking"], answer: 2, explanation: "'I am reading a book.'" },
      { q: "What does Hana want to do tomorrow?", options: ["Play football", "Go to the library", "Watch TV", "Go swimming"], answer: 1, explanation: "'I want to go to the library.'" }
    ]
  },
  grammar: [
    { q: "She ___ a cat.", options: ["have", "has", "having"], answer: 1, explanation: "She → has." },
    { q: "There ___ three books.", options: ["is", "are", "am"], answer: 1, explanation: "Three → are." },
    { q: "I ___ swim.", options: ["can", "cans", "am can"], answer: 0, explanation: "Can + base verb." },
    { q: "He ___ to school every day.", options: ["go", "goes", "going"], answer: 1, explanation: "He → goes." },
    { q: "She ___ TV yesterday.", options: ["watch", "watched", "watching"], answer: 1, explanation: "Past → watched." },
    { q: "It ___ sunny yesterday.", options: ["was", "were", "is"], answer: 0, explanation: "It → was." },
    { q: "You ___ eat fruit.", options: ["should", "shouldn't", "can't"], answer: 0, explanation: "Good advice → should." },
    { q: "___ is your name?", options: ["Where", "What", "When"], answer: 1, explanation: "Thing → What." }
  ],
  vocabulary: [
    { q: "'Happy' means ___.", options: ["sad", "glad", "tired"], answer: 1, explanation: "Happy = glad." },
    { q: "You sleep in a ___.", options: ["kitchen", "bathroom", "bedroom"], answer: 2, explanation: "Bedroom = sleeping room." },
    { q: "A 'pilot' flies ___.", options: ["boats", "planes", "cars"], answer: 1, explanation: "Pilot → aeroplanes." },
    { q: "'Brave' means not ___.", options: ["happy", "afraid", "tall"], answer: 1, explanation: "Brave = not afraid." }
  ]
};
