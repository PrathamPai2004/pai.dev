export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  field?: string;
  duration: string;
  scoreLabel: string;
  scoreValue: string;
}

export const educationData: EducationItem[] = [
  {
    id: 'be-cse',
    degree: 'Bachelor of Engineering',
    institution: 'Shri Dharmasthala Manjunatheshwara College of Engineering and Technology, Dharwad',
    field: 'Computer Science Engineering',
    duration: '2022–2026',
    scoreLabel: 'CGPA',
    scoreValue: '7.41',
  },
  {
    id: 'puc',
    degree: 'PUC (Pre-University Course)',
    institution: 'Samarth Academy, Hubli',
    duration: '2020–2022',
    scoreLabel: 'Percentage',
    scoreValue: '91.03%',
  },
  {
    id: 'class-x',
    degree: 'Class X',
    institution: 'Colaba Vithob Shanbhag Kalbagkar High School, Kumta',
    duration: '2020',
    scoreLabel: 'Percentage',
    scoreValue: '96.32%',
  },
];
