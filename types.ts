export interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  videoUrl?: string;
  beforeImage?: string;
  afterImage?: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}
