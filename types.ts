
export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  description: string[];
  summary: string;
  imageUrl?: string;
  gallery?: string[]; // Array of image URLs for the modal view
  type: 'work' | 'education' | 'internship';
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'AI_ART' | 'VIDEO' | 'COMMERCIAL' | '3D_MODEL';
  description: string;
  tools: string[];
  imageUrl: string;
  link?: string;
  gallery?: string[]; // Array of image/video URLs for the modal view
  videoUrl?: string; // Main video URL for single video projects
  layout?: string; // Layout configuration for modal view
}
