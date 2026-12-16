import { PRACTICE_QUESTION_BANK } from './practiceBank.js';

export { PRACTICE_QUESTION_BANK };

/* =========================================================================
   PYTHON FUNDAMENTALS DATA & PROCEDURAL QUESTION GENERATOR (GRADE 5)
   Covers: Variables, Naming Rules, int, float, str, bool, print(), type()
   ========================================================================= */

export const STORY_SLIDES = [
  {
    id: 1,
    title: "The Power Surge at Starlight Arcade",
    audioKey: "story_1",
    image: "/assets/images/slide1.jpg",
    body: "Oh no! A cosmic power surge scrambled BitBot's memory backpack. To reboot him, Maya needs to pack four special Python data pods using variables!",
    quote: "4 Memory Pods = 4 Python Data Types!",
    bubble: "Help Maya pack my memory pods so I can power back on!",
    codePeek: ['player = "Maya"', "lives = 3", "battery = 87.5", "ready = True"],
    microTip: "Every video game stores scores, names, fuel, and switches in variables!"
  },
  {
    id: 2,
    title: "What Is a Variable? (Sticky Name-Tag Boxes)",
    audioKey: "story_2",
    image: "/assets/images/slide2.jpg",
    body: "A variable is like a labelled storage box in Python. When you write score = 10, Python sticks the label 'score' on a box and drops 10 inside. Variable names cannot have spaces or start with a number!",
    quote: "variable_name = value   (use _ instead of spaces!)",
    bubble: "Think of '=' as 'put inside', not math equals!",
    interactiveTest: {
      prompt: "Quick Check! Tap a variable name to test Python's naming rules:",
      options: [
        { label: "high_score = 50", valid: true, msg: "✅ Valid! Letters and underscores (_) work great." },
        { label: "high score = 50", valid: false, msg: "❌ Glitch! Spaces are not allowed in variable names." },
        { label: "1st_place = 50", valid: false, msg: "❌ Glitch! Names cannot start with a number." }
      ]
    }
  },
  {
    id: 3,
    title: "Pod #1: Integer (int) — Whole Numbers",
    audioKey: "story_3",
    image: "/assets/images/slide3.jpg",
    body: "Pod #1 is for integers (int). Integers are whole numbers with NO decimal point—like 3 lives, 25 coins, 0 errors, or -2 for a basement level!",
    quote: "int = Whole numbers only (…, -2, 0, 3, 25, …)",
    bubble: "You can't have 2.5 game lives—whole counts are always int!",
    codePeek: ["lives = 3", "coins = 25", "basement_floor = -2"]
  },
  {
    id: 4,
    title: "Pod #2: Float (float) — Decimal Numbers",
    audioKey: "story_4",
    image: "/assets/images/slide4.jpg",
    body: "Pod #2 is for floats (float). Any number with a decimal point—like 7.5 liters of fuel, 9.8 gravity, or even 5.0—is a float. Spot the dot to spot a float!",
    quote: "float = Numbers with a decimal dot (3.14, 7.5, 5.0)",
    bubble: "Even 5.0 goes in the float pod because it has a decimal dot!",
    interactiveTest: {
      prompt: "Spot the Dot! Which one is a float?",
      options: [
        { label: "5", valid: false, msg: "🔵 5 has no decimal dot, so it is an int!" },
        { label: "5.0", valid: true, msg: "🟣 Correct! Even .0 makes 5.0 a float!" }
      ]
    }
  },
  {
    id: 5,
    title: "Pod #3: String (str) — Text Inside Quote Shields",
    audioKey: "story_5",
    image: "/assets/images/slide5.jpg",
    body: "Pod #3 is for strings (str). Strings store words, letters, or symbols wrapped in Quote Shields (\"...\" or '...'). Even \"42\" inside quotes becomes text, NOT a math number!",
    quote: "str = Anything wrapped in quotes (\"BitBot\", 'Hi!', \"42\")",
    bubble: "Without Quote Shields, Python crashes looking for a variable name!",
    codePeek: ['bot_name = "BitBot"', "greeting = 'Hello!'", 'secret_code = "42"']
  },
  {
    id: 6,
    title: "Pod #4: Boolean (bool) — The True / False Switch",
    audioKey: "story_6",
    image: "/assets/images/slide6.jpg",
    body: "Pod #4 is for Booleans (bool). A Boolean is a simple light switch with only two choices: True or False. Always capitalize T and F, and NEVER wrap them in quotes!",
    quote: "bool = True or False  (Capital T/F, NO quotes!)",
    bubble: "If you write \"True\" in quotes, it turns into a string instead of a switch!",
    interactiveTest: {
      prompt: "Test the Switch! Which one is a real Boolean?",
      options: [
        { label: "shields_up = True", valid: true, msg: "🟢 Yes! Capital T and no quotes = real bool!" },
        { label: "shields_up = true", valid: false, msg: "❌ Python requires capital True or False!" },
        { label: 'shields_up = "True"', valid: false, msg: "🟡 Traps! Quotes turn it into a string (str)!" }
      ]
    }
  },
  {
    id: 7,
    title: "Updating Boxes, print() & type()",
    audioKey: "story_7",
    image: "/assets/images/slide7.jpg",
    body: "Variables can change! When coins changes from 25 to 30, the old number pops out and 30 drops in. Use print(coins) to show what's inside, and type(coins) to inspect its data type!",
    quote: "print(coins) displays value  |  type(coins) checks type",
    bubble: "That's why they're called 'variables'—their values can vary!",
    codePeek: ["coins = 25", "coins = 30", "print(coins)  # prints 30", "print(type(coins))  # int"]
  },
  {
    id: 8,
    title: "BitBot Is Glowing! Step Into the Python Lab!",
    audioKey: "story_8",
    image: "/assets/images/slide8.jpg",
    body: "Awesome job! BitBot's basic memory is back online. Now step into our 3 Simulation Stations with 6 hands-on labs to pack boxes, sort tricky values, fix bugs, and predict print() outputs!",
    quote: "6 Interactive Labs Wait Inside the Simulation Station!",
    bubble: "Let's test your Python superpowers in the lab!"
  }
];

