/* =========================================================================
   100 DISTINCT GRADE 5 PYTHON QUESTIONS (10 WORLDS x 10 UNIQUE QUESTIONS)
   Each question includes:
   - prompt & spokenPrompt (proper Python pronunciation for TTS)
   - hint & spokenHint (toggleable hint + hint narration)
   - options, correctIndex, diagramData, explanation
   ========================================================================= */

/**
 * Helper to turn raw Python symbols in prompts/hints into clear spoken English.
 */
export function toSpokenPython(text) {
  return String(text)
    .replace(/\bstr\b/g, 'string')
    .replace(/\bint\b/g, 'integer')
    .replace(/\bbool\b/g, 'boolean')
    .replace(/\bprint\(([^)]*)\)/g, 'print $1')
    .replace(/\btype\(([^)]*)\)/g, 'type of $1')
    .replace(/==/g, 'double equals')
    .replace(/=/g, ' equals ')
    .replace(/\+/g, ' plus ')
    .replace(/"([^"]*)"/g, 'quotes $1 quotes')
    .replace(/'([^']*)'/g, 'quotes $1 quotes')
    .replace(/\s+/g, ' ')
    .trim();
}

const RAW_WORLDS_QUESTIONS = [
  // ================= WORLD 0: BOX NAMING BAY (Variables & Naming Rules) =================
  [
    {
      prompt: "In Python, what is a variable best compared to?",
      spokenPrompt: "In Python, what is a variable best compared to?",
      hint: "Think of BitBot's backpack—how does he keep values organized?",
      options: ["A labelled storage box", "A screen pixel", "A Wi-Fi antenna", "A broken wire"],
      correctIndex: 0,
      diagramData: { varName: "score", valueDisplay: "10", dataType: "int", hideTypeBadge: true, codeLines: ["score = 10"] },
      explanation: "A variable is like a labelled storage box that holds a value in computer memory."
    },
    {
      prompt: "What does the Python line coins = 25 do?",
      spokenPrompt: "What does the Python line coins equals 25 do?",
      hint: "In Python, the single equals sign puts the value on the right into the box on the left.",
      options: ["Stores 25 inside a box named coins", "Deletes the coins box", "Checks if coins is bigger than 25", "Prints 25 on the screen"],
      correctIndex: 0,
      diagramData: { varName: "coins", valueDisplay: "25", dataType: "int", hideTypeBadge: true, codeLines: ["coins = 25"] },
      explanation: "The '=' sign assigns the value 25 into the variable box labelled 'coins'."
    },
    {
      prompt: "Which variable name follows Python's naming rules?",
      hint: "Python variable names cannot have spaces or start with a digit.",
      options: ["high_score", "high score", "1st_score", "high-score"],
      correctIndex: 0,
      diagramData: { varName: "high_score", valueDisplay: "50", codeLines: ["high_score = 50"] },
      explanation: "'high_score' uses letters and an underscore (_), with no spaces or leading digits."
    },
    {
      prompt: "Why is 'my level = 4' NOT allowed in Python?",
      spokenPrompt: "Why is my level equals 4 NOT allowed in Python?",
      hint: "Look closely between the words 'my' and 'level'.",
      options: ["Variable names cannot have spaces", "4 is too small", "The word level is banned", "You must use two equals signs"],
      correctIndex: 0,
      diagramData: { varName: "my level", valueDisplay: "4", isInvalid: true, codeLines: ["my level = 4"] },
      explanation: "Python does not allow spaces in variable names. Use an underscore like my_level instead."
    },
    {
      prompt: "Which variable name is INVALID because it starts with a number?",
      hint: "Check the very first character of each choice.",
      options: ["3rd_player", "player_3", "playerThree", "_player3"],
      correctIndex: 0,
      diagramData: { varName: "3rd_player", valueDisplay: "?", isInvalid: true, codeLines: ["# Which name breaks the rule?"] },
      explanation: "Variable names can include numbers after the first character, but cannot start with a digit like 3."
    },
    {
      prompt: "Maya wants to store 12 stars in a variable called stars. Which line is correct?",
      hint: "Put the variable label on the LEFT of =, and the value on the RIGHT.",
      options: ["stars = 12", "12 = stars", "stars == 12", "my stars = 12"],
      correctIndex: 0,
      diagramData: { varName: "stars", valueDisplay: "12", codeLines: ["# Store 12 in stars"] },
      explanation: "In Python, variable_name = value puts 12 into the box named stars."
    },
    {
      prompt: "Which character can safely replace a space in a variable name like 'bot speed'?",
      hint: "It sits at the bottom between two words, like bot_speed.",
      options: ["Underscore (_)", "Hyphen (-)", "Space ( )", "Question mark (?)"],
      correctIndex: 0,
      diagramData: { varName: "bot_speed", valueDisplay: "8", codeLines: ["bot_speed = 8"] },
      explanation: "Underscores (_) connect words cleanly inside Python variable names."
    },
    {
      prompt: "Are 'score' and 'Score' the same variable in Python?",
      hint: "Python checks capital and lowercase letters carefully!",
      options: ["No, Python is case-sensitive", "Yes, capital letters do not matter", "Only on Fridays", "Only for numbers"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["score = 10", "Score = 99"] },
      explanation: "Python is case-sensitive, so 'score' and 'Score' are two separate variable boxes."
    },
    {
      prompt: "In 'hero_name = \"BitBot\"', which part is the variable NAME?",
      spokenPrompt: "In hero_name equals quotes BitBot quotes, which part is the variable NAME?",
      hint: "The variable name is the sticky label on the LEFT side of =.",
      options: ["hero_name", '"BitBot"', "=", "BitBot"],
      correctIndex: 0,
      diagramData: { varName: "hero_name", valueDisplay: '"BitBot"', codeLines: ['hero_name = "BitBot"'] },
      explanation: "hero_name is the variable name (the label), and \"BitBot\" is the value stored inside."
    },
    {
      prompt: "Which of these is a valid Python variable assignment?",
      hint: "Check for no spaces, no starting digit, and variable name on the left.",
      options: ["level_1 = 5", "1_level = 5", "level 1 = 5", "5 = level_1"],
      correctIndex: 0,
      diagramData: { varName: "level_1", valueDisplay: "5", codeLines: ["# Pick the valid Python line"] },
      explanation: "level_1 = 5 puts the valid name on the left and the value 5 on the right."
    }
  ],

  // ================= WORLD 1: INTEGER ISLAND (int) =================
  [
    {
      prompt: "What does 'int' stand for in Python?",
      hint: "Integers are whole counting numbers!",
      options: ["Integer", "Internet", "Internal", "Interval"],
      correctIndex: 0,
      diagramData: { varName: "lives", valueDisplay: "3", dataType: "int", hideTypeBadge: true, codeLines: ["lives = 3"] },
      explanation: "int is short for Integer, which stores whole numbers without decimal points."
    },
    {
      prompt: "BitBot has lives = 3. What Python data type is 3?",
      hint: "Is 3 a whole number with no decimal dot and no quotes?",
      options: ["int", "float", "str", "bool"],
      correctIndex: 0,
      diagramData: { varName: "lives", valueDisplay: "3", codeLines: ["lives = 3"] },
      explanation: "3 is a whole number with no decimal point or quotes, so its type is int."
    },
    {
      prompt: "Which of these values is an integer (int)?",
      hint: "Look for a whole number with NO decimal dot and NO quotes.",
      options: ["42", "42.0", '"42"', "True"],
      correctIndex: 0,
      diagramData: { varName: "coins", valueDisplay: "42", codeLines: ["coins = 42"] },
      explanation: "42 is an int. 42.0 is a float, \"42\" is a str, and True is a bool."
    },
    {
      prompt: "Maya writes floor = -2 for a basement level. What data type is -2?",
      hint: "Negative whole numbers without decimals are still integers!",
      options: ["int", "float", "str", "bool"],
      correctIndex: 0,
      diagramData: { varName: "floor", valueDisplay: "-2", codeLines: ["floor = -2"] },
      explanation: "Negative whole numbers like -2 have no decimal point, so they are int."
    },
    {
      prompt: "What data type is errors = 0 in Python?",
      hint: "Zero is a whole number with no decimal dot.",
      options: ["int", "float", "str", "bool"],
      correctIndex: 0,
      diagramData: { varName: "errors", valueDisplay: "0", codeLines: ["errors = 0"] },
      explanation: "0 is a whole number without a decimal point, so Python stores it as int."
    },
    {
      prompt: "Which real-world measurement is BEST stored as an int?",
      hint: "Which one can only be counted in whole numbers?",
      options: ["Number of students in a class", "Exact water temperature 36.6", "A player's first name", "Whether a light is ON"],
      correctIndex: 0,
      diagramData: { varName: "students", valueDisplay: "28", codeLines: ["students = 28"] },
      explanation: "Counting whole students uses an integer (int), like 28."
    },
    {
      prompt: "Why is 7.5 NOT an integer (int)?",
      hint: "Check what sits between the 7 and the 5.",
      options: ["It has a decimal point", "It is too small", "It has no quotes", "It is positive"],
      correctIndex: 0,
      diagramData: { varName: "fuel", valueDisplay: "7.5", codeLines: ["fuel = 7.5"] },
      explanation: "Integers cannot have decimal points; 7.5 is a float."
    },
    {
      prompt: "BitBot collects score = 1500. Which type pod does 1500 go into?",
      hint: "1500 is a whole number without quotes or decimals.",
      options: ["int (Blue Whole Counter)", "float (Purple Decimal Gauge)", "str (Gold Quote Shield)", "bool (Green Switch)"],
      correctIndex: 0,
      diagramData: { varName: "score", valueDisplay: "1500", codeLines: ["score = 1500"] },
      explanation: "1500 is a whole number, so it belongs in the int pod."
    },
    {
      prompt: "If apples = 6 and oranges = 4, what type is apples + oranges?",
      hint: "Adding two whole numbers (6 + 4 = 10) gives another whole number!",
      options: ["int", "float", "str", "bool"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["apples = 6", "oranges = 4", "total = apples + oranges"] },
      explanation: "6 + 4 equals 10, which is a whole number (int)."
    },
    {
      prompt: "Which variable holds an integer (int)?",
      hint: "Reject decimals, quotes, and True/False.",
      options: ["rank = 1", "rank = 1.0", 'rank = "1"', "rank = True"],
      correctIndex: 0,
      diagramData: { varName: "rank", valueDisplay: "1", codeLines: ["# Spot the integer"] },
      explanation: "rank = 1 stores the whole number 1 (int)."
    }
  ],

  // ================= WORLD 2: DECIMAL DOCKS (float) =================
  [
    {
      prompt: "What kind of numbers does the 'float' data type store?",
      hint: "Think of BitBot's precision fuel gauge: 7.5, 3.14!",
      options: ["Numbers with a decimal point", "Only whole numbers", "Words inside quotes", "Only True or False"],
      correctIndex: 0,
      diagramData: { varName: "fuel", valueDisplay: "7.5", codeLines: ["fuel = 7.5"] },
      explanation: "A float stores floating-point (decimal) numbers that contain a decimal dot."
    },
    {
      prompt: "Maya sets gravity = 9.8. What data type is 9.8?",
      hint: "Spot the dot between 9 and 8!",
      options: ["float", "int", "str", "bool"],
      correctIndex: 0,
      diagramData: { varName: "gravity", valueDisplay: "9.8", codeLines: ["gravity = 9.8"] },
      explanation: "9.8 contains a decimal point, so Python stores it as a float."
    },
    {
      prompt: "Careful! BitBot reads speed = 5.0. What data type is 5.0?",
      hint: "Even if the digit after the dot is 0, the dot still counts!",
      options: ["float", "int", "str", "bool"],
      correctIndex: 0,
      diagramData: { varName: "speed", valueDisplay: "5.0", codeLines: ["speed = 5.0"] },
      explanation: "Any number written with a decimal point—even 5.0—is a float in Python!"
    },
    {
      prompt: "Which value is a float?",
      hint: "Look for a decimal dot AND no quotation marks.",
      options: ["0.25", "25", '"0.25"', "False"],
      correctIndex: 0,
      diagramData: { varName: "timer", valueDisplay: "0.25", codeLines: ["timer = 0.25"] },
      explanation: "0.25 has a decimal point and no quotes, so it is a float."
    },
    {
      prompt: "What data type is temp = -3.5?",
      hint: "Negative numbers with a decimal point are still floats!",
      options: ["float", "int", "str", "bool"],
      correctIndex: 0,
      diagramData: { varName: "temp", valueDisplay: "-3.5", codeLines: ["temp = -3.5"] },
      explanation: "-3.5 is a negative number with a decimal point, so it is a float."
    },
    {
      prompt: "Which measurement should be stored as a float?",
      hint: "Which one often uses decimals like 4.99 or 1.45?",
      options: ["Price of a snack ($4.99)", "Number of pets at home", "A robot's name", "Whether a door is locked"],
      correctIndex: 0,
      diagramData: { varName: "price", valueDisplay: "4.99", codeLines: ["price = 4.99"] },
      explanation: "Money and precise measurements like 4.99 use decimal points, so they are floats."
    },
    {
      prompt: "Spot the difference: what is the data type of 10 vs 10.0?",
      hint: "One has no dot, and the other has a dot.",
      options: ["10 is int, 10.0 is float", "Both are int", "Both are float", "10 is str, 10.0 is int"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["a = 10", "b = 10.0"] },
      explanation: "10 has no decimal point (int), while 10.0 has a decimal point (float)."
    },
    {
      prompt: "Why is \"3.14\" NOT a float?",
      spokenPrompt: "Why is quotes 3.14 quotes NOT a float?",
      hint: "Look at the symbols hugging 3.14 on both sides!",
      options: ["Quotes turn it into a string (str)", "3.14 is too long", "Floats cannot have 3", "It needs capital letters"],
      correctIndex: 0,
      diagramData: { varName: "pi_text", valueDisplay: '"3.14"', codeLines: ['pi_text = "3.14"'] },
      explanation: "Anything wrapped in quotation marks becomes a string (str), even if it looks like a decimal."
    },
    {
      prompt: "Which variable holds a float?",
      hint: "Pick the unquoted number with a decimal point.",
      options: ["height = 1.42", "height = 142", 'height = "1.42"', "height = False"],
      correctIndex: 0,
      diagramData: { varName: "height", valueDisplay: "1.42", codeLines: ["# Spot the float"] },
      explanation: "height = 1.42 stores a decimal number without quotes, which is a float."
    },
    {
      prompt: "BitBot sets zero_dec = 0.0. What type does type(zero_dec) return?",
      hint: "Look for the decimal dot inside 0.0.",
      options: ["float", "int", "str", "bool"],
      correctIndex: 0,
      diagramData: { varName: "zero_dec", valueDisplay: "0.0", codeLines: ["zero_dec = 0.0", "print(type(zero_dec))"] },
      explanation: "Because 0.0 includes a decimal point, Python stores it as float."
    }
  ],

  // ================= WORLD 3: QUOTE CANYON (str) =================
  [
    {
      prompt: "What symbols wrap a Python string (str)?",
      hint: "Think of BitBot's golden Quote Shields!",
      options: ['Quotation marks ("..." or \'...\')', "Square brackets ([...])", "Parentheses ((...))", "Hash signs (#...#)"],
      correctIndex: 0,
      diagramData: { varName: "name", valueDisplay: '"BitBot"', codeLines: ['name = "BitBot"'] },
      explanation: "Strings are wrapped in either double quotes (\"...\") or single quotes ('...')."
    },
    {
      prompt: "Maya writes greeting = 'Hello!'. What data type is 'Hello!'?",
      spokenPrompt: "Maya writes greeting equals quotes Hello! quotes. What data type is quotes Hello! quotes?",
      hint: "Single quotes still count as Quote Shields!",
      options: ["str", "int", "float", "bool"],
      correctIndex: 0,
      diagramData: { varName: "greeting", valueDisplay: "'Hello!'", codeLines: ["greeting = 'Hello!'"] },
      explanation: "Text wrapped in single quotes ('Hello!') is a string (str)."
    },
    {
      prompt: 'Tricky Trap! What data type is pin_code = "42"?',
      spokenPrompt: 'Tricky Trap! What data type is pin_code equals quotes 42 quotes?',
      hint: "Even though 42 looks like a number, check if it is wearing Quote Shields!",
      options: ["str", "int", "float", "bool"],
      correctIndex: 0,
      diagramData: { varName: "pin_code", valueDisplay: '"42"', codeLines: ['pin_code = "42"'] },
      explanation: 'Quotes around "42" make it a string (str), not an integer!'
    },
    {
      prompt: "Why does 'hero = Maya' cause an error when storing the name Maya?",
      hint: "Without quotes, Python thinks Maya is another variable box!",
      options: ["The text Maya is missing quotation marks", "hero is too short", "You cannot use lowercase letters", "Maya must be a float"],
      correctIndex: 0,
      diagramData: { varName: "hero", valueDisplay: "Maya", isInvalid: true, codeLines: ["hero = Maya  # Error!"] },
      explanation: 'Text values must wear quotes, like hero = "Maya".'
    },
    {
      prompt: "Which of these is a valid Python string (str)?",
      hint: "Both opening and closing quotes must match!",
      options: ['"Space Ship"', "Space Ship", '"Space Ship', "True"],
      correctIndex: 0,
      diagramData: { varName: "ship", valueDisplay: '"Space Ship"', codeLines: ['# Pick the valid string'] },
      explanation: '"Space Ship" has matching opening and closing double quotes.'
    },
    {
      prompt: 'What data type is empty_text = "" (two quotes with nothing inside)?',
      spokenPrompt: "What data type is empty_text equals empty quotes with nothing inside?",
      hint: "Anything wrapped in quotes—even zero characters—is a string!",
      options: ["str", "int", "bool", "float"],
      correctIndex: 0,
      diagramData: { varName: "empty_text", valueDisplay: '""', codeLines: ['empty_text = ""'] },
      explanation: '"" is an empty string, so its type is still str!'
    },
    {
      prompt: "Which information is BEST stored as a string (str)?",
      hint: "Think of words, names, or messages.",
      options: ["A player's favorite color ('Blue')", "Number of coins (50)", "Rocket speed (9.5)", "Whether shields are ON (True)"],
      correctIndex: 0,
      diagramData: { varName: "color", valueDisplay: "'Blue'", codeLines: ["color = 'Blue'"] },
      explanation: "Words and names like 'Blue' are stored as strings (str)."
    },
    {
      prompt: 'What happens if you mix quotes like word = "Star\'?',
      spokenPrompt: "What happens if you mix a double quote and a single quote on the same string?",
      hint: "Does Python like mismatched quote shields?",
      options: ["Python gives a SyntaxError", "It turns into an int", "It becomes a float", "It prints twice"],
      correctIndex: 0,
      diagramData: { varName: "word", valueDisplay: '"Star\'', isInvalid: true, codeLines: ['word = "Star\''] },
      explanation: "A string must start and end with the exact same type of quote."
    },
    {
      prompt: 'What data type is price_tag = "9.99"?',
      spokenPrompt: 'What data type is price_tag equals quotes 9.99 quotes?',
      hint: "Quotes ALWAYS beat decimals!",
      options: ["str", "float", "int", "bool"],
      correctIndex: 0,
      diagramData: { varName: "price_tag", valueDisplay: '"9.99"', codeLines: ['price_tag = "9.99"'] },
      explanation: 'Because 9.99 is inside quotes ("9.99"), Python treats it as a string (str).'
    },
    {
      prompt: 'Which two lines BOTH store strings?',
      hint: "Single quotes ('...') and double quotes (\"...\") both create strings.",
      options: ['a = "Hi" and b = \'Bye\'', "a = 5 and b = 5.0", "a = True and b = False", 'a = "5" and b = 5'],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ['a = "Hi"', "b = 'Bye'"] },
      explanation: "Both single quotes and double quotes create valid Python strings (str)."
    }
  ],

  // ================= WORLD 4: BOOLEAN SWITCHBOARD (bool) =================
  [
    {
      prompt: "How many possible values can a Python Boolean (bool) have?",
      hint: "Think of a light switch: ON or OFF!",
      options: ["Only 2: True or False", "10 values", "Any whole number", "Unlimited words"],
      correctIndex: 0,
      diagramData: { varName: "power", valueDisplay: "True", dataType: "bool", hideTypeBadge: true, codeLines: ["power = True"] },
      explanation: "A Boolean (bool) has only two possible values: True or False."
    },
    {
      prompt: "BitBot sets shields_up = True. What data type is True?",
      hint: "Capital T, no quotes!",
      options: ["bool", "str", "int", "float"],
      correctIndex: 0,
      diagramData: { varName: "shields_up", valueDisplay: "True", codeLines: ["shields_up = True"] },
      explanation: "True (capital T, no quotes) is a Boolean (bool)."
    },
    {
      prompt: "Which line creates a VALID Boolean variable in Python?",
      hint: "First letter MUST be capital, and NO quotes allowed!",
      options: ["game_over = False", "game_over = false", 'game_over = "False"', "game_over = FALSE"],
      correctIndex: 0,
      diagramData: { varName: "game_over", valueDisplay: "False", codeLines: ["# Valid bool?"] },
      explanation: "In Python, Booleans must be written exactly as True or False with no quotes."
    },
    {
      prompt: 'Spot the Trap! What data type is is_ready = "True"?',
      spokenPrompt: 'Spot the Trap! What data type is is_ready equals quotes True quotes?',
      hint: "Look closely—are there Quote Shields around True?",
      options: ["str", "bool", "int", "float"],
      correctIndex: 0,
      diagramData: { varName: "is_ready", valueDisplay: '"True"', codeLines: ['is_ready = "True"'] },
      explanation: 'Quotes around "True" turn it into a string (str), NOT a Boolean!'
    },
    {
      prompt: "Why does 'has_key = true' cause an error in Python?",
      hint: "Check the first letter of 'true'!",
      options: ["true must start with a capital T (True)", "has_key has an underscore", "true needs quotes", "Booleans cannot use ="],
      correctIndex: 0,
      diagramData: { varName: "has_key", valueDisplay: "true", isInvalid: true, codeLines: ["has_key = true"] },
      explanation: "Python is case-sensitive and requires capital True or False."
    },
    {
      prompt: "Which variable should use a Boolean (bool) data type?",
      hint: "Which question has a simple Yes/No (True/False) answer?",
      options: ["is_raining", "favorite_song", "backpack_weight", "coins_count"],
      correctIndex: 0,
      diagramData: { varName: "is_raining", valueDisplay: "False", codeLines: ["is_raining = False"] },
      explanation: "Yes/No conditions like is_raining are perfect for bool (True or False)."
    },
    {
      prompt: "Maya sets alarm = False. What does Python's type(alarm) say?",
      hint: "False without quotes is a Boolean switch.",
      options: ["bool", "str", "int", "float"],
      correctIndex: 0,
      diagramData: { varName: "alarm", valueDisplay: "False", codeLines: ["alarm = False", "print(type(alarm))"] },
      explanation: "alarm holds False, so type(alarm) reports bool."
    },
    {
      prompt: "Compare 'flag = False' and 'flag = \"False\"'. Which one is a real Boolean?",
      spokenPrompt: "Compare flag equals False without quotes, and flag equals quotes False quotes. Which one is a real Boolean?",
      hint: "Real Booleans never wear quotation marks.",
      options: ["flag = False (no quotes)", 'flag = "False" (with quotes)', "Both are Booleans", "Neither is a Boolean"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["a = False", 'b = "False"'] },
      explanation: "flag = False (no quotes) is bool, while \"False\" (with quotes) is str."
    },
    {
      prompt: "Which value is NOT a Boolean in Python?",
      hint: "Booleans only allow True and False.",
      options: ["Yes", "True", "False", "Both True and False are bool"],
      correctIndex: 0,
      diagramData: { varName: "switch", valueDisplay: "?", codeLines: ["# Which one is NOT a Python bool?"] },
      explanation: "Python only uses True and False for Booleans—words like Yes are not built-in Booleans."
    },
    {
      prompt: "BitBot starts with 'turbo = False' and flips it to 'turbo = True'. What type is turbo?",
      hint: "Both False and True are Booleans!",
      options: ["bool", "int", "str", "float"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["turbo = False", "turbo = True"] },
      explanation: "turbo holds True (capital T, no quotes), so its data type is bool."
    }
  ],

  // ================= WORLD 5: TYPE X-RAY HQ (Identifying Data Types) =================
  [
    {
      prompt: "Which Python function acts like an X-ray to check a variable's data type?",
      hint: "We saw Maya holding a magnifying scanner with this name on Slide 7!",
      options: ["type()", "check()", "name()", "box()"],
      correctIndex: 0,
      diagramData: { varName: "coins", valueDisplay: "25", codeLines: ["coins = 25", "print(type(coins))"] },
      explanation: "Python's built-in type() function reveals whether a value is int, float, str, or bool."
    },
    {
      prompt: "Look at these 4 values: 8, 8.0, \"8\", True. Which one is a float?",
      spokenPrompt: "Look at 8, 8.0, quotes 8 quotes, and True. Which one is a float?",
      hint: "Spot the unquoted number with a decimal dot!",
      options: ["8.0", "8", '"8"', "True"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["a = 8", "b = 8.0", 'c = "8"', "d = True"] },
      explanation: "8.0 has a decimal dot and no quotes, making it a float."
    },
    {
      prompt: "What type does print(type(-15)) show?",
      hint: "-15 is a negative whole number with no decimal point.",
      options: ["int", "float", "str", "bool"],
      correctIndex: 0,
      diagramData: { varName: "score", valueDisplay: "-15", codeLines: ["score = -15", "print(type(score))"] },
      explanation: "-15 is a whole number (negative integer), so its class is int."
    },
    {
      prompt: 'What type does print(type("0.0")) show?',
      spokenPrompt: 'What type does print type of quotes 0.0 quotes show?',
      hint: "Look at the Quote Shields outside 0.0!",
      options: ["str", "float", "int", "bool"],
      correctIndex: 0,
      diagramData: { varName: "val", valueDisplay: '"0.0"', codeLines: ['val = "0.0"', "print(type(val))"] },
      explanation: 'Quotes always win! "0.0" inside quotes is a string (str).'
    },
    {
      prompt: "Which value has the data type bool?",
      hint: "No quotes, capital first letter, True or False.",
      options: ["False", '"False"', "0.0", '"0"'],
      correctIndex: 0,
      diagramData: { varName: "ok", valueDisplay: "False", codeLines: ["ok = False"] },
      explanation: "False without quotes is a Boolean (bool)."
    },
    {
      prompt: "Match the pair: which one is (int, str) in that exact order?",
      hint: "First value must be a whole number; second value must be in quotes.",
      options: ['12 and "12"', '"12" and 12', "12.0 and 12", "True and False"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["x = 12", 'y = "12"'] },
      explanation: "12 is an integer (int) and \"12\" in quotes is a string (str)."
    },
    {
      prompt: "Maya saves zip_code = '007'. Why should a code like '007' be stored as a str?",
      hint: "If 007 were an int, Python would drop the leading zeros and turn it into 7!",
      options: ["So the leading zeros 00 stay intact as text", "Because 7 is a float", "Because int cannot hold 7", "So it becomes True"],
      correctIndex: 0,
      diagramData: { varName: "zip_code", valueDisplay: "'007'", codeLines: ["zip_code = '007'"] },
      explanation: "Storing codes or IDs as a string ('007') preserves exact characters like leading zeros."
    },
    {
      prompt: "Which set shows ALL FOUR Python data types we learned?",
      hint: "Check that each list has whole number, decimal, text, and True/False.",
      options: ['5, 2.5, "Hi", True', "5, 6, 7, 8", '"A", "B", "C", "D"', "1.0, 2.0, True, False"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["a = 5", "b = 2.5", 'c = "Hi"', "d = True"] },
      explanation: '5 is int, 2.5 is float, "Hi" is str, and True is bool—all four types!'
    },
    {
      prompt: "What type is result = 100.5?",
      hint: "There is a decimal point between 100 and 5.",
      options: ["float", "int", "str", "bool"],
      correctIndex: 0,
      diagramData: { varName: "result", valueDisplay: "100.5", codeLines: ["result = 100.5"] },
      explanation: "100.5 has a decimal point, so it is a float."
    },
    {
      prompt: 'If a = "True" and b = True, how are a and b different?',
      spokenPrompt: 'If a equals quotes True quotes and b equals True without quotes, how are a and b different?',
      hint: "One has quotes (text) and the other does not (switch).",
      options: ["a is a str, while b is a bool", "a is a bool, while b is a str", "Both are int", "Both are bool"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ['a = "True"', "b = True"] },
      explanation: '"True" in quotes is a string (str), while True without quotes is a Boolean (bool).'
    }
  ],

  // ================= WORLD 6: PRINT TERMINAL PLAZA (Using Variables & print()) =================
  [
    {
      prompt: "What does the print() function do in Python?",
      hint: "Think of BitBot's glowing terminal screen!",
      options: ["Displays a value on the screen", "Deletes a variable", "Turns an int into a float", "Adds quotes to numbers"],
      correctIndex: 0,
      diagramData: { varName: "msg", valueDisplay: '"Hi!"', codeLines: ['msg = "Hi!"', "print(msg)"] },
      explanation: "print() displays the value of variables or expressions in the output terminal."
    },
    {
      prompt: 'What will Python print for: pet = "Nova" then print(pet)?',
      spokenPrompt: 'What will Python print for pet equals quotes Nova quotes, then print pet?',
      hint: "print() shows what is INSIDE the 'pet' box, without printing the quotes!",
      options: ["Nova", "pet", '"Nova"', "Error"],
      correctIndex: 0,
      diagramData: { varName: "pet", valueDisplay: '"Nova"', codeLines: ['pet = "Nova"', "print(pet)"] },
      explanation: "print(pet) opens the pet box and displays Nova."
    },
    {
      prompt: 'Notice the quotes! What does print("pet") output when pet = "Nova"?',
      spokenPrompt: 'Notice the quotes! What does print quotes pet quotes output when pet equals quotes Nova quotes?',
      hint: 'Inside print("pet"), "pet" is in quotes, so Python prints the exact word pet!',
      options: ["pet", "Nova", '"pet"', "Error"],
      correctIndex: 0,
      diagramData: { varName: "pet", valueDisplay: '"Nova"', codeLines: ['pet = "Nova"', 'print("pet")'] },
      explanation: 'Because "pet" is in quotes, Python prints the literal text pet instead of looking up the variable.'
    },
    {
      prompt: "What does Python print for: a = 7, b = 8, print(a + b)?",
      hint: "Both a and b are integers, so + adds them together!",
      options: ["15", "78", "a + b", "7 + 8"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["a = 7", "b = 8", "print(a + b)"] },
      explanation: "7 + 8 equals 15, so print(a + b) outputs 15."
    },
    {
      prompt: 'What does Python print for: x = "7", y = "8", print(x + y)?',
      spokenPrompt: 'What does Python print for x equals quotes 7 quotes, y equals quotes 8 quotes, and print x plus y?',
      hint: '"7" and "8" are strings! + glues two strings side by side.',
      options: ["78", "15", '"7" + "8"', "Error"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ['x = "7"', 'y = "8"', "print(x + y)"] },
      explanation: 'When adding two strings, Python joins them together: "7" + "8" becomes "78", printing 78.'
    },
    {
      prompt: "What does print(2.5 + 1.5) display?",
      hint: "Add the two floats: 2.5 + 1.5!",
      options: ["4.0", "2.51.5", "3.0", "Error"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["print(2.5 + 1.5)"] },
      explanation: "Adding floats keeps the decimal format: 2.5 + 1.5 prints 4.0."
    },
    {
      prompt: "What happens if you run print(score) BEFORE creating the variable score?",
      hint: "Can Python open a box that hasn't been created yet?",
      options: ["NameError: score is not defined", "It prints 0", "It prints score", "It prints False"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["print(score)  # score not created yet!"] },
      explanation: "You must assign a variable (e.g. score = 10) before using it in print(score)."
    },
    {
      prompt: "What does Python print for: ready = True then print(ready)?",
      hint: "print() outputs the Boolean value stored in ready.",
      options: ["True", "bool", "ready", "1"],
      correctIndex: 0,
      diagramData: { varName: "ready", valueDisplay: "True", codeLines: ["ready = True", "print(ready)"] },
      explanation: "print(ready) displays True."
    },
    {
      prompt: 'What does print("Level", 5) output?',
      spokenPrompt: 'What does print quotes Level quotes comma 5 output?',
      hint: "A comma inside print() separates items with a space!",
      options: ["Level 5", "Level5", '"Level", 5', "Error"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ['print("Level", 5)'] },
      explanation: "A comma in print() prints both items separated by a space: Level 5."
    },
    {
      prompt: "Maya sets points = 30 and runs print(points). Which answer is right?",
      hint: "Look inside the box labelled points.",
      options: ["30", "points", "int", '"30"'],
      correctIndex: 0,
      diagramData: { varName: "points", valueDisplay: "30", codeLines: ["points = 30", "print(points)"] },
      explanation: "print(points) displays the number 30 stored inside points."
    }
  ],

  // ================= WORLD 7: BUG SQUASH ARENA (Debugging Variables & Types) =================
  [
    {
      prompt: "Bug Squash! 'my coins = 10' failed. Which fix works?",
      hint: "Spaces are forbidden inside variable names.",
      options: ["my_coins = 10", "my coins == 10", '"my coins" = 10', "10 = my_coins"],
      correctIndex: 0,
      diagramData: { varName: "my coins", valueDisplay: "10", isInvalid: true, codeLines: ["my coins = 10  # Broken!"] },
      explanation: "Replacing the space with an underscore gives the valid variable name my_coins."
    },
    {
      prompt: "Bug Squash! 'robot_name = Pixel' crashed with NameError. How do you fix it?",
      hint: "Strings need Quote Shields!",
      options: ['robot_name = "Pixel"', "robot name = Pixel", "robot_name = pixel", "Pixel = robot_name"],
      correctIndex: 0,
      diagramData: { varName: "robot_name", valueDisplay: "Pixel", isInvalid: true, codeLines: ["robot_name = Pixel  # Missing quotes!"] },
      explanation: 'Wrapping Pixel in quotes ("Pixel") turns it into a valid string.'
    },
    {
      prompt: "Bug Squash! '1st_badge = \"Gold\"' crashed. Which fix is valid?",
      spokenPrompt: 'Bug Squash! 1st_badge equals quotes Gold quotes crashed. Which fix is valid?',
      hint: "Move the number away from the start of the variable name.",
      options: ['badge_1 = "Gold"', '1_badge = "Gold"', '1st badge = "Gold"', '"Gold" = badge_1'],
      correctIndex: 0,
      diagramData: { varName: "1st_badge", valueDisplay: '"Gold"', isInvalid: true, codeLines: ['1st_badge = "Gold"'] },
      explanation: "Variable names cannot start with a digit, so badge_1 = \"Gold\" works cleanly."
    },
    {
      prompt: "Bug Squash! 'is_online = false' crashed. Pick the right fix!",
      hint: "Check the capitalization of False and make sure there are no quotes.",
      options: ["is_online = False", 'is_online = "False"', "is_online = FALSE", "is online = False"],
      correctIndex: 0,
      diagramData: { varName: "is_online", valueDisplay: "false", isInvalid: true, codeLines: ["is_online = false"] },
      explanation: "Python Booleans must be capitalized (True or False) with no quotes."
    },
    {
      prompt: "Bug Squash! '20 = lives' crashed. What is wrong?",
      hint: "The box name must go on the LEFT of =, and the value on the RIGHT.",
      options: ["lives = 20", "20 == lives", '"20" = lives', "20 = my_lives"],
      correctIndex: 0,
      diagramData: { varName: "20", valueDisplay: "lives", isInvalid: true, codeLines: ["20 = lives  # Backwards!"] },
      explanation: "The variable name (lives) always goes on the left side of =."
    },
    {
      prompt: 'Bug Squash! Why does age = "10" + 5 cause a TypeError?',
      spokenPrompt: 'Bug Squash! Why does age equals quotes 10 quotes plus 5 cause a TypeError?',
      hint: '"10" is a string and 5 is an integer!',
      options: ["You cannot add a str and an int directly", "10 is too big", "Age cannot be 15", "Plus does not work in Python"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ['age = "10" + 5  # TypeError!'] },
      explanation: "Python won't mix a string (\"10\") and an integer (5) with +. Use 10 + 5 instead."
    },
    {
      prompt: 'Bug Squash! Maya wrote name = "Leo\'. How does she fix the string?',
      spokenPrompt: 'Bug Squash! Maya mixed a double quote and a single quote around Leo. How does she fix it?',
      hint: "Match both ends with the same quote mark.",
      options: ['name = "Leo"', "name = Leo", 'name = "Leo', "name = (Leo)"],
      correctIndex: 0,
      diagramData: { varName: "name", valueDisplay: '"Leo\'', isInvalid: true, codeLines: ['name = "Leo\''] },
      explanation: "Use matching quotes on both sides, such as name = \"Leo\"."
    },
    {
      prompt: "Bug Squash! 'player-name = \"Sam\"' gave an error. Why?",
      spokenPrompt: 'Bug Squash! player hyphen name equals quotes Sam quotes gave an error. Why?',
      hint: "Python reads the minus sign (-) as subtraction, not part of a name!",
      options: ["Hyphens (-) are not allowed in variable names", "Sam is too short", "Quotes are wrong", "Strings cannot use ="],
      correctIndex: 0,
      diagramData: { varName: "player-name", valueDisplay: '"Sam"', isInvalid: true, codeLines: ['player-name = "Sam"'] },
      explanation: "Use an underscore (player_name) instead of a hyphen (-)."
    },
    {
      prompt: "Bug Squash! BitBot typed 'Print(\"Hi\")' with a capital P. What happens?",
      spokenPrompt: 'Bug Squash! BitBot typed Print with a capital P. What happens?',
      hint: "Remember Python is case-sensitive!",
      options: ["NameError: 'Print' must be lowercase 'print'", "It prints Hi louder", "It creates a float", "Nothing happens"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ['Print("Hi")  # Capital P!'] },
      explanation: "Python commands like print() must be written in lowercase."
    },
    {
      prompt: "Which line has NO bugs at all?",
      hint: "Check variable naming, quotes, and Boolean capitalization.",
      options: ["power_level = 9.5", "power level = 9.5", "9power = 9.5", "power_level = true"],
      correctIndex: 0,
      diagramData: { varName: "power_level", valueDisplay: "9.5", codeLines: ["# Find the bug-free line"] },
      explanation: "power_level = 9.5 has a valid underscore name and a valid float value."
    }
  ],

  // ================= WORLD 8: MEMORY SWAP VAULT (Reassignment & Multi-Variable) =================
  [
    {
      prompt: "What does Python print after coins is updated?\ncoins = 10\ncoins = 35\nprint(coins)",
      spokenPrompt: "What does Python print after coins is updated? First coins equals 10, next coins equals 35, then print coins.",
      hint: "When you assign a new value to the same box, the old value pops out!",
      options: ["35", "10", "45", "10 35"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["coins = 10", "coins = 35", "print(coins)"] },
      explanation: "Line 2 replaces 10 with 35 inside the coins box, so print(coins) outputs 35."
    },
    {
      prompt: "Trace carefully! What does print(score) display?",
      hint: "Line 2 reads the old score (20), adds 5, and stores the new result.",
      options: ["25", "20", "5", "score + 5"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["score = 20", "score = score + 5", "print(score)"] },
      explanation: "score starts at 20. Line 2 calculates 20 + 5 = 25 and updates score to 25."
    },
    {
      prompt: "Can a Python variable change its data type later, like x = 5 then x = \"Five\"?",
      spokenPrompt: "Can a Python variable change its data type later, like x equals 5 then x equals quotes Five quotes?",
      hint: "Think of taking an int out of a box and putting a str inside!",
      options: ["Yes! A box can hold a new type anytime", "No, Python crashes", "Only if x becomes a float", "Never"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["x = 5", 'x = "Five"', "print(type(x))"] },
      explanation: "In Python, variables can be reassigned to a new value of any data type."
    },
    {
      prompt: "Trace both lines: a = 4, b = a, a = 9. What does print(b) output?",
      hint: "When b = a ran, b copied 4 into its own box before a changed to 9!",
      options: ["4", "9", "13", "a"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["a = 4", "b = a", "a = 9", "print(b)"] },
      explanation: "b got the value 4 when b = a ran, and later changing a to 9 does not change b."
    },
    {
      prompt: "What is printed?\nlives = 3\nlives = lives - 1\nprint(lives)",
      spokenPrompt: "What is printed? lives equals 3, lives equals lives minus 1, print lives.",
      hint: "Subtract 1 from 3 and store the new value back into lives.",
      options: ["2", "3", "1", "4"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["lives = 3", "lives = lives - 1", "print(lives)"] },
      explanation: "3 - 1 equals 2, so lives becomes 2 and print(lives) outputs 2."
    },
    {
      prompt: "BitBot updates fuel = 10 (int) to fuel = 10.5 (float). What is type(fuel) now?",
      hint: "Only the latest value inside the box counts!",
      options: ["float", "int", "str", "bool"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["fuel = 10", "fuel = 10.5", "print(type(fuel))"] },
      explanation: "fuel now holds 10.5, so its current data type is float."
    },
    {
      prompt: 'What does this print?\nname = "Bit"\nname = name + "Bot"\nprint(name)',
      spokenPrompt: 'What does this print? name equals quotes Bit quotes, name equals name plus quotes Bot quotes, print name.',
      hint: "+ joins two strings together!",
      options: ["BitBot", "Bit", "Bot", "Bit + Bot"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ['name = "Bit"', 'name = name + "Bot"', "print(name)"] },
      explanation: '"Bit" + "Bot" joins into "BitBot", printing BitBot.'
    },
    {
      prompt: "What happens to the old value 10 when you run x = 10 then x = 99?",
      hint: "One variable box only holds one value at a time.",
      options: ["10 is replaced by 99", "Both 10 and 99 stay in x", "10 gets added to 99", "Python crashes"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["x = 10", "x = 99"] },
      explanation: "Reassigning a variable overwrites the old value with the new one."
    },
    {
      prompt: "Trace: shield = True, shield = False. What does print(shield) output?",
      hint: "Check the last value assigned to shield.",
      options: ["False", "True", "True False", "bool"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["shield = True", "shield = False", "print(shield)"] },
      explanation: "shield was updated to False on line 2, so print(shield) outputs False."
    },
    {
      prompt: "Why are variables called 'variables'?",
      hint: "Think about what 'vary' means!",
      options: ["Because the value inside them can change (vary)", "Because they never work", "Because they only hold decimals", "Because they have quotes"],
      correctIndex: 0,
      diagramData: { varName: "score", valueDisplay: "10 -> 20", codeLines: ["score = 10", "score = 20"] },
      explanation: "Variables get their name because their stored values can vary as a program runs."
    }
  ],

  // ================= WORLD 9: BITBOT MASTER CITADEL (Comprehensive Boss Mix) =================
  [
    {
      prompt: "Boss Check 1: Which set matches int, float, str, bool in exact order?",
      hint: "Whole number, decimal number, quoted text, capital True/False.",
      options: ['7, 7.5, "7", True', '"7", 7, 7.5, False', "True, 7.5, 7, 'Hi'", "7.0, 7, 'Hi', 'True'"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ['a = 7', 'b = 7.5', 'c = "7"', 'd = True'] },
      explanation: "7 is int, 7.5 is float, \"7\" is str, and True is bool."
    },
    {
      prompt: "Boss Check 2: What does print(type(4.0)) display?",
      hint: "Remember the decimal dot rule!",
      options: ["float", "int", "str", "bool"],
      correctIndex: 0,
      diagramData: { varName: "num", valueDisplay: "4.0", codeLines: ["print(type(4.0))"] },
      explanation: "4.0 has a decimal point, so Python reports class float."
    },
    {
      prompt: 'Boss Check 3: What does this output?\nx = "4"\ny = "2"\nprint(x + y)',
      spokenPrompt: 'Boss Check 3: What does this output? x equals quotes 4 quotes, y equals quotes 2 quotes, print x plus y.',
      hint: "Strings joined with + stick together like train cars!",
      options: ["42", "6", '"4" + "2"', "Error"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ['x = "4"', 'y = "2"', "print(x + y)"] },
      explanation: '"4" and "2" are strings, so + concatenates them into 42.'
    },
    {
      prompt: "Boss Check 4: Which line will NOT cause a Python error?",
      hint: "Check spaces, starting digits, quotes, and True/False spelling.",
      options: ['bot_2 = "Ready"', '2_bot = "Ready"', "bot 2 = 'Ready'", "ready = true"],
      correctIndex: 0,
      diagramData: { varName: "bot_2", valueDisplay: '"Ready"', codeLines: ['# Pick the clean Python line'] },
      explanation: "bot_2 starts with a letter, uses an underscore, and wraps Ready in quotes."
    },
    {
      prompt: 'Boss Check 5: Maya writes tag = "False". What type is tag?',
      spokenPrompt: 'Boss Check 5: Maya writes tag equals quotes False quotes. What type is tag?',
      hint: "Watch those Quote Shields around False!",
      options: ["str", "bool", "int", "float"],
      correctIndex: 0,
      diagramData: { varName: "tag", valueDisplay: '"False"', codeLines: ['tag = "False"'] },
      explanation: 'Any value inside quotation marks ("False") is a string (str).'
    },
    {
      prompt: "Boss Check 6: Trace the code:\ncoins = 5\ncoins = coins + coins\nprint(coins)",
      spokenPrompt: "Boss Check 6: coins equals 5, coins equals coins plus coins, print coins. What prints?",
      hint: "On line 2, coins is 5, so coins + coins is 5 + 5!",
      options: ["10", "5", "55", "25"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["coins = 5", "coins = coins + coins", "print(coins)"] },
      explanation: "5 + 5 equals 10, which replaces 5 inside coins and prints 10."
    },
    {
      prompt: "Boss Check 7: Which value is an integer (int)?",
      hint: "No quotes and no decimal point!",
      options: ["-100", "-100.0", '"-100"', "False"],
      correctIndex: 0,
      diagramData: { varName: "depth", valueDisplay: "-100", codeLines: ["depth = -100"] },
      explanation: "-100 is a negative whole number with no decimal point, so it is an int."
    },
    {
      prompt: "Boss Check 8: Why would a programmer store user_age = 11 as int instead of str?",
      hint: "Think about whether you might want to do math like user_age + 1!",
      options: ["So Python can do math on it (like adding 1 next birthday)", "Because 11 cannot go in quotes", "Because int makes text colorful", "Because strings cannot hold digits"],
      correctIndex: 0,
      diagramData: { varName: "user_age", valueDisplay: "11", codeLines: ["user_age = 11", "next_year = user_age + 1"] },
      explanation: "Storing numbers as int lets Python perform math operations like addition and subtraction."
    },
    {
      prompt: "Boss Check 9: BitBot runs a = 3, b = 2.0, print(a + b). What prints?",
      hint: "Adding an int (3) and a float (2.0) produces a float!",
      options: ["5.0", "5", "32.0", "Error"],
      correctIndex: 0,
      diagramData: { showBox: false, codeLines: ["a = 3", "b = 2.0", "print(a + b)"] },
      explanation: "When an int and a float are added, Python gives a float result: 5.0."
    },
    {
      prompt: "Final Boss Check 10: All 4 pods are full! Which line stores a real Boolean?",
      hint: "No quotes, capital T or F!",
      options: ["bitbot_rebooted = True", 'bitbot_rebooted = "True"', "bitbot_rebooted = true", "bitbot rebooted = True"],
      correctIndex: 0,
      diagramData: { varName: "bitbot_rebooted", valueDisplay: "True", dataType: "bool", hideTypeBadge: false, codeLines: ["bitbot_rebooted = True"] },
      explanation: "bitbot_rebooted = True has a valid underscore name and a real unquoted Boolean True!"
    }
  ]
];

export const PRACTICE_QUESTION_BANK = RAW_WORLDS_QUESTIONS.map((worldQuestions, wIdx) =>
  worldQuestions.map((q, qIdx) => {
    const id = `w${wIdx + 1}_q${qIdx + 1}`;
    const audioKey = `pq_${id}`;
    const hintAudioKey = `ph_${id}`;
    return {
      ...q,
      id,
      audioKey,
      hintAudioKey,
      spokenPrompt: q.spokenPrompt || toSpokenPython(q.prompt),
      spokenHint: q.spokenHint || toSpokenPython(q.hint)
    };
  })
);
