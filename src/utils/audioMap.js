import { PRACTICE_QUESTION_BANK } from '../data/practiceBank.js';

/* =========================================================================
   AUDIO MAP — Complete Mapping for All Phases, Simulation Guidance/Hints,
   and All 100 Practice Questions + 100 Hints
   ========================================================================= */

const BASE_AUDIO_ENTRIES = {
  wonder_1: {
    text: "A cosmic power surge wiped BitBot's memory! How does Python remember a player's name, whole-number lives, decimal battery levels, and on or off switches without mixing them up?",
    style: "question",
    file: "/assets/audio/wonder_1.mp3"
  },
  story_1: {
    text: "Oh no! A power surge scrambled BitBot's memory backpack. To reboot him, Maya needs to pack four special Python data pods using variables!",
    style: "statement",
    file: "/assets/audio/story_1.mp3"
  },
  story_2: {
    text: "A variable is like a labelled storage box in Python. When you write score equals ten, Python sticks the label score on a box and drops ten inside. Remember, variable names cannot have spaces or start with a number!",
    style: "emphasis",
    file: "/assets/audio/story_2.mp3"
  },
  story_3: {
    text: "Pod one is for integers, written as int. Integers are whole numbers with no decimal point, like three lives, twenty-five coins, or minus two for a basement level!",
    style: "statement",
    file: "/assets/audio/story_3.mp3"
  },
  story_4: {
    text: "Pod two is for floats! A float is any number with a decimal point, like seven point five liters of fuel or five point zero. Spot the dot to spot a float!",
    style: "emphasis",
    file: "/assets/audio/story_4.mp3"
  },
  story_5: {
    text: "Pod three is for strings, written as string. Strings hold text wrapped inside quote shields! Even forty-two inside quotes becomes a string of text, not a math number.",
    style: "emphasis",
    file: "/assets/audio/story_5.mp3"
  },
  story_6: {
    text: "Pod four is for Booleans, written as bool. A Boolean is a simple switch with only two choices: True or False. Always capitalize the first letter and never put quotes around them!",
    style: "emphasis",
    file: "/assets/audio/story_6.mp3"
  },
  story_7: {
    text: "Variables can also change! When coins changes from twenty-five to thirty, the old value pops out and the new value drops in. Use print to display what is inside any box!",
    style: "encouragement",
    file: "/assets/audio/story_7.mp3"
  },
  story_8: {
    text: "Awesome job! BitBot's basic memory is glowing again. Now step into the Python Lab to build variable boxes, sort tricky values, squash bugs, and predict print outputs!",
    style: "celebration",
    file: "/assets/audio/story_8.mp3"
  },

  // Simulation Guidance for all 6 Activities
  sim_act_box: {
    text: "Variable Box Challenge! Drag or tap each value card into the matching Python variable box. Watch how each box lights up with its integer, float, string, or Boolean data type!",
    style: "encouragement",
    file: "/assets/audio/sim_act_box.mp3"
  },
  sim_act_profile: {
    text: "Build Your Profile! Use the name box, level buttons, decimal speed slider, and shield switch to build your own live Python hero profile, then click Run Profile!",
    style: "encouragement",
    file: "/assets/audio/sim_act_profile.mp3"
  },
  sim_act_sort: {
    text: "Sort the Values! Drag or tap each Python value card into the right data type pod: integer, float, string, or Boolean. Watch closely for quote shields and decimal points!",
    style: "statement",
    file: "/assets/audio/sim_act_sort.mp3"
  },
  sim_act_detective: {
    text: "Data Type Detective! Inspect each mystery Python variable and choose whether its value is an integer, float, string, or Boolean. Need help? Tap Inspect Clue!",
    style: "question",
    file: "/assets/audio/sim_act_detective.mp3"
  },
  sim_act_fix: {
    text: "Fix the Variable! Each Python snippet has a bug like a space, missing quotes, or lowercase Boolean. Pick the clean fix or type your own Python line to squash the bug!",
    style: "question",
    file: "/assets/audio/sim_act_fix.mp3"
  },
  sim_act_output: {
    text: "Guess the Output! Trace the Python lines step by step and predict what the print command will show in the terminal!",
    style: "question",
    file: "/assets/audio/sim_act_output.mp3"
  },

  // Simulation Hints
  sim_hint_box: {
    text: "Hint: Whole numbers without dots are integers, decimals have a dot, text wears quotes, and Booleans are True or False without quotes.",
    style: "thinking",
    file: "/assets/audio/sim_hint_box.mp3"
  },
  sim_hint_profile: {
    text: "Hint: Adjust the four controls so your name, whole level, decimal speed, and True or False shield match the mission goal, then press Run Profile.",
    style: "thinking",
    file: "/assets/audio/sim_hint_profile.mp3"
  },
  sim_hint_sort: {
    text: "Hint: Anything inside quotation marks is always a string! Any unquoted number with a decimal dot is a float!",
    style: "thinking",
    file: "/assets/audio/sim_hint_sort.mp3"
  },
  sim_hint_detective: {
    text: "Hint: Check for quotation marks first, then check for a decimal point, then check for capital True or False!",
    style: "thinking",
    file: "/assets/audio/sim_hint_detective.mp3"
  },
  sim_hint_fix: {
    text: "Hint: Variable names cannot have spaces or start with a number, strings need quotes, and Booleans start with capital T or F.",
    style: "thinking",
    file: "/assets/audio/sim_hint_fix.mp3"
  },
  sim_hint_output: {
    text: "Hint: Read from top to bottom! Assigning a new value replaces the old one, and adding two strings joins them side by side.",
    style: "thinking",
    file: "/assets/audio/sim_hint_output.mp3"
  },

  // Short feedback cues
  cue_correct: {
    text: "Awesome job! That's right!",
    style: "celebration",
    file: "/assets/audio/cue_correct.mp3"
  },
  cue_try_again: {
    text: "Not quite! Check the clue and try again.",
    style: "encouragement",
    file: "/assets/audio/cue_try_again.mp3"
  },

  reflect_1: {
    text: "Fantastic work rebooting BitBot! In your own words, explain what a variable is and how integers, floats, strings, and Booleans are different.",
    style: "thinking",
    file: "/assets/audio/reflect_1.mp3"
  },
  celebrate_1: {
    text: "Congratulations! BitBot is fully rebooted and you have mastered Grade 5 Python variables and data types!",
    style: "celebration",
    file: "/assets/audio/celebrate_1.mp3"
  }
};

// Automatically register all 100 unique Practice Question narrations & 100 Hints
const PRACTICE_AUDIO_ENTRIES = {};
for (const worldList of PRACTICE_QUESTION_BANK) {
  for (const q of worldList) {
    PRACTICE_AUDIO_ENTRIES[q.audioKey] = {
      text: q.spokenPrompt,
      style: "question",
      file: `/assets/audio/${q.audioKey}.mp3`
    };
    PRACTICE_AUDIO_ENTRIES[q.hintAudioKey] = {
      text: `Hint: ${q.spokenHint}`,
      style: "thinking",
      file: `/assets/audio/${q.hintAudioKey}.mp3`
    };
  }
}

export const AUDIO_MAP = {
  ...BASE_AUDIO_ENTRIES,
  ...PRACTICE_AUDIO_ENTRIES
};
