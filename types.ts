
export enum UserRole {
  ADMIN = 'ADMIN',
  STUDENT = 'STUDENT'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  videos: VideoResource[];
  notes: NoteResource[];
  assignments: Assignment[];
  author: string;
}

export interface VideoResource {
  id: string;
  title: string;
  youtubeId: string;
  duration: string;
  isCompleted?: boolean;
}

export interface NoteResource {
  id: string;
  title: string;
  pdfUrl: string;
  summary: string;
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  status: 'Pending' | 'Submitted' | 'Graded';
}

export interface MockTest {
  id: string;
  courseId: string;
  questions: Question[];
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
}

export interface Enrollment {
  userId: string;
  courseId: string;
  progress: number;
  completedVideos: string[];
  testScore?: number;
  certificateId?: string;
  submissions?: Record<string, string>; // assignmentId -> submissionLink
}

export interface Certificate {
  id: string;
  userId: string;
  userName: string;
  courseId: string;
  courseName: string;
  date: string;
}