/* =========================================================================
   ACTIVITY 1: VARIABLE BOX CHALLENGE (4 Progressive Rounds)
   ========================================================================= */
export const VARIABLE_BOX_ROUNDS = [
  {
    id: 1,
    level: "Level 1 · Starter",
    title: "Pack BitBot's Basic Gear",
    instruction: "Drag (or tap) each value into the matching labelled Python box!",
    hint: "Whole numbers like 3 are int; words in quotes are str; True/False without quotes are bool.",
    slots: [
      { varName: "lives", expectedValue: "3", dataType: "int", clue: "Whole number of hearts" },
      { varName: "hero_name", expectedValue: '"Maya"', dataType: "str", clue: "Text wrapped in quotes" },
      { varName: "shields_on", expectedValue: "True", dataType: "bool", clue: "ON/OFF switch (no quotes)" }
    ],
    tokens: ['"Maya"', "True", "3"]
  },
  {
    id: 2,
    level: "Level 2 · Decimals",
    title: "Charge the Jetpack Fuel",
    instruction: "Pack all 4 Memory Pods so BitBot can fly!",
    hint: "Look for the decimal dot (.) for float, and Quote Shields for str.",
    slots: [
      { varName: "coins", expectedValue: "25", dataType: "int", clue: "Whole coin count" },
      { varName: "jet_fuel", expectedValue: "8.5", dataType: "float", clue: "Decimal fuel level" },
      { varName: "planet", expectedValue: '"Mars"', dataType: "str", clue: "Planet name (text)" },
      { varName: "low_battery", expectedValue: "False", dataType: "bool", clue: "Yes/No alarm switch" }
    ],
    tokens: ["8.5", "False", '"Mars"', "25"]
  },
  {
    id: 3,
    level: "Level 3 · Tricky Traps",
    title: "Watch Out for Quote & Dot Traps!",
    instruction: "Look closely at quotes and .0 before dropping each value!",
    hint: '"100" has quotes so it is a str! 5.0 has a decimal dot so it is a float!',
    slots: [
      { varName: "door_pin", expectedValue: '"100"', dataType: "str", clue: "Stored as text password (str)" },
      { varName: "exact_speed", expectedValue: "5.0", dataType: "float", clue: "Decimal speed (float)" },
      { varName: "basement", expectedValue: "-4", dataType: "int", clue: "Negative whole floor (int)" },
      { varName: "is_ready", expectedValue: "True", dataType: "bool", clue: "Boolean switch (bool)" }
    ],
    tokens: ["5.0", "-4", "True", '"100"']
  },
  {
    id: 4,
    level: "Level 4 · Master Packer",
    title: "Full Arcade Reboot!",
    instruction: "Pack BitBot's final 4 mission variables to launch!",
    hint: "Match each variable's clue with its exact Python data type.",
    slots: [
      { varName: "high_score", expectedValue: "999", dataType: "int", clue: "Whole score count (int)" },
      { varName: "gravity", expectedValue: "9.81", dataType: "float", clue: "Decimal gravity (float)" },
      { varName: "rank_badge", expectedValue: "'Gold'", dataType: "str", clue: "Single-quoted text (str)" },
      { varName: "game_over", expectedValue: "False", dataType: "bool", clue: "Boolean switch (bool)" }
    ],
    tokens: ["'Gold'", "999", "False", "9.81"]
  }
];

