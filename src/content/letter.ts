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
  greeting: "My dearest Rasmalai,",
  paragraphs: [
    "I have started this letter more times than I can count, because no words ever felt big enough for what I feel. So I'll just be honest with you — the way you deserve.",
    "You came into my life so quietly, and somehow made everything softer. Your laugh has become my favourite sound, and your happiness has become one of the things I care about the most.",
    "Thank you for your patience, your kindness, and for every little moment you have shared with me — even the ordinary ones. They mean more to me than you will ever know.",
    "I'm not perfect. I have made mistakes, and I'm still learning. But I promise you this: I want to keep learning, keep growing, and keep becoming someone who makes you feel safe, seen and truly cherished.",
    "I don't want to rush anything. I just want to walk beside you — to grow together, to laugh more, to understand each other better, and to build something gentle and real, one day at a time.",
    "You are sweeter than any dessert in this world, my Rasmalai — and I mean that with my whole heart.",
  ],
  signOff: "Always yours,",
  signature: "Banti ❤️",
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
