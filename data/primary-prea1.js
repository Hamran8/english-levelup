// ============================================================
// ENGLISH LEVEL-UP: Primary Pre-A1 (Starter) — Ages 8-11
// ============================================================

const BASELINE_TEST = {
  reading: {
    passage: "A cat. A dog. A fish. I see a cat. The cat is big. I see a dog. The dog is small. I see a fish. The fish is in water.",
    questions: [
      { q: "What is big?", options: ["The dog", "The cat", "The fish"], answer: 1, explanation: "The text says 'The cat is big.'" },
      { q: "Where is the fish?", options: ["On a chair", "In water", "In a box"], answer: 1, explanation: "The text says 'The fish is in water.'" },
      { q: "The dog is ___.", options: ["big", "small", "red"], answer: 1, explanation: "The text says 'The dog is small.'" }
    ]
  },
  grammar: [
    { q: "I see ___ apple.", options: ["a", "an"], answer: 1, explanation: "'Apple' starts with 'a' sound so we use 'an'." },
    { q: "___ is a cat.", options: ["It", "He", "She"], answer: 0, explanation: "For animals and things we say 'It'." },
    { q: "One dog, two ___.", options: ["dog", "dogs"], answer: 1, explanation: "More than one: add 's'. dogs." }
  ],
  vocabulary: [
    { q: "🐱 = ___", options: ["dog", "cat", "bird"], answer: 1, explanation: "🐱 is a cat." },
    { q: "🍎 = ___", options: ["banana", "orange", "apple"], answer: 2, explanation: "🍎 is an apple." },
    { q: "The sky is ___.", options: ["red", "blue", "green"], answer: 1, explanation: "The sky is blue." }
  ]
};

