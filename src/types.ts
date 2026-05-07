export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  link: string;
  category: string;
}

export type Theme = 'crystal' | 'sunset' | 'midnight' | 'cyber';

export interface Language {
  code: string;
  name: string;
  nativeName: string;
}
