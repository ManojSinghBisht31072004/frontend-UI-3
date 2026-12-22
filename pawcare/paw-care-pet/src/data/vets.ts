import type { Veterinarian } from '@/types';

export const INITIAL_VETS: Veterinarian[] = [
  {
    id: 'vet-sarah-jenkins',
    name: 'Dr. Sarah Jenkins',
    role: 'Lead Veterinarian',
    specialty: 'General Practice & Preventive Care',
    shortBio:
      'Dedicated to calm, attentive consultations that help dogs, cats, and their families feel at ease.',
    fullBio:
      'Dr. Sarah Jenkins leads Pawcare with a gentle, unhurried style of practice built around clear communication and long-term relationships. She focuses on routine wellness examinations, preventive planning, and helping newly adopted pets settle into healthy daily routines. (Sample fictional profile — replace with real team biography.)',
    qualifications: [
      'Degree qualification placeholder — e.g., Doctor of Veterinary Medicine',
      'Area of focus placeholder — Companion Animal Preventive Care',
      'Continuing education placeholder — Low-Stress Handling',
    ],
    languages: ['English'],
    availability: 'Mon, Tue, Thu · 9:00 AM – 5:00 PM',
    servicesOffered: ['Veterinary Consultation', 'Preventive Healthcare', 'Vaccination Services'],
    image: '/images/vet-sarah-jenkins.jpg',
    featured: true,
  },
  {
    id: 'vet-marcus-vance',
    name: 'Dr. Marcus Vance',
    role: 'Senior Veterinarian',
    specialty: 'Dental Care & Oral Wellness',
    shortBio:
      'Focused on gentle oral consultations and practical everyday guidance that keeps pets comfortable.',
    fullBio:
      'Dr. Marcus Vance brings a thoughtful, patient approach to veterinary consultations with a special focus on oral hygiene and everyday comfort. He takes time to walk pet owners through clear care plans without overwhelming technical language. (Sample fictional profile — replace with real team biography.)',
    qualifications: [
      'Degree qualification placeholder — e.g., Doctor of Veterinary Medicine',
      'Area of focus placeholder — Companion Dental Consultations',
      'Professional interest placeholder — Senior Pet Comfort',
    ],
    languages: ['English', 'Spanish'],
    availability: 'Tue, Wed, Fri · 9:00 AM – 5:30 PM',
    servicesOffered: ['Dental Care', 'Veterinary Consultation', 'Preventive Healthcare'],
    image: '/images/vet-marcus-vance.jpg',
    featured: true,
  },
  {
    id: 'vet-elena-rostova',
    name: 'Dr. Elena Rostova',
    role: 'Veterinarian',
    specialty: 'Feline Health & Wellness',
    shortBio:
      'Known for quiet, reassuring feline examinations and personalized wellness guidance across life stages.',
    fullBio:
      'Dr. Elena Rostova specializes in creating peaceful, low-stress visits tailored especially for cats and shy companions. She partners closely with pet owners on nutrition, preventive care, and comfortable aging. (Sample fictional profile — replace with real team biography.)',
    qualifications: [
      'Degree qualification placeholder — e.g., Doctor of Veterinary Medicine',
      'Area of focus placeholder — Feline-Friendly Practice',
      'Professional interest placeholder — Nutrition & Wellness Guidance',
    ],
    languages: ['English', 'French'],
    availability: 'Wed, Thu, Sat · 10:00 AM – 4:30 PM',
    servicesOffered: ['Pet Wellness', 'Preventive Healthcare', 'Vaccination Services'],
    image: '/images/vet-elena-rostova.jpg',
    featured: true,
  },
  {
    id: 'vet-kenji-tanaka',
    name: 'Dr. Kenji Tanaka',
    role: 'Associate Veterinarian',
    specialty: 'Coat Care & General Wellness',
    shortBio:
      'Collaborates closely with our grooming and wellness team to keep skin and coats healthy year-round.',
    fullBio:
      'Dr. Kenji Tanaka works side-by-side with our grooming suite to support everyday coat comfort, seasonal sensitivities, and general pet wellness consultations. (Sample fictional profile — replace with real team biography.)',
    qualifications: [
      'Degree qualification placeholder — e.g., Doctor of Veterinary Medicine',
      'Area of focus placeholder — Skin & Coat Wellness',
    ],
    languages: ['English', 'Japanese'],
    availability: 'Mon, Fri, Sat · 9:30 AM – 4:30 PM',
    servicesOffered: ['Pet Grooming', 'Pet Wellness', 'Veterinary Consultation'],
    image: '/images/vet-kenji-tanaka.jpg',
    featured: false,
  },
];
