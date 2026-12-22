import type { ServiceItem } from '@/types';

export const INITIAL_SERVICES: ServiceItem[] = [
  {
    id: 'srv-consultation',
    slug: 'veterinary-consultation',
    title: 'Veterinary Consultation',
    category: 'Medical Care',
    shortDescription: 'Routine examinations and general veterinary consultations.',
    fullDescription:
      'Every consultation begins with unhurried time to get to know your pet. Our veterinarians perform thorough nose-to-tail physical examinations, listen closely to your observations, and talk through practical next steps in plain language so you always leave feeling supported.',
    duration: '30 – 45 mins',
    image: '/images/hero-vet-dog.png',
    imagePosition: '58% 24%',
    highlights: [
      'Complete physical examination of heart, lungs, eyes, ears, and coat',
      'Open discussion of appetite, behavior, mobility, and daily routine',
      'Individualized follow-up guidance tailored to age and lifestyle',
    ],
    preparationTips: [
      'Bring any previous clinic notes or current medication names if available.',
      'List any subtle changes you have noticed over the past few weeks.',
      'Arrive a few minutes early so your pet can settle comfortably.',
    ],
    active: true,
  },
  {
    id: 'srv-preventive',
    slug: 'preventive-healthcare',
    title: 'Preventive Healthcare',
    category: 'Preventive',
    shortDescription: 'Wellness examinations and preventive care services.',
    fullDescription:
      'Regular checkups help establish a clear baseline for your companion across every life stage—from energetic puppies and kittens to relaxed senior pets. We focus on steady, proactive guidance that supports long-term comfort and everyday wellbeing.',
    duration: '30 – 40 mins',
    image: '/images/vet-cat-checkup.png',
    imagePosition: '52% 28%',
    highlights: [
      'Seasonal wellness checks and parasite prevention planning',
      'Weight monitoring and balanced nutrition conversations',
      'Senior comfort assessments for joint health and daily ease',
    ],
    preparationTips: [
      'Share details about your pet’s current food, treats, and supplements.',
      'Let our team know if your pet prefers quieter waiting arrangements.',
    ],
    active: true,
  },
  {
    id: 'srv-grooming',
    slug: 'pet-grooming',
    title: 'Pet Grooming',
    category: 'Grooming & Wellness',
    shortDescription: 'Professional grooming, bathing and coat care.',
    fullDescription:
      'Our calm, sunlit grooming suite treats every coat with gentle hands and unhurried pacing. Using mild, pet-safe cleansers and quiet drying techniques, we help dogs and cats leave feeling clean, comfortable, and refreshed.',
    duration: '60 – 90 mins',
    image: '/images/pet-grooming.png',
    imagePosition: '50% 28%',
    highlights: [
      'Gentle bathing, coat brushing, conditioning, and tidy trims',
      'Nail trimming and routine ear cleaning included by request',
      'Low-stress, one-on-one handling in a calm grooming space',
    ],
    preparationTips: [
      'Let us know about any skin sensitivities or favorite brush routines.',
      'Share your preferred coat length before the session begins.',
    ],
    active: true,
  },
  {
    id: 'srv-vaccination',
    slug: 'vaccination-services',
    title: 'Vaccination Services',
    category: 'Preventive',
    shortDescription: 'Appointment-based vaccination services.',
    fullDescription:
      'Schedule calm, appointment-based vaccination visits coordinated alongside a brief wellness check. Our veterinary team walks you through appropriate schedules based on your pet’s age, indoor or outdoor lifestyle, and travel plans.',
    duration: '20 – 30 mins',
    image: '/images/service-vaccination.jpg',
    imagePosition: '50% 28%',
    highlights: [
      'Brief pre-visit health check before any scheduled vaccination',
      'Lifestyle-based scheduling for puppies, kittens, and adult pets',
      'Clear aftercare reminders and upcoming appointment planning',
    ],
    preparationTips: [
      'Bring your pet’s previous vaccination record if visiting for the first time.',
      'Plan a calm rest evening after the visit.',
    ],
    active: true,
  },
  {
    id: 'srv-dental',
    slug: 'dental-care',
    title: 'Dental Care',
    category: 'Medical Care',
    shortDescription: 'Pet oral hygiene and dental consultation services.',
    fullDescription:
      'Oral comfort plays a major role in how pets eat, play, and feel each day. During a dental consultation, our team gently checks gums and teeth, reviews simple at-home care routines, and discusses any further professional care options.',
    duration: '30 – 45 mins',
    image: '/images/service-dental.jpg',
    imagePosition: '50% 26%',
    highlights: [
      'Visual oral and gum examination during a relaxed clinic visit',
      'Practical brushing and daily oral hygiene recommendations',
      'Clear care plans tailored to your pet’s comfort level',
    ],
    preparationTips: [
      'Mention if your pet has shown reluctance to chew or changes in breath.',
      'Bring any dental chews or toothpaste products you currently use.',
    ],
    active: true,
  },
  {
    id: 'srv-wellness',
    slug: 'pet-wellness',
    title: 'Pet Wellness',
    category: 'Grooming & Wellness',
    shortDescription: 'General wellness guidance and care services.',
    fullDescription:
      'Thoughtful guidance for everyday life with your pet—covering nutrition habits, enrichment ideas, coat care, and smooth transitions as puppies and kittens grow into adulthood and their golden years.',
    duration: '30 mins',
    image: '/images/intro-dog-cat.png',
    imagePosition: '50% 42%',
    highlights: [
      'Everyday nutrition, hydration, and activity planning',
      'Calm socialization tips for newly adopted pets',
      'Ongoing wellness check-in guidance between routine visits',
    ],
    preparationTips: [
      'Jot down any day-to-day questions about sleep, exercise, or feeding.',
      'Feel free to bring a favorite treat to keep the visit relaxed.',
    ],
    active: true,
  },
];
