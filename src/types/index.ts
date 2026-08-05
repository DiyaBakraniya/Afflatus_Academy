export interface CourseLevel {
  level: string;
  name: string;
  duration: string;
  description: string;
  topics: string[];
}

export interface LanguageCourse {
  id: string;
  name: string;
  nativeName: string;
  flag: string;
  color: string;
  gradient: string;
  badge: string;
  shortDescription: string;
  fullDescription: string;
  levelsOffered: string[];
  careerProspects: string[];
  keyHighlights: string[];
  syllabus: CourseLevel[];
  examPrep?: string[];
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  iconName: string;
  category: 'academic' | 'facility' | 'career';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  language: string;
  branch: string;
  rating: number;
  image: string;
  quote: string;
  achievement: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Classroom' | 'Events' | 'Workshops' | 'Cultural Activities' | 'Certificates' | 'Students';
  imageUrl: string;
  caption: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Courses' | 'Admissions' | 'Certifications';
}

export interface BranchInfo {
  id: string;
  name: string;
  address: string;
  phone: string;
  altPhone: string;
  email: string;
  hours: string;
  mapEmbedUrl: string;
  googleMapsUrl: string;
}
