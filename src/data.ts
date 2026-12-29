const env = import.meta.env;
export const person = {
  name: "Ayush Shukla",
  location: "Bhubaneswar, India",
  education: "B.Tech in Computer Science Engineering",
  college: "ITER, Siksha 'O' Anusandhan (SOA)",
  status: "Learning and Building",
  specialization: "Full Stack Development & AI",
  roles: [
    "Software Developer",
    "Python Developer",
    "Full Stack Developer",
    "AI & ML Enthusiast",
    "Problem Solver",
  ],
  intro:
    "A Computer Science Engineering student passionate about building intelligent applications, solving real-world problems and turning ideas into meaningful digital experiences.",
  about:
    "I am a Computer Science Engineering student at ITER, Siksha 'O' Anusandhan, with a strong interest in software development, artificial intelligence and machine learning. I enjoy exploring new technologies and building practical applications that solve real-world problems. My goal is to become a skilled software engineer who creates impactful and innovative solutions.",
  interests: [
    "Programming",
    "Artificial Intelligence",
    "Gaming",
    "Problem Solving",
    "Exploring New Technologies",
  ],
  email: env.VITE_EMAIL || "",
  github: env.VITE_GITHUB || "",
  linkedin: env.VITE_LINKEDIN || "",
  instagram: env.VITE_INSTAGRAM || "",
  leetcode: env.VITE_LEETCODE || "",
  form: env.VITE_FORMSPREE_ID || "",
};
export const sections = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Certificates",
  "Education",
  "GitHub",
  "Contact",
];
export const skills: Record<string, string> = {
  "Programming Languages": "Python|Java|C|JavaScript",
  "Frontend Development": "HTML5|CSS3|JavaScript|React|Tailwind CSS",
  "Backend Development": "Django|Flask|REST APIs",
  Database: "MySQL|SQLite|PostgreSQL",
  "AI & Machine Learning": "Machine Learning|OpenCV|NumPy|Pandas|Scikit-learn",
  "Developer Tools": "Git|GitHub|VS Code|Linux|Jupyter Notebook",
  "Core Computer Science":
    "Data Structures and Algorithms|Operating Systems|Computer Networks|DBMS|Object-Oriented Programming",
};
export const learning: string[] = [];
export const descriptions =
  "Scripting, data and backend services|Class-based applications on the JVM|Systems programming and memory management|Browser logic and async tasks|Semantic page structure|Responsive layouts and animation|Component-based interfaces|Utility-first styling|Python web framework with ORM|Lightweight Python services|HTTP resources and methods|Relational database queries|Embedded SQL storage|Relational data and advanced queries|Learning patterns from data|Computer vision and image processing|Numerical array operations|Tabular data analysis|Model training and evaluation|Distributed version control|Collaborative repositories|Code editing and debugging|Shell and system tools|Interactive Python experiments|Efficient storage and computation|Processes, scheduling and memory|Protocols and data transfer|Transactions and relational design|Encapsulation, inheritance and polymorphism".split(
    "|",
  );
export const filters = [
  "All",
  "AI & ML",
  "Web Development",
  "Python",
  "Desktop Applications",
];
export interface Project {
  title: string;
  description: string;
  tech: string;
  categories: number[];
  status?: string;
  plans?: string[];
  features?: string[];
  repo?: string;
  demo?: string;
  screens?: string[];
  challenge?: string;
  solution?: string;
  future?: string;
}
export const projects: Project[] = [
  {
    title: "AI-Based Pothole Detection & Severity Estimation",
    description:
      "An intelligent application designed to detect potholes from uploaded road images, estimate damage severity and recommend suitable repair methods.",
    tech: "Python, OpenCV, Flask, HTML, CSS, JavaScript",
    categories: [1, 2, 3],
    status: "Planned features",
    plans: [
      "Image uploading",
      "Automated pothole detection",
      "Severity classification",
      "Damage area estimation",
      "Repair recommendations",
      "Location-based heatmap",
    ],
  },
  {
    title: "ClipGenius AI",
    description:
      "An AI-powered desktop application designed to identify engaging moments from long videos and generate short clips for social media platforms.",
    tech: "Python, PySide6, FFmpeg, AI and Machine Learning",
    categories: [4, 1, 3],
    status: "Planned features",
    plans: [
      "Video processing",
      "Interesting moment detection",
      "Automatic clip generation",
      "Subtitle generation",
      "Preview and approval system",
      "Social media integration",
    ],
  },
  {
    title: "Bike Rental Demand Prediction",
    description:
      "A machine learning project for predicting bike rental demand using historical data and relevant environmental features.",
    tech: "Python, Pandas, NumPy, Scikit-learn, Matplotlib",
    categories: [1, 3],
  },
  {
    title: "Django Blog Application",
    description:
      "A web-based blogging application featuring dynamic content, article publishing and comment management.",
    tech: "Python, Django, HTML, CSS, SQLite",
    categories: [2, 3],
  },
  {
    title: "Text Analyzer",
    description:
      "A Django-based text processing application that allows users to manipulate and analyze text.",
    tech: "Python, Django",
    categories: [2, 3],
    features: [
      "Punctuation removal",
      "Capitalization",
      "Extra space removal",
      "Character counting",
    ],
  },
];
export const categories = [
  "All",
  "Programming",
  "AI & Machine Learning",
  "Cloud Computing",
  "Internships",
  "Workshops",
  "Hackathons",
];
export const certificates: {
  name: string;
  category: string;
  issuer: string;
  date: string;
  id: string;
  image: string;
  logo?: string;
  verify?: string;
  file?: string;
}[] = [];
export const historyItems: {
  title: string;
  organization: string;
  details: string;
}[] = [
  {
    title: person.education,
    organization: person.college,
    details: "Bhubaneswar, Odisha",
  },
];
// Append internships, schools, workshops, hackathons and achievements above.
export const featuredRepos: string[] = [];
