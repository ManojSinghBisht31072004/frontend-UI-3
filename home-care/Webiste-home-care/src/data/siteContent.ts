import {
  ProcessStep,
  TestimonialItem,
  TrustIndicator,
  WhyChoosePillar,
} from '@/types';

export const trustIndicators: TrustIndicator[] = [
  {
    title: 'Locally Focused Care',
    description:
      'Rooted in Tulsa, Oklahoma and dedicated to serving families across our surrounding communities.',
    icon: 'map-pin',
  },
  {
    title: 'Personalized Care Plans',
    description:
      'Every routine is shaped around your loved one’s habits, health goals, and personal dignity.',
    icon: 'heart',
  },
  {
    title: 'Compassionate Care Team',
    description:
      'Warm, attentive caregivers guided by thoughtful communication and respect for the whole family.',
    icon: 'users',
  },
];

export const howItWorksSteps: ProcessStep[] = [
  {
    stepNumber: '01',
    title: 'Start a Conversation.',
    description:
      'Reach out to speak with our Tulsa care team. We listen closely to your loved one’s story, current routines, and what matters most to your family.',
  },
  {
    stepNumber: '02',
    title: 'Create a Personalized Care Plan.',
    description:
      'Together, we conduct a complimentary in-home assessment and design a flexible schedule covering daily support, safety, and companionship.',
  },
  {
    stepNumber: '03',
    title: 'Begin Care with Confidence.',
    description:
      'We carefully introduce a well-matched caregiver and stay closely connected with your family as needs evolve over time.',
  },
];

export const whyChoosePillars: WhyChoosePillar[] = [
  {
    title: 'Individualized Care Plans',
    description:
      'No two seniors share the exact same rhythm. We tailor visits around preferred wake times, meals, hobbies, and health priorities.',
  },
  {
    title: 'Respect for Independence & Dignity',
    description:
      'Our goal is never to take over—we partner beside your loved one so daily life remains familiar, respectful, and self-directed.',
  },
  {
    title: 'Compassionate Caregiver Support',
    description:
      'Warmth and patience matter just as much as practical skill. We match caregivers who bring genuine kindness into the home.',
  },
  {
    title: 'Consistent Communication with Families',
    description:
      'Whether you live in Tulsa or hours away, we keep family decision-makers informed, heard, and supported.',
  },
  {
    title: 'Focus on Comfort & Safety at Home',
    description:
      'From safer walkways to thoughtful RN medication oversight, every detail supports calm, confident living at home.',
  },
];

export const placeholderTestimonials: TestimonialItem[] = [
  {
    id: 'placeholder-1',
    quote:
      'Placeholder testimonial — replace with a verified family quote describing how compassionate daily support helped their loved one feel comfortable and respected at home.',
    attribution: 'Family Member, Tulsa, OK (Sample Layout Placeholder)',
    contextLabel: 'Personal Care & Companionship',
    isPlaceholder: true,
  },
  {
    id: 'placeholder-2',
    quote:
      'Placeholder testimonial — replace with a verified client or adult-child review highlighting clear communication, dependable caregivers, and peace of mind for the whole family.',
    attribution: 'Family Caregiver, Greater Tulsa Area (Sample Layout Placeholder)',
    contextLabel: 'Respite & Transitional Support',
    isPlaceholder: true,
  },
];
