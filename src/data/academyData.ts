import { LanguageCourse, Feature, Testimonial, GalleryItem, FAQItem, BranchInfo } from '../types';

export const LANGUAGES_DATA: LanguageCourse[] = [
  {
    id: 'english',
    name: 'English',
    nativeName: 'English Language',
    flag: '🇬🇧',
    color: '#0B3D91',
    gradient: 'from-blue-900 to-indigo-800',
    badge: 'Popular & Career Essential',
    shortDescription: 'Master Spoken & Business English with confident communication across global borders.',
    fullDescription: 'Comprehensive English language training tailored for students, professionals, and young learners (ages 7-12). Focuses on practical conversational fluency, accent neutralization, public speaking, business communication, and international standard certification.',
    levelsOffered: ['Jr. Level (7-12 yrs)', 'A1', 'A2', 'B1', 'B2', 'C1 & C2'],
    careerProspects: [
      'Corporate Communications & MNC Jobs',
      'IELTS / TOEFL / PTE Test Excellence',
      'International Higher Education & Research',
      'Public Speaking & Personality Development',
      'Global Business Negotiation & Management'
    ],
    keyHighlights: [
      'Interactive phonics & vocabulary building for Jr. Level',
      'Grammar mastery with practical real-world simulations',
      'One-on-one accent correction & mock interview prep',
      'Small batch sizes ensuring personal attention'
    ],
    syllabus: [
      {
        level: 'Jr. Level (7-12 yrs)',
        name: 'Young Explorers Foundation',
        duration: '2 Months',
        description: 'Basic reading, writing, pronunciation, and everyday fun communication skills.',
        topics: ['Phonics & Pronunciation', 'Vocabulary Building Games', 'Sentence Structure Basics', 'Confidence in Public Speaking']
      },
      {
        level: 'A1 Level',
        name: 'Beginner Conversation',
        duration: '2 Months',
        description: 'Understanding and using simple English for daily conversations and introductions.',
        topics: ['Essential Everyday Vocabulary', 'Basic Sentence Framing', 'Self Introduction & Greetings', 'Listening & Understanding Short Audio']
      },
      {
        level: 'A2 Level',
        name: 'Elementary Fluency',
        duration: '2.5 Months',
        description: 'Improved fluency with the ability to express ideas, write emails, and converse on familiar subjects.',
        topics: ['Routine Social Interactions', 'Email Writing & Grammar Polish', 'Describing Experiences & Hobbies', 'Interactive Group Discussions']
      },
      {
        level: 'B1 Level',
        name: 'Intermediate Professional',
        duration: '3 Months',
        description: 'Confident communication in everyday social and professional situations.',
        topics: ['Business Communication Etiquette', 'Debates & Opinion Expression', 'Complex Grammar & Idioms', 'Presentation & Pitching Skills']
      },
      {
        level: 'B2 Level',
        name: 'Upper Intermediate Mastery',
        duration: '3 Months',
        description: 'Advanced fluency with strong reading, writing, and analytical speaking skills.',
        topics: ['Spontaneous Conversation Fluency', 'Academic Essay Writing', 'Nuanced Vocabulary & Collocations', 'Professional Mock Interviews']
      },
      {
        level: 'C1 & C2 Level',
        name: 'Near-Native Expert',
        duration: '4 Months',
        description: 'Near-native proficiency for academic research, executive leadership, and international publishing.',
        topics: ['Executive Leadership Public Speaking', 'Literary Analysis & Writing', 'Dialect & Accent Nuances', 'International Exam Mastery']
      }
    ],
    examPrep: ['IELTS', 'TOEFL', 'PTE', 'Cambridge English C1 Advanced']
  },
  {
    id: 'french',
    name: 'French',
    nativeName: 'Français',
    flag: '🇫🇷',
    color: '#0055A5',
    gradient: 'from-blue-700 to-indigo-900',
    badge: 'DELF / DALF Certified',
    shortDescription: 'Unlock career opportunities in Canada, France, Switzerland, and global diplomatic missions.',
    fullDescription: 'Immerse yourself in the language of culture, diplomacy, and global business. Afflatus provides complete preparation aligned with the CEFR framework for DELF A1-B2 and DALF C1 certifications.',
    levelsOffered: ['A1', 'A2', 'B1', 'B2', 'C1 & C2'],
    careerProspects: [
      'Canada PR & Immigration (TEF / TCF Extra Points)',
      'Luxury Brand Management & Hospitality',
      'Embassy & Diplomatic Relations Roles',
      'French Translation & Interpretation Services',
      'Study Abroad at Top French Universities (Sorbonne, HEC Paris)'
    ],
    keyHighlights: [
      'Aligned with France Ministry of Education DELF standards',
      'Cultural immersion through French cinema & literature workshops',
      'TEF / TCF Canada preparation modules',
      'Native-style phonetics & conversation practice'
    ],
    syllabus: [
      {
        level: 'A1 Level',
        name: 'Découverte (Discovery)',
        duration: '2.5 Months',
        description: 'Basic survival French for greetings, self-introductions, ordering food, and asking directions.',
        topics: ['Alphabet & Pronunciation', 'Present Tense Verbs', 'Shopping & Dining Phrases', 'DELF A1 Exam Pattern']
      },
      {
        level: 'A2 Level',
        name: 'Survie (Essential Skills)',
        duration: '2.5 Months',
        description: 'Expressing past events, describing places, making plans, and writing short personal letters.',
        topics: ['Passé Composé & Imparfait', 'Expressing Preferences', 'Travel & Hotel Booking', 'DELF A2 Listening Exercises']
      },
      {
        level: 'B1 Level',
        name: 'Indépendant (Threshold)',
        duration: '3.5 Months',
        description: 'Understanding main points of clear speech, discussing current topics, and writing formal letters.',
        topics: ['Subjonctif & Conditional Tenses', 'Debating Social Topics', 'TEF Canada Listening & Speaking', 'DELF B1 Mock Tests']
      },
      {
        level: 'B2 Level',
        name: 'Avancé (Vantage)',
        duration: '4 Months',
        description: 'Flawless argument construction, professional French fluency, and advanced writing.',
        topics: ['Complex Argumentation', 'Business French & Contracts', 'DELF B2 Exam Strategies', 'TEF Canada Writing Prep']
      }
    ],
    examPrep: ['DELF A1-B2', 'DALF C1', 'TEF Canada', 'TCF Canada']
  },
  {
    id: 'german',
    name: 'German',
    nativeName: 'Deutsch',
    flag: '🇩🇪',
    color: '#D0291D',
    gradient: 'from-amber-700 to-red-900',
    badge: 'Goethe-Zertifikat Prep',
    shortDescription: 'Open doors for tuition-free education in Germany, engineering careers, and Ausbildungs.',
    fullDescription: 'Master German for tuition-free university education, Ausbildungs (vocational training), and nursing/engineering careers in Germany, Austria, and Switzerland. Designed around Goethe-Institut examination standards.',
    levelsOffered: ['A1', 'A2', 'B1', 'B2', 'C1 & C2'],
    careerProspects: [
      'Tuition-Free University Education in Germany',
      'Nursing & Healthcare Recruitment in Germany',
      'Automotive & Engineering Career Placement',
      'German Ausbildungs (Vocational Apprenticeship)',
      'Bilateral Trade & Multinational Tech Roles'
    ],
    keyHighlights: [
      'Preparation for Goethe-Zertifikat & ÖSD exams',
      'Specialized medical & engineering vocabulary modules',
      'Visa interview & Blocked Account guidance',
      'Interactive grammar mastery with memory mnemonics'
    ],
    syllabus: [
      {
        level: 'A1 Level',
        name: 'Start Deutsch 1',
        duration: '2.5 Months',
        description: 'Basic German vocabulary, sentence order, numbers, time, and basic conversation.',
        topics: ['German Cases (Nominativ, Akkusativ)', 'Daily Routine Vocabulary', 'Basic Sentence Structure', 'Goethe A1 Exam Simulation']
      },
      {
        level: 'A2 Level',
        name: 'Start Deutsch 2',
        duration: '2.5 Months',
        description: 'Navigating health, work environment, shopping, and past tense (Perfekt).',
        topics: ['Dativ Case & Prepositions', 'Perfekt & Präteritum Tenses', 'Job Applications & Formal Email', 'Goethe A2 Practice']
      },
      {
        level: 'B1 Level',
        name: 'Zertifikat Deutsch B1',
        duration: '3.5 Months',
        description: 'Independent communication required for German university entrance and vocational work.',
        topics: ['Nebensätze (Subordinate Clauses)', 'Workplace Conversations', 'Presentations on Current Events', 'B1 Goethe 4-Module Exam Prep']
      },
      {
        level: 'B2 Level',
        name: 'Zertifikat B2',
        duration: '4 Months',
        description: 'Advanced professional German for medical staff, engineers, and master degree candidates.',
        topics: ['Passiv & Konjunktiv II', 'Medical & Technical Terminology', 'Scientific Text Comprehension', 'Goethe B2 High Score Strategies']
      }
    ],
    examPrep: ['Goethe-Zertifikat A1-B2', 'TestDaF', 'ÖSD', 'TELC Deutsch']
  },
  {
    id: 'japanese',
    name: 'Japanese',
    nativeName: '日本語 (Nihongo)',
    flag: '🇯🇵',
    color: '#BC002D',
    gradient: 'from-rose-800 to-red-950',
    badge: 'JLPT N5 - N1 Aligned',
    shortDescription: 'Pave your path to Japan for IT jobs, TITP/SSW visa programs, and engineering careers.',
    fullDescription: 'Comprehensive Japanese course covering Hiragana, Katakana, Kanji, and Keigo (polite speech). Aligned with official JLPT (Japanese Language Proficiency Test) and NAT-TEST standards for work & study in Japan.',
    levelsOffered: ['N5 (A1)', 'N4 (A2)', 'N3 (B1)', 'N2 (B2)', 'N1 (C1/C2)'],
    careerProspects: [
      'Specified Skilled Worker (SSW) & TITP Visas in Japan',
      'IT & Software Development Careers in Tokyo',
      'Bilingual Japanese Interpreter & Translator',
      'MEXT Scholarship & Higher Education in Japan',
      'Robotics, Automotive & Semiconductor Engineering'
    ],
    keyHighlights: [
      'Mastery of Hiragana, Katakana & 500+ Kanji characters',
      'JLPT & NAT-TEST past paper practice',
      'Japanese business etiquette (Aisatsu, Ojigi, Keigo)',
      'Guidance for Japan COE & Visa processing'
    ],
    syllabus: [
      {
        level: 'JLPT N5',
        name: 'Basic Beginner (Shokyu I)',
        duration: '3 Months',
        description: 'Master Hiragana, Katakana, 100 basic Kanji characters, and basic grammar from Minna no Nihongo.',
        topics: ['Hiragana & Katakana Mastery', '100 Basic Kanji', 'Daily Greetings & Ordering', 'JLPT N5 Exam Simulation']
      },
      {
        level: 'JLPT N4',
        name: 'Elementary (Shokyu II)',
        duration: '3 Months',
        description: 'Understand basic Japanese spoken at slow speeds, 300 Kanji, and intermediate grammar patterns.',
        topics: ['300 Kanji & Vocabulary', 'Verb Conjugations (Te-form, Na-form)', 'Listening to Everyday Dialogues', 'JLPT N4 Passed Guarantee Prep']
      },
      {
        level: 'JLPT N3',
        name: 'Intermediate (Chukyu)',
        duration: '4 Months',
        description: 'Bridge between basic and advanced Japanese. Read articles, express opinions, and work in Japan.',
        topics: ['600 Kanji Characters', 'Expressing Nuanced Conditionals', 'News Summary & Reading', 'JLPT N3 Exam Practice']
      },
      {
        level: 'JLPT N2',
        name: 'Pre-Advanced Business',
        duration: '5 Months',
        description: 'Required for corporate jobs in Japan. Understand complex articles, business emails, and discussions.',
        topics: ['1000+ Kanji Characters', 'Business Japanese (Keigo)', 'Listening at Natural Speed', 'Corporate Interview Coaching']
      }
    ],
    examPrep: ['JLPT N5-N1', 'NAT-TEST', 'JLCT', 'J-TEST']
  },
  {
    id: 'spanish',
    name: 'Spanish',
    nativeName: 'Español',
    flag: '🇪🇸',
    color: '#C60B1E',
    gradient: 'from-red-800 to-amber-900',
    badge: 'DELE & SIELE Aligned',
    shortDescription: 'Connect with 500M+ native speakers across Spain, Latin America, and US global trade.',
    fullDescription: 'Spanish is the world’s 2nd most spoken mother tongue. Learn conversational Spanish for global business, Latin American trade, travel, and DELE certification with interactive audio-visual techniques.',
    levelsOffered: ['A1', 'A2', 'B1', 'B2', 'C1 & C2'],
    careerProspects: [
      'US & Latin American Cross-Border Trade',
      'Bilingual Customer Support & IT Service Desks',
      'DELE / SIELE Internationally Valid Diploma',
      'Travel, Tourism & International Journalism',
      'Higher Education in Spain & Latin America'
    ],
    keyHighlights: [
      'Instituto Cervantes DELE curriculum structure',
      'Real-life conversational roleplays',
      'Accent training for Peninsular & Latin American Spanish',
      'Flexible batch timings for working professionals'
    ],
    syllabus: [
      {
        level: 'A1 Level',
        name: 'Acceso (Beginner)',
        duration: '2.5 Months',
        description: 'Basic introduction, numbers, family, routine activities, and fundamental Spanish pronunciation.',
        topics: ['Spanish Alphabet & Accents', 'Ser vs Estar Verbs', 'Ordering Tapas & Shopping', 'DELE A1 Practice']
      },
      {
        level: 'A2 Level',
        name: 'Plataforma (Elementary)',
        duration: '2.5 Months',
        description: 'Expressing past experiences using Pretérito Indefinido and Imperfecto.',
        topics: ['Past Tenses Comparison', 'Giving Advice & Directions', 'Describing People & Places', 'DELE A2 Exam Prep']
      },
      {
        level: 'B1 Level',
        name: 'Umbral (Intermediate)',
        duration: '3.5 Months',
        description: 'Understanding main points of clear conversations, expressing wishes using Subjuntivo.',
        topics: ['Presente de Subjuntivo', 'Debating Cultural Topics', 'Writing Essays & Letters', 'DELE B1 Preparation']
      },
      {
        level: 'B2 Level',
        name: 'Avanzado (Vantage)',
        duration: '4 Months',
        description: 'Fluent, spontaneous interaction with native speakers without strain.',
        topics: ['Advanced Subjunctive Tenses', 'Business Correspondence', 'Hispanic Literature & News', 'DELE B2 Mastery']
      }
    ],
    examPrep: ['DELE A1-B2', 'SIELE Global']
  },
  {
    id: 'italian',
    name: 'Italian',
    nativeName: 'Italiano',
    flag: '🇮🇹',
    color: '#009246',
    gradient: 'from-emerald-800 to-teal-950',
    badge: 'CILS / CELI Aligned',
    shortDescription: 'Explore the language of art, opera, gastronomy, fashion design, and European heritage.',
    fullDescription: 'Discover Italian for higher studies in design, music, architecture, or culinary arts in Milan, Rome, and Florence. Aligned with University of Siena CILS certification standards.',
    levelsOffered: ['A1', 'A2', 'B1', 'B2', 'C1 & C2'],
    careerProspects: [
      'Fashion, Culinary Arts & Design Education in Italy',
      'Automotive Industry (Ferrari, Lamborghini, Fiat)',
      'Hospitality, Gastronomy & Wine Export',
      'CILS B1 Citizenship Requirement Preparation',
      'Cultural Heritage & Restoration Careers'
    ],
    keyHighlights: [
      'Italian for Fashion & Culinary Specializations',
      'CILS B1 Citizenship preparation assistance',
      'Phonics & expressive musical cadence practice',
      'Small group conversational circles'
    ],
    syllabus: [
      {
        level: 'A1 Level',
        name: 'Contatto (Beginner)',
        duration: '2.5 Months',
        description: 'Introductions, cafes, travel, numbers, basic present tense verbs, and Italian gestures.',
        topics: ['Pronunciation & Vowels', 'Presente Indicativo', 'Italian Food & Dining Etiquette', 'CILS A1 Preparation']
      },
      {
        level: 'A2 Level',
        name: 'Sviluppo (Elementary)',
        duration: '2.5 Months',
        description: 'Describing past holidays using Passato Prossimo, shopping, and travel arrangements.',
        topics: ['Passato Prossimo vs Imperfetto', 'Direct & Indirect Pronouns', 'Italian Geography & Transport', 'CILS A2 Practice']
      },
      {
        level: 'B1 Level',
        name: 'Autonomia (Intermediate)',
        duration: '3.5 Months',
        description: 'Independent communication required for Italian citizenship (CILS B1 Cittadinanza).',
        topics: ['Congiuntivo (Subjunctive)', 'Italian Art & Cinema Discussions', 'CILS B1 Citizenship Prep', 'Mock Speaking Tests']
      },
      {
        level: 'B2 Level',
        name: 'Possesso (Upper Intermediate)',
        duration: '4 Months',
        description: 'Flawless social and academic fluency for studying in Italian universities.',
        topics: ['Formal Business Italian', 'Design & Architecture Vocabulary', 'Advanced Syntax & Stylistics', 'CELI 3 / CILS B2 Prep']
      }
    ],
    examPrep: ['CILS A1-B2', 'CELI', 'PLIDA']
  }
];

