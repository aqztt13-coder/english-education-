export type StorySceneId =
  | 'bear-apple-1'
  | 'bear-apple-2'
  | 'bear-apple-3'
  | 'bear-apple-4'
  | 'fox-stars-1'
  | 'fox-stars-2'
  | 'fox-stars-3'
  | 'fox-stars-4'
  | 'bunny-sunny-1'
  | 'bunny-sunny-2'
  | 'bunny-sunny-3'
  | 'bunny-sunny-4'
  | 'leo-colors-1'
  | 'leo-colors-2'
  | 'leo-colors-3'
  | 'leo-colors-4'
  | 'mimi-rainy-1'
  | 'mimi-rainy-2'
  | 'mimi-rainy-3'
  | 'mimi-rainy-4'
  | 'seasons-1'
  | 'seasons-2'
  | 'seasons-3'
  | 'seasons-4'
  | 'sammy-acorns-1'
  | 'sammy-acorns-2'
  | 'sammy-acorns-3'
  | 'sammy-acorns-4'
  | 'picnic-1'
  | 'picnic-2'
  | 'picnic-3'
  | 'picnic-4';

export interface StorySlide {
  id: string;
  slideNumber: number;
  scene: StorySceneId;
  text: string;
}

export interface StoryQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  encouragement: string;
}

export interface MiniStory {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  themeBg: string;
  accentText: string;
  starsReward: number;
  slides: StorySlide[];
  quiz: StoryQuizQuestion;
}