const DAYS_DATA = [
  { day: 1, week: 1, title: "The Alphabet: A to M", objective: "Learn the first 13 letters", grammarFocus: "Letters A-M",
    reading: { text: "A is for Apple. 🍎\nB is for Ball. ⚽\nC is for Cat. 🐱\nD is for Dog. 🐕\nE is for Egg. 🥚\nF is for Fish. 🐟\nG is for Girl. 👧\nH is for House. 🏠\nI is for Ice cream. 🍦\nJ is for Juice. 🧃\nK is for King. 👑\nL is for Lion. 🦁\nM is for Moon. 🌙", topic: "Alphabet" },
    comprehension: [
      { q: "A is for ___.", type: "mc", options: ["Ant", "Apple", "Animal"], answer: 1, explanation: "'A is for Apple. 🍎'" },
      { q: "C is for ___.", type: "mc", options: ["Car", "Cat", "Cup"], answer: 1, explanation: "'C is for Cat. 🐱'" },
      { q: "F is for Fish. True or False?", type: "tf", answer: "true", explanation: "Yes! F is for Fish. 🐟" },
      { q: "H is for ___.", type: "mc", options: ["Hat", "House", "Horse"], answer: 1, explanation: "'H is for House. 🏠'" },
      { q: "K is for ___.", type: "mc", options: ["Kite", "Key", "King"], answer: 2, explanation: "'K is for King. 👑'" },
      { q: "L is for ___.", type: "mc", options: ["Lamp", "Lion", "Leaf"], answer: 1, explanation: "'L is for Lion. 🦁'" }
    ],
    grammar: { explanation: "The English alphabet has 26 letters.\nToday: A B C D E F G H I J K L M\n\nBIG: A B C\nsmall: a b c", exercises: [
      { q: "What comes after A?", options: ["C", "B", "D"], answer: 1, explanation: "A, B, C — B comes after A." },
      { q: "What comes after D?", options: ["C", "F", "E"], answer: 2, explanation: "D, E, F — E comes after D." },
      { q: "Small letter of G is ___.", options: ["g", "j", "d"], answer: 0, explanation: "G = g." },
      { q: "How many letters in the alphabet?", options: ["24", "26", "28"], answer: 1, explanation: "26 letters." },
      { q: "What comes before M?", options: ["N", "K", "L"], answer: 2, explanation: "K, L, M — L comes before M." }
    ]},
    vocabulary: [
      { word: "apple", meaning: "a round red or green fruit 🍎", synonym: "—", example: "A is for apple." },
      { word: "cat", meaning: "a small animal that says meow 🐱", synonym: "—", example: "C is for cat." },
      { word: "dog", meaning: "an animal that says woof 🐕", synonym: "—", example: "D is for dog." },
      { word: "house", meaning: "a building where people live 🏠", synonym: "home", example: "H is for house." },
      { word: "moon", meaning: "the round thing in the night sky 🌙", synonym: "—", example: "M is for moon." }
    ],
    quiz: [
      { q: "B is for ___.", options: ["Bird", "Ball", "Bag"], answer: 1, explanation: "B is for Ball. ⚽" },
      { q: "🐟 is a ___.", options: ["bird", "fish", "frog"], answer: 1, explanation: "🐟 is a fish!" },
      { q: "What letter starts 'Dog'?", options: ["B", "C", "D"], answer: 2, explanation: "Dog starts with D." },
      { q: "I is for ___.", options: ["Ice cream", "Insect", "Island"], answer: 0, explanation: "I is for Ice cream. 🍦" }
    ]
  },
  { day: 2, week: 1, title: "The Alphabet: N to Z", objective: "Learn the last 13 letters", grammarFocus: "Letters N-Z + Vowels",
    reading: { text: "N is for Nose. 👃\nO is for Orange. 🍊\nP is for Pen. 🖊️\nQ is for Queen. 👸\nR is for Rain. 🌧️\nS is for Sun. ☀️\nT is for Tree. 🌳\nU is for Umbrella. ☂️\nV is for Van. 🚐\nW is for Water. 💧\nX is for X-ray.\nY is for Yellow. 💛\nZ is for Zoo. 🦓", topic: "Alphabet" },
    comprehension: [
      { q: "O is for ___.", type: "mc", options: ["Owl", "Orange", "Olive"], answer: 1, explanation: "O is for Orange. 🍊" },
      { q: "S is for ___.", type: "mc", options: ["Star", "Sun", "Snow"], answer: 1, explanation: "S is for Sun. ☀️" },
      { q: "Z is for Zoo. True or False?", type: "tf", answer: "true", explanation: "Yes! Z is for Zoo. 🦓" },
      { q: "U is for ___.", type: "mc", options: ["Up", "Umbrella", "Under"], answer: 1, explanation: "U is for Umbrella. ☂️" },
      { q: "T is for ___.", type: "mc", options: ["Table", "Tiger", "Tree"], answer: 2, explanation: "T is for Tree. 🌳" },
      { q: "W is for ___.", type: "mc", options: ["Wind", "Water", "Wall"], answer: 1, explanation: "W is for Water. 💧" }
    ],
    grammar: { explanation: "All 26 letters: A to Z!\nN O P Q R S T U V W X Y Z\n\nVowels: A, E, I, O, U (5 special letters)\nAll others are consonants.", exercises: [
      { q: "What comes after P?", options: ["R", "Q", "O"], answer: 1, explanation: "P, Q, R — Q comes after P." },
      { q: "Last letter of the alphabet?", options: ["Y", "X", "Z"], answer: 2, explanation: "Z is the last letter." },
      { q: "Which is a vowel?", options: ["B", "O", "T"], answer: 1, explanation: "Vowels: A, E, I, O, U. O is a vowel!" },
      { q: "Which is a vowel?", options: ["S", "P", "U"], answer: 2, explanation: "U is a vowel." },
      { q: "How many vowels?", options: ["3", "4", "5"], answer: 2, explanation: "5 vowels: A, E, I, O, U." }
    ]},
    vocabulary: [
      { word: "sun", meaning: "bright thing in the sky ☀️", synonym: "—", example: "S is for sun." },
      { word: "rain", meaning: "water from the sky 🌧️", synonym: "—", example: "R is for rain." },
      { word: "tree", meaning: "a big tall plant 🌳", synonym: "—", example: "T is for tree." },
      { word: "water", meaning: "clear liquid we drink 💧", synonym: "—", example: "W is for water." },
      { word: "zoo", meaning: "a place to see animals 🦓", synonym: "—", example: "Z is for zoo." }
    ],
    quiz: [
      { q: "R is for ___.", options: ["Red", "Rain", "Run"], answer: 1, explanation: "R is for Rain. 🌧️" },
      { q: "Which letter starts 'Yellow'?", options: ["W", "Y", "Z"], answer: 1, explanation: "Yellow starts with Y." },
      { q: "A, E, I, O, U are ___.", options: ["numbers", "vowels", "animals"], answer: 1, explanation: "They are the five vowels." },
      { q: "☀️ is the ___.", options: ["moon", "star", "sun"], answer: 2, explanation: "☀️ is the sun!" }
    ]
  },
  { day: 3, week: 1, title: "Numbers 1 to 10", objective: "Count from 1 to 10", grammarFocus: "Numbers 1-10",
    reading: { text: "1 = one\n2 = two\n3 = three\n4 = four\n5 = five\n6 = six\n7 = seven\n8 = eight\n9 = nine\n10 = ten\n\nI have two eyes. 👀\nI have one nose. 👃\nI have ten fingers. 🖐️🖐️", topic: "Numbers" },
    comprehension: [
      { q: "How many eyes?", type: "mc", options: ["One", "Two", "Three"], answer: 1, explanation: "'I have two eyes.'" },
      { q: "3 = ___.", type: "mc", options: ["two", "three", "four"], answer: 1, explanation: "3 = three." },
      { q: "I have ten fingers. True or False?", type: "tf", answer: "true", explanation: "Yes! Ten fingers." },
      { q: "7 = ___.", type: "mc", options: ["six", "seven", "eight"], answer: 1, explanation: "7 = seven." },
      { q: "How many noses?", type: "mc", options: ["One", "Two", "Three"], answer: 0, explanation: "One nose." },
      { q: "5 = ___.", type: "mc", options: ["four", "five", "six"], answer: 1, explanation: "5 = five." }
    ],
    grammar: { explanation: "Count!\n1=one  2=two  3=three  4=four  5=five\n6=six  7=seven  8=eight  9=nine  10=ten", exercises: [
      { q: "4 = ___.", options: ["three", "four", "five"], answer: 1, explanation: "4 = four." },
      { q: "8 = ___.", options: ["seven", "eight", "nine"], answer: 1, explanation: "8 = eight." },
      { q: "___ = six.", options: ["5", "6", "7"], answer: 1, explanation: "6 = six." },
      { q: "___ = ten.", options: ["9", "10", "11"], answer: 1, explanation: "10 = ten." },
      { q: "2 = ___.", options: ["one", "two", "three"], answer: 1, explanation: "2 = two." }
    ]},
    vocabulary: [
      { word: "one", meaning: "the number 1", synonym: "1", example: "I have one nose." },
      { word: "five", meaning: "the number 5", synonym: "5", example: "Five fingers on each hand." },
      { word: "ten", meaning: "the number 10", synonym: "10", example: "I have ten fingers." },
      { word: "count", meaning: "say numbers in order", synonym: "—", example: "I can count to ten!" },
      { word: "fingers", meaning: "parts at the end of your hand 🖐️", synonym: "—", example: "Ten fingers." }
    ],
    quiz: [
      { q: "6 = ___.", options: ["five", "six", "seven"], answer: 1, explanation: "6 = six." },
      { q: "9 = ___.", options: ["eight", "nine", "ten"], answer: 1, explanation: "9 = nine." },
      { q: "I have ___ eyes.", options: ["one", "two", "three"], answer: 1, explanation: "Two eyes." },
      { q: "Fingers are on your ___.", options: ["feet", "head", "hands"], answer: 2, explanation: "Fingers are on hands. 🖐️" }
    ]
  },
  { day: 4, week: 1, title: "Colors!", objective: "Learn basic colors", grammarFocus: "Color Words",
    reading: { text: "The sun is yellow. ☀️\nThe sky is blue. 🔵\nGrass is green. 🟢\nA tomato is red. 🔴\nSnow is white. ⬜\nNight is black. ⬛\nAn orange is orange. 🟠\nI like pink! 💗", topic: "Colors" },
    comprehension: [
      { q: "The sun is ___.", type: "mc", options: ["red", "yellow", "blue"], answer: 1, explanation: "The sun is yellow. ☀️" },
      { q: "Grass is ___.", type: "mc", options: ["blue", "red", "green"], answer: 2, explanation: "Grass is green. 🟢" },
      { q: "Snow is black. True or False?", type: "tf", answer: "false", explanation: "Snow is white, not black!" },
      { q: "A tomato is ___.", type: "mc", options: ["green", "yellow", "red"], answer: 2, explanation: "A tomato is red. 🔴" },
      { q: "The sky is ___.", type: "mc", options: ["green", "blue", "pink"], answer: 1, explanation: "The sky is blue. 🔵" },
      { q: "Night is ___.", type: "mc", options: ["white", "yellow", "black"], answer: 2, explanation: "Night is black. ⬛" }
    ],
    grammar: { explanation: "Colors:\n🔴 red  🔵 blue  🟢 green  🟡 yellow\n🟠 orange  💜 purple  💗 pink\n⬜ white  ⬛ black  🟤 brown\n\nThe [thing] is [color].\nThe ball is red.", exercises: [
      { q: "🔴 = ___.", options: ["blue", "red", "green"], answer: 1, explanation: "🔴 is red." },
      { q: "🟢 = ___.", options: ["green", "yellow", "orange"], answer: 0, explanation: "🟢 is green." },
      { q: "A banana is ___.", options: ["red", "blue", "yellow"], answer: 2, explanation: "Bananas are yellow." },
      { q: "⬛ = ___.", options: ["white", "grey", "black"], answer: 2, explanation: "⬛ is black." },
      { q: "The sky is ___.", options: ["green", "blue", "red"], answer: 1, explanation: "The sky is blue." }
    ]},
    vocabulary: [
      { word: "red", meaning: "color of a tomato 🔴", synonym: "—", example: "The ball is red." },
      { word: "blue", meaning: "color of the sky 🔵", synonym: "—", example: "The sky is blue." },
      { word: "green", meaning: "color of grass 🟢", synonym: "—", example: "Grass is green." },
      { word: "yellow", meaning: "color of the sun 🟡", synonym: "—", example: "The sun is yellow." },
      { word: "color", meaning: "red, blue, green etc.", synonym: "color", example: "What color do you like?" }
    ],
    quiz: [
      { q: "The sun is ___.", options: ["blue", "yellow", "green"], answer: 1, explanation: "The sun is yellow. ☀️" },
      { q: "Snow is ___.", options: ["black", "grey", "white"], answer: 2, explanation: "Snow is white. ⬜" },
      { q: "💜 = ___.", options: ["pink", "purple", "blue"], answer: 1, explanation: "💜 is purple." },
      { q: "A banana is ___.", options: ["red", "green", "yellow"], answer: 2, explanation: "Bananas are yellow!" }
    ]
  },
  { day: 5, week: 1, title: "My Body", objective: "Learn body parts", grammarFocus: "Body Parts",
    reading: { text: "I have a head. 🗣️\nI have two eyes. 👀\nI have two ears. 👂👂\nI have one nose. 👃\nI have one mouth. 👄\nI have two hands. 👋\nI have two legs. 🏃\nMy body is amazing!", topic: "Body" },
    comprehension: [
      { q: "How many eyes?", type: "mc", options: ["One", "Two", "Three"], answer: 1, explanation: "Two eyes." },
      { q: "Eyes help us ___.", type: "mc", options: ["hear", "see", "smell"], answer: 1, explanation: "Eyes help us see." },
      { q: "We have two noses. True or False?", type: "tf", answer: "false", explanation: "One nose!" },
      { q: "Ears help us ___.", type: "mc", options: ["see", "eat", "hear"], answer: 2, explanation: "Ears help us hear." },
      { q: "How many hands?", type: "mc", options: ["One", "Two", "Four"], answer: 1, explanation: "Two hands." },
      { q: "How many legs?", type: "mc", options: ["One", "Two", "Four"], answer: 1, explanation: "Two legs." }
    ],
    grammar: { explanation: "Body parts:\n👤 head  👀 eyes  👂 ears  👃 nose  👄 mouth\n💪 arms  🖐️ hands  🦵 legs  🦶 feet\n\nONE = no 's': one nose\nTWO+ = add 's': two eyes", exercises: [
      { q: "I have two ___.", options: ["eye", "eyes"], answer: 1, explanation: "Two = add 's': eyes." },
      { q: "I have one ___.", options: ["noses", "nose"], answer: 1, explanation: "One = no 's': nose." },
      { q: "I have two ___.", options: ["ear", "ears"], answer: 1, explanation: "Two = add 's': ears." },
      { q: "I have ten ___.", options: ["finger", "fingers"], answer: 1, explanation: "Ten = add 's': fingers." },
      { q: "I have one ___.", options: ["mouths", "mouth"], answer: 1, explanation: "One = no 's': mouth." }
    ]},
    vocabulary: [
      { word: "head", meaning: "top of your body", synonym: "—", example: "I have one head." },
      { word: "eyes", meaning: "for seeing 👀", synonym: "—", example: "I have two eyes." },
      { word: "ears", meaning: "for hearing 👂", synonym: "—", example: "I have two ears." },
      { word: "mouth", meaning: "for eating and talking 👄", synonym: "—", example: "I have one mouth." },
      { word: "hands", meaning: "at the end of arms, with fingers 🖐️", synonym: "—", example: "I have two hands." }
    ],
    quiz: [
      { q: "I have two ___.", options: ["nose", "legs", "mouth"], answer: 1, explanation: "Two legs." },
      { q: "Eyes help us ___.", options: ["hear", "see", "walk"], answer: 1, explanation: "Eyes = seeing." },
      { q: "How many ears?", options: ["One", "Two", "Three"], answer: 1, explanation: "Two ears." },
      { q: "I have one ___.", options: ["hands", "eyes", "nose"], answer: 2, explanation: "One nose." }
    ]
  },
  { day: 6, week: 1, title: "My Family", objective: "Learn family words", grammarFocus: "Family + He/She",
    reading: { text: "My family! 👨‍👩‍👧‍👦\nThis is my dad. He is tall. 👨\nThis is my mum. She is kind. 👩\nMy brother Adam is six. 👦\nMy sister Lina is four. 👧\nWe are happy! ❤️", topic: "Family" },
    comprehension: [
      { q: "Dad is ___.", type: "mc", options: ["small", "tall", "short"], answer: 1, explanation: "He is tall." },
      { q: "Mum is ___.", type: "mc", options: ["kind", "angry", "sad"], answer: 0, explanation: "She is kind." },
      { q: "The brother is Lina. True or False?", type: "tf", answer: "false", explanation: "Brother = Adam. Lina = sister." },
      { q: "Adam is ___ years old.", type: "mc", options: ["Four", "Six", "Eight"], answer: 1, explanation: "Adam is six." },
      { q: "Lina is the ___.", type: "mc", options: ["brother", "sister", "mum"], answer: 1, explanation: "Lina is the sister." },
      { q: "The family is ___.", type: "mc", options: ["sad", "happy", "angry"], answer: 1, explanation: "We are happy!" }
    ],
    grammar: { explanation: "Family:\n👨 dad/father  👩 mum/mother\n👦 brother  👧 sister  👶 baby\n\nBoys/men = He\nGirls/women = She\n\nHe is my dad. She is my mum.", exercises: [
      { q: "My ___ is a woman.", options: ["dad", "mum", "brother"], answer: 1, explanation: "Mum = woman." },
      { q: "My ___ is a man.", options: ["sister", "mum", "dad"], answer: 2, explanation: "Dad = man." },
      { q: "___ is my sister.", options: ["He", "She", "It"], answer: 1, explanation: "Girl → She." },
      { q: "___ is my brother.", options: ["He", "She", "It"], answer: 0, explanation: "Boy → He." },
      { q: "Mum and dad are my ___.", options: ["friends", "parents", "teachers"], answer: 1, explanation: "Mum + Dad = parents." }
    ]},
    vocabulary: [
      { word: "dad", meaning: "your father 👨", synonym: "father", example: "This is my dad." },
      { word: "mum", meaning: "your mother 👩", synonym: "mother", example: "This is my mum." },
      { word: "brother", meaning: "a boy with same parents 👦", synonym: "—", example: "My brother is Adam." },
      { word: "sister", meaning: "a girl with same parents 👧", synonym: "—", example: "My sister is Lina." },
      { word: "family", meaning: "mum, dad, brothers, sisters 👨‍👩‍👧‍👦", synonym: "—", example: "I love my family!" }
    ],
    quiz: [
      { q: "___ is my mum.", options: ["He", "She", "It"], answer: 1, explanation: "Mum = woman → She." },
      { q: "'Brother' is a ___.", options: ["girl", "boy", "animal"], answer: 1, explanation: "Brother = boy." },
      { q: "___ is my dad.", options: ["He", "She", "It"], answer: 0, explanation: "Dad = man → He." },
      { q: "Mum + Dad = ___.", options: ["children", "parents", "teachers"], answer: 1, explanation: "Parents!" }
    ]
  },
  { day: 7, week: 1, title: "Week 1 Review!", objective: "Review everything from Week 1", grammarFocus: "Week 1 Review",
    reading: { text: "My name is Sami. I am eight. I have brown eyes and black hair. My family is big. I have a mum, a dad, two brothers, and one sister. My favorite color is blue. I can count: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10! I like school.", topic: "Review" },
    comprehension: [
      { q: "How old is Sami?", type: "mc", options: ["Seven", "Eight", "Nine"], answer: 1, explanation: "I am eight." },
      { q: "Sami's eyes are ___.", type: "mc", options: ["blue", "green", "brown"], answer: 2, explanation: "Brown eyes." },
      { q: "Sami has one sister. True or False?", type: "tf", answer: "true", explanation: "Yes! One sister." },
      { q: "Favorite color is ___.", type: "mc", options: ["red", "blue", "green"], answer: 1, explanation: "Blue." },
      { q: "How many brothers?", type: "mc", options: ["One", "Two", "Three"], answer: 1, explanation: "Two brothers." },
      { q: "Sami likes ___.", type: "mc", options: ["home", "school", "sports"], answer: 1, explanation: "I like school." }
    ],
    grammar: { explanation: "Week 1:\n1. Alphabet: 26 letters, 5 vowels (AEIOU)\n2. Numbers: 1-10\n3. Colors: red, blue, green, yellow...\n4. Body: head, eyes, ears, nose, mouth, hands, legs\n5. Family: mum, dad, brother, sister\n6. He (boy), She (girl), It (thing)", exercises: [
      { q: "Vowels: A, E, I, O, ___.", options: ["S", "T", "U"], answer: 2, explanation: "A, E, I, O, U — the 5 vowels." },
      { q: "8 = ___.", options: ["seven", "eight", "nine"], answer: 1, explanation: "8 = eight." },
      { q: "The sky is ___.", options: ["red", "green", "blue"], answer: 2, explanation: "Blue!" },
      { q: "I have two ___.", options: ["nose", "eyes", "mouth"], answer: 1, explanation: "Two eyes." },
      { q: "___ is my sister.", options: ["He", "She", "It"], answer: 1, explanation: "Girl → She." },
      { q: "Cat starts with ___.", options: ["K", "S", "C"], answer: 2, explanation: "Cat → C." }
    ]},
    vocabulary: [
      { word: "favorite", meaning: "the one you like most ⭐", synonym: "best", example: "My favorite color is blue." },
      { word: "nice", meaning: "friendly and kind 😊", synonym: "kind", example: "My teacher is nice." },
      { word: "school", meaning: "place to learn 🏫", synonym: "—", example: "I like school." },
      { word: "big", meaning: "not small", synonym: "large", example: "My family is big." },
      { word: "like", meaning: "enjoy something 👍", synonym: "enjoy", example: "I like school." }
    ],
    quiz: [
      { q: "Z is the ___ letter.", options: ["first", "middle", "last"], answer: 2, explanation: "Z is last." },
      { q: "3 = ___.", options: ["two", "three", "four"], answer: 1, explanation: "3 = three." },
      { q: "🟢 = ___.", options: ["blue", "green", "yellow"], answer: 1, explanation: "🟢 = green." },
      { q: "Dad is a ___.", options: ["woman", "girl", "man"], answer: 2, explanation: "Dad = man." },
      { q: "One ___.", options: ["ears", "eyes", "nose"], answer: 2, explanation: "One nose." },
      { q: "'Nice' means ___.", options: ["angry", "kind", "sad"], answer: 1, explanation: "Nice = kind." }
    ]
  }
,
  // ===================== WEEK 2: WORDS AROUND ME =====================
  { day: 8, week: 2, title: "Things in My Classroom", objective: "Learn classroom objects and use a/an", grammarFocus: "a / an + classroom words",
    reading: { text: "Look at my classroom! 🏫\n\nI can see a desk. I can see a chair. I can see a book. 📖\nI can see an eraser. I can see a pencil. ✏️\nI can see a ruler. I can see a bag. 🎒\nI can see a board. The board is white.\nI can see a clock on the wall. 🕐\n\nThere is a teacher. There are many students.\nI like my classroom!", topic: "Classroom" },
    comprehension: [
      { q: "What can you see? A ___.", type: "mc", options: ["car", "desk", "tree"], answer: 1, explanation: "'I can see a desk.'" },
      { q: "What color is the board?", type: "mc", options: ["Black", "Green", "White"], answer: 2, explanation: "'The board is white.'" },
      { q: "There is a clock on the door. True or False?", type: "tf", answer: "false", explanation: "The clock is on the wall, not the door." },
      { q: "✏️ is a ___.", type: "mc", options: ["pen", "pencil", "ruler"], answer: 1, explanation: "✏️ is a pencil." },
      { q: "🎒 is a ___.", type: "mc", options: ["book", "box", "bag"], answer: 2, explanation: "🎒 is a bag." },
      { q: "Who is in the classroom?", type: "mc", options: ["A teacher and students", "Only a teacher", "Nobody"], answer: 0, explanation: "There is a teacher and many students." }
    ],
    grammar: { explanation: "We use 'a' or 'an' before a thing:\n\n'a' before consonant sounds:\na book, a pen, a desk, a ruler, a chair\n\n'an' before vowel sounds (a, e, i, o, u):\nan apple, an eraser, an orange, an umbrella\n\nExamples:\n• I can see a pencil.\n• I can see an eraser.", exercises: [
        { q: "I have ___ book.", options: ["a", "an"], answer: 0, explanation: "Book starts with 'b' (consonant) → a." },
        { q: "I have ___ eraser.", options: ["a", "an"], answer: 1, explanation: "Eraser starts with 'e' (vowel) → an." },
        { q: "I see ___ chair.", options: ["a", "an"], answer: 0, explanation: "Chair starts with 'ch' (consonant) → a." },
        { q: "I see ___ orange.", options: ["a", "an"], answer: 1, explanation: "Orange starts with 'o' (vowel) → an." },
        { q: "There is ___ clock.", options: ["a", "an"], answer: 0, explanation: "Clock starts with 'c' (consonant) → a." }
      ]
    },
    vocabulary: [
      { word: "desk", meaning: "a table where you sit and work 🪑", synonym: "table", example: "I can see a desk." },
      { word: "pencil", meaning: "a thin stick for writing ✏️", synonym: "—", example: "I have a pencil." },
      { word: "eraser", meaning: "a small thing to remove pencil marks", synonym: "rubber", example: "I need an eraser." },
      { word: "ruler", meaning: "a long straight tool for measuring", synonym: "—", example: "I use a ruler to draw lines." },
      { word: "board", meaning: "a big flat surface the teacher writes on", synonym: "whiteboard", example: "The board is white." }
    ],
    quiz: [
      { q: "I have ___ pen.", options: ["a", "an"], answer: 0, explanation: "Pen → consonant → a." },
      { q: "✏️ = ___.", options: ["pen", "pencil", "ruler"], answer: 1, explanation: "✏️ is a pencil." },
      { q: "I see ___ apple.", options: ["a", "an"], answer: 1, explanation: "Apple → vowel → an." },
      { q: "A 'ruler' is for ___.", options: ["eating", "measuring", "sleeping"], answer: 1, explanation: "Ruler = measuring tool." }
    ]
  },

  // DAY 9
  { day: 9, week: 2, title: "Food I Know", objective: "Learn basic food words", grammarFocus: "Food Vocabulary",
    reading: { text: "I like food! 🍽️\n\n🍎 This is an apple. It is red.\n🍌 This is a banana. It is yellow.\n🍞 This is bread.\n🧀 This is cheese.\n🥛 This is milk.\n🍚 This is rice.\n🍗 This is chicken.\n🍕 This is pizza. I love pizza!\n🍫 This is chocolate. Yummy!\n💧 This is water.\n\nI eat food every day. Breakfast, lunch, and dinner.\nFood gives us energy! 💪", topic: "Food" },
    comprehension: [
      { q: "🍌 is a ___.", type: "mc", options: ["mango", "banana", "pear"], answer: 1, explanation: "🍌 is a banana." },
      { q: "What color is an apple?", type: "mc", options: ["Blue", "Green", "Red"], answer: 2, explanation: "'It is red.'" },
      { q: "🍕 is chocolate. True or False?", type: "tf", answer: "false", explanation: "🍕 is pizza, not chocolate." },
      { q: "🥛 is ___.", type: "mc", options: ["juice", "water", "milk"], answer: 2, explanation: "🥛 is milk." },
      { q: "Food gives us ___.", type: "mc", options: ["money", "energy", "homework"], answer: 1, explanation: "'Food gives us energy!'" },
      { q: "How many meals do we eat?", type: "mc", options: ["One", "Two", "Three"], answer: 2, explanation: "Breakfast, lunch, and dinner = 3 meals." }
    ],
    grammar: { explanation: "Food words:\n\n🍎 apple     🍌 banana    🍊 orange\n🍞 bread     🧀 cheese    🥚 egg\n🥛 milk      💧 water     🧃 juice\n🍚 rice      🍗 chicken   🐟 fish\n🍕 pizza     🍫 chocolate 🍰 cake\n\nMeals of the day:\n🌅 Breakfast = morning meal\n☀️ Lunch = afternoon meal\n🌙 Dinner = evening meal", exercises: [
        { q: "🍎 = ___.", options: ["orange", "apple", "banana"], answer: 1, explanation: "🍎 is an apple." },
        { q: "🍞 = ___.", options: ["cake", "rice", "bread"], answer: 2, explanation: "🍞 is bread." },
        { q: "The morning meal is ___.", options: ["lunch", "dinner", "breakfast"], answer: 2, explanation: "Morning = breakfast." },
        { q: "🥚 = ___.", options: ["egg", "cheese", "milk"], answer: 0, explanation: "🥚 is an egg." },
        { q: "The evening meal is ___.", options: ["breakfast", "lunch", "dinner"], answer: 2, explanation: "Evening = dinner." }
      ]
    },
    vocabulary: [
      { word: "bread", meaning: "soft food made from flour 🍞", synonym: "—", example: "I eat bread." },
      { word: "rice", meaning: "small white grains we cook and eat 🍚", synonym: "—", example: "I like rice." },
      { word: "chicken", meaning: "meat from a bird we eat 🍗", synonym: "—", example: "I eat chicken." },
      { word: "breakfast", meaning: "the first meal, in the morning 🌅", synonym: "—", example: "I eat breakfast at 7." },
      { word: "energy", meaning: "the power your body needs to move and think 💪", synonym: "power", example: "Food gives us energy." }
    ],
    quiz: [
      { q: "🧀 = ___.", options: ["bread", "cheese", "cake"], answer: 1, explanation: "🧀 is cheese." },
      { q: "Lunch is in the ___.", options: ["morning", "afternoon", "night"], answer: 1, explanation: "Lunch = afternoon meal." },
      { q: "🍗 = ___.", options: ["fish", "chicken", "egg"], answer: 1, explanation: "🍗 is chicken." },
      { q: "'Energy' means ___ for your body.", options: ["clothes", "power", "toys"], answer: 1, explanation: "Energy = power to move and think." }
    ]
  },

  // DAY 10
  { day: 10, week: 2, title: "Animals I Know", objective: "Learn animal names and the sounds they make", grammarFocus: "Animal Names + a/an",
    reading: { text: "I love animals! 🐾\n\n🐱 A cat says meow.\n🐕 A dog says woof.\n🐄 A cow says moo.\n🐑 A sheep says baa.\n🐓 A chicken says cluck.\n🐸 A frog says ribbit.\n🦁 A lion says roar!\n🐦 A bird says tweet.\n🐟 A fish lives in water. Fish don't talk!\n🐘 An elephant is very big.\n\nSome animals live in a house. They are pets.\nSome animals live on a farm.\nSome animals live in the wild.", topic: "Animals" },
    comprehension: [
      { q: "What does a cat say?", type: "mc", options: ["Woof", "Meow", "Moo"], answer: 1, explanation: "'A cat says meow.'" },
      { q: "What does a cow say?", type: "mc", options: ["Baa", "Moo", "Cluck"], answer: 1, explanation: "'A cow says moo.'" },
      { q: "A fish can talk. True or False?", type: "tf", answer: "false", explanation: "'Fish don't talk!'" },
      { q: "🐘 is ___.", type: "mc", options: ["small", "medium", "very big"], answer: 2, explanation: "'An elephant is very big.'" },
      { q: "Where do pets live?", type: "mc", options: ["In a zoo", "In a house", "In a forest"], answer: 1, explanation: "'Some animals live in a house. They are pets.'" },
      { q: "Where do fish live?", type: "mc", options: ["In a tree", "On a farm", "In water"], answer: 2, explanation: "'A fish lives in water.'" }
    ],
    grammar: { explanation: "Animals with a/an:\n\na + consonant sound:\na cat, a dog, a cow, a sheep, a lion, a bird, a fish, a frog\n\nan + vowel sound:\nan elephant, an ant, an owl\n\nWhere animals live:\n🏠 Pets live in a house: cat, dog, fish\n🌾 Farm animals live on a farm: cow, sheep, chicken\n🌳 Wild animals live in the wild: lion, elephant", exercises: [
        { q: "I see ___ dog.", options: ["a", "an"], answer: 0, explanation: "Dog → consonant → a." },
        { q: "I see ___ elephant.", options: ["a", "an"], answer: 1, explanation: "Elephant → vowel → an." },
        { q: "A ___ says moo.", options: ["cat", "cow", "dog"], answer: 1, explanation: "Cow says moo." },
        { q: "A ___ lives on a farm.", options: ["lion", "shark", "sheep"], answer: 2, explanation: "Sheep live on farms." },
        { q: "A ___ is a pet.", options: ["lion", "elephant", "cat"], answer: 2, explanation: "Cats are common pets." }
      ]
    },
    vocabulary: [
      { word: "cat", meaning: "a small furry pet that says meow 🐱", synonym: "kitty", example: "I have a cat." },
      { word: "dog", meaning: "a pet animal that says woof 🐕", synonym: "puppy (baby)", example: "I have a dog." },
      { word: "farm", meaning: "a place with animals and crops 🌾", synonym: "—", example: "Cows live on a farm." },
      { word: "wild", meaning: "natural places like forests and jungles 🌳", synonym: "nature", example: "Lions live in the wild." },
      { word: "pet", meaning: "an animal you keep at home and love", synonym: "—", example: "My cat is my pet." }
    ],
    quiz: [
      { q: "A dog says ___.", options: ["meow", "woof", "moo"], answer: 1, explanation: "Dog → woof!" },
      { q: "I see ___ ant.", options: ["a", "an"], answer: 1, explanation: "Ant → vowel → an." },
      { q: "A 'pet' lives in your ___.", options: ["school", "house", "car"], answer: 1, explanation: "Pets live in your home." },
      { q: "🦁 says ___.", options: ["tweet", "baa", "roar"], answer: 2, explanation: "Lion → roar!" }
    ]
  },

  // DAY 11
  { day: 11, week: 2, title: "Big and Small", objective: "Learn opposite words", grammarFocus: "Opposites",
    reading: { text: "Let's learn opposites! Opposites are words that are very different.\n\n🐘 big ↔ 🐁 small\n😊 happy ↔ 😢 sad\n🔥 hot ↔ ❄️ cold\n⬆️ up ↔ ⬇️ down\n🏃 fast ↔ 🐌 slow\n📏 long ↔ short\n🌞 day ↔ 🌙 night\n👴 old ↔ 👶 young\n🧹 clean ↔ 🗑️ dirty\n✅ yes ↔ ❌ no\n\nAn elephant is big. A mouse is small.\nDay is light. Night is dark.\nIce is cold. Fire is hot.", topic: "Opposites" },
    comprehension: [
      { q: "The opposite of 'big' is ___.", type: "mc", options: ["tall", "small", "long"], answer: 1, explanation: "Big ↔ small." },
      { q: "The opposite of 'hot' is ___.", type: "mc", options: ["warm", "cold", "cool"], answer: 1, explanation: "Hot ↔ cold." },
      { q: "The opposite of 'happy' is 'angry'. True or False?", type: "tf", answer: "false", explanation: "Happy ↔ sad (not angry)." },
      { q: "The opposite of 'fast' is ___.", type: "mc", options: ["quick", "slow", "strong"], answer: 1, explanation: "Fast ↔ slow." },
      { q: "The opposite of 'day' is ___.", type: "mc", options: ["morning", "evening", "night"], answer: 2, explanation: "Day ↔ night." },
      { q: "The opposite of 'old' is ___.", type: "mc", options: ["new", "young", "tall"], answer: 1, explanation: "Old ↔ young." }
    ],
    grammar: { explanation: "Opposites = words with opposite meanings:\n\nbig ↔ small          happy ↔ sad\nhot ↔ cold           fast ↔ slow\nlong ↔ short         up ↔ down\nday ↔ night          old ↔ young\nclean ↔ dirty        yes ↔ no\ntall ↔ short         open ↔ close\ngood ↔ bad           new ↔ old\nlight ↔ dark         in ↔ out", exercises: [
        { q: "The opposite of 'cold' is ___.", options: ["warm", "hot", "cool"], answer: 1, explanation: "Cold ↔ hot." },
        { q: "The opposite of 'up' is ___.", options: ["left", "right", "down"], answer: 2, explanation: "Up ↔ down." },
        { q: "The opposite of 'clean' is ___.", options: ["pretty", "dirty", "new"], answer: 1, explanation: "Clean ↔ dirty." },
        { q: "The opposite of 'good' is ___.", options: ["nice", "bad", "great"], answer: 1, explanation: "Good ↔ bad." },
        { q: "The opposite of 'long' is ___.", options: ["tall", "big", "short"], answer: 2, explanation: "Long ↔ short." }
      ]
    },
    vocabulary: [
      { word: "opposite", meaning: "a word that means the reverse of another", synonym: "reverse", example: "Big and small are opposites." },
      { word: "fast", meaning: "moving quickly", synonym: "quick", example: "A cheetah is fast." },
      { word: "slow", meaning: "not fast; moving gently", synonym: "—", example: "A snail is slow." },
      { word: "clean", meaning: "not dirty; tidy", synonym: "tidy", example: "My room is clean." },
      { word: "dirty", meaning: "not clean; has mud or mess on it", synonym: "messy", example: "My shoes are dirty." }
    ],
    quiz: [
      { q: "Big ↔ ___.", options: ["tall", "small", "long"], answer: 1, explanation: "Big ↔ small." },
      { q: "Happy ↔ ___.", options: ["angry", "sad", "tired"], answer: 1, explanation: "Happy ↔ sad." },
      { q: "'Fast' means ___.", options: ["slow", "quick", "small"], answer: 1, explanation: "Fast = quick." },
      { q: "Day ↔ ___.", options: ["morning", "evening", "night"], answer: 2, explanation: "Day ↔ night." }
    ]
  },

  // DAY 12
  { day: 12, week: 2, title: "I Can See!", objective: "Describe what you can see around you", grammarFocus: "I can see + a/an + noun",
    reading: { text: "Close your eyes. Now open them. What can you see?\n\nI can see a window. ☐\nI can see a door. 🚪\nI can see a light. 💡\nI can see a picture on the wall. 🖼️\nI can see a plant. 🌱\nI can see an umbrella. ☂️\nI can see a bag on the floor.\nI can see a cup on the table. ☕\n\nI can see many things! Look around you. What can YOU see?\n\nI can see a bird outside. 🐦\nI can see the sky. It is blue today. 🔵", topic: "Things I See" },
    comprehension: [
      { q: "What is on the wall?", type: "mc", options: ["A clock", "A picture", "A mirror"], answer: 1, explanation: "'I can see a picture on the wall.'" },
      { q: "Where is the bag?", type: "mc", options: ["On the table", "On the chair", "On the floor"], answer: 2, explanation: "'A bag on the floor.'" },
      { q: "I can see a cat outside. True or False?", type: "tf", answer: "false", explanation: "'I can see a bird outside.' Not a cat." },
      { q: "What is on the table?", type: "mc", options: ["A book", "A cup", "A pen"], answer: 1, explanation: "'A cup on the table.'" },
      { q: "What color is the sky today?", type: "mc", options: ["Grey", "Blue", "White"], answer: 1, explanation: "'It is blue today.'" },
      { q: "☂️ is ___.", type: "mc", options: ["a hat", "an umbrella", "a coat"], answer: 1, explanation: "☂️ is an umbrella." }
    ],
    grammar: { explanation: "I can see + a/an + thing:\n\n• I can see a book.\n• I can see an apple.\n• I can see a bird.\n\nRemember:\na → before consonant sounds (a book, a door)\nan → before vowel sounds (an umbrella, an egg)\n\nWe can also say:\n• There is a cup on the table.\n• There is a picture on the wall.\n\nQuestion: What can you see?\nAnswer: I can see a ___.", exercises: [
        { q: "I can see ___ bird.", options: ["a", "an"], answer: 0, explanation: "Bird → consonant → a." },
        { q: "I can see ___ umbrella.", options: ["a", "an"], answer: 1, explanation: "Umbrella → vowel → an." },
        { q: "I can see ___ door.", options: ["a", "an"], answer: 0, explanation: "Door → consonant → a." },
        { q: "I can see ___ egg.", options: ["a", "an"], answer: 1, explanation: "Egg → vowel → an." },
        { q: "I can see ___ window.", options: ["a", "an"], answer: 0, explanation: "Window → consonant → a." }
      ]
    },
    vocabulary: [
      { word: "window", meaning: "glass in the wall that lets light in ☐", synonym: "—", example: "I can see a window." },
      { word: "door", meaning: "what you open to go in or out 🚪", synonym: "—", example: "I can see a door." },
      { word: "light", meaning: "something that makes a room bright 💡", synonym: "lamp", example: "I can see a light." },
      { word: "plant", meaning: "a living green thing that grows 🌱", synonym: "—", example: "I can see a plant." },
      { word: "outside", meaning: "not inside; in the open air", synonym: "outdoors", example: "I can see a bird outside." }
    ],
    quiz: [
      { q: "I can see ___ orange.", options: ["a", "an"], answer: 1, explanation: "Orange → vowel → an." },
      { q: "🚪 is a ___.", options: ["window", "door", "wall"], answer: 1, explanation: "🚪 is a door." },
      { q: "I can see ___ pen.", options: ["a", "an"], answer: 0, explanation: "Pen → consonant → a." },
      { q: "'Outside' means not ___.", options: ["happy", "inside", "big"], answer: 1, explanation: "Outside = not inside." }
    ]
  },

  // DAY 13
  { day: 13, week: 2, title: "My Clothes", objective: "Learn clothing words", grammarFocus: "Clothing Vocabulary",
    reading: { text: "I am getting dressed! 👕\n\n👕 This is a shirt. It is blue.\n👖 These are trousers. They are black.\n👗 This is a dress. It is pink.\n🧥 This is a jacket. It is warm.\n👟 These are shoes. They are white.\n🧦 These are socks. They are red.\n🧢 This is a hat. It is on my head.\n🧣 This is a scarf. I wear it when it is cold.\n\nI wear a uniform to school. My uniform is grey and white.\nAt home, I wear comfortable clothes.\nAt night, I wear pyjamas! 😴", topic: "Clothes" },
    comprehension: [
      { q: "👕 is a ___.", type: "mc", options: ["dress", "shirt", "jacket"], answer: 1, explanation: "👕 is a shirt." },
      { q: "What color are the shoes?", type: "mc", options: ["Black", "Blue", "White"], answer: 2, explanation: "'They are white.'" },
      { q: "The hat goes on your feet. True or False?", type: "tf", answer: "false", explanation: "'It is on my head.' Not feet!" },
      { q: "When do you wear a scarf?", type: "mc", options: ["When hot", "When cold", "When happy"], answer: 1, explanation: "'I wear it when it is cold.'" },
      { q: "What do you wear to school?", type: "mc", options: ["Pyjamas", "A uniform", "A dress"], answer: 1, explanation: "'I wear a uniform to school.'" },
      { q: "What do you wear at night?", type: "mc", options: ["A uniform", "Shoes", "Pyjamas"], answer: 2, explanation: "'At night, I wear pyjamas!'" }
    ],
    grammar: { explanation: "Clothes words:\n\n👕 shirt      👖 trousers    👗 dress\n🧥 jacket     👟 shoes       🧦 socks\n🧢 hat        🧣 scarf       🩳 shorts\n👔 tie        🥿 boots\n\nThis is (one thing):\n• This is a shirt.\n• This is a dress.\n\nThese are (more than one):\n• These are shoes.\n• These are socks.\n\nWear = have clothes on your body:\n• I wear a hat.", exercises: [
        { q: "___ is a jacket.", options: ["This", "These"], answer: 0, explanation: "One jacket → This is." },
        { q: "___ are trousers.", options: ["This", "These"], answer: 1, explanation: "Trousers (two legs) → These are." },
        { q: "I ___ shoes on my feet.", options: ["eat", "wear", "read"], answer: 1, explanation: "Wear = put on your body." },
        { q: "___ are socks.", options: ["This", "These"], answer: 1, explanation: "Socks (two) → These are." },
        { q: "___ is a hat.", options: ["This", "These"], answer: 0, explanation: "One hat → This is." }
      ]
    },
    vocabulary: [
      { word: "shirt", meaning: "clothing for the top of your body 👕", synonym: "top", example: "This is a blue shirt." },
      { word: "trousers", meaning: "clothing for your legs 👖", synonym: "pants", example: "These are black trousers." },
      { word: "shoes", meaning: "things you wear on your feet 👟", synonym: "footwear", example: "These are white shoes." },
      { word: "uniform", meaning: "special clothes for school", synonym: "school clothes", example: "I wear a uniform." },
      { word: "comfortable", meaning: "feeling nice and easy to wear", synonym: "comfy", example: "I wear comfortable clothes at home." }
    ],
    quiz: [
      { q: "👗 is a ___.", options: ["shirt", "dress", "jacket"], answer: 1, explanation: "👗 is a dress." },
      { q: "___ are shoes.", options: ["This", "These"], answer: 1, explanation: "Shoes (two) → These." },
      { q: "A 'uniform' is for ___.", options: ["sleeping", "school", "swimming"], answer: 1, explanation: "Uniform = school clothes." },
      { q: "I ___ a hat on my head.", options: ["eat", "wear", "drink"], answer: 1, explanation: "Wear = put on body." }
    ]
  },

  // DAY 14 — REVIEW
  { day: 14, week: 2, title: "Week 2 Review!", objective: "Review classroom, food, animals, opposites, I can see, clothes", grammarFocus: "Week 2 Review",
    reading: { text: "I am in my classroom. I can see a desk and a chair. I can see a book and a pencil on the desk.\n\nI am wearing my school uniform — a white shirt and grey trousers. My shoes are black.\n\nI am hungry! I want lunch. I like chicken and rice. I don't like fish.\n\nI can see a cat outside the window. The cat is small and black. A dog is next to the cat. The dog is big and brown.\n\nThe cat is small. The dog is big. Small and big are opposites!\n\nI am happy today. Happy and sad are opposites too. 😊", topic: "Review" },
    comprehension: [
      { q: "What is on the desk?", type: "mc", options: ["A cat", "A book and pencil", "Food"], answer: 1, explanation: "'A book and a pencil on the desk.'" },
      { q: "What color is the shirt?", type: "mc", options: ["Blue", "Grey", "White"], answer: 2, explanation: "'A white shirt.'" },
      { q: "The child likes fish. True or False?", type: "tf", answer: "false", explanation: "'I don't like fish.'" },
      { q: "What animal is outside?", type: "mc", options: ["A bird", "A cat", "A frog"], answer: 1, explanation: "'I can see a cat outside.'" },
      { q: "The opposite of 'big' is ___.", type: "mc", options: ["tall", "small", "fat"], answer: 1, explanation: "Big ↔ small." },
      { q: "The opposite of 'happy' is ___.", type: "mc", options: ["angry", "sad", "tired"], answer: 1, explanation: "Happy ↔ sad." }
    ],
    grammar: { explanation: "Week 2 Review:\n\n1. a/an: a book (consonant) / an eraser (vowel)\n2. Food: apple, bread, rice, chicken, water\n3. Animals: cat, dog, cow, fish, bird, lion\n4. Opposites: big↔small, hot↔cold, fast↔slow\n5. I can see: I can see a bird. I can see an umbrella.\n6. Clothes: shirt, trousers, shoes, hat, uniform\n7. This is (one) / These are (many)", exercises: [
        { q: "I see ___ apple.", options: ["a", "an"], answer: 1, explanation: "Apple → vowel → an." },
        { q: "🍞 = ___.", options: ["rice", "bread", "cake"], answer: 1, explanation: "🍞 = bread." },
        { q: "A dog says ___.", options: ["meow", "moo", "woof"], answer: 2, explanation: "Dog → woof." },
        { q: "Hot ↔ ___.", options: ["warm", "cold", "cool"], answer: 1, explanation: "Hot ↔ cold." },
        { q: "___ are shoes.", options: ["This", "These"], answer: 1, explanation: "Two shoes → These." },
        { q: "👕 is a ___.", options: ["hat", "shirt", "sock"], answer: 1, explanation: "👕 = shirt." }
      ]
    },
    vocabulary: [
      { word: "hungry", meaning: "wanting food; your tummy feels empty", synonym: "—", example: "I am hungry!" },
      { word: "uniform", meaning: "special clothes for school", synonym: "school clothes", example: "I wear my uniform." },
      { word: "opposite", meaning: "a word that is completely different", synonym: "reverse", example: "Big and small are opposites." },
      { word: "outside", meaning: "not inside; in the open air", synonym: "outdoors", example: "The cat is outside." },
      { word: "today", meaning: "this day; now", synonym: "—", example: "I am happy today." }
    ],
    quiz: [
      { q: "I see ___ egg.", options: ["a", "an"], answer: 1, explanation: "Egg → vowel → an." },
      { q: "A cow says ___.", options: ["woof", "meow", "moo"], answer: 2, explanation: "Cow → moo." },
      { q: "Fast ↔ ___.", options: ["quick", "slow", "small"], answer: 1, explanation: "Fast ↔ slow." },
      { q: "I ___ a hat.", options: ["eat", "wear", "drink"], answer: 1, explanation: "Wear clothes." },
      { q: "🍗 = ___.", options: ["fish", "chicken", "egg"], answer: 1, explanation: "🍗 = chicken." },
      { q: "___ is a dress.", options: ["This", "These"], answer: 0, explanation: "One → This." }
    ]
  },
  // ===================== WEEK 3: SIMPLE SENTENCES =====================
  { day: 15, week: 3, title: "Action Words!", objective: "Learn basic verbs: run, jump, sit, stand, walk", grammarFocus: "Basic Verbs (actions)",
    reading: { text: "Let's move! 🏃\n\n🏃 Run! Run fast!\n🦘 Jump! Jump high!\n🪑 Sit! Sit down.\n🧍 Stand! Stand up.\n🚶 Walk! Walk slowly.\n✋ Stop! Don't move.\n👏 Clap! Clap your hands.\n🤸 Turn! Turn around.\n\nSimon says: \"Jump!\"\nSimon says: \"Sit down!\"\nSimon says: \"Clap your hands!\"\n\"Stand up!\" — Oh! Simon didn't say!\n\nI like the game Simon Says. It is fun!", topic: "Actions" },
    comprehension: [
      { q: "🏃 means ___.", type: "mc", options: ["sit", "run", "jump"], answer: 1, explanation: "🏃 = run." },
      { q: "🪑 means ___.", type: "mc", options: ["stand", "run", "sit"], answer: 2, explanation: "🪑 = sit down." },
      { q: "Jump means go up. True or False?", type: "tf", answer: "true", explanation: "Jump = go up in the air." },
      { q: "✋ means ___.", type: "mc", options: ["Go", "Run", "Stop"], answer: 2, explanation: "✋ = stop." },
      { q: "What game is mentioned?", type: "mc", options: ["Tag", "Simon Says", "Hide and Seek"], answer: 1, explanation: "'Simon Says.'" },
      { q: "👏 means ___.", type: "mc", options: ["Clap", "Wave", "Point"], answer: 0, explanation: "👏 = clap your hands." }
    ],
    grammar: { explanation: "Action words (verbs):\n\n🏃 run = move fast with your legs\n🦘 jump = go up in the air\n🪑 sit = put your body on a chair\n🧍 stand = be on your feet\n🚶 walk = move slowly with your legs\n✋ stop = don't move\n👏 clap = hit your hands together\n🤸 turn = move around\n\nCommands (telling someone to do something):\n• Run! Sit down! Stand up! Jump! Stop!", exercises: [
        { q: "Move fast = ___.", options: ["walk", "sit", "run"], answer: 2, explanation: "Run = move fast." },
        { q: "Go up in the air = ___.", options: ["run", "jump", "walk"], answer: 1, explanation: "Jump = go up." },
        { q: "Put your body on a chair = ___.", options: ["stand", "sit", "run"], answer: 1, explanation: "Sit = be on a chair." },
        { q: "Don't move = ___.", options: ["run", "jump", "stop"], answer: 2, explanation: "Stop = don't move." },
        { q: "Hit hands together = ___.", options: ["wave", "clap", "point"], answer: 1, explanation: "Clap = hands together." }
      ]
    },
    vocabulary: [
      { word: "run", meaning: "move fast using your legs 🏃", synonym: "sprint", example: "Run fast!" },
      { word: "jump", meaning: "push your body up into the air 🦘", synonym: "leap", example: "Jump high!" },
      { word: "sit", meaning: "rest your body on a chair 🪑", synonym: "sit down", example: "Sit down, please." },
      { word: "stand", meaning: "be on your feet 🧍", synonym: "stand up", example: "Stand up, please." },
      { word: "stop", meaning: "don't move anymore ✋", synonym: "halt", example: "Stop! Don't run." }
    ],
    quiz: [
      { q: "🏃 = ___.", options: ["walk", "run", "sit"], answer: 1, explanation: "🏃 = run." },
      { q: "'Jump' means go ___.", options: ["down", "up", "left"], answer: 1, explanation: "Jump = up in the air." },
      { q: "'Sit down' means use a ___.", options: ["bed", "chair", "car"], answer: 1, explanation: "Sit on a chair." },
      { q: "✋ = ___.", options: ["go", "stop", "run"], answer: 1, explanation: "✋ = stop." }
    ]
  },

  { day: 16, week: 3, title: "Where Is It?", objective: "Learn in, on, under", grammarFocus: "in / on / under",
    reading: { text: "Where is the ball? 🔍\n\n📦 The ball is IN the box.\n📦 The ball is ON the box.\n📦 The ball is UNDER the box.\n\nLook at my room:\nThe book is on the desk. 📖\nThe cat is under the bed. 🐱\nThe toy is in the box. 🧸\nThe picture is on the wall. 🖼️\nThe shoes are under the chair. 👟\nThe fish is in the water. 🐟\n\nCan you find things in your room too?", topic: "Prepositions" },
    comprehension: [
      { q: "The book is ___ the desk.", type: "mc", options: ["in", "on", "under"], answer: 1, explanation: "'The book is on the desk.' On top." },
      { q: "The cat is ___ the bed.", type: "mc", options: ["in", "on", "under"], answer: 2, explanation: "'The cat is under the bed.' Below." },
      { q: "The toy is on the box. True or False?", type: "tf", answer: "false", explanation: "'The toy is in the box.' Inside, not on top." },
      { q: "The shoes are ___ the chair.", type: "mc", options: ["in", "on", "under"], answer: 2, explanation: "'Under the chair.' Below." },
      { q: "The fish is ___ the water.", type: "mc", options: ["in", "on", "under"], answer: 0, explanation: "'In the water.' Inside." },
      { q: "The picture is ___ the wall.", type: "mc", options: ["in", "on", "under"], answer: 1, explanation: "'On the wall.'" }
    ],
    grammar: { explanation: "Where is it?\n\n📦 IN = inside\nThe ball is in the box. (inside the box)\nThe fish is in the water.\n\n📦 ON = on top of\nThe ball is on the box. (on top)\nThe book is on the table.\n\n📦 UNDER = below\nThe ball is under the box. (below the box)\nThe cat is under the bed.", exercises: [
        { q: "The cat is ___ the box. (inside)", options: ["in", "on", "under"], answer: 0, explanation: "Inside → in." },
        { q: "The cup is ___ the table. (on top)", options: ["in", "on", "under"], answer: 1, explanation: "On top → on." },
        { q: "The ball is ___ the chair. (below)", options: ["in", "on", "under"], answer: 2, explanation: "Below → under." },
        { q: "The bird is ___ the tree. (inside)", options: ["in", "on", "under"], answer: 0, explanation: "Inside → in." },
        { q: "The hat is ___ my head. (on top)", options: ["in", "on", "under"], answer: 1, explanation: "On top → on." }
      ]
    },
    vocabulary: [
      { word: "in", meaning: "inside something 📦", synonym: "inside", example: "The ball is in the box." },
      { word: "on", meaning: "on top of something", synonym: "on top of", example: "The book is on the desk." },
      { word: "under", meaning: "below something", synonym: "below", example: "The cat is under the bed." },
      { word: "find", meaning: "to see something you were looking for", synonym: "discover", example: "Can you find things?" },
      { word: "room", meaning: "a space inside a house (bedroom, kitchen)", synonym: "—", example: "Look at my room." }
    ],
    quiz: [
      { q: "The pen is ___ the desk. (on top)", options: ["in", "on", "under"], answer: 1, explanation: "On top → on." },
      { q: "'In' means ___.", options: ["on top", "inside", "below"], answer: 1, explanation: "In = inside." },
      { q: "The dog is ___ the table. (below)", options: ["in", "on", "under"], answer: 2, explanation: "Below → under." },
      { q: "'Under' means ___.", options: ["on top", "inside", "below"], answer: 2, explanation: "Under = below." }
    ]
  },

  { day: 17, week: 3, title: "My Toys", objective: "Use 'This is' and 'That is'", grammarFocus: "This is / That is",
    reading: { text: "Look at my toys! 🧸\n\nThis is my teddy bear. 🧸 It is brown.\nThis is my car. 🚗 It is red.\nThis is my ball. ⚽ It is round.\n\nThat is my kite. 🪁 It is in the garden.\nThat is my doll. It is on the shelf.\nThat is my robot. 🤖 It is silver.\n\nI like my teddy bear the best. It is soft and cuddly.\nMy brother likes the robot. He plays with it every day.\n\nWhat is your favorite toy?", topic: "Toys" },
    comprehension: [
      { q: "What color is the car?", type: "mc", options: ["Blue", "Red", "Green"], answer: 1, explanation: "'It is red.'" },
      { q: "Where is the kite?", type: "mc", options: ["In the room", "In the garden", "On the desk"], answer: 1, explanation: "'It is in the garden.'" },
      { q: "The teddy bear is hard. True or False?", type: "tf", answer: "false", explanation: "'It is soft and cuddly.' Not hard." },
      { q: "What shape is the ball?", type: "mc", options: ["Square", "Round", "Long"], answer: 1, explanation: "'It is round.'" },
      { q: "Who likes the robot?", type: "mc", options: ["Sister", "Mum", "Brother"], answer: 2, explanation: "'My brother likes the robot.'" },
      { q: "What color is the robot?", type: "mc", options: ["Gold", "Silver", "Black"], answer: 1, explanation: "'It is silver.'" }
    ],
    grammar: { explanation: "This is / That is:\n\n👉 THIS is = near me (I can touch it)\n• This is my pen. (it is here, near me)\n• This is my bag.\n\n👉 THAT is = far from me (over there)\n• That is my kite. (it is far, in the garden)\n• That is the clock. (on the wall)\n\nRemember:\nNear → THIS\nFar → THAT", exercises: [
        { q: "___ is my book. (near me, in my hand)", options: ["This", "That"], answer: 0, explanation: "Near → This." },
        { q: "___ is the bird. (far, in the tree)", options: ["This", "That"], answer: 1, explanation: "Far → That." },
        { q: "___ is my pencil. (on my desk)", options: ["This", "That"], answer: 0, explanation: "Near (on desk) → This." },
        { q: "___ is the plane. (far, in the sky)", options: ["This", "That"], answer: 1, explanation: "Far (sky) → That." },
        { q: "___ is my toy. (I'm holding it)", options: ["This", "That"], answer: 0, explanation: "Holding = near → This." }
      ]
    },
    vocabulary: [
      { word: "teddy bear", meaning: "a soft toy bear 🧸", synonym: "cuddly bear", example: "This is my teddy bear." },
      { word: "kite", meaning: "a toy that flies in the wind 🪁", synonym: "—", example: "That is my kite." },
      { word: "robot", meaning: "a toy or machine that moves 🤖", synonym: "—", example: "That is my robot." },
      { word: "round", meaning: "shaped like a circle or ball ⚽", synonym: "circular", example: "The ball is round." },
      { word: "soft", meaning: "not hard; nice to touch", synonym: "fluffy", example: "The teddy is soft." }
    ],
    quiz: [
      { q: "___ is my pen. (in my hand)", options: ["This", "That"], answer: 0, explanation: "Near → This." },
      { q: "'Round' means shaped like a ___.", options: ["square", "circle", "star"], answer: 1, explanation: "Round = circle shape." },
      { q: "___ is the moon. (far in the sky)", options: ["This", "That"], answer: 1, explanation: "Far → That." },
      { q: "'Soft' means not ___.", options: ["big", "hard", "new"], answer: 1, explanation: "Soft ↔ hard." }
    ]
  },

  { day: 18, week: 3, title: "Days of the Week", objective: "Learn the seven days", grammarFocus: "Monday to Sunday",
    reading: { text: "There are seven days in a week:\n\n1️⃣ Monday\n2️⃣ Tuesday\n3️⃣ Wednesday\n4️⃣ Thursday\n5️⃣ Friday\n6️⃣ Saturday\n7️⃣ Sunday\n\nMonday to Friday = school days 🏫\nSaturday and Sunday = weekend 🎉\n\nOn Monday, I go to school.\nOn Friday, I am happy — the weekend is coming!\nOn Saturday, I play with my friends.\nOn Sunday, I rest.\n\nWhat is your favorite day?", topic: "Days" },
    comprehension: [
      { q: "How many days in a week?", type: "mc", options: ["Five", "Six", "Seven"], answer: 2, explanation: "Seven days." },
      { q: "The first day listed is ___.", type: "mc", options: ["Sunday", "Monday", "Saturday"], answer: 1, explanation: "Monday is first." },
      { q: "Saturday is a school day. True or False?", type: "tf", answer: "false", explanation: "Saturday is the weekend!" },
      { q: "The weekend is ___ and ___.", type: "mc", options: ["Friday and Saturday", "Saturday and Sunday", "Sunday and Monday"], answer: 1, explanation: "Weekend = Saturday + Sunday." },
      { q: "What does the child do on Saturday?", type: "mc", options: ["Goes to school", "Plays with friends", "Sleeps"], answer: 1, explanation: "'I play with my friends.'" },
      { q: "How many school days are there?", type: "mc", options: ["Three", "Five", "Seven"], answer: 1, explanation: "Monday to Friday = 5 school days." }
    ],
    grammar: { explanation: "Days of the week:\n\nMonday    → Mon\nTuesday   → Tue\nWednesday → Wed\nThursday  → Thu\nFriday    → Fri\nSaturday  → Sat\nSunday    → Sun\n\nWe use ON before a day:\n• on Monday\n• on Friday\n• on Saturday\n\nSchool days: Monday to Friday\nWeekend: Saturday and Sunday", exercises: [
        { q: "I go to school ___ Monday.", options: ["in", "on", "at"], answer: 1, explanation: "Days → on." },
        { q: "What day comes after Monday?", options: ["Sunday", "Tuesday", "Wednesday"], answer: 1, explanation: "Mon → Tue." },
        { q: "What day comes after Friday?", options: ["Thursday", "Saturday", "Sunday"], answer: 1, explanation: "Fri → Sat." },
        { q: "The weekend starts on ___.", options: ["Friday", "Saturday", "Sunday"], answer: 1, explanation: "Weekend = Saturday (and Sunday)." },
        { q: "I play ___ Sunday.", options: ["in", "on", "at"], answer: 1, explanation: "Days → on." }
      ]
    },
    vocabulary: [
      { word: "Monday", meaning: "the first school day of the week", synonym: "Mon", example: "On Monday, I go to school." },
      { word: "Friday", meaning: "the last school day of the week", synonym: "Fri", example: "On Friday, I am happy!" },
      { word: "weekend", meaning: "Saturday and Sunday — no school!", synonym: "—", example: "The weekend is fun!" },
      { word: "week", meaning: "seven days together", synonym: "—", example: "There are seven days in a week." },
      { word: "rest", meaning: "to relax and not do work", synonym: "relax", example: "On Sunday, I rest." }
    ],
    quiz: [
      { q: "I go to school ___ Tuesday.", options: ["in", "on", "at"], answer: 1, explanation: "Days → on." },
      { q: "After Wednesday comes ___.", options: ["Tuesday", "Thursday", "Friday"], answer: 1, explanation: "Wed → Thu." },
      { q: "'Weekend' = ___ and Sunday.", options: ["Friday", "Saturday", "Monday"], answer: 1, explanation: "Weekend = Sat + Sun." },
      { q: "How many days in a week?", options: ["5", "6", "7"], answer: 2, explanation: "7 days." }
    ]
  },

  { day: 19, week: 3, title: "Happy and Sad", objective: "Learn feeling words", grammarFocus: "I am + feeling",
    reading: { text: "How do you feel? 🤔\n\n😊 I am happy! I have a big smile.\n😢 I am sad. I want to cry.\n😠 I am angry. My face is red!\n😴 I am tired. I want to sleep.\n😱 I am scared. I see a spider!\n🤩 I am excited! It is my birthday!\n😋 I am hungry. I want food.\n🥤 I am thirsty. I want water.\n\nFeelings change! In the morning, I am tired.\nAfter breakfast, I am happy.\nBefore bed, I am sleepy. 😴", topic: "Feelings" },
    comprehension: [
      { q: "😊 = I am ___.", type: "mc", options: ["sad", "happy", "angry"], answer: 1, explanation: "😊 = happy." },
      { q: "😢 = I am ___.", type: "mc", options: ["happy", "tired", "sad"], answer: 2, explanation: "😢 = sad." },
      { q: "I am excited because I am bored. True or False?", type: "tf", answer: "false", explanation: "Excited because it's a birthday! Not bored." },
      { q: "😴 = I am ___.", type: "mc", options: ["happy", "tired", "angry"], answer: 1, explanation: "😴 = tired." },
      { q: "If I want food, I am ___.", type: "mc", options: ["thirsty", "tired", "hungry"], answer: 2, explanation: "Want food = hungry." },
      { q: "If I want water, I am ___.", type: "mc", options: ["hungry", "thirsty", "happy"], answer: 1, explanation: "Want water = thirsty." }
    ],
    grammar: { explanation: "Feelings:\n\nI am + feeling word:\n😊 I am happy.\n😢 I am sad.\n😠 I am angry.\n😴 I am tired.\n😱 I am scared.\n🤩 I am excited.\n😋 I am hungry.\n🥤 I am thirsty.\n\nHe is / She is:\n• He is happy. She is sad.\n\nQuestion: How are you?\nAnswer: I am happy!", exercises: [
        { q: "😊 I am ___.", options: ["sad", "happy", "angry"], answer: 1, explanation: "😊 = happy." },
        { q: "😠 I am ___.", options: ["tired", "scared", "angry"], answer: 2, explanation: "😠 = angry." },
        { q: "I want food. I am ___.", options: ["thirsty", "hungry", "tired"], answer: 1, explanation: "Want food → hungry." },
        { q: "She is ___. 😢", options: ["happy", "excited", "sad"], answer: 2, explanation: "😢 = sad." },
        { q: "I want to sleep. I am ___.", options: ["hungry", "tired", "angry"], answer: 1, explanation: "Want sleep → tired." }
      ]
    },
    vocabulary: [
      { word: "happy", meaning: "feeling good and glad 😊", synonym: "glad", example: "I am happy!" },
      { word: "sad", meaning: "feeling bad; want to cry 😢", synonym: "unhappy", example: "I am sad." },
      { word: "angry", meaning: "feeling very cross 😠", synonym: "cross / mad", example: "I am angry." },
      { word: "tired", meaning: "wanting to sleep 😴", synonym: "sleepy", example: "I am tired." },
      { word: "hungry", meaning: "wanting food 😋", synonym: "—", example: "I am hungry." }
    ],
    quiz: [
      { q: "😱 = I am ___.", options: ["happy", "scared", "tired"], answer: 1, explanation: "😱 = scared." },
      { q: "'Hungry' means wanting ___.", options: ["sleep", "food", "water"], answer: 1, explanation: "Hungry = want food." },
      { q: "He is ___. 😊", options: ["sad", "angry", "happy"], answer: 2, explanation: "😊 = happy." },
      { q: "'Thirsty' means wanting ___.", options: ["food", "water", "sleep"], answer: 1, explanation: "Thirsty = want water." }
    ]
  },

  { day: 20, week: 3, title: "He Is / She Is", objective: "Describe what someone is doing", grammarFocus: "He is / She is + -ing",
    reading: { text: "Look at the picture! What is everyone doing?\n\n👦 He is running. He is fast!\n👧 She is reading a book. She likes books.\n👨 He is cooking. He is making dinner.\n👩 She is singing. She has a nice voice.\n🐱 The cat is sleeping. Shhh!\n🐕 The dog is eating. It is hungry.\n\n\"What are you doing?\" asks Mum.\n\"I am drawing a picture!\" I say. 🎨\n\"That is beautiful!\" says Mum.", topic: "Actions Now" },
    comprehension: [
      { q: "What is the boy doing?", type: "mc", options: ["Sleeping", "Running", "Eating"], answer: 1, explanation: "'He is running.'" },
      { q: "What is the girl doing?", type: "mc", options: ["Running", "Cooking", "Reading"], answer: 2, explanation: "'She is reading a book.'" },
      { q: "The cat is running. True or False?", type: "tf", answer: "false", explanation: "'The cat is sleeping.'" },
      { q: "What is the man cooking?", type: "mc", options: ["Breakfast", "Lunch", "Dinner"], answer: 2, explanation: "'He is making dinner.'" },
      { q: "Why is the dog eating?", type: "mc", options: ["It is tired", "It is hungry", "It is happy"], answer: 1, explanation: "'It is hungry.'" },
      { q: "What is the child drawing?", type: "mc", options: ["A house", "A picture", "A cat"], answer: 1, explanation: "'I am drawing a picture!'" }
    ],
    grammar: { explanation: "What is happening NOW:\n\nHe is + verb-ing:\n• He is running.\n• He is cooking.\n• He is sleeping.\n\nShe is + verb-ing:\n• She is reading.\n• She is singing.\n• She is playing.\n\nI am + verb-ing:\n• I am drawing.\n• I am eating.\n\nIt is + verb-ing:\n• The cat is sleeping.\n• The dog is eating.", exercises: [
        { q: "He is ___. (run)", options: ["run", "running", "runs"], answer: 1, explanation: "He is + verb-ing → running." },
        { q: "She is ___. (read)", options: ["read", "reading", "reads"], answer: 1, explanation: "She is + reading." },
        { q: "I am ___. (draw)", options: ["draw", "drawing", "draws"], answer: 1, explanation: "I am + drawing." },
        { q: "The cat is ___. (sleep)", options: ["sleep", "sleeping", "sleeps"], answer: 1, explanation: "Is + sleeping." },
        { q: "She is ___. (sing)", options: ["sing", "singing", "sings"], answer: 1, explanation: "Is + singing." }
      ]
    },
    vocabulary: [
      { word: "running", meaning: "moving fast with your legs (now)", synonym: "—", example: "He is running." },
      { word: "reading", meaning: "looking at words in a book (now)", synonym: "—", example: "She is reading." },
      { word: "cooking", meaning: "making food (now)", synonym: "—", example: "He is cooking dinner." },
      { word: "singing", meaning: "making music with your voice (now)", synonym: "—", example: "She is singing." },
      { word: "drawing", meaning: "making a picture with a pencil (now)", synonym: "—", example: "I am drawing." }
    ],
    quiz: [
      { q: "He is ___. (eat)", options: ["eat", "eating", "eats"], answer: 1, explanation: "Is + eating." },
      { q: "'Cooking' means making ___.", options: ["music", "food", "noise"], answer: 1, explanation: "Cooking = making food." },
      { q: "She is ___. (play)", options: ["play", "playing", "plays"], answer: 1, explanation: "Is + playing." },
      { q: "I am ___. (sit)", options: ["sit", "sitting", "sits"], answer: 1, explanation: "Am + sitting." }
    ]
  },

  // DAY 21 — REVIEW
  { day: 21, week: 3, title: "Week 3 Review!", objective: "Review actions, in/on/under, this/that, days, feelings, he is/she is", grammarFocus: "Week 3 Review",
    reading: { text: "Today is Friday! I am happy! 😊\n\nI am in my classroom. My book is on the desk. My bag is under the chair. This is my pencil. That is the clock on the wall.\n\nMy friend is reading. The teacher is writing on the board. I am sitting and listening.\n\nAfter school, I want to run and jump in the park! The weekend is coming! On Saturday, I am going to play.\n\nI am excited! 🤩 I am not sad. I am not tired. I am very, very happy!", topic: "Review" },
    comprehension: [
      { q: "What day is it?", type: "mc", options: ["Monday", "Wednesday", "Friday"], answer: 2, explanation: "'Today is Friday!'" },
      { q: "Where is the bag?", type: "mc", options: ["On the desk", "Under the chair", "In the box"], answer: 1, explanation: "'Under the chair.'" },
      { q: "The teacher is reading. True or False?", type: "tf", answer: "false", explanation: "The teacher is writing, not reading." },
      { q: "How does the child feel?", type: "mc", options: ["Sad", "Tired", "Happy"], answer: 2, explanation: "'I am happy!'" },
      { q: "What does the child want to do at the park?", type: "mc", options: ["Sit and read", "Run and jump", "Sleep"], answer: 1, explanation: "'Run and jump in the park!'" },
      { q: "When is the child going to play?", type: "mc", options: ["Monday", "Friday", "Saturday"], answer: 2, explanation: "'On Saturday, I am going to play.'" }
    ],
    grammar: { explanation: "Week 3 Review:\n\n1. Actions: run, jump, sit, stand, walk, stop, clap\n2. in/on/under: in the box, on the desk, under the bed\n3. This (near) / That (far)\n4. Days: Monday to Sunday / Weekend = Sat + Sun\n5. Feelings: happy, sad, angry, tired, scared, hungry\n6. He is / She is + -ing: He is running. She is reading.", exercises: [
        { q: "🏃 = ___.", options: ["sit", "run", "sleep"], answer: 1, explanation: "🏃 = run." },
        { q: "The cat is ___ the bed. (below)", options: ["in", "on", "under"], answer: 2, explanation: "Below → under." },
        { q: "___ is my pen. (near)", options: ["This", "That"], answer: 0, explanation: "Near → This." },
        { q: "Weekend = Saturday and ___.", options: ["Monday", "Friday", "Sunday"], answer: 2, explanation: "Weekend = Sat + Sun." },
        { q: "😢 = ___.", options: ["happy", "sad", "angry"], answer: 1, explanation: "😢 = sad." },
        { q: "She is ___. (cook)", options: ["cook", "cooking", "cooks"], answer: 1, explanation: "She is + cooking." }
      ]
    },
    vocabulary: [
      { word: "weekend", meaning: "Saturday and Sunday", synonym: "—", example: "The weekend is coming!" },
      { word: "excited", meaning: "very happy about something 🤩", synonym: "thrilled", example: "I am excited!" },
      { word: "listening", meaning: "paying attention to sounds or words", synonym: "hearing", example: "I am listening." },
      { word: "classroom", meaning: "a room where students learn", synonym: "class", example: "I am in my classroom." },
      { word: "coming", meaning: "getting closer; arriving", synonym: "arriving", example: "The weekend is coming!" }
    ],
    quiz: [
      { q: "The book is ___ the table. (on top)", options: ["in", "on", "under"], answer: 1, explanation: "On top → on." },
      { q: "😊 = ___.", options: ["angry", "happy", "scared"], answer: 1, explanation: "😊 = happy." },
      { q: "I go to school ___ Monday.", options: ["in", "on", "at"], answer: 1, explanation: "Days → on." },
      { q: "He is ___. (jump)", options: ["jump", "jumping", "jumps"], answer: 1, explanation: "Is + jumping." },
      { q: "___ is the star. (far, in sky)", options: ["This", "That"], answer: 1, explanation: "Far → That." },
      { q: "✋ = ___.", options: ["go", "stop", "run"], answer: 1, explanation: "✋ = stop." }
    ]
  },

  // ===================== WEEK 4: PUTTING IT TOGETHER =====================
  { day: 22, week: 4, title: "What Is the Weather?", objective: "Learn weather words", grammarFocus: "It is + sunny/rainy/cold/hot",
    reading: { text: "What is the weather like today? ☁️\n\n☀️ It is sunny! The sun is shining.\n🌧️ It is rainy! Water falls from the sky.\n❄️ It is snowy! Everything is white.\n💨 It is windy! The trees are moving.\n☁️ It is cloudy. The sky is grey.\n🥵 It is hot! I need water.\n🥶 It is cold! I need a jacket.\n\nI like sunny days! ☀️ I don't like rainy days. 🌧️\nWhat weather do you like?", topic: "Weather" },
    comprehension: [
      { q: "☀️ = It is ___.", type: "mc", options: ["rainy", "sunny", "snowy"], answer: 1, explanation: "☀️ = sunny." },
      { q: "When it is cold, you need a ___.", type: "mc", options: ["hat", "jacket", "umbrella"], answer: 1, explanation: "'I need a jacket.'" },
      { q: "It is windy means there is rain. True or False?", type: "tf", answer: "false", explanation: "Windy = air moving, not rain." },
      { q: "🌧️ = It is ___.", type: "mc", options: ["sunny", "windy", "rainy"], answer: 2, explanation: "🌧️ = rainy." },
      { q: "When it snows, everything is ___.", type: "mc", options: ["green", "blue", "white"], answer: 2, explanation: "'Everything is white.'" },
      { q: "The child likes ___ days.", type: "mc", options: ["rainy", "snowy", "sunny"], answer: 2, explanation: "'I like sunny days!'" }
    ],
    grammar: { explanation: "Weather words:\n\n☀️ sunny = the sun is shining\n🌧️ rainy = water from the sky\n❄️ snowy = white snow falling\n💨 windy = air is moving fast\n☁️ cloudy = many clouds\n🥵 hot = very warm\n🥶 cold = not warm\n\nWe say: It is + weather word\n• It is sunny.\n• It is cold.\n• It is rainy.", exercises: [
        { q: "☀️ It is ___.", options: ["rainy", "sunny", "cold"], answer: 1, explanation: "☀️ = sunny." },
        { q: "❄️ It is ___.", options: ["hot", "windy", "snowy"], answer: 2, explanation: "❄️ = snowy." },
        { q: "I need a jacket. It is ___.", options: ["hot", "cold", "sunny"], answer: 1, explanation: "Jacket → cold." },
        { q: "The sky is grey. It is ___.", options: ["sunny", "cloudy", "snowy"], answer: 1, explanation: "Grey sky → cloudy." },
        { q: "🥵 It is very ___.", options: ["cold", "hot", "windy"], answer: 1, explanation: "🥵 = hot." }
      ]
    },
    vocabulary: [
      { word: "sunny", meaning: "the sun is shining ☀️", synonym: "bright", example: "It is sunny today." },
      { word: "rainy", meaning: "water falls from the sky 🌧️", synonym: "wet", example: "It is rainy." },
      { word: "snowy", meaning: "white snow is falling ❄️", synonym: "—", example: "It is snowy." },
      { word: "windy", meaning: "the air is moving fast 💨", synonym: "breezy", example: "It is windy." },
      { word: "cloudy", meaning: "the sky has many clouds ☁️", synonym: "grey", example: "It is cloudy." }
    ],
    quiz: [
      { q: "🌧️ = ___.", options: ["sunny", "rainy", "snowy"], answer: 1, explanation: "🌧️ = rainy." },
      { q: "'Hot' means very ___.", options: ["cold", "warm", "wet"], answer: 1, explanation: "Hot = very warm." },
      { q: "💨 = ___.", options: ["sunny", "rainy", "windy"], answer: 2, explanation: "💨 = windy." },
      { q: "It is ___. I need an umbrella.", options: ["sunny", "rainy", "hot"], answer: 1, explanation: "Umbrella → rainy." }
    ]
  },

  { day: 23, week: 4, title: "My Room", objective: "Describe a room using there is/are", grammarFocus: "There is / There are",
    reading: { text: "This is my room! 🛏️\n\nThere is a bed. It is blue.\nThere is a desk. My books are on the desk.\nThere is a wardrobe. My clothes are in the wardrobe.\nThere is a lamp on the table.\n\nThere are two posters on the wall.\nThere are many toys on the floor.\nThere are three pillows on my bed.\n\nI like my room. It is small but it is nice. I keep it clean!", topic: "Room" },
    comprehension: [
      { q: "What color is the bed?", type: "mc", options: ["Red", "Green", "Blue"], answer: 2, explanation: "'It is blue.'" },
      { q: "Where are the books?", type: "mc", options: ["In the wardrobe", "On the desk", "Under the bed"], answer: 1, explanation: "'On the desk.'" },
      { q: "There are five posters. True or False?", type: "tf", answer: "false", explanation: "There are two posters, not five." },
      { q: "How many pillows?", type: "mc", options: ["One", "Two", "Three"], answer: 2, explanation: "'Three pillows.'" },
      { q: "Where are the clothes?", type: "mc", options: ["On the floor", "In the wardrobe", "On the bed"], answer: 1, explanation: "'In the wardrobe.'" },
      { q: "The room is ___.", type: "mc", options: ["Big and dirty", "Small but nice", "Large and dark"], answer: 1, explanation: "'Small but it is nice.'" }
    ],
    grammar: { explanation: "There is = ONE thing:\n• There is a bed.\n• There is a lamp.\n\nThere are = MORE THAN ONE:\n• There are two posters.\n• There are many toys.\n\nNegative:\n• There is no TV.\n• There are no windows.\n\nQuestion:\n• Is there a desk? Yes / No.\n• Are there any books? Yes / No.", exercises: [
        { q: "There ___ a bed.", options: ["is", "are"], answer: 0, explanation: "One bed → is." },
        { q: "There ___ three pillows.", options: ["is", "are"], answer: 1, explanation: "Three → are." },
        { q: "There ___ a lamp.", options: ["is", "are"], answer: 0, explanation: "One lamp → is." },
        { q: "There ___ many toys.", options: ["is", "are"], answer: 1, explanation: "Many → are." },
        { q: "___ there a desk?", options: ["Is", "Are"], answer: 0, explanation: "One desk → Is." }
      ]
    },
    vocabulary: [
      { word: "bed", meaning: "where you sleep 🛏️", synonym: "—", example: "There is a bed." },
      { word: "wardrobe", meaning: "a big cupboard for clothes", synonym: "closet", example: "Clothes are in the wardrobe." },
      { word: "lamp", meaning: "a light on a table 💡", synonym: "—", example: "There is a lamp." },
      { word: "poster", meaning: "a big picture on the wall", synonym: "—", example: "There are two posters." },
      { word: "pillow", meaning: "a soft thing for your head in bed", synonym: "cushion", example: "Three pillows." }
    ],
    quiz: [
      { q: "There ___ two cats.", options: ["is", "are"], answer: 1, explanation: "Two → are." },
      { q: "A 'wardrobe' is for ___.", options: ["food", "clothes", "books"], answer: 1, explanation: "Wardrobe = clothes storage." },
      { q: "There ___ a desk.", options: ["is", "are"], answer: 0, explanation: "One → is." },
      { q: "You sleep on a ___.", options: ["desk", "chair", "bed"], answer: 2, explanation: "Bed = for sleeping." }
    ]
  },

  { day: 24, week: 4, title: "I Like / I Don't Like", objective: "Say what you like and don't like", grammarFocus: "I like / I don't like + noun",
    reading: { text: "Everyone likes different things!\n\n🍕 I like pizza! It is yummy.\n🍫 I like chocolate!\n🐱 I like cats. They are cute.\n⚽ I like football. It is fun.\n📖 I like books. I read every day.\n\n🐍 I don't like snakes! They are scary.\n🧅 I don't like onions. They are yucky.\n🌧️ I don't like rainy days.\n🕷️ I don't like spiders!\n📝 I don't like tests. They are hard.\n\nWhat do you like? What don't you like?", topic: "Likes" },
    comprehension: [
      { q: "Does the child like pizza?", type: "mc", options: ["Yes", "No", "Sometimes"], answer: 0, explanation: "'I like pizza!'" },
      { q: "The child likes snakes. True or False?", type: "tf", answer: "false", explanation: "'I don't like snakes!'" },
      { q: "Why doesn't the child like onions?", type: "mc", options: ["Too hard", "Yucky", "Scary"], answer: 1, explanation: "'They are yucky.'" },
      { q: "The child likes ___.", type: "mc", options: ["Spiders", "Books", "Tests"], answer: 1, explanation: "'I like books.'" },
      { q: "What sport does the child like?", type: "mc", options: ["Tennis", "Basketball", "Football"], answer: 2, explanation: "'I like football.'" },
      { q: "What weather doesn't the child like?", type: "mc", options: ["Sunny", "Rainy", "Snowy"], answer: 1, explanation: "'I don't like rainy days.'" }
    ],
    grammar: { explanation: "Likes:\nI like + thing:\n• I like pizza.\n• I like cats.\n• I like football.\n\nDon't like:\nI don't like + thing:\n• I don't like snakes.\n• I don't like onions.\n\nHe likes / She likes (add -s):\n• He likes chocolate.\n• She likes books.\n\nHe doesn't like / She doesn't like:\n• He doesn't like spiders.\n• She doesn't like tests.", exercises: [
        { q: "I ___ cats.", options: ["like", "likes"], answer: 0, explanation: "I → like (no -s)." },
        { q: "She ___ pizza.", options: ["like", "likes"], answer: 1, explanation: "She → likes." },
        { q: "I ___ like snakes.", options: ["don't", "doesn't"], answer: 0, explanation: "I → don't." },
        { q: "He ___ like onions.", options: ["don't", "doesn't"], answer: 1, explanation: "He → doesn't." },
        { q: "They ___ football.", options: ["like", "likes"], answer: 0, explanation: "They → like (no -s)." }
      ]
    },
    vocabulary: [
      { word: "like", meaning: "to enjoy something; think it is good", synonym: "enjoy", example: "I like pizza." },
      { word: "yummy", meaning: "tasting very good 😋", synonym: "delicious", example: "Pizza is yummy!" },
      { word: "scary", meaning: "making you feel afraid 😱", synonym: "frightening", example: "Snakes are scary!" },
      { word: "yucky", meaning: "tasting bad; not nice 🤢", synonym: "disgusting", example: "Onions are yucky." },
      { word: "cute", meaning: "sweet and attractive 🥰", synonym: "adorable", example: "Cats are cute." }
    ],
    quiz: [
      { q: "She ___ ice cream.", options: ["like", "likes"], answer: 1, explanation: "She → likes." },
      { q: "'Scary' means making you feel ___.", options: ["happy", "afraid", "tired"], answer: 1, explanation: "Scary = frightening." },
      { q: "I ___ like spiders.", options: ["don't", "doesn't"], answer: 0, explanation: "I → don't." },
      { q: "'Yummy' means ___.", options: ["bad taste", "no taste", "good taste"], answer: 2, explanation: "Yummy = delicious." }
    ]
  },

  { day: 25, week: 4, title: "Yes and No!", objective: "Answer yes/no questions", grammarFocus: "Is it...? Yes, it is. / No, it isn't.",
    reading: { text: "Let's play a guessing game! 🤔\n\nIs it a cat? 🐱 Yes, it is!\nIs it a dog? 🐱 No, it isn't. It is a cat.\n\nIs this a pencil? ✏️ Yes, it is!\nIs this a ruler? ✏️ No, it isn't. It is a pencil.\n\nIs the sky blue? Yes, it is! 🔵\nIs the sun green? No, it isn't! The sun is yellow. ☀️\n\nAre you happy? Yes, I am! 😊\nAre you sad? No, I am not! I am happy.\n\nAre there five fingers on one hand? Yes, there are! ✋\nAre there six days in a week? No, there aren't. There are seven!", topic: "Questions" },
    comprehension: [
      { q: "Is 🐱 a dog?", type: "mc", options: ["Yes", "No"], answer: 1, explanation: "🐱 is a cat, not a dog." },
      { q: "Is ✏️ a pencil?", type: "mc", options: ["Yes", "No"], answer: 0, explanation: "✏️ is a pencil. Yes!" },
      { q: "The sun is green. True or False?", type: "tf", answer: "false", explanation: "The sun is yellow, not green." },
      { q: "Is the sky blue?", type: "mc", options: ["Yes, it is", "No, it isn't"], answer: 0, explanation: "The sky IS blue." },
      { q: "How many fingers on one hand?", type: "mc", options: ["Four", "Five", "Six"], answer: 1, explanation: "Five fingers." },
      { q: "How many days in a week?", type: "mc", options: ["Five", "Six", "Seven"], answer: 2, explanation: "Seven days." }
    ],
    grammar: { explanation: "Yes/No Questions:\n\nIs it...? → about ONE thing\n• Is it a cat? Yes, it is. / No, it isn't.\n• Is it hot? Yes, it is. / No, it isn't.\n\nAre you...? → about YOU\n• Are you happy? Yes, I am. / No, I'm not.\n\nAre there...? → about AMOUNT\n• Are there books? Yes, there are. / No, there aren't.\n\nShort answers:\nYes, it is. / No, it isn't.\nYes, I am. / No, I'm not.\nYes, there are. / No, there aren't.", exercises: [
        { q: "Is it a dog? 🐱", options: ["Yes, it is.", "No, it isn't."], answer: 1, explanation: "🐱 is a cat, not a dog → No." },
        { q: "Is the sky blue?", options: ["Yes, it is.", "No, it isn't."], answer: 0, explanation: "The sky IS blue → Yes." },
        { q: "Are you a student?", options: ["Yes, I am.", "No, I'm not."], answer: 0, explanation: "You ARE a student → Yes." },
        { q: "Is snow hot?", options: ["Yes, it is.", "No, it isn't."], answer: 1, explanation: "Snow is cold, not hot → No." },
        { q: "Are there 7 days in a week?", options: ["Yes, there are.", "No, there aren't."], answer: 0, explanation: "Yes, 7 days!" }
      ]
    },
    vocabulary: [
      { word: "yes", meaning: "a word to agree or say something is true ✅", synonym: "—", example: "Yes, it is a cat." },
      { word: "no", meaning: "a word to disagree or say something is not true ❌", synonym: "—", example: "No, it isn't a dog." },
      { word: "guessing", meaning: "trying to find the answer without knowing", synonym: "—", example: "A guessing game!" },
      { word: "isn't", meaning: "is not (short form)", synonym: "is not", example: "It isn't a dog." },
      { word: "aren't", meaning: "are not (short form)", synonym: "are not", example: "There aren't six days." }
    ],
    quiz: [
      { q: "Is 🍎 an orange?", options: ["Yes", "No"], answer: 1, explanation: "🍎 is an apple, not orange." },
      { q: "'Isn't' means is ___.", options: ["yes", "not", "very"], answer: 1, explanation: "Isn't = is not." },
      { q: "Are there 12 months?", options: ["Yes, there are.", "No, there aren't."], answer: 0, explanation: "Yes, 12 months!" },
      { q: "Is grass blue?", options: ["Yes, it is.", "No, it isn't."], answer: 1, explanation: "Grass is green, not blue." }
    ]
  },

  { day: 26, week: 4, title: "A Simple Story", objective: "Read and understand a very short story", grammarFocus: "Reading a Short Story",
    reading: { text: "The Little Red Bird 🐦\n\nOnce upon a time, there was a little red bird. The bird lived in a big tree.\n\nOne day, the bird was hungry. It flew down to look for food.\n\nThe bird saw some seeds on the ground. \"Yummy!\" said the bird. It ate the seeds.\n\nThen the bird saw a cat! 🐱 The cat was big and black.\n\"Oh no!\" said the bird. It flew back up to the tree. It was safe!\n\nThe bird was happy in its tree. The end! 🌳", topic: "Story" },
    comprehension: [
      { q: "What color was the bird?", type: "mc", options: ["Blue", "Red", "Green"], answer: 1, explanation: "'A little red bird.'" },
      { q: "Where did the bird live?", type: "mc", options: ["In a house", "In a tree", "In a pond"], answer: 1, explanation: "'Lived in a big tree.'" },
      { q: "The bird was thirsty. True or False?", type: "tf", answer: "false", explanation: "'The bird was hungry.' Not thirsty." },
      { q: "What did the bird eat?", type: "mc", options: ["Bread", "Worms", "Seeds"], answer: 2, explanation: "'It ate the seeds.'" },
      { q: "What animal scared the bird?", type: "mc", options: ["A dog", "A cat", "A snake"], answer: 1, explanation: "'The bird saw a cat!'" },
      { q: "Was the bird safe at the end?", type: "mc", options: ["Yes", "No", "Maybe"], answer: 0, explanation: "'It was safe!'" }
    ],
    grammar: { explanation: "Story words:\n\nOnce upon a time = long ago (stories start this way)\nThere was = there existed in the past\nOne day = on a certain day\nThen = after that\nThe end = the story is finished\n\nPast words in stories:\nwas (past of 'is')\nate (past of 'eat')\nsaw (past of 'see')\nflew (past of 'fly')\nlived (past of 'live')", exercises: [
        { q: "Stories start with 'Once upon a ___.'", options: ["day", "time", "week"], answer: 1, explanation: "Once upon a time." },
        { q: "'The end' means the story is ___.", options: ["starting", "finished", "long"], answer: 1, explanation: "The end = finished." },
        { q: "'Saw' is the past of ___.", options: ["see", "say", "sit"], answer: 0, explanation: "See → saw." },
        { q: "'Ate' is the past of ___.", options: ["eat", "at", "ant"], answer: 0, explanation: "Eat → ate." },
        { q: "'Flew' is the past of ___.", options: ["flow", "fly", "flat"], answer: 1, explanation: "Fly → flew." }
      ]
    },
    vocabulary: [
      { word: "once upon a time", meaning: "long ago (how stories begin)", synonym: "long ago", example: "Once upon a time..." },
      { word: "flew", meaning: "moved through the air (past of fly)", synonym: "—", example: "The bird flew up." },
      { word: "seeds", meaning: "small things that plants grow from", synonym: "—", example: "The bird ate seeds." },
      { word: "safe", meaning: "not in danger; protected", synonym: "secure", example: "The bird was safe." },
      { word: "ground", meaning: "the surface you walk on outside", synonym: "floor (outside)", example: "Seeds on the ground." }
    ],
    quiz: [
      { q: "Stories start: Once upon a ___.", options: ["day", "time", "year"], answer: 1, explanation: "Once upon a time." },
      { q: "'Safe' means not in ___.", options: ["school", "danger", "the house"], answer: 1, explanation: "Safe = not in danger." },
      { q: "'Flew' means moved through the ___.", options: ["water", "air", "ground"], answer: 1, explanation: "Flew = past of fly." },
      { q: "'The end' means ___.", options: ["start", "middle", "finished"], answer: 2, explanation: "The end = story over." }
    ]
  },

  { day: 27, week: 4, title: "Please and Thank You!", objective: "Learn polite words and greetings", grammarFocus: "Greetings + polite words",
    reading: { text: "Being polite is important! 😊\n\nHello! = when you meet someone 👋\nGoodbye! = when you leave 👋\nGood morning! = in the morning ☀️\nGood night! = before sleeping 🌙\n\nPlease = when you ask for something\n• Can I have water, please? 💧\n\nThank you = when someone gives you something\n• Thank you for the gift! 🎁\n\nSorry = when you do something wrong\n• Sorry I am late! ⏰\n\nExcuse me = to get someone's attention\n• Excuse me, where is the door? 🚪\n\nPolite people are kind people! 💛", topic: "Greetings" },
    comprehension: [
      { q: "'Hello' is for when you ___.", type: "mc", options: ["leave", "meet someone", "sleep"], answer: 1, explanation: "Hello = when you meet someone." },
      { q: "You say 'please' when you ___.", type: "mc", options: ["leave", "sleep", "ask for something"], answer: 2, explanation: "Please = asking politely." },
      { q: "You say 'sorry' when you are happy. True or False?", type: "tf", answer: "false", explanation: "Sorry = when you do something wrong." },
      { q: "What do you say before sleeping?", type: "mc", options: ["Good morning", "Good night", "Goodbye"], answer: 1, explanation: "Good night = before sleeping." },
      { q: "When someone gives you a gift, you say ___.", type: "mc", options: ["Sorry", "Please", "Thank you"], answer: 2, explanation: "Thank you = for receiving something." },
      { q: "'Excuse me' is to get someone's ___.", type: "mc", options: ["food", "attention", "money"], answer: 1, explanation: "Excuse me = to get attention politely." }
    ],
    grammar: { explanation: "Polite words:\n\n👋 Hello / Hi = meeting someone\n👋 Goodbye / Bye = leaving\n☀️ Good morning = morning greeting\n🌙 Good night = before sleep\n\n🙏 Please = when asking\n• Water, please.\n• Can I have a pen, please?\n\n💛 Thank you / Thanks = when receiving\n• Thank you very much!\n\n😔 Sorry = when you make a mistake\n• Sorry I'm late!\n\n🤚 Excuse me = polite attention\n• Excuse me, can you help?", exercises: [
        { q: "Can I have milk, ___?", options: ["sorry", "please", "goodbye"], answer: 1, explanation: "Asking → please." },
        { q: "Someone gives you a gift. You say ___.", options: ["Sorry", "Please", "Thank you"], answer: 2, explanation: "Receiving → Thank you." },
        { q: "You bump into someone. You say ___.", options: ["Hello", "Sorry", "Please"], answer: 1, explanation: "Mistake → Sorry." },
        { q: "In the morning, you say 'Good ___.'", options: ["night", "morning", "bye"], answer: 1, explanation: "Morning → Good morning." },
        { q: "When you leave, you say ___.", options: ["Hello", "Sorry", "Goodbye"], answer: 2, explanation: "Leaving → Goodbye." }
      ]
    },
    vocabulary: [
      { word: "please", meaning: "a polite word when you ask for something 🙏", synonym: "—", example: "Water, please." },
      { word: "thank you", meaning: "words to show you are grateful 💛", synonym: "thanks", example: "Thank you!" },
      { word: "sorry", meaning: "a word when you do something wrong 😔", synonym: "—", example: "Sorry I'm late." },
      { word: "hello", meaning: "a greeting when you meet someone 👋", synonym: "hi", example: "Hello! How are you?" },
      { word: "goodbye", meaning: "what you say when you leave 👋", synonym: "bye", example: "Goodbye! See you!" }
    ],
    quiz: [
      { q: "Asking for water: 'Water, ___.'", options: ["sorry", "please", "hello"], answer: 1, explanation: "Asking → please." },
      { q: "'Thank you' means you are ___.", options: ["angry", "grateful", "tired"], answer: 1, explanation: "Thank you = grateful." },
      { q: "Before bed: 'Good ___.'", options: ["morning", "afternoon", "night"], answer: 2, explanation: "Before sleep → Good night." },
      { q: "When you meet: '___!'", options: ["Goodbye", "Sorry", "Hello"], answer: 2, explanation: "Meeting → Hello." }
    ]
  },

  { day: 28, week: 4, title: "All About Me!", objective: "Say your name, age, and things you like", grammarFocus: "I am + My name is + I like + I can",
    reading: { text: "Read about Sami:\n\n\"My name is Sami. I am eight years old. I am from Qatar.\n\nI have brown eyes and black hair. I am not very tall.\n\nI like football and pizza. I don't like spiders!\n\nI can run fast. I can swim. I can't ride a bike yet.\n\nI am happy. I am a good boy.\n\nMy favorite color is blue. My favorite animal is a cat. 🐱\n\nI have a mum, a dad, and one sister. I love my family!\"", topic: "About Me" },
    comprehension: [
      { q: "How old is Sami?", type: "mc", options: ["Seven", "Eight", "Nine"], answer: 1, explanation: "'I am eight years old.'" },
      { q: "Where is Sami from?", type: "mc", options: ["Egypt", "Qatar", "UAE"], answer: 1, explanation: "'I am from Qatar.'" },
      { q: "Sami likes spiders. True or False?", type: "tf", answer: "false", explanation: "'I don't like spiders!'" },
      { q: "Can Sami ride a bike?", type: "mc", options: ["Yes", "No", "Maybe"], answer: 1, explanation: "'I can't ride a bike yet.'" },
      { q: "Sami's favorite color is ___.", type: "mc", options: ["Red", "Green", "Blue"], answer: 2, explanation: "'Blue.'" },
      { q: "How many sisters does Sami have?", type: "mc", options: ["None", "One", "Two"], answer: 1, explanation: "'One sister.'" }
    ],
    grammar: { explanation: "Talking about yourself:\n\n👤 My name is ___.\n🔢 I am ___ years old.\n🌍 I am from ___.\n\n👀 I have ___ eyes and ___ hair.\n❤️ I like ___. I don't like ___.\n💪 I can ___. I can't ___.\n\n⭐ My favorite color is ___.\n🐱 My favorite animal is ___.\n\n👨‍👩‍👧 I have a mum, a dad, and ___.", exercises: [
        { q: "My ___ is Ali.", options: ["age", "name", "color"], answer: 1, explanation: "My name is Ali." },
        { q: "I ___ nine years old.", options: ["is", "am", "are"], answer: 1, explanation: "I → am." },
        { q: "I ___ brown eyes.", options: ["am", "is", "have"], answer: 2, explanation: "Eyes → have." },
        { q: "I ___ swim.", options: ["can", "am", "is"], answer: 0, explanation: "Ability → can." },
        { q: "My favorite color ___ red.", options: ["am", "is", "are"], answer: 1, explanation: "Color → is." }
      ]
    },
    vocabulary: [
      { word: "name", meaning: "what people call you", synonym: "—", example: "My name is Sami." },
      { word: "years old", meaning: "how old you are", synonym: "age", example: "I am eight years old." },
      { word: "favorite", meaning: "the one you like the most ⭐", synonym: "best", example: "My favorite color is blue." },
      { word: "from", meaning: "where you come from", synonym: "—", example: "I am from Qatar." },
      { word: "yet", meaning: "up to now (used with can't)", synonym: "—", example: "I can't ride a bike yet." }
    ],
    quiz: [
      { q: "My name ___ Sara.", options: ["am", "is", "are"], answer: 1, explanation: "Name → is." },
      { q: "I ___ ten years old.", options: ["is", "am", "are"], answer: 1, explanation: "I → am." },
      { q: "I ___ blue eyes.", options: ["am", "has", "have"], answer: 2, explanation: "I → have." },
      { q: "'Favorite' = the one you like ___.", options: ["least", "most", "never"], answer: 1, explanation: "Favorite = like the most." }
    ]
  },

  { day: 29, week: 4, title: "Big Review!", objective: "Review everything learned in 30 days", grammarFocus: "Full Pre-A1 Review",
    reading: { text: "Wow! Look at everything you know now! ⭐\n\n🔤 You know the alphabet: A to Z (26 letters!)\n🔢 You can count: 1 to 10\n🎨 You know colors: red, blue, green, yellow...\n👤 You know body parts: head, eyes, ears, nose, mouth\n👨‍👩‍👧 You know family words: mum, dad, brother, sister\n🏫 You know classroom things: desk, pencil, book, ruler\n🍕 You know food words: bread, rice, chicken, pizza\n🐱 You know animals: cat, dog, cow, bird, fish\n👕 You know clothes: shirt, trousers, shoes, hat\n😊 You know feelings: happy, sad, angry, tired\n☀️ You know weather: sunny, rainy, snowy, windy\n📅 You know days: Monday to Sunday\n\nYou are amazing! Be proud! 🏆", topic: "Review" },
    comprehension: [
      { q: "How many letters in the alphabet?", type: "mc", options: ["24", "26", "28"], answer: 1, explanation: "26 letters." },
      { q: "You can count to ___.", type: "mc", options: ["5", "10", "20"], answer: 1, explanation: "1 to 10." },
      { q: "You learned only 3 topics. True or False?", type: "tf", answer: "false", explanation: "You learned many topics! Over 12!" },
      { q: "Which is NOT a feeling?", type: "mc", options: ["Happy", "Blue", "Tired"], answer: 1, explanation: "Blue is a color, not a feeling." },
      { q: "Which is a food?", type: "mc", options: ["Desk", "Pencil", "Pizza"], answer: 2, explanation: "Pizza is food!" },
      { q: "You should feel ___.", type: "mc", options: ["Sad", "Proud", "Scared"], answer: 1, explanation: "'Be proud!'" }
    ],
    grammar: { explanation: "Everything you learned:\n\n✅ am/is/are: I am, He is, They are\n✅ have/has: I have, She has\n✅ a/an: a book, an apple\n✅ Adjectives: a big dog, a red car\n✅ There is/are: There is a cat.\n✅ I like / I don't like\n✅ I can / I can't\n✅ Plurals: cats, dogs, teeth\n✅ This/That\n✅ in/on/under\n✅ It is + weather\n✅ on + day\n✅ He is/She is + -ing\n✅ Feelings: I am happy\n✅ Greetings: Hello, Please, Thank you", exercises: [
        { q: "I ___ happy.", options: ["am", "is", "are"], answer: 0, explanation: "I → am." },
        { q: "She ___ a cat.", options: ["have", "has"], answer: 1, explanation: "She → has." },
        { q: "I see ___ egg.", options: ["a", "an"], answer: 1, explanation: "Egg → vowel → an." },
        { q: "There ___ two dogs.", options: ["is", "are"], answer: 1, explanation: "Two → are." },
        { q: "The ball is ___ the table.", options: ["in", "on", "under"], answer: 1, explanation: "On top → on." },
        { q: "😊 = ___.", options: ["sad", "happy", "angry"], answer: 1, explanation: "😊 = happy." }
      ]
    },
    vocabulary: [
      { word: "amazing", meaning: "very good; wonderful ⭐", synonym: "wonderful", example: "You are amazing!" },
      { word: "proud", meaning: "feeling good about what you did 🏆", synonym: "pleased", example: "Be proud!" },
      { word: "everything", meaning: "all the things", synonym: "all", example: "Look at everything you know!" },
      { word: "learned", meaning: "got new knowledge", synonym: "studied", example: "You learned so much!" },
      { word: "alphabet", meaning: "the letters A to Z", synonym: "letters", example: "You know the alphabet!" }
    ],
    quiz: [
      { q: "He ___ a dog.", options: ["have", "has"], answer: 1, explanation: "He → has." },
      { q: "I see ___ umbrella.", options: ["a", "an"], answer: 1, explanation: "Umbrella → an." },
      { q: "☀️ = ___.", options: ["rainy", "sunny", "snowy"], answer: 1, explanation: "☀️ = sunny." },
      { q: "'Proud' means feeling ___.", options: ["bad", "good about yourself", "tired"], answer: 1, explanation: "Proud = pleased." },
      { q: "There ___ a bird.", options: ["is", "are"], answer: 0, explanation: "One → is." },
      { q: "I ___ like snakes.", options: ["don't", "doesn't"], answer: 0, explanation: "I → don't." }
    ]
  },

  // DAY 30 — FINAL
  { day: 30, week: 4, title: "Final Test!", objective: "Show what you have learned!", grammarFocus: "Final Assessment",
    reading: { text: "Today is the last day! 🎉\n\nYou have worked very hard for 30 days. You started with the alphabet. Now you can read stories!\n\nDon't be scared. Just do your best. ⭐\n\nRead each question carefully.\nThink before you answer.\nIf you don't know, try!\n\nYou are a superstar! 🌟\nGood luck!", topic: "Final Day" },
    comprehension: [
      { q: "How many days did you learn?", type: "mc", options: ["20", "25", "30"], answer: 2, explanation: "30 days!" },
      { q: "What did you start with?", type: "mc", options: ["Numbers", "Alphabet", "Animals"], answer: 1, explanation: "Started with the alphabet." },
      { q: "You should be scared. True or False?", type: "tf", answer: "false", explanation: "'Don't be scared.'" },
      { q: "What should you do before answering?", type: "mc", options: ["Sleep", "Think", "Run"], answer: 1, explanation: "'Think before you answer.'" },
      { q: "You are a ___.", type: "mc", options: ["superstar", "robot", "fish"], answer: 0, explanation: "'You are a superstar! 🌟'" },
      { q: "How should you feel?", type: "mc", options: ["Scared", "Sad", "Proud"], answer: 2, explanation: "You should feel proud!" }
    ],
    grammar: { explanation: "Final test! Use everything you know! Good luck! ⭐", exercises: [
        { q: "She ___ ten.", options: ["am", "is", "are"], answer: 1, explanation: "She → is." },
        { q: "I ___ two cats.", options: ["have", "has"], answer: 0, explanation: "I → have." },
        { q: "I see ___ orange.", options: ["a", "an"], answer: 1, explanation: "Orange → an." },
        { q: "🐕 says ___.", options: ["meow", "woof", "moo"], answer: 1, explanation: "Dog → woof." },
        { q: "Big ↔ ___.", options: ["tall", "small", "fat"], answer: 1, explanation: "Big ↔ small." },
        { q: "The cat is ___ the bed.", options: ["in", "on", "under"], answer: 2, explanation: "Below → under." }
      ]
    },
    vocabulary: [
      { word: "superstar", meaning: "a very special and amazing person 🌟", synonym: "star", example: "You are a superstar!" },
      { word: "carefully", meaning: "slowly and with attention", synonym: "with care", example: "Read carefully." },
      { word: "scared", meaning: "afraid; feeling fear 😱", synonym: "frightened", example: "Don't be scared." },
      { word: "luck", meaning: "good things that happen by chance 🍀", synonym: "fortune", example: "Good luck!" },
      { word: "best", meaning: "the most good you can do ⭐", synonym: "top effort", example: "Do your best!" }
    ],
    quiz: [
      { q: "There ___ five books.", options: ["is", "are"], answer: 1, explanation: "Five → are." },
      { q: "I ___ run fast.", options: ["can", "am"], answer: 0, explanation: "Ability → can." },
      { q: "She ___ pizza.", options: ["like", "likes"], answer: 1, explanation: "She → likes." },
      { q: "😊 = ___.", options: ["sad", "happy", "angry"], answer: 1, explanation: "😊 = happy." },
      { q: "Water, ___.", options: ["sorry", "please", "goodbye"], answer: 1, explanation: "Asking → please." },
      { q: "'Proud' means feeling ___.", options: ["bad", "good", "cold"], answer: 1, explanation: "Proud = pleased." }
    ]
  }

];

