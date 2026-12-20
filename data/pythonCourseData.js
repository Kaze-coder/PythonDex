export const CHEAT_SHEETS = {
  python: [
    {
      name: "Python: Basics I",
      link: "https://www.codedex.io/cheatsheets/python-1.pdf",
      badge: "loops",
      badgeImage: "",
      unlocks: "Unlock after Ch. 4",
    },
    {
      name: "Python: Basics II",
      link: "https://www.codedex.io/cheatsheets/python-2.pdf",
      badge: "modules",
      badgeImage: "",
      unlocks: "Unlock after Ch. 8",
    },
  ],
};

export const PYTHON_COURSE_DATA = {
  name: "python",
  courseUrl: "/python",
  title: "The Legend of Python",
  catalogName: "Python",
  tags: ["python", "data-science", "beginner"],
  description:
    "Learn programming fundamentals such as variables, control flow, and loops with the world's most popular and versatile coding language — Python!",
  searchQuery: "python programming, learn python, python basics",
  community: {
    available: true,
    link: "/community/python",
    description: "Need Python Help?",
  },
  badges: [
    "hello-world",
    "variables",
    "control-flow",
    "loops",
    "lists",
    "functions",
    "classes-and-objects",
    "modules",
  ],
  shareButton: {
    "05-snail-mail":
      "https://twitter.com/intent/tweet?text=Snail+Mail+\uD83D\uDC8C&hashtags=CodedexLetter+@codedex_io",
    "10-currency":
      "https://twitter.com/intent/tweet?text=Currency+\uD83D\uDCB5&hashtags=CodedexCurrency+@codedex_io",
    "16-sorting-hat":
      "https://twitter.com/intent/tweet?text=Sorting+Hat&hashtags=CodedexSortingHat+@codedex_io",
    "21-fizz-buzz":
      "https://twitter.com/intent/tweet?text=Fizz+Buzz+\uD83D\uDC1D&hashtags=CodedexFizzBuzz+@codedex_io",
    "27-bucket-list":
      "https://twitter.com/intent/tweet?text=Bucket+List+\uD83E\uDEA3&hashtags=CodedexBucketList+@codedex_io",
    "33-drive-thru":
      "https://twitter.com/intent/tweet?text=Drive-Thru+\uD83C\uDFCE️&hashtags=CodedexDriveThru+@codedex_io",
    "38-pokedex":
      "https://twitter.com/intent/tweet?text=Pokédex+\uD83D\uDC7E&hashtags=CodedexPokedex+@codedex_io",
    "43-zen-of-python":
      "https://twitter.com/intent/tweet?text=Zen+of+Python+\uD83D\uDC0D&hashtags=CodedexZenOfPython+@codedex_io",
  },
  links: [
    "/python",
    "01-setting-up",
    "02-hello-world",
    "03-pattern",
    "04-initials",
    "05-snail-mail",
    "06-data-types",
    "07-temperature",
    "08-bmi",
    "09-pythagorean",
    "10-currency",
    "11-coin-flip",
    "12-grades",
    "13-ph-levels",
    "14-magic-8-ball",
    "15-the-cyclone",
    "16-sorting-hat",
    "17-enter-pin",
    "18-guess-number",
    "19-detention",
    "20-99-bottles",
    "21-fizz-buzz",
    "22-grocery",
    "23-to-do",
    "24-inventory",
    "25-reading-list",
    "26-mixtape",
    "27-bucket-list",
    "28-dry",
    "29-fortune-cookie",
    "30-mars-orbiter",
    "31-calculator",
    "32-stonks",
    "33-drive-thru",
    "34-restaurants",
    "35-bobs-burgers",
    "36-favorite-cities",
    "37-bank-accounts",
    "38-pokedex",
    "39-slot-machine",
    "40-solar-system",
    "41-countdown",
    "42-forty-two",
    "43-zen-of-python",
    "final-project",
  ],
  bannerImageLink: "/images/python/python-banner.webp",
  certExample: "/images/courses/certScreenshots/certificate-example-python.webp",
  bannerPixelArt: true,
  courseCompleteBadge: {
    imgSrc: "/images/badges/goldenCourseBadges/python.png",
    hasCard: true,
    name: "The Zen of Python",
  },
  timeToComplete: 0,
  prerequisiteCourses: [],
  recommendedCourses: [
    "intermediate-python",
    "numpy",
    "data-structures-and-algorithms",
  ],
  authors: [
    { role: "Main curriculum writer (Python)", name: "Sonny Li" },
    { role: "Curriculum editor", name: "Ellie" },
  ],
  chapters: [
    {
      chapterIndex: 0,
      chapterName: "Hello World",
      chapterDescription:
        "Learn how to write your first line of Python by printing messages to the terminal.",
      challenges: [
        "Setting Up",
        "Hello World",
        "Pattern",
        "Initials",
        "Snail Mail",
      ],
      titleImage: "/images/badges/python/hello-world.png",
      signUpPopups: ["setting-up", "pattern"],
      isComplete: true,
      xP: [10, 10, 10, 15, 15],
      internalChapterName: "hello-world",
      internalChallengeNames: [
        "setting-up",
        "hello-world",
        "pattern",
        "initials",
        "snail-mail",
      ],
      badgeImage: "/images/badges/earth_badge.png",
      bonusArticle: [
        {
          imageLink: "/images/courses/articleScreenshots/setup-local-env.png",
          articleLink: "/python/bonus/set-up-your-local-environment-in-python",
          description:
            "Set Up Your Local Development Environment with Python",
          internalName: "set-up-your-local-environment-in-python",
        },
      ],
      editorState: {
        "setting-up": { enabled: true },
        "hello-world": { enabled: true },
        pattern: { enabled: true },
        initials: { enabled: true },
        "snail-mail": { enabled: true },
      },
      badgeCardInfo: {
        message:
          "Woohoo!! Give yourself a big pat on the back and take a breather. Pre-game is over, the real fun stuff is just about to start. (◕‿↼)",
      },
      music:
        "https://firebasestorage.googleapis.com/v0/b/codedex-io.appspot.com/o/audio%2Fcutscenes%2Fchapter1completion.mp3?alt=media&token=4c664097-c9e8-4642-9554-f0ea933432dc",
    },
    {
      chapterIndex: 1,
      chapterName: "Variables",
      chapterDescription:
        "Create variables and learn about data types, arithmetic operators, and user input.",
      challenges: [
        "Data Types",
        "Temperature",
        "BMI",
        "Pythagorean",
        "Currency",
      ],
      titleImage: "/images/badges/python/variables.png",
      isComplete: true,
      xP: [15, 15, 15, 15, 20],
      internalChapterName: "variables",
      signUpPopups: ["data-types", "bmi"],
      internalChallengeNames: [
        "data-types",
        "temperature",
        "bmi",
        "pythagorean",
        "currency",
      ],
      bonusArticle: [
        {
          imageLink: "/images/courses/articleScreenshots/errors-in-python.png",
          articleLink: "/python/bonus/errors-in-python",
          description: "Errors in Python",
          internalName: "errors-in-python",
        },
      ],
      editorState: {
        "data-types": { enabled: true },
        temperature: { enabled: true },
        bmi: { enabled: true },
        pythagorean: { enabled: true },
        currency: { enabled: true },
      },
      badgeCardInfo: {
        message:
          "Congrats! Your next badge proves that you have what it takes. It’s special, because you have assigned a value to it. (◕‿↼)",
      },
      music:
        "https://firebasestorage.googleapis.com/v0/b/codedex-io.appspot.com/o/audio%2Fcutscenes%2Fpython%2Fchapter2.mp3?alt=media&token=fc4bb461-48bd-4d48-b7a5-3de2d665182f",
      challengePack: {
        imageLink: "/images/courses/articleScreenshots/food-ratings.png",
        articleLink: "/challenges/variables/year-of-the-snake",
        description: "Variables",
        internalName: "variables-python",
        internalChallengeLinks: [
          "year-of-the-snake",
          "credit-card",
          "moores-law",
          "even-odd",
          "pet-age",
        ],
        packXp: 30,
      },
    },
    {
      chapterIndex: 2,
      chapterName: "Control Flow",
      chapterDescription:
        'Explore how programs "make decisions" with if/else statements, relational operators, *and* logical operators.',
      challenges: [
        "Coin Flip",
        "Grades",
        "pH Levels",
        "Magic 8 Ball",
        "The Cyclone",
        "Sorting Hat",
      ],
      titleImage: "/images/badges/python/control-flow.png",
      isComplete: true,
      isClub: true,
      xP: [10, 10, 15, 15, 15, 15],
      internalChapterName: "control-flow",
      internalChallengeNames: [
        "coin-flip",
        "grades",
        "ph-levels",
        "magic-8-ball",
        "the-cyclone",
        "sorting-hat",
      ],
      signUpPopups: ["coin-flip", "ph-levels"],
      challengePack: {
        imageLink: "/images/courses/articleScreenshots/food-ratings.png",
        articleLink: "/challenges/control-flow/food-ratings",
        description: "Control Flow",
        internalName: "control-flow-python",
        internalChallengeLinks: [
          "food-ratings",
          "high-school-grades",
          "snapple-facts",
          "seasons",
          "planet-weights",
        ],
        packXp: 50,
      },
      editorState: {
        "coin-flip": { enabled: true },
        grades: { enabled: true },
        "ph-levels": { enabled: true },
        "magic-8-ball": { enabled: true },
        "the-cyclone": { enabled: true },
        "sorting-hat": { enabled: true },
      },
      bonusArticle: [
        {
          imageLink:
            "/images/courses/articleScreenshots/nested-if-python.png",
          articleLink: "/python/bonus/nested-if-statements",
          description: "Nested If Statements",
          internalName: "nested-if-statements",
        },
      ],
      badgeCardInfo: {
        message:
          "You are on your way to becoming a champ! There are many options to take in life and now you can control the flow and direction.（＾ω＾）♡ Uh oh, there's a roundabout coming next, better buckle up!",
      },
      music:
        "https://firebasestorage.googleapis.com/v0/b/codedex-io.appspot.com/o/audio%2Fcutscenes%2Fpython%2Fchapter3.mp3?alt=media&token=16f334ee-4051-4990-ac89-8c063f45e6e5",
    },
    {
      chapterIndex: 3,
      chapterName: "Loops",
      chapterDescription:
        "Repeat a block of code with while loops and for loops over, and over, and over again.",
      challenges: [
        "Enter PIN",
        "Guess Number",
        "Detention",
        "99 Bottles",
        "Fizz Buzz",
      ],
      titleImage: "/images/badges/python/loops.png",
      isComplete: true,
      isClub: true,
      xP: [10, 15, 15, 20, 25],
      internalChapterName: "loops",
      internalChallengeNames: [
        "enter-pin",
        "guess-number",
        "detention",
        "99-bottles",
        "fizz-buzz",
      ],
      signUpPopups: ["enter-pin", "detention"],
      bonusArticle: [
        {
          imageLink:
            "/images/courses/articleScreenshots/python-nested-loops.png",
          articleLink: "/python/bonus/nested-loops",
          description: "Nested Loops",
          internalName: "nested-loops",
        },
      ],
      cheatSheets: [CHEAT_SHEETS.python[0]],
      challengePack: {
        imageLink: "/images/courses/articleScreenshots/python-countdown.png",
        articleLink: "/challenges/loops/are-we-there-yet",
        description: "Loops",
        internalName: "loops-python",
        internalChallengeLinks: [
          "are-we-there-yet",
          "new-year-countdown",
          "snake-eyes",
          "asterisks",
          "sum-of-squares",
        ],
        packXp: 50,
      },
      editorState: {
        "enter-pin": { enabled: true },
        "guess-number": { enabled: true },
        detention: { enabled: true },
        "99-bottles": { enabled: true },
        "fizz-buzz": { enabled: true },
      },
      badgeCardInfo: {
        message:
          "Many things come back to where they started. Programmers tend to revisit the same concept over and over again until they are comfortable with it. Always feel free to come back to do a few more reps!",
      },
      music:
        "https://firebasestorage.googleapis.com/v0/b/codedex-io.appspot.com/o/audio%2Fcutscenes%2Fchapter1completion.mp3?alt=media&token=4c664097-c9e8-4642-9554-f0ea933432dc",
    },
    {
      type: "checkpoint-project",
      chapterName: "Checkpoint Project",
      isClub: true,
      challenges: [
        "Area Calculator",
        "Rock Paper Scissors",
        "Terminal Adventure",
      ],
      chapterDescription:
        "Practice your Python chops with a checkpoint project! Choose from one of three projects and submit your code when you're done. Your project is reviewed by a mentor when you request a course certificate.",
      internalChallengeNames: [
        "area-calculator",
        "rock-paper-scissors",
        "terminal-adventure-game",
      ],
      displayProperties: [
        {
          dataAosDuration: "750",
          dataAos: "fade-up",
          link: "area-calculator",
          emoji: "\uD83D\uDCD0",
          backgroundColor: "#CC9400",
          text: "Area Calculator",
        },
        {
          dataAosDuration: "1100",
          dataAos: "fade-up",
          link: "rock-paper-scissors",
          emoji: "✌️",
          backgroundColor: "#7188DB",
          text: "Rock Paper Scissors",
        },
        {
          dataAosDuration: "1350",
          dataAos: "fade-up",
          link: "terminal-adventure-game",
          emoji: "\uD83D\uDDA5️",
          backgroundColor: "#886CE4",
          text: "Terminal Adventure",
        },
      ],
    },
    {
      chapterIndex: 4,
      chapterName: "Lists",
      chapterDescription:
        "Store different items in lists and learn to use built-in functions and methods.",
      titleImage: "/images/badges/python/lists.png",
      isClub: true,
      challenges: [
        "Grocery",
        "To-Do",
        "Inventory",
        "Reading",
        "Mixtape",
        "Bucket List",
      ],
      isComplete: true,
      xP: [10, 15, 15, 15, 15, 20],
      internalChapterName: "lists",
      internalChallengeNames: [
        "grocery",
        "to-do",
        "inventory",
        "reading-list",
        "mixtape",
        "bucket-list",
      ],
      bonusArticle: [
        {
          imageLink:
            "/images/courses/articleScreenshots/python-nested-lists.png",
          articleLink: "/python/bonus/nested-lists",
          description: "Nested Lists",
          internalName: "nested-lists",
        },
        {
          imageLink:
            "/images/courses/articleScreenshots/python-nested-lists.png",
          articleLink: "/python/bonus/dictionaries-and-sets-in-python",
          description: "Dictionaries and Sets",
          internalName: "dictionaries-and-sets",
        },
      ],
      challengePack: {
        imageLink: "/images/courses/articleScreenshots/python-list.png",
        articleLink: "/challenges/lists/wishlist",
        description: "Lists",
        internalName: "lists-python",
        internalChallengeLinks: [
          "wishlist",
          "lottery",
          "the-oscars",
          "split-the-bill",
          "dna",
        ],
        packXp: 50,
      },
      editorState: {
        grocery: { enabled: true },
        "to-do": { enabled: true },
        inventory: { enabled: true },
        "reading-list": { enabled: true },
        mixtape: { enabled: true },
        "bucket-list": { enabled: true },
      },
      badgeCardInfo: {
        message:
          "High five! If your skills were a list after this chapter, what did you .append() to your toolkit? Now you can .insert() some “confidence” to the top!",
      },
      music:
        "https://firebasestorage.googleapis.com/v0/b/codedex-io.appspot.com/o/audio%2Fcutscenes%2Fpython%2Fchapter2.mp3?alt=media&token=fc4bb461-48bd-4d48-b7a5-3de2d665182f",
    },
    {
      chapterIndex: 5,
      chapterName: "Functions",
      chapterDescription:
        "Define and call a function – reusable block of code that performs a specific task.",
      titleImage: "/images/badges/python/functions.png",
      isComplete: true,
      isClub: true,
      challenges: [
        "D.R.Y.",
        "Fortune Cookie",
        "Mars Orbiter",
        "Calculator",
        "Stonks",
        "Drive-Thru",
      ],
      xP: [10, 15, 15, 15, 15, 20],
      internalChapterName: "functions",
      internalChallengeNames: [
        "dry",
        "fortune-cookie",
        "mars-orbiter",
        "calculator",
        "stonks",
        "drive-thru",
      ],
      bonusArticle: [
        {
          imageLink:
            "/images/courses/articleScreenshots/intro-to-lambda.png",
          articleLink: "/python/bonus/lambda-in-python",
          description: "Intro to Lambda",
          internalName: "lambda-in-python",
        },
      ],
      challengePack: {
        imageLink: "/images/courses/articleScreenshots/kda-functions.png",
        articleLink: "/challenges/functions/james-bond",
        description: "Functions",
        internalName: "functions-python",
        internalChallengeLinks: [
          "james-bond",
          "average-number",
          "kda-ratio",
          "moon-phases",
          "dog-years",
        ],
        packXp: 35,
      },
      editorState: {
        dry: { enabled: true },
        "fortune-cookie": { enabled: true },
        "mars-orbiter": { enabled: true },
        calculator: { enabled: true },
        stonks: { enabled: true },
        "drive-thru": { enabled: true },
      },
      badgeCardInfo: {
        message:
          "Nothing's quite like that feeling when a puzzle piece snaps into place. Each piece plays a role in completing the bigger picture. Next time you find yourself reusing a block of code, turn it into a function!",
      },
      music:
        "https://firebasestorage.googleapis.com/v0/b/codedex-io.appspot.com/o/audio%2Fcutscenes%2Fpython%2Fchapter3.mp3?alt=media&token=16f334ee-4051-4990-ac89-8c063f45e6e5",
    },
    {
      chapterIndex: 6,
      chapterName: "Classes & Objects",
      chapterDescription:
        "Create your own data types and use them to model everyday objects with unique characteristics and behaviors.",
      titleImage: "/images/badges/python/classes-and-objects.png",
      isComplete: true,
      isClub: true,
      challenges: [
        "Restaurants",
        "Bob's Burgers",
        "Favorite Cities",
        "Bank Accounts",
        "Pokédex",
      ],
      xP: [15, 15, 15, 15, 20],
      internalChapterName: "classes-and-objects",
      internalChallengeNames: [
        "restaurants",
        "bobs-burgers",
        "favorite-cities",
        "bank-accounts",
        "pokedex",
      ],
      editorState: {
        restaurants: { enabled: true },
        "bobs-burgers": { enabled: true },
        "favorite-cities": { enabled: true },
        "bank-accounts": { enabled: true },
        pokedex: { enabled: true },
      },
      badgeCardInfo: {
        message:
          "Yay! Now you can craft blueprints for your digital world and summon objects out of thin air (cue the mad scientist laugh). Next stop and the final stop: Modules.",
      },
      music:
        "https://firebasestorage.googleapis.com/v0/b/codedex-io.appspot.com/o/audio%2Fcutscenes%2Fchapter1completion.mp3?alt=media&token=4c664097-c9e8-4642-9554-f0ea933432dc",
    },
    {
      chapterIndex: 7,
      chapterName: "Modules",
      chapterDescription:
        "Import built-in modules and learn how to create our own.",
      isComplete: true,
      isClub: true,
      titleImage: "/images/badges/python/modules.png",
      challenges: [
        "Slot Machine",
        "Solar System",
        "Countdown",
        "Forty Two",
        "Zen of Python",
      ],
      cheatSheets: [CHEAT_SHEETS.python[1]],
      xP: [15, 15, 20, 20, 50],
      internalChapterName: "modules",
      internalChallengeNames: [
        "slot-machine",
        "solar-system",
        "countdown",
        "forty-two",
        "zen-of-python",
      ],
      editorState: {
        "slot-machine": { enabled: true },
        "birthday-card": { enabled: true },
        countdown: { enabled: true },
        "solar-system": { enabled: true },
        "forty-two": { enabled: true },
        "zen-of-python": { enabled: true },
      },
      badgeCardInfo: {
        message:
          'YOU FREAKING DID IT. From your first "Hello, World!" to importing modules, you’ve officially completed the course. You’ve coded, debugged, and probably yelled at the screen once or twice. Go celebrate – you earned this. The Codédex universe awaits your next adventure. ✨',
      },
      music:
        "https://firebasestorage.googleapis.com/v0/b/codedex-io.appspot.com/o/audio%2Fcutscenes%2Fpython%2Fchapter2.mp3?alt=media&token=fc4bb461-48bd-4d48-b7a5-3de2d665182f",
    },
    {
      type: "final-project",
      chapterName: "Final Project",
      isClub: true,
      chapterDescription:
        "Ready to start building? Use the skills you've gained throughout the course to build out a fully-fledged Python project!",
    },
    {
      type: "certificate-tracker",
      chapterName: "Course Certificate",
      isClub: true,
    },
  ],
};

