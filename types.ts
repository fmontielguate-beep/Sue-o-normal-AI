
export interface Student {
  nombre: string;
  apellidos: string;
  id: string;
}

export interface Question {
  text: string;
  options: string[];
  correctOption: number;
}

export interface CourseModule {
  title: string;
  content: string;
  summary: string;
  questions: Question[];
}
