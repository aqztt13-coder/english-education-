import type { PictureIllustrationId } from './lessonsData';
export type { PictureIllustrationId };

export type StickerIllustrationId =
  | 'golden-lion'
  | 'astronaut-fox'
  | 'magic-owl'
  | 'rainbow-bunny'
  | 'super-bear'
  | 'crown-dragon';

export type StickerSoundId =
  | 'lion-roar'
  | 'space-bleep'
  | 'magic-chime'
  | 'rainbow-harp'
  | 'hero-fanfare'
  | 'dragon-spark';

export interface RewardBadge {
  id: string;
  name: string;
  description: string;
  spokenLine: string;
  cost: number;
  stickerId: StickerIllustrationId;
  soundId: StickerSoundId;
  mascot: 'lion' | 'fox' | 'owl' | 'bunny' | 'bear' | 'chick';
  bgClass: string;
  accentClass: string;
}

export const REWARD_BADGES: RewardBadge[] = [
  {
    id: 'golden-lion',
    name: 'Golden Lion',
    description: 'Brave quiz champion',
    spokenLine: 'Golden Lion! Roar with pride, superstar!',
    cost: 30,
    stickerId: 'golden-lion',
    soundId: 'lion-roar',
    mascot: 'lion',
    bgClass: 'bg-warm-yellow-soft',
    accentClass: 'text-on-warm-yellow',
  },
  {
    id: 'astronaut-fox',
    name: 'Astronaut Fox',
    description: 'Star-hopping explorer',
    spokenLine: 'Astronaut Fox! Blast off to the stars!',
    cost: 50,
    stickerId: 'astronaut-fox',
    soundId: 'space-bleep',
    mascot: 'fox',
    bgClass: 'bg-coral-soft',
    accentClass: 'text-light-secondary',
  },
  {
    id: 'magic-owl',
    name: 'Magic Owl',
    description: 'Wise storybook wizard',
    spokenLine: 'Magic Owl! Hoot hoot, reading magic!',
    cost: 80,
    stickerId: 'magic-owl',
    soundId: 'magic-chime',
    mascot: 'owl',
    bgClass: 'bg-sky-soft',
    accentClass: 'text-light-tertiary',
  },
  {
    id: 'rainbow-bunny',
    name: 'Rainbow Bunny',
    description: 'Colorful meadow hopper',
    spokenLine: 'Rainbow Bunny! Hopping over bright colors!',
    cost: 100,
    stickerId: 'rainbow-bunny',
    soundId: 'rainbow-harp',
    mascot: 'bunny',
    bgClass: 'bg-lavender-soft',
    accentClass: 'text-light-tertiary',
  },
  {
    id: 'super-bear',
    name: 'Super Bear',
    description: 'Mighty forest helper',
    spokenLine: 'Super Bear! Ready for learning adventures!',
    cost: 150,
    stickerId: 'super-bear',
    soundId: 'hero-fanfare',
    mascot: 'bear',
    bgClass: 'bg-sage-soft',
    accentClass: 'text-light-primary',
  },
  {
    id: 'crown-dragon',
    name: 'Crown Dragon',
    description: 'Royal master of all 20 lessons',
    spokenLine: 'Crown Dragon! You are the royal champion!',
    cost: 200,
    stickerId: 'crown-dragon',
    soundId: 'dragon-spark',
    mascot: 'chick',
    bgClass: 'bg-warm-yellow-soft',
    accentClass: 'text-on-warm-yellow',
  },
];
