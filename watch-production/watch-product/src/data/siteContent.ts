import type { SiteContentData } from '@/types/content';

export const siteContent: SiteContentData = {
  hero: {
    label: '4TH WATCH PRODUCTIONS',
    headlineLines: ['WE MAKE', 'STORIES', 'MATTER.'],
    supportingCopy:
      'Independent vision. Exceptional storytelling. Thoughtful production.',
    categoryLine: 'FILM · TELEVISION · CREATIVE PRODUCTION',
    primaryCta: 'EXPLORE OUR WORK',
    secondaryCta: 'START A CONVERSATION',
    image: '/images/hero-production-still.png',
    imageAlt:
      'Behind-the-scenes sample still of camera operators tracking a subject across a misty field at dawn',
  },
  intro: {
    label: 'THE CREATIVE HOUSE',
    headline: 'Every story begins with a vision.',
    copy: '4th Watch Productions brings creative vision, talent, and production together to create work that leaves a lasting impression. We believe powerful storytelling comes from thoughtful collaboration and an uncompromising attention to detail.',
    image: '/images/intro-studio-still.jpg',
    imageAlt: 'Behind-the-scenes photograph of a crew member adjusting a lighting flag beside a cinema camera dolly inside a daylight soundstage',
    caption: 'Sample soundstage visual — replace with approved production photography',
  },
  workSection: {
    label: 'A SELECTION OF OUR WORK',
    headline: 'Selected Projects.',
    note: 'Representative sample entries demonstrating layout and WordPress project templates. Replace with approved credits and stills.',
  },
  peopleSection: {
    label: 'THE PEOPLE BEHIND THE STORIES',
    headline: 'Great productions are built together.',
    subcopy:
      'Placeholder roster slots structured for directors, producers, cinematographers, editors, and collaborators.',
  },
  aboutSection: {
    label: 'ABOUT 4TH WATCH PRODUCTIONS',
    headline: 'Creative vision. Collective execution.',
    lead: 'An independent production house shaped around calm discipline, visual authorship, and trusted creative partnerships.',
    paragraphs: [
      'From early treatment through final theatrical or broadcast delivery, every project is built around the story itself rather than a rigid studio template. We assemble crews, directors, and department heads suited specifically to the tone and scale of the piece.',
      'Our collaborative workflow prioritizes preparation, open communication, and craft on set — allowing ambitious ideas to stay grounded, human, and unmistakable on screen.',
    ],
    pillars: [
      {
        number: '01',
        title: 'Development & Treatment',
        copy: 'Refining concept, visual language, pacing, and script alignment before a single frame is locked.',
      },
      {
        number: '02',
        title: 'Pre-Production & Casting',
        copy: 'Curating locations, department heads, talent, and practical production logistics with clarity.',
      },
      {
        number: '03',
        title: 'Principal Photography',
        copy: 'Disciplined on-set leadership focused on lighting, performance, camera movement, and atmosphere.',
      },
      {
        number: '04',
        title: 'Post-Production & Delivery',
        copy: 'Editorial rhythm, sound design, color grading, and final mastering for every screen.',
      },
    ],
    image: '/images/about-production-room.jpg',
    imageAlt: 'Boutique timber-lined screening room illuminated by a coastal film projection',
  },
  collaboratorsSection: {
    heading: 'GOOD STORIES ARE BUILT TOGETHER.',
    note: 'Replaceable partner and production-relationship wordmark slots. No real client partnerships are implied.',
  },
  contactSection: {
    label: 'INQUIRIES & COLLABORATIONS',
    headline: 'Have a story worth telling?',
    supportingCopy:
      "Let's bring the right people, ideas, and creative vision together.",
    ctaLabel: 'START A CONVERSATION',
    locationLabel: 'Studio Location Placeholder · Remote & On-Location',
    responseWindow: 'Typical inquiry response within two business days.',
  },
};
