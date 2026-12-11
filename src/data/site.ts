// All page copy lives here so it can change without touching layout code.
// Text is carried over word for word from the live WordPress site (Dec 2026).

export const site = {
  title: 'Tenzing | Align Business Strategy with Software Development',
  description:
    'Transform your business to deliver outcomes instead of outputs. Bridge the divide between business strategy and software development.',
  url: 'https://tenzing.team/',
  ogImage: '/images/og-tenzing.jpg',
  calendlyUrl: 'https://calendly.com/tenzing-team/meet-tenzing',
  email: 'contact@tenzing.com',
  twitter: 'https://twitter.com/TenzingTeam',
  linkedin: "https://www.linkedin.com/showcase/tenzing-by-don't-panic-labs/",
  dplUrl: 'https://dontpaniclabs.com/',
  // Analytics IDs from the live site. Leave empty to turn a tag off.
  // The old Universal Analytics ID (UA-20887848-2) was dropped: Google shut UA down.
  gtmId: 'GTM-MFQ5CT2',
  ga4Id: 'G-BT34N9DSE6',
};

export const hero = {
  heading: 'Evolve Beyond Project Management Tools',
  body: 'Transform your business to deliver outcomes instead of outputs. Bridge the divide between business strategy and software development. Strengthen trust within your organization.',
};

export const intro = {
  heading: 'Impact Your Business',
  subheading: 'in just a few sprints!',
  lead: 'Tenzing is a business alignment platform',
  body: 'that seamlessly integrates with Atlassian Jira and Microsoft Azure DevOps to get you going without creating disruption.',
  image: { src: '/images/laptop_500.jpg', alt: 'A laptop computer running Tenzing software', width: 500, height: 353 },
  badges: [
    {
      icon: '/images/alignment_icon_200.png',
      alt: 'Business Alignment badge',
      title: 'Create Business Alignment',
      text: 'Create strategies that align the business and development aspects of your organization.',
    },
    {
      icon: '/images/quantify_icon_100.png',
      alt: 'Quantify Impact badge',
      title: 'Quantify Change as Projects Evolve',
      text: 'Understand downstream impacts of change and decisions as your project evolves.',
    },
    {
      icon: '/images/objective_icon_100.png',
      alt: 'Objective Decision Making badge',
      title: 'Objective Decision Making',
      text: 'Real-time tools enable you to make better decisions before things get out of hand.',
    },
    {
      icon: '/images/trust_icon_100.png',
      alt: 'Establish Organizational Trust badge',
      title: 'Strengthen Organizational Trust',
      text: 'Improve trust and communication through shared understanding and collaboration.',
    },
  ],
};

export const ctaBands = [
  {
    heading: 'Keeping your organization on the same path is challenging.',
    text: 'Request a meeting to experience how Tenzing keeps your organization together on your software development journey.',
  },
  {
    heading: 'Tenzing plots a course and guides your organization to success.',
    text: 'Request a meeting to learn how Tenzing supports teams on their software development journeys.',
  },
  {
    heading: 'Tenzing takes the guesswork out of planning and provides transparency into what is happening.',
    text: 'Request a meeting to explore how Tenzing unifies your organization for success and growth.',
  },
];

export type Feature = {
  heading: string;
  paragraphs: string[];
  image: { src: string; alt: string; width: number; height: number };
  imageSide: 'left' | 'right';
};

// The 2022 screenshots are 3166x1639, except the roadmap at 1280x662 (same shape).
const shot = (file: string, alt: string) => ({ src: `/images/${file}`, alt, width: 3166, height: 1639 });

export const features: Feature[] = [
  {
    heading: 'Align Development with Business Strategy',
    paragraphs: [
      'Business strategy often lives within e-mails, spreadsheets, presentations, and the minds of your team. This hidden information leads to organizations getting lost along the way.',
      'Tenzing is your central source of truth, keeping communication clear for everyone involved — from leadership to product owners, project managers to developers.',
    ],
    image: shot('strategic_roadmap_2022.png', 'Tenzing Strategic Roadmap'),
    imageSide: 'left',
  },
  {
    heading: 'Quantify Change as Projects Evolve',
    paragraphs: [
      'You have put substantial critical thought into your plan. As your project evolves, understanding all the changes is essential.',
      'Tenzing quantifies the impact of changes in a transparent way, enabling you to maintain alignment and mitigate potential surprises.',
    ],
    image: shot('impact_of_change_board_2022.png', 'Tenzing Impact of Change'),
    imageSide: 'right',
  },
  {
    heading: 'Objective Decision Making',
    paragraphs: [
      'Organizational decisions affect your projects daily. Tenzing takes the guesswork out of what happens next and enables you to adjust accordingly. Ensure that everyone is working from the same information and that the impact of decisions is understood.',
    ],
    image: shot('planning_board_2022.png', 'Tenzing Planning Board'),
    imageSide: 'left',
  },
  {
    heading: 'Strengthen Organizational Trust',
    paragraphs: [
      'Tenzing unifies your organization through transparency, alignment, and objectivity for improved decision making. Achieve goals you never thought possible.',
    ],
    image: shot('what_if_2022.png', 'Tenzing What If'),
    imageSide: 'right',
  },
];

export const comparison = {
  heading: 'How Tenzing Stacks Up',
  paragraphs: [
    'Modern project management tools are great at making sure processes are followed and work gets done.',
    'Unfortunately, these tools do not have enough functionality to make sure the right work is accomplished. That is where Tenzing comes in.',
    'See how Tenzing enables your development team to achieve real business agility by building trust and creating alignment.',
  ],
  image: { src: '/images/tenzing-comparison-matrix-2021.png', alt: 'Tenzing Comparison', width: 1200, height: 1069 },
};

const perks = ['60-Day Free Trial', 'White-glove onboarding available'];

export const pricing = {
  plans: [
    { name: 'Entry', price: '125', team: 'For teams of up to 10' },
    { name: 'Growing', price: '250', team: 'For teams of up to 25' },
    { name: 'Business', price: '500', team: 'For teams of up to 100' },
    { name: 'Enterprise', price: null, team: 'For teams over 100' },
  ].map((p) => ({ ...p, features: [p.team, ...perks] })),
  ctaHeading: 'Schedule a demo today and see how Tenzing will lead you to goals you never thought possible.',
};

export const about = {
  logo: {
    src: '/images/dontpaniclabslogo.png',
    alt: 'The logo for Don’t Panic Labs, the software design and development company that created Tenzing.',
  },
  paragraphs: [
    'Don’t Panic Labs is a leading software design and engineering firm based in Lincoln, Nebraska. By serving companies of all sizes – from startups to Fortune 500 corporations – the team at Don’t Panic Labs has gained unique insights into software product development – and how best to manage to its inherent challenges and risks.',
    'Tenzing was born from our experiences and the belief that a new type of solution was needed to align teams toward making better decisions and improving outcomes.',
  ],
};

export const demo = {
  paragraphs: [
    'The best way to experience Tenzing is to see it in action while chatting with its creators!',
    'Your personalized meeting will cover an in-depth demo of Tenzing and how to get started with a 60-day free trial.',
  ],
};

export const photoBands = {
  hero: '/images/Tenzing-Hero-Image-1sm-100120-4t.jpg',
  compass: '/images/Tenzing-Hero-Image-2sm-100820-1t.jpg',
  summit: '/images/Tenzing-Hero-Image-3sm-101320-1t.jpg',
};