/* =========================================================================
   ACTIVITY 3: SORT THE VALUES (2 Progressive Rounds, 8 Cards Each)
   ========================================================================= */
export const SORT_VALUE_ROUNDS = [
  {
    id: 1,
    level: "Round 1 · Essentials",
    title: "Sort Values into the 4 Data Type Pods",
    instruction: "Drag (or tap) each Python value card into the correct Data Type Pod!",
    hint: "int = whole numbers | float = decimal dot | str = inside quotes | bool = True or False (no quotes).",
    items: [
      { id: "s1", display: "14", type: "int", reason: "14 is a whole number with no decimal point." },
      { id: "s2", display: "0", type: "int", reason: "0 is a whole integer." },
      { id: "s3", display: "3.14", type: "float", reason: "3.14 has a decimal point, making it a float." },
      { id: "s4", display: "0.5", type: "float", reason: "0.5 is a decimal number (float)." },
      { id: "s5", display: '"Python"', type: "str", reason: '"Python" is text wrapped in double quotes.' },
      { id: "s6", display: "'Star'", type: "str", reason: "'Star' is text wrapped in single quotes." },
      { id: "s7", display: "True", type: "bool", reason: "True (capital T, no quotes) is a Boolean." },
      { id: "s8", display: "False", type: "bool", reason: "False (capital F, no quotes) is a Boolean." }
    ]
  },
  {
    id: 2,
    level: "Round 2 · Tricky Traps!",
    title: "Beat the Tricky Python Traps",
    instruction: "Careful! Check for sneaky Quote Shields and .0 decimals before sorting!",
    hint: 'Quotes ALWAYS win—anything inside "..." is str! Any number with a dot (like 8.0) is float.',
    items: [
      { id: "t1", display: "-15", type: "int", reason: "-15 is a negative whole number (int)." },
      { id: "t2", display: "2026", type: "int", reason: "2026 has no quotes and no decimal point (int)." },
      { id: "t3", display: "8.0", type: "float", reason: "Even .0 has a decimal point, so Python stores 8.0 as float!" },
      { id: "t4", display: "-2.75", type: "float", reason: "-2.75 is a negative decimal number (float)." },
      { id: "t5", display: '"42"', type: "str", reason: 'Because 42 is inside quotes ("42"), it is text (str)!' },
      { id: "t6", display: '"True"', type: "str", reason: '"True" wears quotes! Quotes turn it into a string (str), not bool.' },
      { id: "t7", display: "False", type: "bool", reason: "False without quotes is a Boolean switch (bool)." },
      { id: "t8", display: "True", type: "bool", reason: "True without quotes is a Boolean switch (bool)." }
    ]
  }
];

