export const APP_CONFIG = {
  name: 'CareTrack',
  tagline: 'Better visibility. More connected care.',
  facilityName: 'Oakridge Senior Residence & Rehab',
  facilityWing: 'East Courtyard Wing',
  currentUser: {
    name: 'Dr. Sarah Jenkins',
    shortName: 'Dr. Sarah',
    role: 'Lead Physician',
    avatar: '/images/avatar-sarah-jenkins.jpg',
    email: 's.jenkins@oakridgecare.org',
  },
  dateLabel: 'Friday, October 16',
  shortDateLabel: 'Oct 16',
  trustItems: [
    'HIPAA Compliant Architecture',
    'SOC 2 Type II Certified',
    'Trusted by 250+ Care Facilities',
  ],
  imageAssets: {
    heroPanoramic: '/images/hero-caretrack-panoramic.jpg',
    heroConsultation: '/images/hero-care-consultation.jpg',
    courtyardWalk: '/images/courtyard-mobility-walk.jpg',
    healthyBreakfast: '/images/healthy-breakfast-care.jpg',
    paintingStudio: '/images/senior-painting-studio.jpg',
    avatarArthur: '/images/avatar-arthur-pendelton.jpg',
    avatarSarah: '/images/avatar-sarah-jenkins.jpg',
  },
} as const;
