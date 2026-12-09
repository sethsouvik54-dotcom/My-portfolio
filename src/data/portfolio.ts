export type ProjectCategory = 'all' | 'vision' | 'embedded' | 'web';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  tools: string[];
  summary: string;
  details: string;
  highlights: string[];
  liveUrl?: string;
  liveLabel?: string;
  status: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  period: string;
  institution: string;
  result: string;
  notes?: string;
}

export const PROFILE = {
  name: 'Souvik Seth',
  headline: 'Computer Science & Engineering (IoT) Student',
  photoUrl: '/assets/aistudio/photo_id_1_c12c2776.jpg',
  cvPdfUrl: '/assets/aistudio/Souvik_Seth_CV__d6131106.pdf',
  summary:
    'Second-year B.Tech student in Computer Science & Engineering (Internet of Things) with a strong academic record (CGPA 9.66). Skilled in C and Python programming, Arduino-based embedded systems, circuit simulation and engineering design. Seeking internship and project opportunities to apply and grow my skills in IoT, embedded systems and software development.',
  internshipAvailability:
    'Open to internship and collaborative engineering project opportunities in IoT, embedded systems, and software development.',
  contact: {
    phone: '+91 9830423257',
    phoneHref: 'tel:+919830423257',
    email: 'sethsouvik54@gmail.com',
    emailHref: 'mailto:sethsouvik54@gmail.com',
    location: 'Kolkata, West Bengal, India',
    linkedinUrl: 'https://www.linkedin.com/in/souvik-seth-a28488370/',
    githubUrl: 'https://github.com/sethsouvik54-dotcom',
  },
};

