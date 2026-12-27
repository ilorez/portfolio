/** Clubs and adventures, shared by both versions of the site. */
export const clubs = {
  goodminton: {
    name: 'Goodminton',
    what: 'badminton club',
    role: 'president',
    text: 'I am the president of Goodminton, my badminton club. It keeps running next to everything else I do.',
    confirm: 'Is Goodminton a 1337 or a UM6P club? Since when, how many members, and is there a page to link?',
  },
  ai: {
    name: '1337AI',
    what: 'AI club at 1337',
    role: 'logistics lead',
    text: 'I lead logistics for 1337AI, the AI club at 1337.',
    confirm: 'Since when, and which 1337AI events can I name?',
  },
};

export const adventures: {
  id: string;
  title: string;
  text: string;
  facts: Record<string, string>;
  post?: string;
  slug?: string;
  image: { src: string; alt: string };
}[] = [
  {
    id: 'ride',
    title: 'Tangier to Marrakech by bike',
    text: 'I rode from Tangier to Marrakech alone, with everything I needed on the bike. No car, no bus, no shortcut.',
    facts: { km: '1032', days: '10', bikes: '1' },
    post: 'the 1032 km story',
    slug: '1032-km-tangier-to-marrakech',
    image: { src: '/blog/1032-km-tangier-to-marrakech/4.webp', alt: 'My loaded bike and tent in dry grass under an orange sunset' },
  },
  {
    id: 'run',
    title: 'Marrakech half marathon',
    text: 'Half marathon through the streets of Marrakech. The full 42 km might be next.',
    facts: { km: '21.1', time: '1h42', year: '2026' },
    post: 'the race story',
    slug: 'marrakech-semi-marathon-experience',
    image: { src: '/blog/marrakech-semi-marathon-experience/1.webp', alt: 'Zobair at the finish line of the Marrakech half marathon, arms wide open' },
  },
  {
    id: 'hike',
    title: 'Mountain hike',
    text: 'I completed an 80 km mountain hike in 31 hours.',
    facts: { km: '80', hours: '31' },
    image: { src: '/photos/mountains.webp', alt: 'Zobair seen from behind, standing on a rock above a mountain stream' },
  },
];