export const PYTHON_PROJECT_PREVIEW = {
  description: [
    "Gain the skills you need to build full-fledged, real-world projects. ",
    "Plus, receive personalized code reviews from experts who are here to support your journey.",
  ],
  images: [
    {
      content: "Create a Discord Bot with Python",
      img: "/images/courses/projectPreviews/python/final-1.gif",
    },
    {
      content: "Generate a Blog with OpenAI",
      img: "/images/courses/projectPreviews/python/openai-blog.gif",
    },
    {
      content: "Create a GIF with Python",
      img: "/images/courses/projectPreviews/python/ansubin0925hellomynameissoobin.gif",
    },
  ],
};

export const PYTHON_ENROLLMENT = {
  enrollmentCount: 1263199,
  latestUsers: [
    {
      uid: "l3AWvX75uiZ8ZL1GcnCAz8xAQo32",
      username: "N-N",
      photoURL: "/images/avatars/learner-1.gif",
    },
    {
      uid: "OKUqmRiw5jSKRLLrbkvPRkyBFKt2",
      username: "riteofpromise",
      photoURL: "/images/avatars/learner-2.webp",
    },
    {
      uid: "DiZDabhm40SgSX687UDL1VuJcaf2",
      username: "RYUKAMV",
      photoURL: "/images/avatars/learner-3.webp",
    },
  ],
};

