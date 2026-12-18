export interface SizeRow {
  itSize: string;
  euFr: string;
  us: string;
  uk: string;
  bustCm: string;
  waistCm: string;
  hipCm: string;
}

export const READY_TO_WEAR_SIZES: SizeRow[] = [
  { itSize: 'IT 38', euFr: '34', us: '2', uk: '6', bustCm: '82 – 85', waistCm: '64 – 67', hipCm: '89 – 92' },
  { itSize: 'IT 40', euFr: '36', us: '4', uk: '8', bustCm: '86 – 89', waistCm: '68 – 71', hipCm: '93 – 96' },
  { itSize: 'IT 42', euFr: '38', us: '6', uk: '10', bustCm: '90 – 93', waistCm: '72 – 75', hipCm: '97 – 100' },
  { itSize: 'IT 44', euFr: '40', us: '8', uk: '12', bustCm: '94 – 98', waistCm: '76 – 80', hipCm: '101 – 105' },
  { itSize: 'IT 46', euFr: '42', us: '10', uk: '14', bustCm: '99 – 103', waistCm: '81 – 85', hipCm: '106 – 110' },
];

export const FOOTWEAR_SIZES = [
  { it: 'IT 37', us: '7', uk: '4', footLengthCm: '23.7' },
  { it: 'IT 38', us: '8', uk: '5', footLengthCm: '24.4' },
  { it: 'IT 39', us: '9', uk: '6', footLengthCm: '25.0' },
  { it: 'IT 40', us: '10', uk: '7', footLengthCm: '25.7' },
  { it: 'IT 41', us: '11', uk: '8', footLengthCm: '26.4' },
  { it: 'IT 42', us: '12', uk: '9', footLengthCm: '27.0' },
  { it: 'IT 43', us: '13', uk: '10', footLengthCm: '27.7' },
];

export const BELT_SIZES = [
  { size: '75 cm', waistRange: '70 – 77 cm', trouserEquivalent: 'IT 38 / 40' },
  { size: '80 cm', waistRange: '75 – 82 cm', trouserEquivalent: 'IT 40 / 42' },
  { size: '85 cm', waistRange: '80 – 87 cm', trouserEquivalent: 'IT 42 / 44' },
  { size: '90 cm', waistRange: '85 – 92 cm', trouserEquivalent: 'IT 44 / 46' },
  { size: '95 cm', waistRange: '90 – 97 cm', trouserEquivalent: 'IT 46 / 48' },
];