/* =========================================================================
   ACTIVITY 4: DATA TYPE DETECTIVE (5 Progressive Cases)
   ========================================================================= */
export const DETECTIVE_CASES = [
  {
    id: 1,
    difficulty: "Case 1 · Warm-Up",
    code: ["apples = 12", "print(type(apples))"],
    suspect: "12",
    answer: "int",
    clue: "Does 12 have quotes or a decimal point? Neither!",
    explanation: "12 is a whole number with no decimal point and no quotes, so Python classifies it as an int (integer)."
  },
  {
    id: 2,
    difficulty: "Case 2 · Decimal Clue",
    code: ["race_time = 11.4", "print(type(race_time))"],
    suspect: "11.4",
    answer: "float",
    clue: "Spot the dot between 11 and 4!",
    explanation: "11.4 contains a decimal point (.), so Python stores it as a float."
  },
  {
    id: 3,
    difficulty: "Case 3 · Disguised Number",
    code: ['locker_id = "405"', "print(type(locker_id))"],
    suspect: '"405"',
    answer: "str",
    clue: "Look carefully at the symbols hugging 405 on both sides!",
    explanation: 'Even though 405 looks like a number, the double quotes ("405") turn it into a string (str)!'
  },
  {
    id: 4,
    difficulty: "Case 4 · Disguised Switch",
    code: ["door_locked = False", "print(type(door_locked))"],
    suspect: "False",
    answer: "bool",
    clue: "Capital F, no quotes, and represents a Yes/No state.",
    explanation: "False (capitalized and without quotes) is one of the two Boolean (bool) values."
  },
  {
    id: 5,
    difficulty: "Case 5 · Master Trap",
    code: ["score_boost = 10.0", "print(type(score_boost))"],
    suspect: "10.0",
    answer: "float",
    clue: "Don't let the zero fool you—look at the decimal point!",
    explanation: "Any number written with a decimal point—even .0—is stored by Python as a float, not an int!"
  }
];

/* =========================================================================
   ACTIVITY 5: FIX THE VARIABLE (5 Progressive Bug Challenges)
   ========================================================================= */
