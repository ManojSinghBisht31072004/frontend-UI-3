import type { FaqItem, SiteContent, TestimonialItem } from '@/types';

export const INITIAL_SITE_CONTENT: SiteContent = {
  heroEyebrow: 'Compassionate care for every paw',
  heroHeadline: 'Because Every Pet Deserves a Healthy, Happy Life.',
  heroSubheadline:
    'Complete veterinary care, grooming, and wellness services to keep your furry family members happy and healthy.',
  heroImage: '/images/hero-vet-dog.png',
  introEyebrow: 'About Pawcare',
  introHeadline: 'More Than Care. A Relationship Built on Trust.',
  introBody:
    'Pawcare provides calm, compassionate veterinary care, grooming, and everyday wellness guidance under one welcoming roof. We designed our clinic around quiet comfort, unhurried conversations, and genuine respect for every animal who walks through our doors.',
  introImage: '/images/intro-dog-cat.png',
  servicesHeadline: 'Everything Your Pet Needs, Under One Roof.',
  servicesSubheadline:
    'Thoughtful consultations, gentle grooming, and preventive guidance tailored to each companion.',
  whyHeadline: 'Care That Puts Your Pet First.',
  teamHeadline: 'Meet the People Who Care for Your Pets.',
  bookingHeadline: "Let's Find the Right Care for Your Pet.",
  bookingSubheadline:
    'Tell us a little about your pet and the service you need. Our team will get back to you to confirm your appointment.',
  confirmationNote:
    'This form submits an appointment request only — it is not an automatically confirmed booking. In this frontend demo, your request is saved locally in your browser so you can review it right away inside the Admin Demo dashboard.',
  contact: {
    addressLine1: '128 Willowbrook Lane, Suite 100',
    addressLine2: 'Meadow Park, OR 97205 (Placeholder)',
    phone: '(555) 123-4567',
    email: 'hello@pawcare.example',
    hoursWeekday: 'Mon – Fri: 8:30 AM – 6:00 PM',
    hoursSaturday: 'Saturday: 9:00 AM – 4:00 PM',
    hoursSunday: 'Sunday: Closed',
    mapImage: '/images/clinic-map.svg',
  },
};

export const INITIAL_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-1',
    quote:
      'From the moment we walked in, the waiting lounge felt calm and welcoming. The team took real time to listen to our questions and kept Barnaby relaxed the entire visit.',
    ownerName: 'Hannah M.',
    petLabel: 'Dog Owner · Sample Placeholder',
    avatar: '/images/intro-dog-cat.png',
    avatarPosition: '36% 48%',
    isPlaceholderNote: true,
  },
  {
    id: 'test-2',
    quote:
      'Grooming days used to make Waffle nervous, but here the staff moves slowly and gently. He always comes home clean, soft, and happy to say hello.',
    ownerName: 'Claire B.',
    petLabel: 'Dog Owner · Sample Placeholder',
    avatar: '/images/pet-grooming.png',
    avatarPosition: '58% 48%',
    isPlaceholderNote: true,
  },
  {
    id: 'test-3',
    quote:
      'Everything feels thoughtfully organized, from requesting a visit online to the unhurried checkup for our tabby cat. Replace this sample quote with approved client feedback.',
    ownerName: 'David C.',
    petLabel: 'Cat Owner · Sample Placeholder',
    avatar: '/images/vet-cat-checkup.png',
    avatarPosition: '62% 62%',
    isPlaceholderNote: true,
  },
];

export const INITIAL_FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'How do I request an appointment?',
    answer:
      'Simply use the “Book an Appointment” button anywhere on the site, fill in your contact details, your pet’s basic information, and your preferred date and time, then submit your request. Our team reviews every request and follows up directly to confirm availability.',
  },
  {
    id: 'faq-2',
    question: 'What information should I provide about my pet?',
    answer:
      'Please share your pet’s name, type (dog, cat, or other), breed if known, approximate age, and the service you are looking for. Feel free to add any helpful notes in the form—such as whether your pet prefers a quieter room or has a specific question you would like to discuss.',
  },
  {
    id: 'faq-3',
    question: 'Do you offer grooming services?',
    answer:
      'Yes. Pawcare offers calm, appointment-based grooming sessions including gentle bathing, brushing, coat care, tidy trims, nail care, and ear cleaning. You can select “Pet Grooming” directly inside the appointment request form.',
  },
  {
    id: 'faq-4',
    question: 'Can I request a specific veterinarian?',
    answer:
      'Yes. You can browse our team under “Our Vets,” open any veterinarian’s profile, and click to request an appointment with them. You can also mention a preferred veterinarian in the booking form notes.',
  },
  {
    id: 'faq-5',
    question: 'How will I receive appointment confirmation?',
    answer:
      'Submitting the online form sends an appointment request—not an automatic booking. In a live clinic deployment, our reception team contacts you by email or phone to confirm the final time. In this interactive frontend demo, requests appear immediately in the Admin Demo dashboard stored in your browser.',
  },
];
