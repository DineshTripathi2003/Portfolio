export type ProjectCategory = 'AI/ML' | 'Full-Stack' | 'Systems & Tools';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  repoName: string;
  category: ProjectCategory;
  summary: string;
  highlights: string[];
  tags: string[];
  language?: string;
  updated?: string;
  githubUrl: string;
  liveUrl?: string;
  image?: string;
  imageAlt?: string;
  featured: boolean;
}

export interface SkillGroup {
  index: string;
  category: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  scoreLabel: 'CGPA' | 'Percentage';
  score: string;
  note?: string;
}

export interface NavLinkItem {
  index: string;
  label: string;
  href: string;
}

export const portfolioData = {
  brand: 'Dinesh Tripathi',
  githubUsername: 'DineshTripathi2003',
  navLinks: [
    { index: '01', label: 'Projects', href: '#showcase' },
    { index: '02', label: 'Technical Skills', href: '#showcase' },
    { index: '03', label: 'Education', href: '#showcase' },
    { index: '04', label: 'Contact', href: '#showcase' },
  ] as NavLinkItem[],

  hero: {
    name: 'Dinesh Tripathi',
    subtitle:
      'M.E. Computer Science & Engineering student, Thapar Institute of Engineering & Technology',
    focus: 'Seeking Software Development Engineering and AI/ML roles',
    resumeUrl: '/assets/aistudio/Resume_Dinesh_Tripathi_a81fbce6.pdf',
    resumeFileName: 'Resume_Dinesh_Tripathi.pdf',
    image: '/src/assets/images/hero_engineering_sculpture_1798267672311.jpg',
    imageAlt:
      'Abstract architectural sculpture of dark anodized aluminum fins and beveled optical glass blocks refracting cobalt blue light',
    marqueeItems: [
      'Software Development',
      'Machine Learning',
      'Computer Vision',
      'Retrieval-Augmented Generation',
      'Federated Learning',
      'Adaptive Layout Engines',
      'LLM Reasoning Auditing',
      'Computer Science Fundamentals',
    ],
  },

  about: {
    heading: 'About Me',
    description:
      'M.E. (Computer Science & Engineering) student at Thapar Institute of Engineering & Technology with hands-on experience in Software Development, Machine Learning, Computer Vision and Retrieval-Augmented Generation (RAG), through academic projects. Proficient in Python, Java, and MySQL, with a strong foundation in computer science fundamentals. Seeking Software Development Engineering or AI/ML focused roles to develop scalable solutions and solve real-world problems.',
    facts: [
      { label: 'Public Repositories', value: '17' },
      { label: 'M.E. CSE (Thapar)', value: '7.82 CGPA' },
      { label: 'B.Tech CSE (MIT)', value: '7.71 CGPA' },
      { label: 'Location', value: 'Faridabad, Haryana' },
    ],
  },

  skills: [
    {
      index: '01',
      category: 'Languages',
      items: ['Python', 'C', 'Java'],
    },
    {
      index: '02',
      category: 'ML/DL',
      items: ['TensorFlow', 'Keras', 'OpenCV', 'Scikit-learn', 'LightGBM'],
    },
    {
      index: '03',
      category: 'Data',
      items: ['Pandas', 'NumPy', 'Matplotlib', 'MySQL'],
    },
    {
      index: '04',
      category: 'Core CS',
      items: ['DSA', 'OOP', 'Operating Systems', 'DBMS', 'Computer Networks'],
    },
    {
      index: '05',
      category: 'Tools',
      items: ['Git', 'GitHub', 'Cisco Packet Tracer', 'Wireshark'],
    },
  ] as SkillGroup[],

  // All 17 real public repositories from https://github.com/DineshTripathi2003
  projects: [
    // --- 5 Featured Showcase Projects (with custom artwork & verified resume highlights) ---
    {
      id: 'rag-academic-assistant',
      index: '01',
      title: 'Context-Aware Academic Assistant',
      repoName: 'academic-assistant',
      category: 'AI/ML',
      summary:
        'Retrieves relevant context from uploaded PDFs and a document corpus to answer academic queries; improved relevance over keyword search.',
      highlights: [
        'Built a RAG-based assistant retrieving relevant context from a document corpus to answer academic queries.',
        'Searches uploaded PDFs first and enriches responses with Gemini AI.',
        'Improved response relevance over standard keyword search.',
      ],
      tags: ['RAG', 'Python', 'Document Retrieval'],
      language: 'Python',
      updated: '2026',
      githubUrl: 'https://github.com/DineshTripathi2003/academic-assistant',
      image: '/src/assets/images/project_rag_assistant_1798267671851.jpg',
      imageAlt:
        'Layered smoked glass document plates with cobalt blue light paths converging through an optical lens representing RAG document retrieval',
      featured: true,
    },
    {
      id: 'time-tracking-app',
      index: '02',
      title: 'Time Tracking App',
      repoName: 'time-tracking-app',
      category: 'Full-Stack',
      summary:
        'Login, timesheets, approvals and dashboard, with row-level security policies for role-based access.',
      highlights: [
        'Built a full-stack time-tracking system covering login, timesheet, approvals and dashboard workflows with React and Supabase.',
        'Designed row-level security policies for role-based access, resolving edge cases for reliable data retrieval.',
      ],
      tags: ['React', 'Supabase', 'Row-Level Security'],
      language: 'JavaScript',
      updated: '2026',
      githubUrl: 'https://github.com/DineshTripathi2003/time-tracking-app',
      image: '/src/assets/images/project_time_tracking_1798267672528.jpg',
      imageAlt:
        'Precision machined dark slate blocks and frosted glass horizontal timeline bars representing structured time tracking and approvals',
      featured: true,
    },
    {
      id: 'federated-ids',
      index: '03',
      title: 'Federated Ensemble Intrusion Detection System',
      repoName: 'FEDERATED-ENSEMBLE-INTRUSION-DETECTION-SYSTEM',
      category: 'AI/ML',
      summary:
        'Federated learning across distributed nodes, keeping data local.',
      highlights: [
        'Built a privacy-preserving intrusion detection system using federated learning across distributed nodes, avoiding centralized data.',
        'Used ensemble methods to improve detection robustness while preserving data locality.',
      ],
      tags: ['Federated Learning', 'Ensemble Methods', 'Python'],
      language: 'Jupyter Notebook',
      updated: '2025',
      githubUrl:
        'https://github.com/DineshTripathi2003/FEDERATED-ENSEMBLE-INTRUSION-DETECTION-SYSTEM',
      image: '/src/assets/images/project_federated_ids_1798267673505.jpg',
      imageAlt:
        'Five titanium and glass polyhedral nodes connected by cobalt optical filaments around an open protected center representing federated learning',
      featured: true,
    },
    {
      id: 'alzheimers-prediction',
      index: '04',
      title: "Alzheimer's Disease Prediction",
      repoName: 'Lifestyle-vs-Genetics-Contribution-in-Alzheimer-s-Disease-Prediction',
      category: 'AI/ML',
      summary:
        'Compared lifestyle, genetic and combined models using LightGBM, Scikit-learn and SHAP.',
      highlights: [
        'Trained three LightGBM classifiers (lifestyle, genetic, combined) via Scikit-learn pipelines for model comparison.',
        "Used SHAP to compare lifestyle and genetic contributions to Alzheimer's risk.",
      ],
      tags: ['LightGBM', 'Scikit-learn', 'SHAP'],
      language: 'Jupyter Notebook',
      updated: '2025',
      githubUrl:
        'https://github.com/DineshTripathi2003/Lifestyle-vs-Genetics-Contribution-in-Alzheimer-s-Disease-Prediction',
      image: '/src/assets/images/project_alzheimers_ml_1798267673274.jpg',
      imageAlt:
        'Translucent frosted silver and cobalt blue glass ribbons merging gracefully into one crystalline form representing combined model prediction',
      featured: true,
    },
    {
      id: 'osteosarcoma-detection',
      index: '05',
      title: 'Osteosarcoma Detection',
      repoName: 'Detection-of-Osteosarcoma-Using-Deep-Learning-',
      category: 'AI/ML',
      summary:
        'Classifies histological images using a convolutional neural network.',
      highlights: [
        'Built and fine-tuned a CNN classifier for histological image analysis to detect osteosarcoma.',
        'Evaluated sensitivity and specificity on medical imaging datasets.',
      ],
      tags: ['CNN', 'Computer Vision', 'Deep Learning'],
      language: 'Jupyter Notebook',
      updated: '2025',
      githubUrl:
        'https://github.com/DineshTripathi2003/Detection-of-Osteosarcoma-Using-Deep-Learning-',
      image: '/src/assets/images/project_osteosarcoma_cnn_1798267673861.jpg',
      imageAlt:
        'Stacked optical microscope glass lenses above a luminous backlit cellular lattice slide representing CNN histological image analysis',
      featured: true,
    },

    // --- 12 Additional Public GitHub Repositories ---
    {
      id: 'adaptix',
      index: '06',
      title: 'AdaptiX — Adaptive Layout Engine',
      repoName: 'adaptix',
      category: 'Full-Stack',
      summary:
        'Constraint-based TypeScript layout engine resolving a single declarative ad spec across mobile, broadcast lower-third, kiosk and custom surfaces.',
      highlights: [
        'Resolves one declarative ad spec into distinct valid layouts without branching on hardcoded surface IDs.',
        'Includes priority ordering, candidate generation, hard constraint and collision checks, progressive degradation and DOM/Canvas renderers.',
      ],
      tags: ['TypeScript', 'Layout Engine', 'Constraint Solver'],
      language: 'TypeScript',
      updated: '2026',
      githubUrl: 'https://github.com/DineshTripathi2003/adaptix',
      liveUrl: 'https://adaptix-tau.vercel.app',
      featured: false,
    },
    {
      id: 'recovery-os',
      index: '07',
      title: 'RecoveryOS',
      repoName: 'RecoveryOS',
      category: 'Full-Stack',
      summary:
        'AI-assisted revenue recovery agent for Razorpay merchants detecting failed or abandoned payments with bounded interventions and human approvals.',
      highlights: [
        'Calibrates baseline recovery probability from historical outcome aggregates and webhook-confirmed outcomes.',
        'Enforces financial guardrails with auto-execution boundaries, human approval workflows and explainable decision traces.',
      ],
      tags: ['JavaScript', 'AI Agent', 'Webhooks'],
      language: 'JavaScript',
      updated: '2026',
      githubUrl: 'https://github.com/DineshTripathi2003/RecoveryOS',
      featured: false,
    },
    {
      id: 'cot-faithfulness-auditing',
      index: '08',
      title: 'CoT Faithfulness Auditing',
      repoName: 'CoT-Faithfulness-Auditing-Are-LLM-Reasoning-Chains-Genuine-',
      category: 'AI/ML',
      summary:
        'Investigates whether Large Language Model Chain-of-Thought reasoning steps are genuinely faithful to the final answer.',
      highlights: [
        'Explores step-by-step LLM Chain-of-Thought reasoning chains to examine faithfulness versus plausible rationalization.',
      ],
      tags: ['LLMs', 'Chain-of-Thought', 'Jupyter Notebook'],
      language: 'Jupyter Notebook',
      updated: '2026',
      githubUrl:
        'https://github.com/DineshTripathi2003/CoT-Faithfulness-Auditing-Are-LLM-Reasoning-Chains-Genuine-',
      featured: false,
    },
    {
      id: 'self-pruning-nn',
      index: '09',
      title: 'The Self-Pruning Neural Network',
      repoName: 'The-Self-Pruning-Neural-Network-',
      category: 'AI/ML',
      summary:
        'Tredence Analytics AI Engineer Intern case study exploring self-pruning neural network design.',
      highlights: [
        'Implemented notebook-based exploration for the Tredence Analytics AI Engineer Intern case study.',
      ],
      tags: ['Deep Learning', 'Neural Networks', 'Jupyter Notebook'],
      language: 'Jupyter Notebook',
      updated: '2026',
      githubUrl:
        'https://github.com/DineshTripathi2003/The-Self-Pruning-Neural-Network-',
      featured: false,
    },
    {
      id: 'property-post-maker',
      index: '10',
      title: 'Property Post Maker',
      repoName: 'property-post-maker',
      category: 'Full-Stack',
      summary: 'Next.js and TypeScript web application repository.',
      highlights: [
        'Built using Next.js and TypeScript.',
      ],
      tags: ['Next.js', 'TypeScript'],
      language: 'TypeScript',
      updated: '2026',
      githubUrl: 'https://github.com/DineshTripathi2003/property-post-maker',
      featured: false,
    },
    {
      id: 'airbnb-eda-prediction',
      index: '11',
      title: 'Airbnb Listings EDA & Rating Prediction',
      repoName:
        'Exploratory-Data-Analysis-and-Rating-Prediction-for-Airbnb-Listings-in-Albany-NY',
      category: 'AI/ML',
      summary:
        'Exploratory data analysis and rating prediction notebook for Airbnb listings in Albany, NY.',
      highlights: [
        'Conducted exploratory data analysis and rating modeling on Albany, NY Airbnb listing data.',
      ],
      tags: ['EDA', 'Prediction', 'Jupyter Notebook'],
      language: 'Jupyter Notebook',
      updated: '2025',
      githubUrl:
        'https://github.com/DineshTripathi2003/Exploratory-Data-Analysis-and-Rating-Prediction-for-Airbnb-Listings-in-Albany-NY',
      featured: false,
    },
    {
      id: 'advanced-cn-assignments',
      index: '12',
      title: 'Advanced Computer Network Assignments',
      repoName: 'Advanced-Computer-Network-Assignments',
      category: 'Systems & Tools',
      summary: 'Academic assignments covering advanced computer networking topics.',
      highlights: [
        'Collection of coursework assignments for Advanced Computer Networks.',
      ],
      tags: ['Computer Networks'],
      updated: '2026',
      githubUrl:
        'https://github.com/DineshTripathi2003/Advanced-Computer-Network-Assignments',
      featured: false,
    },
    {
      id: 'multiple-color-detection',
      index: '13',
      title: 'Multiple Color Detection',
      repoName: 'Multiple-Color-Detection',
      category: 'AI/ML',
      summary: 'Multiple color detection using Python and OpenCV.',
      highlights: [
        'Uses Python and OpenCV to detect multiple colors from visual input.',
      ],
      tags: ['Python', 'OpenCV', 'Computer Vision'],
      language: 'Python',
      updated: '2024',
      githubUrl: 'https://github.com/DineshTripathi2003/Multiple-Color-Detection',
      featured: false,
    },
    {
      id: 'alarm-clock',
      index: '14',
      title: 'Alarm Clock',
      repoName: 'Alarm-Clock',
      category: 'Systems & Tools',
      summary: 'Lightweight alarm clock utility repository.',
      highlights: ['Personal utility project hosted on GitHub.'],
      tags: ['Utility'],
      updated: '2023',
      githubUrl: 'https://github.com/DineshTripathi2003/Alarm-Clock',
      featured: false,
    },
    {
      id: 'typing-speed-test',
      index: '15',
      title: 'Typing Speed Test',
      repoName: 'Typing-Speed-Test',
      category: 'Systems & Tools',
      summary: 'Typing speed test application built using Python.',
      highlights: ['Interactive typing speed measurement tool written in Python.'],
      tags: ['Python'],
      language: 'Python',
      updated: '2023',
      githubUrl: 'https://github.com/DineshTripathi2003/Typing-Speed-Test',
      featured: false,
    },
    {
      id: 'random-password-generator',
      index: '16',
      title: 'Random Password Generator',
      repoName: 'Random-Password-Generator',
      category: 'Systems & Tools',
      summary: 'Random password generator built using Python.',
      highlights: ['Generates randomized passwords using Python.'],
      tags: ['Python'],
      language: 'Python',
      updated: '2023',
      githubUrl: 'https://github.com/DineshTripathi2003/Random-Password-Generator',
      featured: false,
    },
    {
      id: 'bank-management-system',
      index: '17',
      title: 'Bank Management System',
      repoName: 'Bank-Management-System',
      category: 'Systems & Tools',
      summary: 'Bank management system implemented in the C programming language.',
      highlights: ['Console-based bank management system written in C.'],
      tags: ['C'],
      language: 'C',
      updated: '2023',
      githubUrl: 'https://github.com/DineshTripathi2003/Bank-Management-System',
      featured: false,
    },
  ] as ProjectItem[],

  education: [
    {
      id: 'me-thapar',
      degree: 'M.E. – Computer Science',
      institution: 'Thapar Institute of Engineering & Technology, Punjab',
      period: '2025–2027',
      scoreLabel: 'CGPA',
      score: '7.82',
      note: 'Pursuing',
    },
    {
      id: 'btech-mit',
      degree: 'B.Tech – Computer Science & Engineering',
      institution: 'Meerut Institute of Technology, Meerut',
      period: '2021–2025',
      scoreLabel: 'CGPA',
      score: '7.71',
    },
    {
      id: 'class-xii',
      degree: 'Class XII (CBSE)',
      institution: "St. Mary's Convent Sr. Sec. School, Faridabad",
      period: '2020–2021',
      scoreLabel: 'Percentage',
      score: '94.5%',
    },
    {
      id: 'class-x',
      degree: 'Class X (CBSE)',
      institution: "St. Mary's Convent Sr. Sec. School, Faridabad",
      period: '2018–2019',
      scoreLabel: 'Percentage',
      score: '90.6%',
    },
  ] as EducationItem[],

  contact: {
    heading: 'Contact',
    intro:
      'Open to Software Development Engineering and AI/ML opportunities. Reach out directly by email or connect on GitHub and LinkedIn.',
    email: 'dinesh.tripathi2002@outlook.com',
    location: 'Faridabad, Haryana',
    github: 'https://github.com/DineshTripathi2003',
    linkedin: 'https://www.linkedin.com/in/dinesh-tripathi05042003/',
  },
};