export const FIX_VARIABLE_CHALLENGES = [
  {
    id: 1,
    difficulty: "Bug 1 · Space Glitch",
    story: "BitBot tried to save the player's top score, but Python rejected the variable name!",
    brokenCode: "top score = 120",
    errorMsg: "SyntaxError: invalid syntax (spaces are not allowed in variable names!)",
    hint: "Replace the space between 'top' and 'score' with an underscore (_).",
    options: [
      { label: "top_score = 120", correct: true, why: "Underscores (_) safely connect words in a Python variable name!" },
      { label: "top score == 120", correct: false, why: "The space between 'top' and 'score' still breaks the variable name." },
      { label: '"top score" = 120', correct: false, why: "You cannot put quotes on the left side of = as a variable name." }
    ]
  },
  {
    id: 2,
    difficulty: "Bug 2 · Missing Quote Shields",
    story: "Maya wanted to store the robot's name as a string, but Python crashed!",
    brokenCode: "robot = BitBot",
    errorMsg: "NameError: name 'BitBot' is not defined",
    hint: "Text values (strings) must wear quotes like \"BitBot\" or 'BitBot'.",
    options: [
      { label: 'robot = "BitBot"', correct: true, why: 'Wrapping BitBot in quotes tells Python it is a string (str) value!' },
      { label: "robot = bitbot", correct: false, why: "Without quotes, Python still looks for a variable named bitbot." },
      { label: "robot_name = BitBot", correct: false, why: "The value BitBot on the right still needs quotes!" }
    ]
  },
  {
    id: 3,
    difficulty: "Bug 3 · Number at the Start",
    story: "BitBot tried to name a variable starting with a digit!",
    brokenCode: "2nd_coin = 50",
    errorMsg: "SyntaxError: invalid decimal literal (names cannot start with a digit!)",
    hint: "Move the number away from the very front—start with a letter or underscore.",
    options: [
      { label: "coin_2 = 50", correct: true, why: "Numbers are allowed inside or at the end of variable names—just not at the start!" },
      { label: "2_coin = 50", correct: false, why: "2_coin still starts with the digit 2, which Python forbids." },
      { label: "2nd coin = 50", correct: false, why: "This starts with 2 AND has a space!" }
    ]
  },
  {
    id: 4,
    difficulty: "Bug 4 · Lowercase Boolean",
    story: "BitBot tried to turn on his laser shields, but Python didn't recognize 'true'!",
    brokenCode: "shields_on = true",
    errorMsg: "NameError: name 'true' is not defined",
    hint: "Python Booleans ALWAYS start with a CAPITAL T or F, with no quotes.",
    options: [
      { label: "shields_on = True", correct: true, why: "Capital True (with no quotes) is the valid Python Boolean!" },
      { label: 'shields_on = "true"', correct: false, why: 'Putting quotes creates a string ("true"), not a Boolean switch.' },
      { label: 'shields_on = "True"', correct: false, why: "Quotes turn True into a string (str) instead of a bool!" }
    ]
  },
  {
    id: 5,
    difficulty: "Bug 5 · Backwards Assignment",
    story: "Someone wrote the number on the left and the box label on the right!",
    brokenCode: "15 = stars",
    errorMsg: "SyntaxError: cannot assign to literal here",
    hint: "The variable name ALWAYS goes on the LEFT side of =, and the value goes on the RIGHT.",
    options: [
      { label: "stars = 15", correct: true, why: "Variable name (stars) goes on the left, value (15) goes on the right!" },
      { label: "15 == stars", correct: false, why: "== compares values instead of storing 15 into stars." },
      { label: '"15" = stars', correct: false, why: "You still can't put a value on the left side of =." }
    ]
  }
];

/* =========================================================================
   ACTIVITY 6: GUESS THE OUTPUT (5 Progressive print() Tracing Challenges)
   ========================================================================= */
export const OUTPUT_PREDICT_CHALLENGES = [
  {
    id: 1,
    difficulty: "Trace 1 · Simple print()",
    code: ['pet = "Pixel"', "print(pet)"],
    options: ["Pixel", "pet", '"Pixel"', "Error"],
    correctIndex: 0,
    terminalOutput: "Pixel",
    hint: "print(pet) looks inside the 'pet' box and prints what is stored—without the quotes!",
    explanation: 'print(pet) opens the box named pet and prints its string value: Pixel (Python hides the surrounding quotes in output).'
  },
  {
    id: 2,
    difficulty: "Trace 2 · Two Variables",
    code: ["level = 4", "bonus = 6", "print(level + bonus)"],
    options: ["10", "46", "level + bonus", "4 + 6"],
    correctIndex: 0,
    terminalOutput: "10",
    hint: "Both 4 and 6 are whole numbers (int), so + adds them together!",
    explanation: "level holds 4 (int) and bonus holds 6 (int). Python adds 4 + 6 and prints 10."
  },
  {
    id: 3,
    difficulty: "Trace 3 · Variable Update!",
    code: ["coins = 10", "coins = 25", "print(coins)"],
    options: ["25", "10", "35", "10 25"],
    correctIndex: 0,
    terminalOutput: "25",
    hint: "When you assign a new value to the same box name, the old value is replaced!",
    explanation: "First coins holds 10, then line 2 replaces it with 25. So print(coins) outputs 25."
  },
  {
    id: 4,
    difficulty: "Trace 4 · Step-by-Step Math",
    code: ["score = 20", "score = score + 5", "print(score)"],
    options: ["25", "20", "5", "score + 5"],
    correctIndex: 0,
    terminalOutput: "25",
    hint: "Line 2 reads the old score (20), adds 5, and saves the new total back into score!",
    explanation: "score starts at 20. Line 2 calculates 20 + 5 = 25 and stores 25 back inside score."
  },
  {
    id: 5,
    difficulty: "Trace 5 · Quote Trap + Output",
    code: ['a = "5"', 'b = "3"', "print(a + b)"],
    options: ["53", "8", '"5" + "3"', "a + b"],
    correctIndex: 0,
    terminalOutput: "53",
    hint: 'Look at the quotes! "5" and "3" are strings (str), so + glues the text together!',
    explanation: 'Because "5" and "3" are strings (not ints), + joins them side by side into "53", printing 53!'
  }
];