export const ORG_LOGOS = [
  { className: "white-logo stacked-logo", src: "/images/org-logos/columbia-white.png" },
  { className: "white-logo", src: "/images/org-logos/amd-logo.png" },
  { className: "white-logo", src: "/images/org-logos/csta-white.webp" },
  { className: "white-logo seal-logo", src: "/images/org-logos/tesla-logo.png" },
  { className: "white-logo", src: "/images/org-logos/uber-eats-white.png" },
  { className: "white-logo seal-logo", src: "/images/org-logos/apple.png" },
  { className: "white-logo", src: "/images/org-logos/spotify-logo.png" },
  { className: "white-logo stacked-logo", src: "/images/org-logos/MIT_logo.png" },
  { className: "white-logo", src: "/images/org-logos/Deloitte_1.png" },
  { className: "white-logo seal-logo", src: "/images/org-logos/pinterest.png" },
  { className: "white-logo", src: "/images/org-logos/spacex.png" },
];

export const PARALLAX_BANNERS = {
  python: {
    background: "/images/python/python-parallax-background.webp",
    foreground: "/images/python/python-parallax-foreground.webp",
    backgroundOffSet: 368,
    foregroundOffSet: 150,
    backgroundcolor: "#32c4ff",
  },
};

export const NAV_COURSES = [
  {
    category: "DATA SCIENCE",
    column: 1,
    courseList: [
      { name: "Python", link: "/python" },
      { name: "Intermediate Python", link: "/intermediate-python", clubOnly: true },
      { name: "NumPy", link: "/numpy" },
      { name: "SQL", link: "/sql" },
      { name: "GenAI", link: "/gen-ai" },
      { name: "Pandas", link: "/pandas" },
      { name: "Matplotlib", link: "/matplotlib" },
      { name: "Machine Learning", link: "/machine-learning", clubOnly: true },
    ],
  },
  {
    category: "WEB DEVELOPMENT",
    column: 2,
    courseList: [
      { name: "HTML", link: "/html" },
      { name: "CSS", link: "/css" },
      { name: "JavaScript", link: "/javascript" },
      { name: "Intermediate JavaScript", link: "/intermediate-javascript", clubOnly: true },
      { name: "React", link: "/react" },
      { name: "Node.js", link: "/nodejs", clubOnly: true },
      { name: "p5.js", link: "/p5js" },
    ],
  },
  [
    {
      category: "TOOLS",
      column: 3,
      courseList: [
        { name: "Command Line", link: "/command-line" },
        { name: "Git & GitHub", link: "/git-github" },
        { name: "GitHub Copilot", link: "/github-copilot" },
        { name: "UI/UX Design", link: "/ui-ux-design" },
      ],
    },
    {
      category: "Computer Science",
      column: 3,
      courseList: [
        { name: "C++", link: "/cpp" },
        { name: "C#", link: "/c-sharp" },
        { name: "Java", link: "/java" },
        { name: "Intermediate Java", link: "/intermediate-java", clubOnly: true },
        { name: "Data Structures & Algorithms", link: "/data-structures-and-algorithms", clubOnly: true },
      ],
    },
    {
      category: "GAME DEVELOPMENT",
      column: 1,
      courseList: [
        { name: "Phaser", link: "/phaser" },
        { name: "Lua", link: "/lua" },
      ],
    },
  ],
];