export const FEATURES_DATA: Feature[] = [
  {
    id: 'faculty',
    title: 'Experienced Faculty',
    description: 'Learn from certified native-level linguists and educators with 15+ years of combined global teaching expertise.',
    iconName: 'GraduationCap',
    category: 'academic'
  },
  {
    id: 'curriculum',
    title: 'International Curriculum',
    description: 'Syllabus precisely aligned with CEFR (Common European Framework), JLPT, DELF, Goethe, and DELE standards.',
    iconName: 'Globe',
    category: 'academic'
  },
  {
    id: 'certification',
    title: 'Recognized Certification',
    description: 'Receive internationally valid certificates at every level to boost your university and visa applications.',
    iconName: 'Award',
    category: 'academic'
  },
  {
    id: 'batches',
    title: 'Flexible Batches',
    description: 'Convenient weekday and weekend schedules suited for working professionals, university students, and kids.',
    iconName: 'Clock',
    category: 'academic'
  },
  {
    id: 'communication',
    title: 'Practical Communication',
    description: 'Focus on 80% practical speaking, accent neutralization, role-plays, and real-life conversational scenarios.',
    iconName: 'MessageSquareText',
    category: 'academic'
  },
  {
    id: 'mentorship',
    title: 'One-on-One Mentorship',
    description: 'Personalized feedback sessions and individualized pacing to ensure no student is left behind.',
    iconName: 'UserCheck',
    category: 'academic'
  },
  {
    id: 'materials',
    title: 'Comprehensive Study Material',
    description: 'Free access to updated textbooks, audio tracks, flashcards, workbooks, and mobile practice apps.',
    iconName: 'BookOpen',
    category: 'facility'
  },
  {
    id: 'classrooms',
    title: 'Well-Equipped Classrooms',
    description: 'Modern audio-visual smart classrooms designed for immersive, comfortable language learning.',
    iconName: 'Tv',
    category: 'facility'
  },
  {
    id: 'library',
    title: 'Study Space & Library',
    description: 'Quiet learning lounges with international books, foreign magazines, and audio listening stations.',
    iconName: 'Library',
    category: 'facility'
  },
  {
    id: 'career',
    title: 'Career Guidance & Visa Support',
    description: 'Resume building in target languages, embassy interview preparation, and overseas study counseling.',
    iconName: 'Briefcase',
    category: 'career'
  },
  {
    id: 'interactive',
    title: 'Interactive Learning',
    description: 'Gamified exercises, cultural workshops, movie sessions, and language exchange circles.',
    iconName: 'Sparkles',
    category: 'academic'
  },
  {
    id: 'environment',
    title: 'Friendly & Supportive Environment',
    description: 'Encouraging atmosphere that builds confidence and eliminates fear of making mistakes while speaking.',
    iconName: 'HeartHandshake',
    category: 'academic'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    role: 'JLPT N3 Cleared | IT Professional',
    language: 'Japanese',
    branch: 'Nagpur',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
    quote: 'Afflatus completely transformed my Japanese learning journey. The faculty in Nagpur made Kanji so easy to remember. I cleared JLPT N3 in my first attempt and got placed in a Tokyo-based IT firm!',
    achievement: 'Placed at Tech Global Tokyo'
  },
  {
    id: '2',
    name: 'Rahul Deshmukh',
    role: 'German B2 Goethe Certified',
    language: 'German',
    branch: 'Bhandara',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
    quote: 'My dream was to pursue my Master’s in Mechanical Engineering in Germany for free. Thanks to Afflatus Academy, I scored 92% in Goethe B2. The mentorship for visa documentation was invaluable!',
    achievement: 'Admitted to TU Munich'
  },
  {
    id: '3',
    name: 'Ananya Kulkarni',
    role: 'DELF B1 Passed | TEF Canada Candidate',
    language: 'French',
    branch: 'Nagpur',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=400',
    quote: 'The small batch size and daily conversation practice gave me the confidence I lacked. The French trainers are exceptional. I earned maximum CRS points for Canada Express Entry!',
    achievement: 'Canada PR Granted'
  },
  {
    id: '4',
    name: 'Amit Patel',
    role: 'Spoken & Business English Specialist',
    language: 'English',
    branch: 'Nagpur',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
    quote: 'I used to struggle with public speaking and corporate presentations. The 1-on-1 feedback and accent neutralization sessions at Afflatus gave me a massive boost. Highly recommended!',
    achievement: 'Promoted to Senior Lead'
  },
  {
    id: '5',
    name: 'Sneha Verma',
    role: 'DELE B2 Certified',
    language: 'Spanish',
    branch: 'Bhandara',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400',
    quote: 'Learning Spanish at Afflatus was super fun! The interactive sessions and Spanish movie workshops made learning feel effortless. Passed DELE B2 with distinction!',
    achievement: 'International Trade Analyst'
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Smart Audio-Visual Classroom',
    category: 'Classroom',
    imageUrl: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800',
    caption: 'Interactive smart learning setup at Nagpur main branch.'
  },
  {
    id: 'g2',
    title: 'Japanese Tea Ceremony & Cultural Workshop',
    category: 'Cultural Activities',
    imageUrl: '/images/japanese_tea_ceremony.png',
    caption: 'Students experiencing traditional Japanese cultural practices.'
  },
  {
    id: 'g3',
    title: 'Annual Certificate Award Ceremony 2025',
    category: 'Certificates',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800',
    caption: 'Proud graduates receiving CEFR international certificates.'
  },
  {
    id: 'g4',
    title: 'French Conversation Circle',
    category: 'Workshops',
    imageUrl: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800',
    caption: 'Interactive speaking workshop led by senior French faculty.'
  },
  {
    id: 'g5',
    title: 'German Oktoberfest Language Day',
    category: 'Events',
    imageUrl: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&q=80&w=800',
    caption: 'Celebrating German culture and language through music and games.'
  },
  {
    id: 'g6',
    title: 'Dedicated Library & Study Lounge',
    category: 'Classroom',
    imageUrl: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=800',
    caption: 'Quiet reading lounge equipped with global language literature.'
  }
];

