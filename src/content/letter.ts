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

export const letter = {
  dateLine: "written late at night, thinking of you",
  greeting: "My dearest Rasmalai,",
  paragraphs: [
    "I've written and deleted this letter so many times. Every version sounded either too much or not enough. So this time I'm not trying to make it perfect — I'm just going to tell you what's true.",
    "Somewhere along the way, you stopped being just someone I liked talking to and became the person I want to tell everything to. A good day feels better when I get to share it with you, and a hard day feels lighter the moment I hear from you.",
    "I love the little things about you — the way your eyes light up when you talk about something you love, the way you care so deeply about the people around you, the way you make the most ordinary moments feel worth remembering.",
    "I know I'm not perfect. I've said the wrong things sometimes, gone quiet when I should have spoken, and I'm still learning how to be better. But with you, I genuinely want to grow — not to impress you, but because you make me want to be kinder, more patient and more honest.",
    "I'm not asking for forever all at once. I just want the chance to walk beside you — to listen to you properly, to hold your hand on the days you doubt yourself, to laugh with you until it hurts, and to build something real and gentle together, one day at a time.",
    "Thank you for your patience with me, your kindness, and every moment you've chosen to share with me. I don't take a single one of them for granted.",
    "And just so you know — you're sweeter than any rasmalai could ever be. Trust me, I've done my research.",
  ],
  signOff: "With all my heart,",
  signature: "Banti",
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
