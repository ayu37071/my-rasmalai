import {
  BookOpen,
  Camera,
  Clock,
  Ear,
  HeartHandshake,
  MessageCircleHeart,
  Rocket,
  Sprout,
  type LucideIcon,
} from "lucide-react";

/** Everything Banti says on the love letter page lives here, so it is easy to edit. */

export const scrapbook = {
  heading: "A Little Letter for My Rasmalai ❤️",
  leftNote: "You & Me ♡",
  rightNote: "Always... ♡",
};

export const letter = {
  dateLine: "written late at night, thinking of you",
  greeting: "My dearest Rasmalai,",
  paragraphs: [
    "I've written and deleted this letter so many times. Every version sounded either too much or not enough. So this time I'm not trying to make it perfect — I'm just going to tell you what's true.",
    "Somewhere along the way, you became so much more than just someone I enjoy talking to. You're the person I want to tell everything to. A good day feels even better when I get to share it with you, and a hard day feels a little lighter just by hearing from you.",
    "I love the little things about you — the way your eyes light up when you talk about something you love, the way you care so deeply about the people around you, and the way you make even the most ordinary moments feel worth remembering.",
    "I know I'm not perfect. I've said the wrong things sometimes, gone quiet when I should have spoken, and there are still things I need to work on. But I genuinely want to become better — more patient, more understanding, a better listener, and someone who communicates instead of keeping things to himself. Not because I feel I have to be perfect, but because what we could build together deserves my best effort.",
    "I don't expect us to have a perfect relationship. We'll have our silly arguments, misunderstandings, disagreements and difficult days. But I hope we always remember that we're on the same team. I want us to talk things through, learn from our mistakes, laugh at the smallest things, celebrate each other's little victories and never stop making an effort for one another.",
    "I'm not asking for forever all at once. I just want the chance to walk beside you — to listen to you properly, hold your hand on the days you doubt yourself, laugh with you until it hurts, support your dreams, and build something real and gentle together, one day at a time.",
    "I want to make memories with you, discover new things together, be there when you need someone, and make sure you always feel valued, respected and appreciated. I want to be someone you can count on, not just on your happiest days, but on the difficult ones too.",
    "Thank you for being you. Thank you for your kindness, your patience, and every little moment that has made getting to know you so special. I hope I get to give you just as many reasons to smile as you give me.",
    "And just so you know — you're sweeter than any rasmalai could ever be. Trust me, I've done my research. ❤️",
    "So, here's to the possibility of something beautiful. To new beginnings, countless little memories, growing together, and hopefully a whole lot of laughter along the way.",
  ],
  signOff: "With all my affection,",
  signature: "Your Banti ❤️",
  postscript: "P.S. Keep scrolling — I wrote down a few promises for you. 💌",
};

export interface PromiseItem {
  icon: LucideIcon;
  title: string;
  line: string;
}

export const promises: PromiseItem[] = [
  {
    icon: Ear,
    title: "Listen to you",
    line: "Really listen — to the big things, the little things, and the things you don't say out loud.",
  },
  {
    icon: HeartHandshake,
    title: "Respect your feelings and choices",
    line: "Your heart, your mind, your decisions — always respected, never rushed.",
  },
  {
    icon: Rocket,
    title: "Support your dreams",
    line: "Your loudest cheerleader, on the good days and especially on the hard ones.",
  },
  {
    icon: MessageCircleHeart,
    title: "Communicate honestly",
    line: "No games, no guessing. Just the truth, said gently.",
  },
  {
    icon: Clock,
    title: "Make time for you",
    line: "However busy life gets, you will never have to ask for my time.",
  },
  {
    icon: Sprout,
    title: "Improve myself",
    line: "Growing a little every day into someone who deserves you.",
  },
  {
    icon: BookOpen,
    title: "Learn from my mistakes",
    line: "Own them, say sorry sincerely, and truly do better.",
  },
  {
    icon: Camera,
    title: "Make beautiful memories together",
    line: "Silly ones, sweet ones, and so many more still waiting for us.",
  },
];

export interface ImprovementItem {
  title: string;
  line: string;
  /** How full the "work in progress" bar looks, 0–1. */
  progress: number;
}

export const improvements: ImprovementItem[] = [
  {
    title: "Patience",
    line: "Slowing down, breathing first, and giving things the time they need.",
    progress: 0.55,
  },
  {
    title: "Communication",
    line: "Saying what I feel clearly — instead of hoping you'll guess.",
    progress: 0.62,
  },
  {
    title: "Understanding",
    line: "Seeing things from your side before I defend mine.",
    progress: 0.5,
  },
  {
    title: "Responsibility",
    line: "Keeping my word, owning my actions, being someone you can lean on.",
    progress: 0.66,
  },
  {
    title: "Becoming a better listener",
    line: "Listening to understand you — not just to reply.",
    progress: 0.58,
  },
];