export const FAQ_DATA: FAQItem[] = [
  {
    id: 'f1',
    question: 'Why choose Afflatus Autonomous Academy of Foreign Languages?',
    answer: 'Established in 2009, Afflatus brings over 15 years of proven excellence in foreign language education. We offer small batch sizes, internationally certified faculty, CEFR-aligned curriculum, practical 80% conversational focus, and dedicated career/visa guidance across Nagpur and Bhandara.',
    category: 'General'
  },
  {
    id: 'f2',
    question: 'Are classes available both Online and Offline?',
    answer: 'Yes! We conduct offline classroom sessions at our Nagpur and Bhandara branches equipped with smart audio-visual facilities. We also offer interactive live online batches with real-time faculty interaction for remote students.',
    category: 'Courses'
  },
  {
    id: 'f3',
    question: 'What certifications will I receive upon completing a level?',
    answer: 'Upon passing each level examination, students receive official Afflatus Autonomous Academy Certificates recognized by top recruiters. Furthermore, our curriculum thoroughly prepares you for international diplomas including JLPT (Japan), Goethe-Zertifikat (Germany), DELF/DALF (France), and DELE (Spain).',
    category: 'Certifications'
  },
  {
    id: 'f4',
    question: 'Can absolute beginners join without prior language knowledge?',
    answer: 'Absolutely! Our A1 (Beginner) and Jr. Level courses start from the absolute basics—including alphabet, phonics, basic greetings, and essential sentence framing.',
    category: 'Admissions'
  },
  {
    id: 'f5',
    question: 'How long does it take to complete a language level?',
    answer: 'A1 and A2 levels typically take 2 to 2.5 months each. Intermediate levels (B1/B2) span 3 to 4 months per level. We also offer fast-track intensive weekend batches for busy working professionals.',
    category: 'Courses'
  },
  {
    id: 'f6',
    question: 'Do you provide study material and practice tests?',
    answer: 'Yes, all enrolled students receive comprehensive study kits including original workbooks, audio practice files, flashcard sets, and access to past exam papers at no extra cost.',
    category: 'Courses'
  }
];

