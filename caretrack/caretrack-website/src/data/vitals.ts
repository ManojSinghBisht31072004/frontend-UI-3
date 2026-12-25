import { TimeRange, VitalPoint } from '../types/care';

export const VITALS_SERIES: Record<TimeRange, VitalPoint[]> = {
  today: [
    { label: '06:00', heartRate: 66, systolic: 120, diastolic: 76, spO2: 98, mobility: 78, fluidL: 0.2, recordedBy: 'Night Team', time: '06:00 AM' },
    { label: '08:00', heartRate: 71, systolic: 126, diastolic: 80, spO2: 98, mobility: 80, fluidL: 0.55, recordedBy: 'Liam Vance', time: '08:00 AM' },
    { label: '10:00', heartRate: 74, systolic: 124, diastolic: 80, spO2: 99, mobility: 85, fluidL: 0.9, recordedBy: 'Elena Rostova', time: '10:00 AM' },
    { label: '12:00', heartRate: 72, systolic: 122, diastolic: 78, spO2: 98, mobility: 84, fluidL: 1.2, recordedBy: 'Dr. Sarah Jenkins', time: '12:00 PM' },
    { label: '14:00', heartRate: 70, systolic: 121, diastolic: 77, spO2: 98, mobility: 85, fluidL: 1.4, recordedBy: 'Liam Vance', time: '02:00 PM' },
  ],
  '7d': [
    { label: 'Oct 10', heartRate: 70, systolic: 126, diastolic: 81, spO2: 97, mobility: 74, fluidL: 1.7, recordedBy: 'Elena Rostova', time: 'Oct 10' },
    { label: 'Oct 11', heartRate: 72, systolic: 124, diastolic: 80, spO2: 98, mobility: 77, fluidL: 1.8, recordedBy: 'Liam Vance', time: 'Oct 11' },
    { label: 'Oct 12', heartRate: 75, systolic: 128, diastolic: 82, spO2: 97, mobility: 79, fluidL: 1.6, recordedBy: 'Elena Rostova', time: 'Oct 12' },
    { label: 'Oct 13', heartRate: 71, systolic: 122, diastolic: 78, spO2: 98, mobility: 81, fluidL: 1.9, recordedBy: 'Dr. Sarah Jenkins', time: 'Oct 13' },
    { label: 'Oct 14', heartRate: 69, systolic: 121, diastolic: 77, spO2: 99, mobility: 83, fluidL: 2.0, recordedBy: 'Elena Rostova', time: 'Oct 14' },
    { label: 'Oct 15', heartRate: 73, systolic: 125, diastolic: 79, spO2: 98, mobility: 84, fluidL: 1.85, recordedBy: 'Liam Vance', time: 'Oct 15' },
    { label: 'Oct 16', heartRate: 72, systolic: 124, diastolic: 80, spO2: 98, mobility: 85, fluidL: 1.4, recordedBy: 'Dr. Sarah Jenkins', time: 'Oct 16' },
  ],
  '30d': [
    { label: 'Wk 1', heartRate: 74, systolic: 130, diastolic: 84, spO2: 97, mobility: 69, fluidL: 1.5, recordedBy: 'Care Team', time: 'Week 1' },
    { label: 'Wk 2', heartRate: 73, systolic: 127, diastolic: 82, spO2: 97, mobility: 74, fluidL: 1.7, recordedBy: 'Care Team', time: 'Week 2' },
    { label: 'Wk 3', heartRate: 71, systolic: 125, diastolic: 80, spO2: 98, mobility: 79, fluidL: 1.85, recordedBy: 'Care Team', time: 'Week 3' },
    { label: 'Wk 4', heartRate: 72, systolic: 123, diastolic: 79, spO2: 98, mobility: 85, fluidL: 1.92, recordedBy: 'Care Team', time: 'Week 4' },
  ],
};

export const ACTIVITY_BREAKDOWN_BY_RANGE: Record<
  TimeRange,
  Array<{ name: string; completed: number; attention: number }>
> = {
  today: [
    { name: 'Meals', completed: 12, attention: 1 },
    { name: 'Exercise', completed: 6, attention: 1 },
    { name: 'Health', completed: 9, attention: 2 },
    { name: 'Medication', completed: 11, attention: 0 },
    { name: 'Daily', completed: 8, attention: 1 },
  ],
  '7d': [
    { name: 'Meals', completed: 82, attention: 3 },
    { name: 'Exercise', completed: 41, attention: 4 },
    { name: 'Health', completed: 64, attention: 6 },
    { name: 'Medication', completed: 78, attention: 1 },
    { name: 'Daily', completed: 56, attention: 4 },
  ],
  '30d': [
    { name: 'Meals', completed: 342, attention: 9 },
    { name: 'Exercise', completed: 172, attention: 12 },
    { name: 'Health', completed: 258, attention: 18 },
    { name: 'Medication', completed: 320, attention: 4 },
    { name: 'Daily', completed: 231, attention: 11 },
  ],
};