export const MINI_STORIES: MiniStory[] = [
  {
    id: 'story-barnaby-apple',
    number: 1,
    title: "Barnaby Bear's Red Apple",
    subtitle: 'Sharing sweet fruit in the forest',
    themeBg: 'bg-[#E1F2E7]',
    accentText: 'text-[#286743]',
    starsReward: 15,
    slides: [
      {
        id: 'ba-1',
        slideNumber: 1,
        scene: 'bear-apple-1',
        text: 'Barnaby Bear walked happily under the tall green oak trees.',
      },
      {
        id: 'ba-2',
        slideNumber: 2,
        scene: 'bear-apple-2',
        text: 'He found one shiny red apple glowing in the warm sunshine.',
      },
      {
        id: 'ba-3',
        slideNumber: 3,
        scene: 'bear-apple-3',
        text: 'Little Pip the Bunny hopped over, so Barnaby shared half with him.',
      },
      {
        id: 'ba-4',
        slideNumber: 4,
        scene: 'bear-apple-4',
        text: 'Sharing sweet fruit made both woodland friends smile all day!',
      },
    ],
    quiz: {
      question: 'What fruit did Barnaby Bear share with Pip the Bunny?',
      options: ['A shiny red apple', 'A yellow banana', 'A purple grape'],
      correctIndex: 0,
      encouragement: 'Yes! Barnaby shared his shiny red apple with Pip!',
    },
  },
  {
    id: 'story-pip-stars',
    number: 2,
    title: 'Pip the Fox Counts the Stars',
    subtitle: 'Counting 1 to 5 in the night sky',
    themeBg: 'bg-[#E2F2FD]',
    accentText: 'text-[#00628D]',
    starsReward: 15,
    slides: [
      {
        id: 'ps-1',
        slideNumber: 1,
        scene: 'fox-stars-1',
        text: 'Twilight turned the sky soft blue as Pip the Fox looked up.',
      },
      {
        id: 'ps-2',
        slideNumber: 2,
        scene: 'fox-stars-2',
        text: 'One, two, three bright yellow stars twinkled above the quiet hill.',
      },
      {
        id: 'ps-3',
        slideNumber: 3,
        scene: 'fox-stars-3',
        text: 'Four and five! Two more little stars popped beside the moon.',
      },
      {
        id: 'ps-4',
        slideNumber: 4,
        scene: 'fox-stars-4',
        text: 'Pip counted all five glowing stars and whispered goodnight!',
      },
    ],
    quiz: {
      question: 'How many bright stars did Pip the Fox count in the sky?',
      options: ['Five stars', 'Two stars', 'Nine stars'],
      correctIndex: 0,
      encouragement: 'Super counting! Pip counted all five glowing stars!',
    },
  },
  {
    id: 'story-bella-sunny',
    number: 3,
    title: "Bella Bunny's Sunny Day",
    subtitle: 'Learning bright colors and weather',
    themeBg: 'bg-[#FFE8E1]',
    accentText: 'text-[#994530]',
    starsReward: 15,
    slides: [
      {
        id: 'bs-1',
        slideNumber: 1,
        scene: 'bunny-sunny-1',
        text: 'A warm yellow sun woke Bella Bunny in the soft green grass.',
      },
      {
        id: 'bs-2',
        slideNumber: 2,
        scene: 'bunny-sunny-2',
        text: 'Fluffy white clouds drifted across the bright blue morning sky.',
      },
      {
        id: 'bs-3',
        slideNumber: 3,
        scene: 'bunny-sunny-3',
        text: 'A gentle sunshower painted a colorful rainbow over red flowers.',
      },
      {
        id: 'bs-4',
        slideNumber: 4,
        scene: 'bunny-sunny-4',
        text: 'Bella Bunny waved hello to the sun, sky, and rainbow colors!',
      },
    ],
    quiz: {
      question: 'What appeared in the sky after the gentle sunshower?',
      options: ['A colorful rainbow', 'A snowy hill', 'A yellow moon'],
      correctIndex: 0,
      encouragement: 'Great remembering! A colorful rainbow shone over the flowers!',
    },
  },
  {
    id: 'story-leo-colors',
    number: 4,
    title: 'Leo the Lion Learns Colors',
    subtitle: 'Exploring bright colors outdoors',
    themeBg: 'bg-[#FFF4CC]',
    accentText: 'text-[#4A3500]',
    starsReward: 15,
    slides: [
      {
        id: 'lc-1',
        slideNumber: 1,
        scene: 'leo-colors-1',
        text: 'Little Leo the Lion stretched in the warm yellow morning sun.',
      },
      {
        id: 'lc-2',
        slideNumber: 2,
        scene: 'leo-colors-2',
        text: 'He spotted soft green grass and a bright red flower blooming.',
      },
      {
        id: 'lc-3',
        slideNumber: 3,
        scene: 'leo-colors-3',
        text: 'A fluttery blue butterfly danced past Leo over the meadow.',
      },
      {
        id: 'lc-4',
        slideNumber: 4,
        scene: 'leo-colors-4',
        text: 'Yellow, green, red, and blue! Leo loved learning colors all around!',
      },
    ],
    quiz: {
      question: 'What color was the butterfly that danced past Leo?',
      options: ['Blue', 'Orange', 'Black'],
      correctIndex: 0,
      encouragement: 'Awesome! A bright blue butterfly fluttered across the meadow!',
    },
  },
  {
    id: 'story-mimi-rainy',
    number: 5,
    title: "Mimi the Cat's Rainy Day",
    subtitle: 'Staying cozy with a bright umbrella',
    themeBg: 'bg-[#E2F2FD]',
    accentText: 'text-[#00628D]',
    starsReward: 15,
    slides: [
      {
        id: 'mr-1',
        slideNumber: 1,
        scene: 'mimi-rainy-1',
        text: 'Pitter patter! Soft blue raindrops tapped on Mimi the Cat’s window.',
      },
      {
        id: 'mr-2',
        slideNumber: 2,
        scene: 'mimi-rainy-2',
        text: 'Mimi put on yellow boots and opened her big coral umbrella.',
      },
      {
        id: 'mr-3',
        slideNumber: 3,
        scene: 'mimi-rainy-3',
        text: 'Splash! She hopped gently over shiny puddles with a little duck.',
      },
      {
        id: 'mr-4',
        slideNumber: 4,
        scene: 'mimi-rainy-4',
        text: 'Back inside, Mimi sipped warm milk and listened to the rain.',
      },
    ],
    quiz: {
      question: 'What kept Mimi the Cat dry when she stepped outside?',
      options: ['Her coral umbrella', 'A paper kite', 'A wooden wagon'],
      correctIndex: 0,
      encouragement: 'Purr-fect answer! Her big coral umbrella kept Mimi dry!',
    },
  },
  {
    id: 'story-four-seasons',
    number: 6,
    title: 'The Four Seasons in Whispering Woods',
    subtitle: 'Spring, Summer, Autumn & Winter',
    themeBg: 'bg-[#F0EBFA]',
    accentText: 'text-[#4A3500]',
    starsReward: 15,
    slides: [
      {
        id: 'fs-1',
        slideNumber: 1,
        scene: 'seasons-1',
        text: 'In Spring, pink blossoms open and tiny birds sing on green branches.',
      },
      {
        id: 'fs-2',
        slideNumber: 2,
        scene: 'seasons-2',
        text: 'In Summer, golden sunshine warms the pond for happy frogs and ducks.',
      },
      {
        id: 'fs-3',
        slideNumber: 3,
        scene: 'seasons-3',
        text: 'In Autumn, crisp orange and yellow leaves swirl down to the ground.',
      },
      {
        id: 'fs-4',
        slideNumber: 4,
        scene: 'seasons-4',
        text: 'In Winter, soft white snowflakes sparkle softly across the woods.',
      },
    ],
    quiz: {
      question: 'Which season brings crisp orange and yellow falling leaves?',
      options: ['Autumn', 'Winter', 'Summer'],
      correctIndex: 0,
      encouragement: 'You got it! Autumn brings swirling orange and yellow leaves!',
    },
  },
  {
    id: 'story-sammy-acorns',
    number: 7,
    title: "Sammy Squirrel's Ten Acorns",
    subtitle: 'Adding 4 and 6 together to make 10',
    themeBg: 'bg-[#E1F2E7]',
    accentText: 'text-[#286743]',
    starsReward: 15,
    slides: [
      {
        id: 'sa-1',
        slideNumber: 1,
        scene: 'sammy-acorns-1',
        text: 'Sammy Squirrel carried a cozy basket under the old oak tree.',
      },
      {
        id: 'sa-2',
        slideNumber: 2,
        scene: 'sammy-acorns-2',
        text: 'First, he found four round brown acorns hiding in the soft moss.',
      },
      {
        id: 'sa-3',
        slideNumber: 3,
        scene: 'sammy-acorns-3',
        text: 'Next, six more acorns tumbled neatly beside the tree roots.',
      },
      {
        id: 'sa-4',
        slideNumber: 4,
        scene: 'sammy-acorns-4',
        text: 'Four plus six makes ten! Sammy cheered for his full basket of ten acorns.',
      },
    ],
    quiz: {
      question: 'How many acorns did Sammy Squirrel collect altogether (4 + 6)?',
      options: ['10 acorns', '5 acorns', '8 acorns'],
      correctIndex: 0,
      encouragement: 'Math star! Four plus six equals ten acorns!',
    },
  },
  {
    id: 'story-forest-picnic',
    number: 8,
    title: 'Kindness at the Forest Picnic',
    subtitle: 'Friendly words and sharing treats',
    themeBg: 'bg-[#FFE8E1]',
    accentText: 'text-[#994530]',
    starsReward: 15,
    slides: [
      {
        id: 'fp-1',
        slideNumber: 1,
        scene: 'picnic-1',
        text: 'Barnaby Bear spread a checkered blanket on the sunny meadow.',
      },
      {
        id: 'fp-2',
        slideNumber: 2,
        scene: 'picnic-2',
        text: 'Bella Bunny brought sweet strawberries, and Pip brought honey bread.',
      },
      {
        id: 'fp-3',
        slideNumber: 3,
        scene: 'picnic-3',
        text: 'Everyone said please and thank you while passing treats around.',
      },
      {
        id: 'fp-4',
        slideNumber: 4,
        scene: 'picnic-4',
        text: 'Kind words and sharing made the forest picnic the best day ever!',
      },
    ],
    quiz: {
      question: 'What kind words did the forest friends say while sharing treats?',
      options: ['Please and thank you', 'Hurry up now', 'Goodnight moon'],
      correctIndex: 0,
      encouragement: 'Wonderful! Saying please and thank you spreads kindness!',
    },
  },
];