export const BRANCHES_DATA: BranchInfo[] = [
  {
    id: 'nagpur',
    name: 'Nagpur Branch (Headquarters)',
    address: 'Afflatus Autonomous Academy, Central Avenue Road, Near Bus Stand, Nagpur, Maharashtra - 440018',
    phone: '+91 93072 36932',
    altPhone: '+91 74472 90373',
    email: 'afflatusacademy@gmail.com',
    hours: 'Mon - Sat: 8:00 AM - 8:00 PM | Sun: 9:00 AM - 2:00 PM',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119066.41709420084!2d79.0024748!3d21.1612255!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x19b37d06d0bb3e2b!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
    googleMapsUrl: 'https://maps.google.com/?q=Nagpur+Maharashtra'
  },
  {
    id: 'bhandara',
    name: 'Bhandara Branch',
    address: 'Afflatus Autonomous Academy, Main Road, Near Gandhi Chowk, Bhandara, Maharashtra - 441904',
    phone: '+91 93072 36932',
    altPhone: '+91 74472 90373',
    email: 'afflatusacademy@gmail.com',
    hours: 'Mon - Sat: 9:00 AM - 7:00 PM',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59523.51869818804!2d79.6268112!3d21.169123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a2b4b4555555555%3A0x123456789abcdef!2sBhandara%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
    googleMapsUrl: 'https://maps.google.com/?q=Bhandara+Maharashtra'
  }
];