export const PYTHON_METATAGS = {
  title: "Learn Python - For Beginners",
  ogTitle: "Codédex | Learn Python",
  description:
    "Learn Python programming from scratch with our free, interactive course. Master Python fundamentals, build real projects, and start your coding career. Perfect for beginners!",
  ogDescription:
    "Learn programming fundamentals such as variables, control flow, and loops with the world's most popular and versatile coding language — Python! It's free!",
  image: "/images/python/python-og-seo.png",
  og: {
    type: "website",
    url: "https://www.codedex.io/python",
  },
  twitter: {
    card: "summary_large_image",
    site: "@codedex_io",
    creator: "@codedex_io",
  },
  breadCrumbs: [
    { "@type": "ListItem", position: 1, name: "Codédex", item: "https://www.codedex.io/" },
    { "@type": "ListItem", position: 2, name: "Codédex | Learn Python", item: "https://www.codedex.io/python" },
  ],
  courseSchema: {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Learn Python Programming",
    description:
      "Learn Python programming from scratch with our free, interactive course. Master Python fundamentals, build real projects, and start your coding career. Perfect for beginners!",
    provider: {
      "@type": "EducationalOrganization",
      name: "Codédex",
      sameAs: "https://www.codedex.io",
    },
    educationalLevel: "Beginner",
    inLanguage: "en-US",
    availableLanguage: "en-US",
    teaches: [
      "Python programming basics",
      "Variables and data types",
      "Control flow and conditional statements",
      "Loops and iteration",
      "Functions and modules",
    ],
    isAccessibleForFree: true,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: "PT40H",
    },
    keywords:
      "learn python, python course, python for beginners, python programming, learn to code, python tutorial, interactive python course",
    totalEnrollment: "1263199",
  },
  faqSchema: {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Is Python good for beginners to learn programming?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! Python is widely considered the best programming language for beginners due to its simple, readable syntax and versatility. With Codédex, you can learn Python from scratch with interactive lessons and hands-on projects.",
        },
      },
      {
        "@type": "Question",
        name: "How long does it take to learn Python?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can learn Python basics in 4-6 weeks with consistent practice. Codédex's Python course takes approximately 40 hours to complete, covering everything from variables to object-oriented programming.",
        },
      },
      {
        "@type": "Question",
        name: "Is learning Python free with Codédex?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! Codédex's Python course is completely free. You get access to all lessons, coding exercises, and projects at no cost.",
        },
      },
      {
        "@type": "Question",
        name: "What can I build after learning Python?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "After learning Python, you can build web applications, data analysis tools, automation scripts, machine learning models, games, and more. Python's versatility makes it perfect for nearly any programming project.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need prior coding experience to learn Python?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No prior coding experience needed! Python is perfect for absolute beginners. Codédex's course starts from the very basics and gradually builds your skills through interactive exercises.",
        },
      },
    ],
  },
};
