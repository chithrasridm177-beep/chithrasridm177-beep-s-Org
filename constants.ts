
import { Course, UserRole, User, MockTest } from './types';

export const INITIAL_COURSES: Course[] = [
  {
    id: 'html-css-01',
    title: 'HTML & CSS Mastery',
    description: 'Learn the building blocks of the web from scratch. Master flexbox, grid, and responsive design.',
    thumbnail: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?q=80&w=800&auto=format&fit=crop',
    duration: '12 Hours',
    level: 'Beginner',
    author: 'Admin Host',
    videos: [
      { id: 'v1', title: 'Introduction to HTML5', youtubeId: 'qz0aGYrrlhU', duration: '58:00' },
      { id: 'v2', title: 'CSS Crash Course', youtubeId: '1PnVor36_40', duration: '50:00' }
    ],
    notes: [
      { id: 'n1', title: 'HTML Semantics', pdfUrl: '#', summary: 'Cheat sheet for modern HTML tags.' }
    ],
    assignments: [
      { id: 'a1', title: 'Personal Portfolio', description: 'Build a 3-page portfolio website.', dueDate: '2023-12-31', status: 'Pending' }
    ]
  },
  {
    id: 'js-fundamentals',
    title: 'JavaScript Essentials',
    description: 'Go from zero to hero in JavaScript. Learn ES6+, Async/Await, and DOM manipulation.',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop',
    duration: '15 Hours',
    level: 'Beginner',
    author: 'Admin Host',
    videos: [
      { id: 'v3', title: 'JS Fundamentals', youtubeId: 'PkZNo7MFNFg', duration: '1:00:00' },
      { id: 'v4', title: 'DOM Manipulation', youtubeId: '5fb2aKuCWig', duration: '45:00' }
    ],
    notes: [
      { id: 'n2', title: 'ES6+ Syntax', pdfUrl: '#', summary: 'Core concepts of modern JavaScript.' }
    ],
    assignments: [
      { id: 'a2', title: 'To-Do App', description: 'Create a dynamic list with JS.', dueDate: '2024-01-15', status: 'Pending' }
    ]
  },
  {
    id: 'react-beginner',
    title: 'React JS Beginner',
    description: 'Understand components, hooks, and state management in React.',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=800&auto=format&fit=crop',
    duration: '20 Hours',
    level: 'Intermediate',
    author: 'Admin Host',
    videos: [
      { id: 'v5', title: 'React Basics', youtubeId: 'bMknfKXIFA8', duration: '1:20:00' }
    ],
    notes: [],
    assignments: []
  },
  {
    id: 'node-express',
    title: 'Node.js & Express',
    description: 'Build scalable backend applications and REST APIs.',
    thumbnail: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=800&auto=format&fit=crop',
    duration: '18 Hours',
    level: 'Intermediate',
    author: 'Admin Host',
    videos: [
      { id: 'v6', title: 'Express Tutorial', youtubeId: 'SccSCuHhOw0', duration: '55:00' }
    ],
    notes: [],
    assignments: []
  }
];

export const MOCK_TESTS: Record<string, MockTest> = {
  'html-css-01': {
    id: 't1',
    courseId: 'html-css-01',
    questions: [
      { id: 'q1', text: 'What does HTML stand for?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Hyper Tool Multi Language', 'None'], correctAnswer: 0 },
      { id: 'q2', text: 'Which CSS property is used to change text color?', options: ['font-color', 'text-color', 'color', 'background-color'], correctAnswer: 2 },
      { id: 'q3', text: 'What is the correct tag for a line break?', options: ['<break>', '<lb>', '<br>', '<hr>'], correctAnswer: 2 }
    ]
  },
  'js-fundamentals': {
    id: 't2',
    courseId: 'js-fundamentals',
    questions: [
      { id: 'q1', text: 'Which keyword is used to declare a block-scoped variable?', options: ['var', 'let', 'set', 'dim'], correctAnswer: 1 },
      { id: 'q2', text: 'How do you write an arrow function?', options: ['() -> {}', 'function() => {}', '() => {}', '=> () {}'], correctAnswer: 2 }
    ]
  }
};

export const ADMIN_USER: User = {
  id: 'admin-001',
  name: 'Edu Admin',
  email: 'admin@eduvantage.com',
  role: UserRole.ADMIN,
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin'
};

export const DEFAULT_STUDENT: User = {
  id: 'student-001',
  name: 'John Doe',
  email: 'john@student.com',
  role: UserRole.STUDENT,
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John'
};
