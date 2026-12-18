import type { Chapter, Subject, Topic } from '@/types';

export const INITIAL_SUBJECTS: Subject[] = [
  {
    id: 'sub-math',
    name: 'Mathematics',
    code: 'MTH',
    description: 'Algebraic reasoning, calculus, coordinate geometry, and probability.',
    accentColor: '#4F46E5',
    isActive: true,
  },
  {
    id: 'sub-phys',
    name: 'Physics',
    code: 'PHY',
    description: 'Classical mechanics, DC circuits, optics, and wave phenomena.',
    accentColor: '#3B82F6',
    isActive: true,
  },
  {
    id: 'sub-chem',
    name: 'Chemistry',
    code: 'CHM',
    description: 'Atomic structure, thermodynamics, equilibrium, and organic reactions.',
    accentColor: '#0EA5E9',
    isActive: true,
  },
  {
    id: 'sub-bio',
    name: 'Biology',
    code: 'BIO',
    description: 'Cellular energetics, molecular genetics, physiology, and ecology.',
    accentColor: '#16A34A',
    isActive: true,
  },
  {
    id: 'sub-eng',
    name: 'English',
    code: 'ENG',
    description: 'Reading comprehension, rhetorical analysis, syntax, and precision usage.',
    accentColor: '#6366F1',
    isActive: true,
  },
];

export const INITIAL_CHAPTERS: Chapter[] = [
  {
    id: 'ch-math-alg',
    subjectId: 'sub-math',
    name: 'Algebra & Quadratics',
    description: 'Polynomials, quadratic graphs, inequalities, and roots.',
  },
  {
    id: 'ch-math-calc',
    subjectId: 'sub-math',
    name: 'Calculus & Derivatives',
    description: 'Limits, differentiation rules, tangents, and optimization.',
  },
  {
    id: 'ch-math-prob',
    subjectId: 'sub-math',
    name: 'Probability & Statistics',
    description: 'Conditional probability, permutations, and standard deviation.',
  },
  {
    id: 'ch-phys-mech',
    subjectId: 'sub-phys',
    name: 'Mechanics & Motion',
    description: 'Kinematics, Newton’s laws, momentum, and work-energy.',
  },
  {
    id: 'ch-phys-elec',
    subjectId: 'sub-phys',
    name: 'Electricity & Circuits',
    description: 'Ohm’s law, series-parallel resistance, and Kirchhoff’s rules.',
  },
  {
    id: 'ch-phys-opt',
    subjectId: 'sub-phys',
    name: 'Optics & Waves',
    description: 'Refraction, thin lenses, wave speed, and interference.',
  },
  {
    id: 'ch-chem-atom',
    subjectId: 'sub-chem',
    name: 'Atomic Structure & Bonding',
    description: 'Electron configuration, periodicity, and molecular geometry.',
  },
  {
    id: 'ch-chem-eq',
    subjectId: 'sub-chem',
    name: 'Chemical Equilibrium',
    description: 'Le Chatelier’s principle, Kc/Kp constants, and acid-base pH.',
  },
  {
    id: 'ch-bio-cell',
    subjectId: 'sub-bio',
    name: 'Cell Biology & Genetics',
    description: 'Organelles, photosynthesis, mitosis, and Mendelian inheritance.',
  },
  {
    id: 'ch-bio-phys',
    subjectId: 'sub-bio',
    name: 'Human Physiology',
    description: 'Circulatory transport, gas exchange, and homeostatic control.',
  },
  {
    id: 'ch-eng-comp',
    subjectId: 'sub-eng',
    name: 'Reading & Rhetoric',
    description: 'Inference, central argument, tone, and evidence evaluation.',
  },
  {
    id: 'ch-eng-gram',
    subjectId: 'sub-eng',
    name: 'Grammar & Syntax',
    description: 'Clause structure, modifiers, agreement, and punctuation.',
  },
];

export const INITIAL_TOPICS: Topic[] = [
  { id: 'top-quad-eq', chapterId: 'ch-math-alg', name: 'Quadratic Graphs & Vertices' },
  { id: 'top-linear-sys', chapterId: 'ch-math-alg', name: 'Systems & Inequalities' },
  { id: 'top-deriv', chapterId: 'ch-math-calc', name: 'Derivative Rules & Extrema' },
  { id: 'top-prob-cond', chapterId: 'ch-math-prob', name: 'Conditional Probability' },
  { id: 'top-kinematics', chapterId: 'ch-phys-mech', name: 'Projectile & Linear Motion' },
  { id: 'top-dc-net', chapterId: 'ch-phys-elec', name: 'Series-Parallel Resistor Networks' },
  { id: 'top-lenses', chapterId: 'ch-phys-opt', name: 'Convex & Concave Lenses' },
  { id: 'top-orbitals', chapterId: 'ch-chem-atom', name: 'Orbitals & VSEPR Geometry' },
  { id: 'top-le-chat', chapterId: 'ch-chem-eq', name: 'Equilibrium Shifts & pH' },
  { id: 'top-organelles', chapterId: 'ch-bio-cell', name: 'Plant & Animal Organelles' },
  { id: 'top-mendel', chapterId: 'ch-bio-cell', name: 'DNA Replication & Inheritance' },
  { id: 'top-cardio', chapterId: 'ch-bio-phys', name: 'Circulatory & Respiratory Loops' },
  { id: 'top-rhetoric', chapterId: 'ch-eng-comp', name: 'Evidence & Authorial Purpose' },
  { id: 'top-clauses', chapterId: 'ch-eng-gram', name: 'Modifiers & Parallelism' },
];