/* =========================================================================
   PRACTICE WORLDS (10 Themed Galaxy Coding Worlds)
   ========================================================================= */
export const PRACTICE_WORLDS = [
  { id: 0, name: "Box Naming Bay", icon: "📦", range: "Q1–10", difficulty: 1, focus: "naming" },
  { id: 1, name: "Integer Island", icon: "🔢", range: "Q11–20", difficulty: 1, focus: "int" },
  { id: 2, name: "Decimal Docks", icon: "💧", range: "Q21–30", difficulty: 1, focus: "float" },
  { id: 3, name: "Quote Canyon", icon: "💬", range: "Q31–40", difficulty: 2, focus: "str" },
  { id: 4, name: "Boolean Switchboard", icon: "⚡", range: "Q41–50", difficulty: 2, focus: "bool" },
  { id: 5, name: "Type X-Ray HQ", icon: "🔎", range: "Q51–60", difficulty: 3, focus: "identify" },
  { id: 6, name: "Print Terminal Plaza", icon: "💻", range: "Q61–70", difficulty: 3, focus: "print" },
  { id: 7, name: "Bug Squash Arena", icon: "🐞", range: "Q71–80", difficulty: 3, focus: "debug" },
  { id: 8, name: "Memory Swap Vault", icon: "🔄", range: "Q81–90", difficulty: 4, focus: "reassign" },
  { id: 9, name: "BitBot Master Citadel", icon: "🤖", range: "Q91–100", difficulty: 4, focus: "master" }
];

const HERO_NAMES = ["Maya", "BitBot", "Leo", "Zara", "Pixel", "Nova", "Sam", "Kai", "Ava", "Max"];
const VAR_NAMES = ["score", "coins", "energy", "level", "speed", "player", "shield_on", "fuel", "points", "lives"];
const WORDS = ["Rocket", "Star", "Python", "Arcade", "Laser", "Pixel", "Galaxy", "Hero"];

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleWithCorrect(correctText, distractors) {
  const unique = [correctText];
  for (const d of distractors) {
    if (d && !unique.includes(d)) unique.push(d);
  }
  const fallbacks = ["int", "float", "str", "bool", "Error", "None", "0", "True"];
  for (const fb of fallbacks) {
    if (unique.length >= 4) break;
    if (!unique.includes(fb)) unique.push(fb);
  }
  const options = unique.slice(0, 4);
  for (let i = options.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [options[i], options[j]] = [options[j], options[i]];
  }
  return {
    options,
    correctIndex: options.indexOf(correctText)
  };
}

/**
 * Returns one of the 100 unique pre-authored questions for (worldIndex, qIndex),
 * shuffling answer order while keeping correctIndex and audio keys synchronized.
 */
export function makeQuestion(worldIndex = 0, qIndex = 0) {
  const world = PRACTICE_WORLDS[worldIndex] || PRACTICE_WORLDS[0];
  const worldBank = PRACTICE_QUESTION_BANK[worldIndex] || PRACTICE_QUESTION_BANK[0];
  const item = worldBank[qIndex % worldBank.length];

  const correctAnswer = item.options[item.correctIndex];
  const shuffledOptions = [...item.options];
  for (let i = shuffledOptions.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledOptions[i], shuffledOptions[j]] = [shuffledOptions[j], shuffledOptions[i]];
  }

  return {
    ...item,
    world,
    options: shuffledOptions,
    correctIndex: shuffledOptions.indexOf(correctAnswer)
  };
}
