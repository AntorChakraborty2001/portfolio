export const NAV_LINKS = ["About", "Skills", "Projects", "Leadership", "Contact"];

export const SKILLS = {
  "Programming Languages": ["JavaScript", "Python", "Java", "C", "C++"],
  "Machine Learning": ["NumPy", "Pandas", "Keras", "TensorFlow", "OpenCV", "Scikit-learn", "PyTorch", "Matplotlib"],
  "Deep Learning": ["CNN", "Transfer Learning", "ResNet", "MobileNet", "VGG"],
  "Software Tools": ["Claude AI", "ChatGPT", "Google Antigravity", "VS Code", "Microsoft Office"],
  "Core Knowledge": ["Data Structures", "Algorithms & OOP", "Data Analysis & Preprocessing"],
  "Frameworks": ["React js", "Node js", "Next js"],
};

export const PROJECTS = [
  {
    title: "Skin Cancer Classification",
    subtitle: "Hybrid CNN-XGBoost Framework",
    tags: ["Python", "MobileNetV2", "ResNet50", "VGG19", "EfficientNetB0", "XGBoost"],
    color: "#00e5be",
    bullets: [
      "Developed a hybrid model for skin lesion classification using Python and Kaggle datasets; extracted deep features using MobileNetV2, ResNet50, VGG19, and EfficientNetB0.",
      "Integrated XGBoost for classification, significantly reducing training time and computational cost.",
      "Achieved 85.45% accuracy with balanced Precision (0.81), Sensitivity, and Specificity; optimized the end-to-end pipeline from image preprocessing to model evaluation.",
    ],
    icon: "🧬",
  },
  {
    title: "BookNook",
    subtitle: "Responsive E-Commerce Web Application",
    tags: ["HTML", "CSS", "JavaScript", "UI/UX"],
    color: "#ff6b6b",
    bullets: [
      "A responsive e-commerce UI with catalog search, filterable dashboards, and secure checkout flows for a seamless book-shopping experience.",
      "Collaborator on this open-source project — contributed front-end components and UX improvements.",
    ],
    icon: "📚",
    github: "#",
    live: "#",
  },
];

export const TIMELINE = [
  {
    year: "Jun 2021 – Nov 2025",
    title: "B.Sc. in Computer Science & Engineering",
    org: "Northern University Bangladesh",
    location: "Dhaka, Bangladesh",
    type: "education",
  },
  {
    year: "Mar 2024 – Jun 2025",
    title: "Vice President",
    org: "NUBCC — Northern University Bangladesh Computer Club",
    location: "Dhaka, Bangladesh",
    type: "leadership",
    bullets: [
      'Successfully organized and led "CSE Day 2024" at NUB, resulting in great success.',
      'Invigilator of "NUBCC Programming Contest – 2024".',
    ],
  },
];

export const CONTACT_INFO = [
  { label: "Email", val: "antorchakraborty2001@gmail.com", href: "mailto:antorchakraborty2001@gmail.com" },
  { label: "LinkedIn", val: "antor-chakraborty", href: "https://www.linkedin.com/in/antor-chakraborty-a8a9192b5/" },
  { label: "Location", val: "Dakshinkhan, Dhaka-1230, BD", href: null },
  { label: "Phone", val: "(+880) 1633116968", href: "tel:+8801633116968" },
  { label: "GitHub", val: "AntorChakraborty2001", href: "https://github.com/AntorChakraborty2001" },
];

export const REFERENCES = [
  { name: "Simon Bin Akter", role: "Lecturer, Dept. of CSE", org: "Northern University Bangladesh", email: "simon.akter@nub.ac.bd", phone: "(+880) 1622-030245" },
  { name: "Rumman Ahmed Prodhan", role: "Lecturer, Dept. of CSE", org: "Northern University Bangladesh", email: "rumman.nub@gmail.com", phone: "(+880) 1521-429847" },
];

export const STATS = [
  ["2", "Years of ML"],
  ["2+", "Projects Built"],
  ["85%", "Best Accuracy"],
];
