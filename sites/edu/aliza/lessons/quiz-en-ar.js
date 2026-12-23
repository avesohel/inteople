// Extra quiz questions: English Literature (Charlie 20, 22, 26 and The Mist), English Language
// (units 5, 7, 8), Spelling (18, 24, 26, 27, 28) and Arabic (lessons 7 and 9).
// Facts come only from the checked picture lessons (lessons/en.js, lessons/msa.js) and learn.js.
// Same format as bank.js: [chapter, question, [correct, wrong, wrong], why]; WRITE: [chapter, task, model answer].
// This file only ADDS to window.BANK and window.WRITE.
(function () {
  const B = window.BANK,
    W = window.WRITE;
  const add = (s, a) => {
    B[s] = (B[s] || []).concat(a);
  };
  const addW = (s, a) => {
    W[s] = (W[s] || []).concat(a);
  };

  // ---------- English Literature ----------
  const G = "20 The Great Gum Machine",
    C = "22 Along the Corridor",
    T = "26 The Television-Chocolate Room",
    M = "Learner's Book 9.1 The Mist";
  add("el", [
    [
      G,
      "What comes out of the great machine?",
      ["One small grey strip", "A giant chocolate bar", "A golden ticket"],
      "After all the noise, a drawer pops open. Inside is just one small grey strip: chewing gum!",
    ],
    [
      G,
      "What does the machine do before the drawer opens?",
      [
        "It shakes, bubbles and froths",
        "It sings a song",
        "It goes quiet and cold",
      ],
      "Mr Wonka presses some buttons, and the machine shakes, bubbles and froths.",
    ],
    [
      G,
      "Where is the grey strip found?",
      ["In a drawer", "In the chocolate river", "In a lift"],
      "A drawer pops open at the end, and the small grey strip is inside.",
    ],
    [
      G,
      "Who knows at once that the strip is chewing gum?",
      ["Violet Beauregarde", "Charlie", "Grandpa Joe"],
      "Violet loves chewing gum more than anything, so she knows straight away.",
    ],
    [
      G,
      "How does Mike Teavee feel about the tiny strip?",
      ["Not impressed", "Very excited", "Scared"],
      "Such a huge machine makes only a tiny strip, so Mike is not impressed at all.",
    ],
    [
      G,
      "Which words best describe Violet?",
      [
        "Proud, likes to win, does not listen",
        "Shy, quiet and careful",
        "Kind and patient",
      ],
      "Violet loves gum, is proud of it, likes to win and does not listen.",
    ],
    [
      G,
      "When you guess what will happen next using clues, you make a ___.",
      ["prediction", "summary", "headline"],
      "A prediction is a guess about what comes next. Violet loves gum, so we can predict she will grab it.",
    ],
    [
      C,
      "What colour is the long corridor?",
      ["Pink", "Green", "Black"],
      "Mr Wonka hurries everyone along a long pink corridor full of doors.",
    ],
    [
      C,
      "Charlie asks if Violet will be all right. What does this show about him?",
      ["He is kind", "He is greedy", "He is bored"],
      "Charlie worries about Violet even though she was rude. That shows he is kind.",
    ],
    [
      C,
      "What does Mr Wonka say about Violet?",
      [
        "She will be fine, but stay purple",
        "She will never come back",
        "She will turn into gum",
      ],
      "Mr Wonka says Violet will be fine after juicing, but she will still be purple.",
    ],
    [
      C,
      "What do Fizzy Lifting Drinks do?",
      [
        "Make you float up like a balloon",
        "Make you very small",
        "Make you invisible",
      ],
      "The bubbles fill you up, so you float up like a balloon.",
    ],
    [
      C,
      "How do you come back down after a Fizzy Lifting Drink?",
      ["You burp", "You sneeze", "You jump"],
      "To come back down, you have to burp!",
    ],
    [
      C,
      "What is special about the lickable wallpaper?",
      [
        "Each fruit picture tastes of that fruit",
        "It changes colour",
        "It plays music",
      ],
      "You lick a fruit picture and it tastes of that fruit, even snozzberries.",
    ],
    [
      C,
      "What is a snozzberry?",
      [
        "A fruit Roald Dahl made up",
        "A real fruit from Bangladesh",
        "A kind of chewing gum",
      ],
      "Snozzberries are not real. Roald Dahl made them up for fun.",
    ],
    [
      C,
      "Why is 'hot ice creams for cold days' funny?",
      ["It joins two opposite ideas", "It rhymes", "It is a very long word"],
      "Ice cream is cold, but these are hot. Putting opposites together is part of Dahl's fun.",
    ],
    [
      T,
      "Why does everyone wear dark glasses in this room?",
      ["The room is very bright", "It is sunny outside", "To look cool"],
      "The Television-Chocolate Room is so bright that everyone must wear dark glasses.",
    ],
    [
      T,
      "Who works the huge camera?",
      ["Oompa-Loompas in space suits", "Mike Teavee", "Grandpa Joe"],
      "Oompa-Loompas in space suits work the huge camera at one end of the room.",
    ],
    [
      T,
      "Mr Wonka says television breaks a picture into ___.",
      ["millions of tiny pieces", "two big halves", "chocolate drops"],
      "Television breaks a picture into millions of tiny pieces and joins them up again on a screen.",
    ],
    [
      T,
      "Why do the Oompa-Loompas bring a GIANT chocolate bar?",
      [
        "Things look smaller on TV",
        "Everyone is very hungry",
        "The camera is broken",
      ],
      "Things always look smaller on television, so they start with a giant bar.",
    ],
    [
      T,
      "What happens when the bar is sent by television?",
      [
        "It appears, much smaller, inside the TV",
        "It melts away",
        "It is lost for ever",
      ],
      "Flash! The bar vanishes and appears, much smaller, inside the television.",
    ],
    [
      T,
      "Who takes the chocolate out of the TV and eats it?",
      ["Charlie", "Mike Teavee", "Veruca"],
      "Mr Wonka tells Charlie to take it. Charlie reaches in, lifts out the bar and eats it. It is real!",
    ],
    [
      T,
      "Who gets very excited in this room?",
      ["Mike Teavee", "Violet", "Augustus"],
      "Mike Teavee loves television more than anything, so this room excites him.",
    ],
    [
      M,
      "What is mist?",
      [
        "A cloud of tiny water drops near the ground",
        "Smoke from a fire",
        "Falling snow",
      ],
      "Mist is made of tiny water drops floating near the ground. Things look grey and blurry.",
    ],
    [
      M,
      "'silent, soft, slow' is an example of ___.",
      ["alliteration", "a simile", "a sound word"],
      "Alliteration means words that start with the same sound: s, s, s.",
    ],
    [
      M,
      "'The mist was like a grey blanket' is a ___.",
      ["simile", "alliteration", "headline"],
      "A simile compares two things using 'like' or 'as'.",
    ],
    [
      M,
      "'The mist whispered to the trees.' The mist does a human action. This is ___.",
      ["personification", "a simile", "alliteration"],
      "Personification gives a thing human actions. Mist cannot really whisper!",
    ],
    [
      M,
      "'drip' and 'hush' are ___.",
      ["sound words", "similes", "names of people"],
      "Sound words sound like the noise they describe.",
    ],
    [
      M,
      "The mood of a poem is ___.",
      ["the feeling it gives you", "how long it is", "who wrote it"],
      "Mood is the feeling a poem gives you: calm, spooky, sad or dreamy.",
    ],
    [
      M,
      "How might mist feel on your skin?",
      ["Cool and damp", "Hot and dry", "Sweet and crunchy"],
      "Mist is made of tiny water drops, so it feels cool and damp.",
    ],
    [
      M,
      "What is a good first step with a new poem?",
      ["Read it aloud twice", "Read only the last line", "Count the words"],
      "Read it aloud twice first. Then underline word tricks and say it in your own words.",
    ],
  ]);
  addW("el", [
    [
      G,
      "Describe Violet Beauregarde in 2 sentences.",
      "Violet loves chewing gum more than anything and is proud of it. She likes to win and does not listen.",
    ],
    [
      G,
      "What does the great gum machine make? Write 2 sentences.",
      "The huge machine shakes, bubbles and froths. Then a drawer pops open, and inside is one small grey strip of chewing gum.",
    ],
    [
      C,
      "Name three inventions behind the doors in the pink corridor.",
      "Lickable wallpaper, hot ice creams for cold days and fizzy lifting drinks. (Eatable marshmallow pillows is also right.)",
    ],
    [
      C,
      "How does Charlie show he is kind in this chapter? Write 2 sentences.",
      "Charlie holds Grandpa Joe's hand and asks if Violet will be all right. He cares about her even though she was not nice.",
    ],
    [
      T,
      "How does Mr Wonka send chocolate by television? Write 2 or 3 sentences.",
      "Oompa-Loompas use a huge camera to send a giant chocolate bar. It breaks into tiny pieces and is joined up again inside the TV, much smaller. Charlie takes it out and eats it.",
    ],
    [
      T,
      "Why is Mike Teavee so excited in the Television-Chocolate Room?",
      "Mike loves television more than anything, and this room sends things by television.",
    ],
    [
      M,
      "Write a simile about mist.",
      "For example: The mist was like a soft grey blanket over the field.",
    ],
    [
      M,
      "Describe a misty morning using two of your senses.",
      "For example: I can see grey, blurry trees. The air feels cool and damp on my face.",
    ],
  ]);

  // ---------- English Language ----------
  const N = "Unit 5 Making the News (book and workbook)",
    D = "Unit 7 What Would You Do? (book and workbook)",
    F = "Unit 8 Food For Thought (book and workbook)";
  add("en", [
    [
      N,
      "The 5 Ws are Who, What, Where, When and ___.",
      ["Why", "Which", "Wow"],
      "The 5 Ws are Who? What? Where? When? Why? The opening paragraph answers them.",
    ],
    [
      N,
      "The short, bold title of a news report is the ___.",
      ["headline", "caption", "quote"],
      "The headline is short and bold, and it makes people want to read the story.",
    ],
    [
      N,
      "Which is the best headline?",
      [
        "Brave Girl Saves Kitten",
        "A girl climbed a tall tree on Monday and helped a kitten",
        "Kitten",
      ],
      "A headline is short and bold, with strong words. The long one is a sentence, and 'Kitten' tells too little.",
    ],
    [
      N,
      "Which sentence tells the news in the past tense?",
      [
        "The fire started at six o'clock.",
        "The fire starts at six o'clock.",
        "The fire will start at six o'clock.",
      ],
      "News tells what already happened, so we use the past tense: started.",
    ],
    [
      N,
      "A quote in a news report shows ___.",
      ["a person's own words", "the date", "the price of the paper"],
      "A quote gives the exact words of someone who was there, inside speech marks.",
    ],
    [
      N,
      "What comes first, just after the headline?",
      ["The main facts (the 5 Ws)", "A quote", "The ending"],
      "Big news first! The most important facts go first, then details, then quotes and the ending.",
    ],
    [
      N,
      "The question 'Where?' asks about ___.",
      ["the place", "the time", "the reason"],
      "Where = place. When = time. Why = reason.",
    ],
    [
      N,
      "The words under a news photo are called the ___.",
      ["caption", "headline", "ending"],
      "A caption is the short line that tells what the photo shows.",
    ],
  ]);
  add("en", [
    [
      D,
      "A dilemma is ___.",
      ["a hard choice", "a funny poem", "a news story"],
      "A dilemma is a hard choice where both answers have good and bad points.",
    ],
    [
      D,
      "I would tell the teacher ___ it is the right thing to do.",
      ["because", "but", "or"],
      "'Because' gives a reason: I would ... because ....",
    ],
    [
      D,
      "good, better, ___",
      ["best", "goodest", "gooder"],
      "Good changes completely: good, better, best.",
    ],
    [
      D,
      "bad, worse, ___",
      ["worst", "baddest", "worser"],
      "Bad changes completely: bad, worse, worst.",
    ],
    [
      D,
      "big, bigger, ___",
      ["biggest", "bigest", "more big"],
      "Double the g and add -est: big, bigger, biggest.",
    ],
    [
      D,
      "Which is correct for a long word like 'beautiful'?",
      ["more beautiful", "beautifuller", "beautifulest"],
      "Long words use more and most: beautiful, more beautiful, most beautiful.",
    ],
    [
      D,
      "In a play script, words in brackets like (smiling) are ___.",
      ["stage directions", "the speaker's name", "speech marks"],
      "Stage directions in brackets tell the actors how to speak or move.",
    ],
    [
      D,
      "A summary tells ___.",
      [
        "only the main points, in your own words",
        "every small detail",
        "just the title",
      ],
      "A summary is short: who has the problem, what choice they make and how it ends.",
    ],
  ]);
  add("en", [
    [
      F,
      "Persuasive writing makes people ___.",
      [
        "want to do, buy or believe something",
        "fall asleep",
        "forget something",
      ],
      "Persuasive writing tries to make you want to do, buy or believe something.",
    ],
    [
      F,
      "Which sentence is persuasive?",
      [
        "Try our crunchy golden pancakes today!",
        "Pancakes are made with flour.",
        "The shop opens at nine.",
      ],
      "It uses tasty describing words and tells you to try them. The others just give facts.",
    ],
    [
      F,
      "'Try it today!' is a ___.",
      ["command", "question", "quote"],
      "A command tells you what to do. Adverts often end with one.",
    ],
    [
      F,
      "'Feeling hungry?' is a ___.",
      ["question to the reader", "command", "headline"],
      "Adverts ask the reader a question to make them think, 'Yes, I am!'",
    ],
    [
      F,
      "'Golden' tells us how the food ___.",
      ["looks", "smells", "sounds"],
      "We see colours with our eyes, so golden describes how the food looks.",
    ],
    [
      F,
      "Which means the MOST hot?",
      ["extremely hot", "slightly hot", "quite hot"],
      "Slightly is a little, quite is more, very is a lot, extremely is the most.",
    ],
    [
      F,
      "Which word is an adverb of degree?",
      ["very", "pancake", "run"],
      "Adverbs of degree tell how much: slightly, quite, very, extremely.",
    ],
    [
      F,
      "A persuasive speech starts with a ___.",
      ["hook", "list of prices", "goodbye"],
      "Start with a hook to grab people, then three strong reasons, then a powerful ending.",
    ],
  ]);
  addW("en", [
    [
      N,
      "Write a headline and an opening sentence for this news: a cat got stuck in a tree at school on Monday and a teacher saved it.",
      "Headline: Teacher Saves Cat From Tree. Opening: On Monday, a teacher rescued a cat that was stuck in a tall tree at our school.",
    ],
    [N, "Write the 5 Ws.", "Who? What? Where? When? Why?"],
    [
      D,
      "Your friend finds a 100 taka note in the playground. What would you do? Give a reason with 'because'.",
      "I would give it to the teacher because it belongs to someone else and they may be looking for it.",
    ],
    [
      D,
      "Write the -er and -est forms of: tall, good, bad.",
      "tall, taller, tallest; good, better, best; bad, worse, worst.",
    ],
    [
      F,
      "Write a short advert for mango juice. Use a describing word, a question and a command.",
      "For example: Thirsty? Try Sunny Mango Juice, cool, sweet and fresh! Buy a bottle today!",
    ],
    [
      F,
      "Write 3 reasons why children should eat fruit.",
      "For example: Fruit is healthy and full of vitamins. It gives us energy to play. It tastes sweet and juicy.",
    ],
  ]);

  // ---------- Spelling ----------
  const S18 = "18 Same letters, different sounds",
    S24 = "24 Ey endings",
    S26 = "26 E or -e",
    S27 = "27 Tricky words",
    S28 = "28 Using a thesaurus";
  add("sp", [
    [
      S18,
      "In which word does ea say 'e', like in bread?",
      ["head", "team", "leaf"],
      "In head, ea says e. In team and leaf, ea says ee.",
    ],
    [
      S18,
      "In which word does ea say 'ee', like in bead?",
      ["dream", "head", "weather"],
      "In dream, ea says ee. In head and weather, ea says e.",
    ],
    [
      S18,
      "In which word does ea say 'ay'?",
      ["break", "bead", "bread"],
      "Break rhymes with cake: ea says ay. Bead says ee and bread says e.",
    ],
    [
      S18,
      "In which word does ow say 'oh'?",
      ["snow", "cow", "how"],
      "In snow, ow says oh. In cow and how, ow says ow.",
    ],
    [
      S18,
      "In which word is the oo sound short?",
      ["book", "moon", "spoon"],
      "oo is short in book. It is long in moon and spoon.",
    ],
    [
      S18,
      "In which word does ch say 'sh'?",
      ["chef", "chips", "chair"],
      "Chef comes from French, so ch says sh. Chips and chair say ch.",
    ],
    [
      S18,
      "In which word does ch say 'k'?",
      ["school", "chips", "cheese"],
      "In school, ch says k. Chips and cheese say ch.",
    ],
  ]);
  add("sp", [
    [
      S24,
      "Which is spelt correctly?",
      ["monkey", "monky", "monkee"],
      "Monkey ends in -ey, which says ee: mon-key.",
    ],
    [
      S24,
      "What is the plural of key?",
      ["keys", "kies", "keyes"],
      "e comes before the y (a vowel), so just add s: keys.",
    ],
    [
      S24,
      "What is the plural of valley?",
      ["valleys", "vallies", "valleyes"],
      "Valley ends in -ey, so just add s: valleys.",
    ],
    [
      S24,
      "What is the plural of baby?",
      ["babies", "babys", "babyes"],
      "A consonant (b) comes before the y, so change y to ies: babies.",
    ],
    [
      S24,
      "What is the plural of donkey?",
      ["donkeys", "donkies", "donkeyes"],
      "Donkey ends in -ey, so just add s: donkeys.",
    ],
    [
      S24,
      "What is the plural of pony?",
      ["ponies", "ponys", "poneys"],
      "A consonant (n) comes before the y, so change y to ies: ponies.",
    ],
    [
      S24,
      "In which word does -ey say 'ay'?",
      ["grey", "honey", "money"],
      "Grey rhymes with day. In honey and money, -ey says ee.",
    ],
    [
      S24,
      "Which is spelt correctly?",
      ["journey", "journy", "jurney"],
      "Journey ends in -ey: jour-ney.",
    ],
  ]);
  add("sp", [
    [
      S26,
      "make + ing = ?",
      ["making", "makeing", "makking"],
      "-ing starts with a vowel, so drop the e: making.",
    ],
    [
      S26,
      "hope + ful = ?",
      ["hopeful", "hopful", "hopefull"],
      "-ful starts with a consonant, so keep the e: hopeful. And -ful has only one l.",
    ],
    [
      S26,
      "safe + ly = ?",
      ["safely", "safly", "safeley"],
      "-ly starts with a consonant, so keep the e: safely.",
    ],
    [
      S26,
      "ride + er = ?",
      ["rider", "rideer", "ridder"],
      "-er starts with a vowel, so drop the e: rider.",
    ],
    [
      S26,
      "excite + ment = ?",
      ["excitement", "excitment", "exciteement"],
      "-ment starts with a consonant, so keep the e: excitement.",
    ],
    [
      S26,
      "hope + ing = ?",
      ["hoping", "hopeing", "hopping"],
      "Drop the e before -ing: hoping. Hopping comes from hop, like a rabbit!",
    ],
    [
      S26,
      "Add e to the end of 'kit'. What word do you make?",
      ["kite", "kitt", "kight"],
      "The silent e makes the i say its name: kit becomes kite.",
    ],
    [
      S26,
      "Which is spelt correctly?",
      ["truly", "truely", "truley"],
      "Truly is an odd one: it drops the e even though -ly starts with a consonant.",
    ],
  ]);
  add("sp", [
    [
      S27,
      "Which is spelt correctly?",
      ["Wednesday", "Wensday", "Wednesdey"],
      "Say it the way it is spelt: Wed-nes-day.",
    ],
    [
      S27,
      "Which is spelt correctly?",
      ["February", "Febuary", "Febraury"],
      "Say it the way it is spelt: Feb-ru-ary. Don't forget the first r!",
    ],
    [
      S27,
      "Which is spelt correctly?",
      ["library", "libary", "liberry"],
      "Say it the way it is spelt: li-bra-ry.",
    ],
    [
      S27,
      "Which is spelt correctly?",
      ["believe", "beleive", "belive"],
      "Never believe a lie! There is a lie inside believe.",
    ],
    [
      S27,
      "Which is spelt correctly?",
      ["separate", "seperate", "separat"],
      "There is a rat in separate: sep-A-RAT-e.",
    ],
    [
      S27,
      "Which is spelt correctly?",
      ["necessary", "neccessary", "necesary"],
      "One collar and two sleeves: one c and two s's.",
    ],
    [
      S27,
      "Look, Say, Cover, Write, ___",
      ["Check", "Sleep", "Erase"],
      "Look, Say, Cover, Write, Check. If it is wrong, go round again.",
    ],
  ]);
  add("sp", [
    [
      S28,
      "A thesaurus gives you ___.",
      [
        "other words with a similar meaning",
        "what a word means",
        "pictures of animals",
      ],
      "A thesaurus gives other words you could use. A dictionary tells you what a word means.",
    ],
    [
      S28,
      "Words with the same or nearly the same meaning are called ___.",
      ["synonyms", "opposites", "homophones"],
      "Big, large and huge are synonyms: they mean nearly the same.",
    ],
    [
      S28,
      "Which is a synonym for 'big'?",
      ["enormous", "tiny", "quick"],
      "Enormous means very big. Tiny is the opposite.",
    ],
    [
      S28,
      "Words in a thesaurus are in ___ order.",
      ["alphabetical", "number", "colour"],
      "Like a dictionary, it goes from A to Z. To find big, go to the b words.",
    ],
    [
      S28,
      "Which word is the coldest?",
      ["freezing", "cool", "warm"],
      "freezing, cold, cool, warm, hot, boiling: freezing is the coldest.",
    ],
    [
      S28,
      "Which word is the hottest?",
      ["boiling", "warm", "cool"],
      "boiling is at the hot end: warm, hot, boiling.",
    ],
    [
      S28,
      "The dog ___ at the cat.",
      ["barked", "whispered", "said"],
      "Try each word in the sentence. Dogs bark, so barked fits best.",
    ],
    [
      S28,
      "To find out what a word means, use a ___.",
      ["dictionary", "thesaurus", "calendar"],
      "A dictionary tells you what a word means. A thesaurus gives you synonyms.",
    ],
  ]);
  addW("sp", [
    [
      S18,
      "Write one word where ea says ee, one where it says e, and one where it says ay.",
      "For example: bead (ee), bread (e), break (ay).",
    ],
    [
      S24,
      "Write the plurals: monkey, chimney, baby, lorry.",
      "monkeys, chimneys, babies, lorries.",
    ],
    [
      S26,
      "Add the endings: smile + ed, hope + ful, make + ing, safe + ly.",
      "smiled, hopeful, making, safely.",
    ],
    [
      S27,
      "Write a memory trick for 'believe' and one for 'separate'.",
      "Never believe a lie. There is a rat in separate.",
    ],
    [
      S28,
      "Write three synonyms for 'big'.",
      "For example: large, huge, enormous (giant and massive are also right).",
    ],
  ]);

  // ---------- Arabic ----------
  const A7 = "Lesson 7 Adverbials",
    A9 = "Lesson 9 Sentence and phrase";
  add("ar", [
    [
      A7,
      "A ẓarf of time (ظَرْفُ زَمَانٍ) tells us ___.",
      ["WHEN something happens", "WHERE something happens", "WHO does it"],
      "زَمَانٌ means time, so a ẓarf of time answers 'when?'.",
    ],
    [
      A7,
      "A ẓarf of place (ظَرْفُ مَكَانٍ) tells us ___.",
      ["WHERE something happens", "WHEN something happens", "how many"],
      "مَكَانٌ means place, so a ẓarf of place answers 'where?'.",
    ],
    [
      A7,
      "فَوْقَ means ___.",
      ["above", "under", "behind"],
      "فَوْقَ الْمَكْتَبِ = above the desk.",
    ],
    [
      A7,
      "تَحْتَ means ___.",
      ["under", "above", "in front of"],
      "جَلَسَ الْوَلَدُ تَحْتَ الشَّجَرَةِ = The boy sat under the tree.",
    ],
    [
      A7,
      "أَمَامَ means ___.",
      ["in front of", "behind", "under"],
      "وَقَفَ الْمُدَرِّسُ أَمَامَ الطُّلَّابِ = The teacher stood in front of the students.",
    ],
    [
      A7,
      "ذَهَبْتُ إِلَى الْمَدْرَسَةِ صَبَاحًا. Which word tells WHEN?",
      ["صَبَاحًا", "الْمَدْرَسَةِ", "ذَهَبْتُ"],
      "صَبَاحًا means 'in the morning'. It tells when, so it is a ẓarf of time.",
    ],
    [
      A7,
      "Which one is a ẓarf of time?",
      ["غَدًا (tomorrow)", "تَحْتَ (under)", "أَمَامَ (in front of)"],
      "غَدًا answers 'when?'. تَحْتَ and أَمَامَ answer 'where?'.",
    ],
    [
      A7,
      "A ẓarf usually ends in a ___.",
      ["fatha (ـَ or ـً)", "kasra (ـِ)", "damma (ـُ)"],
      "A ẓarf is usually manṣūb, so it ends in a fatha, like صَبَاحًا and تَحْتَ.",
    ],
  ]);
  add("ar", [
    [
      A9,
      "A sentence (jumla) gives ___.",
      ["a complete meaning", "only part of a meaning", "no meaning"],
      "A sentence is complete. A phrase is only part, and we wait to hear more.",
    ],
    [
      A9,
      "الْبَيْتُ كَبِيرٌ is a ___.",
      ["sentence: The house is big.", "phrase: the big house ...", "verb"],
      "Only the first word has الْ, and the meaning is complete: The house is big.",
    ],
    [
      A9,
      "الْقَلَمُ الْجَدِيدُ means ___.",
      [
        "the new pen ... (a phrase)",
        "The pen is new. (a sentence)",
        "the pen's book",
      ],
      "Both words have الْ, so it is a describing phrase: the new pen ...",
    ],
    [
      A9,
      "Which one is a sentence?",
      ["الْوَلَدُ صَغِيرٌ", "الْوَلَدُ الصَّغِيرُ", "فِي الْبَيْتِ"],
      "الْوَلَدُ صَغِيرٌ = The boy is small. That is complete. The other two are phrases.",
    ],
    [
      A9,
      "Which one is a phrase?",
      ["بَيْتُ الْمُدَرِّسِ", "الْمَسْجِدُ قَرِيبٌ", "ذَهَبَ أَبِي"],
      "بَيْتُ الْمُدَرِّسِ = the teacher's house ... We wait to hear more, so it is a phrase.",
    ],
    [
      A9,
      "كِتَابُ الطَّالِبِ means ___.",
      ["the student's book", "The student is new.", "the new book"],
      "كِتَابٌ = book, الطَّالِبُ = the student. Together: the student's book. It is a phrase.",
    ],
    [
      A9,
      "فِي الْفَصْلِ is a phrase. Which one is a full sentence?",
      [
        "الْمُدَرِّسُ فِي الْفَصْلِ",
        "فِي الْفَصْلِ الْكَبِيرِ",
        "الْفَصْلُ الْكَبِيرُ",
      ],
      "الْمُدَرِّسُ فِي الْفَصْلِ = The teacher is in the class. You can stop there and it makes sense.",
    ],
    [
      A9,
      "When both words have الْ, like الْقَلَمُ الْجَدِيدُ, it is a ___.",
      ["phrase", "sentence", "question"],
      "الْ + الْ = a describing phrase. الْ + no الْ (الْقَلَمُ جَدِيدٌ) = a sentence.",
    ],
  ]);
  addW("ar", [
    [
      A7,
      "Write the meanings: فَوْقَ، تَحْتَ، أَمَامَ، خَلْفَ",
      "above, under, in front of, behind.",
    ],
    [
      A7,
      "Is لَيْلًا a ẓarf of time or of place? Give a reason.",
      "A ẓarf of time, because it tells WHEN: at night.",
    ],
    [
      A9,
      "Make this phrase into a sentence: كِتَابُ الطَّالِبِ ...",
      "كِتَابُ الطَّالِبِ جَدِيدٌ (The student's book is new.)",
    ],
    [
      A9,
      "Is الْقَلَمُ جَدِيدٌ a sentence or a phrase? Give a reason.",
      "A sentence: The pen is new. The meaning is complete, and only the first word has الْ.",
    ],
  ]);
})();
