import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

export type Teacher = {
  id: string;
  name: string;
  avatar: ImagePlaceholder;
  voiceId: string;
};

export type Course = {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  cefr: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
  teacherId: string;
  image: ImagePlaceholder;
  language: 'French' | 'English';
};

export type Question = {
  questionId: string;
  courseId: string;
  text: string;
  options: string[];
  correctAnswer: string;
  difficulty: number;
};

export const teachers: Teacher[] = [
  {
    id: 'teacher-1',
    name: 'Amélie Dubois',
    avatar: PlaceHolderImages.find((p) => p.id === 'teacher-1')!,
    voiceId: 'fr-FR-Standard-A',
  },
  {
    id: 'teacher-2',
    name: 'John Smith',
    avatar: PlaceHolderImages.find((p) => p.id === 'teacher-2')!,
    voiceId: 'en-US-Standard-C',
  },
  {
    id: 'teacher-3',
    name: 'Sofia Rossi',
    avatar: PlaceHolderImages.find((p) => p.id === 'teacher-3')!,
    voiceId: 'fr-CA-Standard-A',
  },
];

export const courses: Course[] = [
  {
    id: '1',
    title: 'Beginner French Fundamentals',
    description: 'Master the basics of French, from greetings to essential vocabulary.',
    longDescription: 'This course is designed for absolute beginners. You will learn fundamental grammar, common phrases for everyday situations, and build a strong vocabulary base. By the end, you will be able to introduce yourself, ask for directions, and order food with confidence.',
    cefr: 'A1',
    teacherId: 'teacher-1',
    image: PlaceHolderImages.find((p) => p.id === 'course-beginner-french')!,
    language: 'French',
  },
  {
    id: '2',
    title: 'English for Business Professionals',
    description: 'Enhance your professional communication skills in English.',
    longDescription: 'Tailored for the corporate world, this course covers email etiquette, presentation skills, negotiation language, and participating in meetings. Real-world case studies and role-playing exercises will prepare you for success in an international business environment.',
    cefr: 'B2',
    teacherId: 'teacher-2',
    image: PlaceHolderImages.find((p) => p.id === 'course-business-english')!,
    language: 'English',
  },
  {
    id: '3',
    title: 'French for Travelers',
    description: 'Learn key phrases and cultural tips for your next trip to a French-speaking country.',
    longDescription: 'Navigate airports, hotels, restaurants, and markets with ease. This practical course focuses on conversational skills for travel, including booking accommodation, asking for prices, and understanding public transport announcements. Cultural notes provide context to enrich your travel experience.',
    cefr: 'A2',
    teacherId: 'teacher-3',
    image: PlaceHolderImages.find((p) => p.id === 'course-travel-french')!,
    language: 'French',
  },
  {
    id: '4',
    title: 'Advanced English: Fluency & Nuance',
    description: 'Refine your English to speak with greater precision and sophistication.',
    longDescription: 'Dive deep into idiomatic expressions, advanced grammatical structures, and subtle nuances of the English language. Through literature, film, and debate, you will learn to express complex ideas and understand sophisticated arguments, bringing you closer to native-level fluency.',
    cefr: 'C1',
    teacherId: 'teacher-2',
    image: PlaceHolderImages.find((p) => p.id === 'course-advanced-english')!,
    language: 'English',
  },
];

export const questions: Question[] = [
  // French A1 Questions (Course 1)
  {
    questionId: 'fr-a1-q1',
    courseId: '1',
    text: 'How do you say "Hello" in French?',
    options: ['Bonjour', 'Au revoir', 'Merci', 'Oui'],
    correctAnswer: 'Bonjour',
    difficulty: 1,
  },
  {
    questionId: 'fr-a1-q2',
    courseId: '1',
    text: 'What is "a boy"?',
    options: ['Une fille', 'Un garçon', 'Une femme', 'Un homme'],
    correctAnswer: 'Un garçon',
    difficulty: 2,
  },
  {
    questionId: 'fr-a1-q3',
    courseId: '1',
    text: 'Complete the sentence: Je ___ français.',
    options: ['parle', 'parles', 'parler', 'parlez'],
    correctAnswer: 'parle',
    difficulty: 3,
  },
  {
    questionId: 'fr-a1-q4',
    courseId: '1',
    text: 'What is "thank you"?',
    options: ['S\'il vous plaît', 'Excusez-moi', 'Merci', 'De rien'],
    correctAnswer: 'Merci',
    difficulty: 1,
  },
  {
    questionId: 'fr-a1-q5',
    courseId: '1',
    text: 'Which of these is a number?',
    options: ['Rouge', 'Chat', 'Trois', 'Manger'],
    correctAnswer: 'Trois',
    difficulty: 2,
  },
  // English B2 Questions (Course 2)
  {
    questionId: 'en-b2-q1',
    courseId: '2',
    text: 'Which phrase is best for starting a formal email?',
    options: ['Hey there,', 'Hi,', 'To whom it may concern,', 'What\'s up,'],
    correctAnswer: 'To whom it may concern,',
    difficulty: 5,
  },
  {
    questionId: 'en-b2-q2',
    courseId: '2',
    text: 'The term "bottom line" in business refers to:',
    options: ['The final decision', 'The net profit or loss', 'The most important point', 'The end of a negotiation'],
    correctAnswer: 'The net profit or loss',
    difficulty: 7,
  },
  // French A2 Questions (Course 3)
  {
    questionId: 'fr-a2-q1',
    courseId: '3',
    text: 'How would you ask for the bill in a restaurant?',
    options: ['Le menu, s\'il vous plaît.', 'Où sont les toilettes?', 'L\'addition, s\'il vous plaît.', 'Je voudrais un café.'],
    correctAnswer: 'L\'addition, s\'il vous plaît.',
    difficulty: 4,
  },
  // English C1 Questions (Course 4)
  {
    questionId: 'en-c1-q1',
    courseId: '4',
    text: 'The idiom "to be on the same page" means:',
    options: ['To read the same book', 'To have a similar perspective or understanding', 'To be in the same location', 'To finish work at the same time'],
    correctAnswer: 'To have a similar perspective or understanding',
    difficulty: 6,
  },
];
