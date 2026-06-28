export interface Project {
  id: string;
  title: string;
  category?: string;
  description: string;
  highlights?: string[];
  tags: string[];
  imageUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Skill {
  category: string;
  items: string[];
}
