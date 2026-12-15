import { CareService } from '@/types';

export const careServices: CareService[] = [
  {
    slug: 'personal-care-and-companionship',
    title: 'Personal Care & Companionship',
    shortTitle: 'Personal Care & Companionship',
    shortDescription:
      'Respectful assistance with daily routines, bathing, dressing, meal preparation, and warm conversation at home.',
    heroSummary:
      'Thoughtful, unhurried daily support that preserves personal dignity, nurtures meaningful connection, and keeps everyday routines comfortable at home in Tulsa.',
    image: '/images/service-personal-care.jpg',
    imageAlt:
      'Caregiver gently adjusting a green cardigan for a smiling older woman at home',
    icon: 'heart-handshake',
    whoItHelps: [
      'Older adults who want to remain independent in their own home with dependable day-to-day assistance',
      'Seniors experiencing loneliness or isolation who benefit from steady, friendly companionship',
      'Adults needing respectful hands-on help with morning and evening personal routines',
    ],
    includedSupport: [
      'Dignified bathing, grooming, dressing, and personal hygiene assistance',
      'Nutritious home-cooked meals tailored to dietary preferences and hydration',
      'Light housekeeping, laundry, linen changes, and tidy living spaces',
      'Engaging conversation, shared hobbies, neighborhood walks, and errands',
      'Appointment accompaniment and transportation coordination across the Tulsa area',
    ],
    familyBenefits: [
      'Consistent caregiver pairings built around personality and daily rhythm',
      'Respect for personal habits, privacy, and independent decision-making',
      'Clear communication with family members after visits so nothing feels uncertain',
    ],
    faq: [
      {
        question: 'Can personal care schedules start with just a few hours a week?',
        answer:
          'Yes. Care schedules are built around your family’s needs, whether you need a few supportive visits each week or daily assistance.',
      },
      {
        question: 'How do you preserve dignity during personal care tasks?',
        answer:
          'Caregivers move at your loved one’s pace, explain each step gently, and encourage independence wherever comfortable.',
      },
    ],
  },
  {
    slug: 'alzheimers-and-dementia-support',
    title: "Alzheimer's & Dementia Support",
    shortTitle: "Alzheimer's & Dementia Support",
    shortDescription:
      'Patient, structured memory care anchored in familiar home surroundings, calm reassurance, and steady routines.',
    heroSummary:
      'Calm, relationship-centered support designed to reduce confusion, honor personal history, and help individuals living with memory loss feel secure at home.',
    image: '/images/service-dementia-support.jpg',
    imageAlt:
      'Compassionate caregiver holding hands warmly with a smiling older adult living with memory loss',
    icon: 'brain',
    whoItHelps: [
      'Individuals living with Alzheimer’s disease or other forms of memory impairment who thrive in familiar spaces',
      'Seniors experiencing afternoon restlessness, disorientation, or changes in sleep routine',
      'Families seeking compassionate, patient communication rather than rushed transitions',
    ],
    includedSupport: [
      'Consistent daily rhythms for meals, rest, and calming activities',
      'Gentle redirection, validation, and unhurried verbal reassurance',
      'Sensory-friendly engagement such as music, family photo albums, and simple crafts',
      'Wandering awareness, doorway safety habits, and calm evening wind-down support',
      'Supportive hygiene and mealtime cueing without confrontation or stress',
    ],
    familyBenefits: [
      'Minimizes disorienting changes by keeping your loved one in familiar surroundings',
      'Helps family caregivers step back from constant vigilance while staying informed',
      'Adapts gracefully as memory care needs evolve over time',
    ],
    faq: [
      {
        question: 'Why is in-home support helpful for someone with memory loss?',
        answer:
          'Remaining among familiar rooms, photographs, and daily sights often reduces anxiety and helps preserve comforting habits.',
      },
      {
        question: 'How do you keep families updated as needs change?',
        answer:
          'Our care leadership checks in regularly with family decision-makers to adjust routines, hours, and communication.',
      },
    ],
  },
  {
    slug: 'hospital-to-home-support',
    title: 'Hospital-to-Home Support',
    shortTitle: 'Hospital-to-Home Support',
    shortDescription:
      'Attentive transitional support following a hospital or rehabilitation stay to promote calm, safe recovery at home.',
    heroSummary:
      'Steady support during the critical days after discharge—helping your loved one settle back into home safely while reducing strain on family caregivers.',
    image: '/images/service-hospital-to-home.jpg',
    imageAlt:
      'Registered nurse with stethoscope warmly reviewing post-discharge medication instructions with an older woman at home',
    icon: 'home-heart',
    whoItHelps: [
      'Older adults returning home to Tulsa after surgery, illness, or inpatient rehabilitation',
      'Individuals following new discharge instructions, mobility precautions, or rest schedules',
      'Out-of-town family members coordinating a safe transition home',
    ],
    includedSupport: [
      'Safe settling-in assistance on discharge day and home comfort setup',
      'Follow-through with non-medical post-discharge routines and rest reminders',
      'Assistance with gentle mobility, transfers, and comfortable positioning',
      'Prepared recovery meals, hydration encouragement, and light household upkeep',
      'Coordination alongside home health agencies, therapists, and RN medication oversight when needed',
    ],
    familyBenefits: [
      'Reduces overwhelm during the first 72 hours back at home',
      'Bridges gaps while family members balance work and caregiving',
      'Flexible short-term recovery schedules that can taper or continue as needed',
    ],
    faq: [
      {
        question: 'Can we arrange Hospital-to-Home Support before discharge day?',
        answer:
          'Yes. Starting a conversation prior to discharge allows us to plan arrival support and align with your loved one’s return home.',
      },
      {
        question: 'Can this service pair with RN Medication Management?',
        answer:
          'Yes. When medication schedules change after a hospital stay, families frequently combine transitional support with RN Medication Management.',
      },
    ],
  },
  {
    slug: 'respite-care',
    title: 'Respite Care',
    shortTitle: 'Respite Care',
    shortDescription:
      'Dependable, compassionate relief so family caregivers can rest, attend appointments, or recharge with confidence.',
    heroSummary:
      'Caring for someone you love is deeply rewarding—and exhausting when carried alone. GraceWell gives family caregivers trusted breathing room.',
    image: '/images/service-respite-care.jpg',
    imageAlt:
      'Family member and GraceWell caregiver sharing a joyful moment beside an older mother at home',
    icon: 'coffee',
    whoItHelps: [
      'Spouses and adult children who serve as primary caregivers and need dependable time to rest',
      'Families traveling, managing work commitments, or tending to their own health appointments',
      'Caregivers looking for regular weekly relief to prevent burnout',
    ],
    includedSupport: [
      'Scheduled daytime, evening, or weekend coverage tailored to your calendar',
      'Continuity with your loved one’s meals, medications reminders, and comfort routines',
      'Warm companionship so your loved one feels genuinely cared for while you step away',
      'Occasional or recurring weekly respite blocks with clear handoff notes',
    ],
    familyBenefits: [
      'Protects the health and emotional stamina of family caregivers',
      'Eliminates worry when stepping out for errands, rest, or family events',
      'Builds a familiar caregiving relationship before higher support levels are ever needed',
    ],
    faq: [
      {
        question: 'Is Respite Care available for recurring weekly breaks?',
        answer:
          'Yes. Many Tulsa families schedule consistent weekly respite hours alongside occasional coverage for travel or appointments.',
      },
      {
        question: 'What happens during the transition when a respite caregiver arrives?',
        answer:
          'We review your loved one’s routines, preferences, and comfort cues ahead of time so handoffs feel seamless.',
      },
    ],
  },
  {
    slug: 'overnight-and-24-hour-care',
    title: 'Overnight & 24-Hour Care',
    shortTitle: 'Overnight & 24-Hour Care',
    shortDescription:
      'Attentive, reassuring overnight presence and continuous around-the-clock care for peace of mind day and night.',
    heroSummary:
      'Daytime safety matters, and nighttime brings its own worries. Our overnight and around-the-clock care ensures someone attentive is always close by.',
    image: '/images/service-overnight-care.jpg',
    imageAlt:
      'Attentive male caregiver standing supportively beside a smiling older gentleman at home',
    icon: 'moon',
    whoItHelps: [
      'Older adults who wake frequently during the night or need safe assistance to the restroom',
      'Individuals experiencing nighttime restlessness, sundowning, or anxiety after dark',
      'Seniors requiring continuous supervision and support throughout every 24-hour cycle',
    ],
    includedSupport: [
      'Awake or attentive overnight monitoring tailored to your loved one’s safety needs',
      'Safe nighttime transfers, restroom assistance, and gentle resettling to sleep',
      'Calm evening wind-down routines and reassuring morning wake-up preparation',
      'Coordinated multi-shift team coverage for seamless 24-hour in-home care',
    ],
    familyBenefits: [
      'Lets family members sleep through the night without listening for every sound',
      'Maintains continuity between evening, overnight, and morning routines',
      'Provides reliable support during recovery, advanced frailty, or memory care',
    ],
    faq: [
      {
        question: 'How does 24-hour care work in practice?',
        answer:
          'Dedicated caregivers rotate in scheduled shifts so an alert, rested professional is always available around the clock.',
      },
      {
        question: 'Can we start with overnight care only?',
        answer:
          'Yes. Many families pair family support during the day with dedicated overnight care for safety and restful nights.',
      },
    ],
  },
  {
    slug: 'rn-medication-management',
    title: 'RN Medication Management',
    shortTitle: 'RN Medication Management',
    shortDescription:
      'Registered Nurse oversight to organize medication schedules, support accurate routines, and coordinate clearly with families.',
    heroSummary:
      'Managing multiple prescriptions after a health change can feel daunting. Registered Nurse oversight brings calm structure, clarity, and safety to daily medication routines.',
    image: '/images/service-rn-medication.jpg',
    imageAlt:
      'Registered nurse in green scrubs organizing a weekly medication planner alongside a smiling senior woman',
    icon: 'stethoscope',
    whoItHelps: [
      'Older adults managing several daily prescriptions, changing dosages, or complex schedules',
      'Individuals recently discharged from hospital care with updated medication instructions',
      'Families seeking Registered Nurse guidance and clear communication around medication routines',
    ],
    includedSupport: [
      'RN review of current medication lists and daily timing schedules',
      'Weekly pillbox organization and clear labeling aligned with prescriber instructions',
      'Ongoing monitoring for routine adherence and coordination with family members',
      'Clear documentation and proactive communication when refill timing or questions arise',
    ],
    familyBenefits: [
      'Reduces stress and guesswork around morning, midday, and evening doses',
      'Adds Registered Nurse clinical oversight directly inside the comfort of home',
      'Supports safer independence for seniors and reassurance for distant relatives',
    ],
    faq: [
      {
        question: 'Who provides RN Medication Management?',
        answer:
          'Medication setup and schedule oversight are led by a Registered Nurse, working closely with your loved one and family.',
      },
      {
        question: 'How is this different from basic medication reminders?',
        answer:
          'Caregivers can offer timely reminders, while RN Medication Management provides nursing-level organization, reconciliation review, and structured oversight.',
      },
    ],
  },
  {
    slug: 'mobility-and-fall-prevention',
    title: 'Mobility & Fall Prevention',
    shortTitle: 'Mobility & Fall Prevention',
    shortDescription:
      'Steady walking support, safe transfer assistance, and practical home hazard awareness to protect confidence at home.',
    heroSummary:
      'Confidence moving through one’s own home changes everything. Our caregivers provide attentive physical support and practical home awareness to help reduce fall risks.',
    image: '/images/service-mobility-fall.jpg',
    imageAlt:
      'Caregiver gently guiding and steadying an older gentleman walking safely with a walker at home',
    icon: 'shield-check',
    whoItHelps: [
      'Older adults experiencing changes in balance, stamina, or steadiness when standing or walking',
      'Seniors using walkers, canes, or transfer assistance inside the home',
      'Families looking to keep favorite hallways, bathrooms, and steps safer without losing warmth',
    ],
    includedSupport: [
      'Steady stand-by assistance during walking, stairs, and chair or bed transfers',
      'Day-to-day home pathway awareness—keeping walkways clear, well-lit, and clutter-free',
      'Safe bathroom and shower support tailored to personal comfort',
      'Encouragement of gentle daily movement routines recommended by your loved one’s provider',
    ],
    familyBenefits: [
      'Helps loved ones move through familiar rooms with greater confidence and less fear',
      'Addresses everyday trip hazards gently and respectfully',
      'Provides watchful support during high-risk transitions like getting up at night',
    ],
    faq: [
      {
        question: 'Do caregivers help evaluate everyday safety risks around the house?',
        answer:
          'During your initial assessment and ongoing visits, our team looks for practical adjustments—like lighting, rug placement, and clear walkways—that support safer movement.',
      },
      {
        question: 'Can Mobility & Fall Prevention be combined with Personal Care?',
        answer:
          'Yes. Most care plans weave safe mobility assistance naturally into morning, bathing, mealtime, and evening routines.',
      },
    ],
  },
];

export function getServiceBySlug(slug: string): CareService | undefined {
  return careServices.find((service) => service.slug === slug);
}