const FINAL_TEST = {
  reading: {
    passage: "My name is Noor. I am nine. I have brown eyes. I have a mum and a dad. I have one sister. My cat is white. I like red. I can count: 1, 2, 3, 4, 5! I am happy!",
    questions: [
      { q: "Noor is ___ years old.", options: ["8", "9", "10"], answer: 1, explanation: "'I am nine.'" },
      { q: "Noor's eyes are ___.", options: ["blue", "brown", "green"], answer: 1, explanation: "'Brown eyes.'" },
      { q: "Noor likes the color ___.", options: ["blue", "green", "red"], answer: 2, explanation: "'I like red.'" },
      { q: "The cat is ___.", options: ["black", "brown", "white"], answer: 2, explanation: "'My cat is white.'" },
      { q: "Noor is ___.", options: ["sad", "angry", "happy"], answer: 2, explanation: "'I am happy!'" }
    ]
  },
  grammar: [
    { q: "Which is a vowel?", options: ["B", "E", "G"], answer: 1, explanation: "E is a vowel: A, E, I, O, U." },
    { q: "6 = ___.", options: ["five", "six", "seven"], answer: 1, explanation: "6 = six." },
    { q: "___ is my mum.", options: ["He", "She", "It"], answer: 1, explanation: "Mum → She." },
    { q: "Two ___.", options: ["nose", "hand", "ears"], answer: 2, explanation: "Two → plural: ears." },
    { q: "Grass is ___.", options: ["red", "blue", "green"], answer: 2, explanation: "Green." },
    { q: "I see ___ apple.", options: ["a", "an"], answer: 1, explanation: "Apple → vowel → an." },
    { q: "There ___ three cats.", options: ["is", "are"], answer: 1, explanation: "Three → are." },
    { q: "Big ↔ ___.", options: ["tall", "small", "long"], answer: 1, explanation: "Big ↔ small." }
  ],
  vocabulary: [
    { q: "👂 = ___.", options: ["eye", "ear", "nose"], answer: 1, explanation: "👂 = ear." },
    { q: "Dad = ___.", options: ["mother", "father", "brother"], answer: 1, explanation: "Dad = father." },
    { q: "🔴 = ___.", options: ["blue", "red", "green"], answer: 1, explanation: "🔴 = red." },
    { q: "😊 = ___.", options: ["sad", "happy", "angry"], answer: 1, explanation: "😊 = happy." }
  ]
};
