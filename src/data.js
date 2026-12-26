export const profile = {
  name: 'Chandrakala Koratana',
  role: 'Full Stack Developer',
  location: 'Vizianagaram, Andhra Pradesh',
  email: 'koratanasanyasirao@gmail.com',
  phone: '+91 9502144313',
  linkedin: 'https://www.linkedin.com/in/chandra-kala-koratana-1759772b5',
  github: 'https://github.com/Chandrakalakoratana',
  summary: 'I enjoy turning ideas into useful digital experiences — from responsive web applications to intelligent systems powered by machine learning. I am building my career across Java-based development, modern frontend technologies and applied AI.',
}


export const skillGroups = [
  {
    title: 'Programming & Foundations',
    icon: 'Code2',
    skills: [
      'Core Java',
      'OOP Principles',
      'Type Casting',
      'Methods',
      'Exception Handling',
      'Collections',
      'JavaScript'
    ]
  },

  {
    title: 'Java Ecosystem',
    icon: 'Coffee',
    skills: [
      'JDBC',
      'JSP',
      'Servlets',
      'Hibernate',
      'Spring',
      'Spring Boot'
    ]
  },

  {
    title: 'Frontend',
    icon: 'PanelsTopLeft',
    skills: [
      'HTML5',
      'CSS3',
      'React.js',
      'Angular (Basics)'
    ]
  },

  {
    title: 'Backend & Data',
    icon: 'Database',
    skills: [
      'Node.js',
      'Express.js',
      'MySQL',
      'MongoDB'
    ]
  }
];

export const projects = [
  {
    number: '01',
    category: 'FULL STACK · JAVA',
    title: 'Product Management System',
    subtitle: 'A practical inventory workflow, from product records to stock visibility.',
    description: 'A web-based product administration application for managing product details, inventory, pricing and stock availability. Implemented CRUD workflows with JSP, Servlets and JDBC, with MySQL for persistent storage.',
    stack: ['HTML5', 'CSS3', 'JSP', 'Servlets', 'JDBC', 'MySQL'],
    highlights: ['Create, update, delete and retrieve product records', 'MySQL database connectivity for reliable data storage', 'Product search, category management and stock monitoring'],
    visual: 'inventory',
    github: '#',
    demo: '#',
  },
  {
    number: '02',
    category: 'MERN STACK · WELLNESS',
    title: 'Health & Fitness Tracker',
    subtitle: 'A personal space for goals, activity and healthier routines.',
    description: 'A health and fitness tracking application that provides diet and exercise suggestions based on a user’s height and weight, alongside progress tracking and personalised guidance.',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'HTML5', 'CSS3'],
    highlights: ['Personalised diet and exercise suggestions', 'Goal setting, reminders and progress tracking', 'AI-driven insights described in the project scope'],
    visual: 'fitness',
    github: '#',
    demo: '#',
  },
  {
    number: '03',
    category: 'AI / ML · COMPUTER VISION',
    title: 'Coffee Leaf Nutrient Detection',
    subtitle: 'Using computer vision and deep learning to support crop analysis.',
    description: 'A deep-learning application for detecting nutrient deficiencies in coffee leaves. The work combines CNN ensemble models, image preprocessing and a React + FastAPI application for image upload and prediction.',
    stack: ['Python', 'PyTorch', 'OpenCV', 'React.js', 'FastAPI', 'Scikit-learn'],
    highlights: ['Compared CNN ensembles using ResNet, MobileNet and EfficientNet combinations', 'Applied image preprocessing and techniques to highlight affected regions', 'Integrated multilingual translation and an AI chatbot for crop guidance'],
    visual: 'coffee',
    github: '#',
    demo: '#',
  },
]

export const experience = [{
  period: 'May 2025 — June 2025',
  role: 'AI Research Intern',
  organisation: 'National Institute of Technology, Warangal',
  details: [
    'Conducted research on AI-based genome sequence analysis and CpG islands methylation prediction.',
    'Applied and ensembled machine learning models using NCBI datasets.',
    'Performed data preprocessing, feature extraction and model evaluation.',
  ],
}]

export const education = [
  { period: '2022 — 2026', degree: 'B.Tech · Computer Science and Engineering', school: 'Maharaj Vijayaram Gajapathiraj College of Engineering', result: 'CGPA 9.09' },
  { period: '2020 — 2022', degree: 'Intermediate · MPC', school: 'Sri Suryodaya Junior College, Andhra Pradesh', result: '95%' },
  { period: '2019 — 2020', degree: 'Class X', school: 'Z.P. High School, Andhra Pradesh', result: '96%' },
]