export const ACADEMIC_HIGHLIGHTS = [
  {
    value: '9.66',
    unit: 'CGPA',
    label: 'First-Year B.Tech (CSE – IoT)',
  },
  {
    value: '1st',
    unit: 'Rank',
    label: 'Department Standing (Year 1)',
  },
  {
    value: '94% / 96%',
    unit: 'Boards',
    label: 'WBCHSE Class XII & WBBSE Class X',
  },
  {
    value: '5',
    unit: 'NPTEL',
    label: '1 Gold · 2 Silver · 1 Elite Certified',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    description: 'Core algorithmic problem-solving, structured programming, and scripting.',
    items: ['C', 'Python'],
  },
  {
    id: 'web',
    category: 'Web & Notebook Environments',
    description: 'Front-end layout structure, styling, and interactive cloud experimentation.',
    items: ['HTML', 'CSS', 'Google Colab'],
  },
  {
    id: 'embedded',
    category: 'Embedded Systems & IoT',
    description: 'Microcontroller interfacing, sensor integration, and local hardware prototyping.',
    items: ['Arduino UNO'],
  },
  {
    id: 'simulation',
    category: 'Simulation & Engineering Design',
    description: 'Mathematical modeling, circuit analysis, and technical drafting.',
    items: ['MATLAB & Simulink', 'LTspice', 'AutoCAD'],
  },
  {
    id: 'ai',
    category: 'AI & Developer Workflows',
    description: 'Rapid prototyping, research synthesis, and code-assisted engineering.',
    items: ['ChatGPT', 'Gemini', 'Claude', 'Antigravity', 'Google AI Studio'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hand-gesture-calculator',
    title: 'Hand Gesture Finger Counting System',
    category: 'vision',
    categoryLabel: 'Computer Vision',
    tools: ['Python', 'OpenCV', 'MediaPipe'],
    summary:
      'Recognizes finger counts from a live camera feed to perform real-time arithmetic operations.',
    details:
      'Built a touchless arithmetic calculator driven by real-time hand landmark tracking. The system reads live webcam frames, extracts finger joint coordinates using MediaPipe, counts raised fingers accurately, and maps gesture sequences to arithmetic operations.',
    highlights: [
      'Real-time hand landmark tracking via live camera feed',
      'Finger state classification for numeric input and arithmetic operations',
      'Browser-accessible live demonstration hosted on GitHub Pages',
    ],
    liveUrl: 'https://sethsouvik54-dotcom.github.io/Hand_Gesture_Calculator/',
    liveLabel: 'Open Live Demo',
    status: 'Live Demo Available',
  },
  {
    id: 'virtual-drawing-board',
    title: 'Virtual Drawing Board',
    category: 'vision',
    categoryLabel: 'Computer Vision',
    tools: ['Python', 'OpenCV', 'MediaPipe'],
    summary:
      'Tracks live finger movement via camera feed to draw directly on screen without physical touch.',
    details:
      'An interactive air-canvas application that translates continuous index-finger trajectory from a live video stream into smooth digital strokes on screen, allowing users to sketch and switch drawing states without touching hardware.',
    highlights: [
      'Touch-free drawing controlled through live camera tracking',
      'Real-time coordinate mapping from hand landmarks to canvas strokes',
      'Published live web demonstration on GitHub Pages',
    ],
    liveUrl: 'https://sethsouvik54-dotcom.github.io/Virtual-hand-gesture-drawing-board/',
    liveLabel: 'Open Live Demo',
    status: 'Live Demo Available',
  },
  {
    id: 'travel-expense-equalizer',
    title: 'Travel Expense Equalizer',
    category: 'web',
    categoryLabel: 'Web Utility',
    tools: ['HTML', 'CSS', 'Two-Mode Logic'],
    summary:
      'Balances and settles shared travel expenses across participants in single mode and family mode.',
    details:
      'Designed to remove manual spreadsheet friction during group trips, the Travel Expense Equalizer calculates fair per-person or per-family settlements depending on whether travelers split individually or by household.',
    highlights: [
      'Dual calculation modes supporting solo travelers and family groups',
      'Automated equalizing logic for transparent group settlements',
      'Accessible online via shared live deployment',
    ],
    liveUrl: 'https://lnkd.in/eMW2hjug',
    liveLabel: 'Open Live Demo',
    status: 'Live Demo Available',
  },
  {
    id: 'dino-runner-hardware',
    title: 'Dino Runner Game (Hardware)',
    category: 'embedded',
    categoryLabel: 'Embedded & IoT',
    tools: ['Arduino UNO', 'C / Embedded Hardware'],
    summary:
      'Physical hardware implementation of the classic Dino Runner game running on local microcontrollers.',
    details:
      'Recreated the classic obstacle-jumping Dino Runner arcade loop on dedicated local hardware, handling real-time button input, obstacle generation, collision detection, and display refresh within microcontroller memory constraints.',
    highlights: [
      'Standalone local hardware execution without browser dependency',
      'Responsive physical input handling and game state loop',
      'Documented demonstration featured on LinkedIn profile',
    ],
    liveUrl: 'https://www.linkedin.com/in/souvik-seth-a28488370/',
    liveLabel: 'View on LinkedIn',
    status: 'Hardware Prototype',
  },
  {
    id: 'eeg-seizure-detection',
    title: 'EEG Seizure Detection',
    category: 'embedded',
    categoryLabel: 'Signal & Research',
    tools: ['Python', 'Signal Analysis', 'Group Research'],
    summary:
      'Collaborative team project focused on analyzing EEG signals for automated seizure detection.',
    details:
      'Currently developing an analytical workflow in a group setting to process electroencephalogram (EEG) recordings and identify seizure patterns, bridging biomedical signal processing with practical computational methods.',
    highlights: [
      'Active multi-member engineering group project',
      'Focus on biomedical signal analysis and pattern recognition',
      'Iterative experimentation and validation in progress',
    ],
    status: 'In Progress (Group Project)',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'B.Tech in Computer Science & Engineering (IoT)',
    period: 'Ongoing · 2nd Year, 3rd Semester',
    institution:
      'Institute of Engineering & Management, Newtown – School of University of Engineering & Management, Kolkata',
    result: 'CGPA 9.66 (First Year) · Ranked 1st in Department',
  },
  {
    id: 'class-xii',
    degree: 'Higher Secondary (Class XII) – WBCHSE',
    period: 'Completed',
    institution: 'Howrah Zilla School, Howrah',
    result: '94% Aggregate',
  },
  {
    id: 'class-x',
    degree: 'Secondary (Class X) – WBBSE',
    period: 'Completed',
    institution: 'Howrah Zilla School, Howrah',
    result: '96% Aggregate',
  },
];

export const ACHIEVEMENTS = [
  'Achieved a CGPA of 9.66 in the first year of B.Tech (CSE – IoT).',
  'Ranked 1st in the department during the first academic year.',
  'Scored 96% in Class X (WBBSE) and 94% in Class XII (WBCHSE) from Howrah Zilla School.',
];

export const COURSES = [
  {
    provider: 'NPTEL',
    title: '5 Certified Engineering Courses',
    detail: '1 Elite + Gold · 2 Elite + Silver · 1 Elite certification',
    linkUrl: 'https://drive.google.com/file/d/1w1WgFJECWnN0JueuV2qamExPI22QIUVk/view?usp=sharing',
    linkLabel: 'View NPTEL Certificates',
  },
  {
    provider: 'Coursera',
    title: 'Verified Technical Coursework',
    detail: 'All course certificates published in the Licenses & Certifications section on LinkedIn.',
    linkUrl: 'https://www.linkedin.com/in/souvik-seth-a28488370/',
    linkLabel: 'View on LinkedIn',
  },
];
