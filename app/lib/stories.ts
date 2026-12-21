import { shots, slugOf, type Shot } from "./shots";

/**
 * One story page per shoot. The copy, dates and places are demo placeholders,
 * and each gallery borrows frames from the rest of the portfolio until the
 * photographer's real sets are dropped in (just list the images per story).
 */
type StoryCopy = {
  date: string;
  location: string;
  intro: string;
  brief: string;
  approach: string;
  quote: string;
  quoteBy: string;
  delivered: string;
};

const COPY: Record<string, StoryCopy> = {
  "golden-hour-vows": {
    date: "June 2026",
    location: "Lakeside garden estate",
    intro: "Two people, one hour of perfect light, and the kind of quiet that only happens once the guests have gone in for dinner.",
    brief: "A relaxed couple who hate posing. They wanted their day to look the way it felt, not like a catalogue.",
    approach: "We slipped away for twenty minutes at golden hour. No direction beyond 'walk, talk, ignore me'. The rest was patience.",
    quote: "We forgot the camera was there. Then we saw the photos and cried all over again.",
    quoteBy: "The couple",
    delivered: "640 images · 3 weeks",
  },
  "quiet-confidence": {
    date: "March 2026",
    location: "Natural-light studio",
    intro: "A portrait session for someone who swore they were 'not photogenic'. Spoiler: they were wrong.",
    brief: "New headshots and personal portraits that felt confident without feeling stiff.",
    approach: "Coffee first, camera second. Soft window light, one lens, and plenty of time to loosen up between frames.",
    quote: "For the first time I actually like how I look in a photo.",
    quoteBy: "Portrait client",
    delivered: "42 retouched images · 1 week",
  },
  "above-the-clouds": {
    date: "October 2025",
    location: "Mountain pass",
    intro: "A travel commission that started before sunrise and ended somewhere above the weather.",
    brief: "Landscape and lifestyle frames for a travel journal, shot across three days on the road.",
    approach: "Wide lenses, early starts, and a lot of waiting for the cloud to break at exactly the right moment.",
    quote: "These look like the place felt. Cold, huge and completely worth it.",
    quoteBy: "Editorial client",
    delivered: "120 images · 10 days",
  },
  "night-of-lights": {
    date: "December 2025",
    location: "Old town square",
    intro: "A winter festival after dark, with lanterns, music and a crowd that never stood still.",
    brief: "Capture the atmosphere of the evening for the organisers' press and social channels.",
    approach: "Fast primes, high ISO, no flash. Letting the lights do the work and finding the faces inside them.",
    quote: "You caught the whole night, even the bits we missed while running it.",
    quoteBy: "Event organiser",
    delivered: "300 images · 48h preview",
  },
  "street-couture": {
    date: "May 2026",
    location: "City centre",
    intro: "Graduation week meets street fashion: bold colour, concrete steps and a lot of attitude.",
    brief: "Graduation portraits with an editorial edge, something a little louder than the usual campus shot.",
    approach: "We used the city as a set: stairwells, shadows and a bright red folder that stole every frame.",
    quote: "Everyone asked who shot my graduation photos. Every single person.",
    quoteBy: "Graduate",
    delivered: "35 images · 5 days",
  },
  "brand-in-focus": {
    date: "February 2026",
    location: "Transit hub",
    intro: "Clean lines and big architecture for a brand that wanted to look as modern as it is.",
    brief: "A library of campaign images with a consistent, architectural look for web and print.",
    approach: "Symmetry, long lenses and early mornings before the crowds. Every frame shot to sit next to the others.",
    quote: "Exactly the visual identity we'd been trying to describe for a year.",
    quoteBy: "Brand manager",
    delivered: "80 images · full usage licence",
  },
  "behind-the-lens": {
    date: "April 2026",
    location: "Street workshop",
    intro: "A portrait of two photographers trading notes, shot by a third. Very meta, very fun.",
    brief: "Behind-the-scenes images for a photography workshop's website and course material.",
    approach: "Documentary style: stay close, stay quiet, and catch the moment someone explains something with their hands.",
    quote: "You made a bunch of camera nerds look cool. That's a real skill.",
    quoteBy: "Workshop host",
    delivered: "60 images · 1 week",
  },
  "caps-in-the-air": {
    date: "July 2026",
    location: "University grounds",
    intro: "The one moment every graduate waits years for, frozen at one eight-hundredth of a second.",
    brief: "Cover the ceremony and the chaos after it, for a whole class of graduates.",
    approach: "Wide and low for the cap toss, long lens for the hugs. Two bodies, no missed moments.",
    quote: "Our whole class shared these. The cap-toss shot is everyone's profile picture now.",
    quoteBy: "Class representative",
    delivered: "450 images · 1 week",
  },
  "old-friends": {
    date: "September 2025",
    location: "Family home",
    intro: "A reunion twenty years in the making. Loud, warm and full of stories everyone had heard before.",
    brief: "An afternoon gathering documented candidly, with a few group photos nobody would complain about.",
    approach: "Mostly invisible, with one five-minute group shot done fast enough that the food didn't go cold.",
    quote: "You got the laughs. Not the posed smiles, the real ones.",
    quoteBy: "Host",
    delivered: "220 images · 2 weeks",
  },
  "long-road-home": {
    date: "November 2025",
    location: "Hill country",
    intro: "A slow drive through the hills, with stops wherever the light looked good.",
    brief: "Personal travel work: no client, no checklist, just the road and a full memory card.",
    approach: "Shoot what makes you stop the car. Edit it like a memory rather than a postcard.",
    quote: "This is the set that reminds me why I picked up a camera in the first place.",
    quoteBy: "Personal project",
    delivered: "90 images · ongoing",
  },
  wanderlust: {
    date: "August 2026",
    location: "Bamboo forest trail",
    intro: "A traveller in the green: part portrait, part landscape, entirely unplanned.",
    brief: "Lifestyle portraits on the road for a travel creator's channel and print series.",
    approach: "Follow, don't lead. Keep the camera up and let the forest frame everything.",
    quote: "It feels like the trip, not just pictures from it.",
    quoteBy: "Travel creator",
    delivered: "75 images · 10 days",
  },
};

export type Story = StoryCopy & {
  slug: string;
  shot: Shot;
  gallery: Shot[];
  index: number;
  next: Shot;
  prev: Shot;
};

export const storySlugs = () => shots.map(slugOf);

export function getStory(slug: string): Story | null {
  const index = shots.findIndex((s) => slugOf(s) === slug);
  if (index === -1) return null;
  const shot = shots[index];
  // Placeholder set: same category first, then the neighbouring frames.
  const others = shots.filter((s) => s !== shot);
  const same = others.filter((s) => s.category === shot.category);
  const rest = others
    .filter((s) => s.category !== shot.category)
    .sort((a, b) => ((shots.indexOf(a) - index + shots.length) % shots.length) - ((shots.indexOf(b) - index + shots.length) % shots.length));
  return {
    ...COPY[slugOf(shot)],
    slug,
    shot,
    index,
    gallery: [...same, ...rest].slice(0, 6),
    next: shots[(index + 1) % shots.length],
    prev: shots[(index - 1 + shots.length) % shots.length],
  };
}
