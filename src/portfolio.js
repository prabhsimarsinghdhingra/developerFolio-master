/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation
import patentIcon from "./assets/images/patentIcon.png";
import iitRoparLogo from "./assets/images/iitRoparLogo.png";
import deeplearningIcon from "./assets/images/deeplearningIcon.png";
import ibmIcon from "./assets/images/ibmIcon.png";
import azureIcon from "./assets/images/azureIcon.png";
import googleAssistantLogo from "./assets/images/googleAssistantLogo.webp";
import metaIcon from "./assets/images/metaIcon.png";
import nullChapterLogo from "./assets/images/nullChapterLogo.png";
import manipalLogo from "./assets/images/manipalLogo.png";

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Prabhsimar Singh Dhingra",
  title: "Hi all, I'm Prabhsimar",
  subTitle: emoji(
    "AI Engineer | Machine Learning & Cloud Developer\n\nResults-driven Computer Science student with experience in AI, Machine Learning, MLOps, Cloud Computing, and web & Mobile App Development. Skilled in production-grade ML pipelines, deep learning models, and real-time sensor systems. Completed research internship at IIT Ropar, developing an AI-powered chemical structure segmentation system using Mask R-CNN."
  ),
  resumeLink:
    "", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/prabhsimar-dhingra", // Update with your GitHub username
  linkedin: "https://www.linkedin.com/in/prabhsimar-singh-dhingra/",
  gmail: "prabhsimarsinghdhingra@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "SOFTWARE ENGINEER SPECIALIZING IN AI/ML, FULL-STACK DEVELOPMENT, AND DATA ANALYTICS",
  skills: [
    emoji("Develop and deploy Machine Learning models for text-to-image generation, NLP, and Computer Vision"),
    emoji("Build scalable web applications with Python, React, Flask, and TensorFlow"),
    emoji("Design and implement real-time data systems and AI-driven applications"),
    emoji("Lead technical teams and provide mentorship in emerging technologies"),
    emoji("Production-grade ML pipelines, deep learning models, and real-time sensor systems"),
    emoji("Cloud: Azure ML, Azure Functions, Blob/Queue/Table Storage, SQL Database"),
    emoji("Mobile & Web: Android (Kotlin), Flutter, OSMDroid, ViewModel Architecture"),
    emoji("Tools: TensorFlow, PyTorch, Keras, Scikit-learn, FastAPI, ROS2, Gazebo, CrewAI, n8n, make, Docker, AutoGPT, Kubernetes, Tableau, Power BI")
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    { skillName: "Python", fontAwesomeClassname: "fab fa-python" },
    { skillName: "Java", fontAwesomeClassname: "fab fa-java" },
    { skillName: "Kotlin", fontAwesomeClassname: "fab fa-java" },
    { skillName: "C", fontAwesomeClassname: "fas fa-code" },
    { skillName: "Dart", fontAwesomeClassname: "fab fa-dart" },
    { skillName: "JavaScript", fontAwesomeClassname: "fab fa-js" },
    { skillName: "Node.js", fontAwesomeClassname: "fab fa-node-js" },
    { skillName: "Nest.js", fontAwesomeClassname: "fas fa-server" },
    { skillName: "PostgreSQL", fontAwesomeClassname: "fas fa-database" },
    { skillName: "MongoDB", fontAwesomeClassname: "fas fa-database" },
    { skillName: "TensorFlow", fontAwesomeClassname: "fas fa-brain" },
    { skillName: "PyTorch", fontAwesomeClassname: "fas fa-brain" },
    { skillName: "Keras", fontAwesomeClassname: "fas fa-brain" },
    { skillName: "Scikit-learn", fontAwesomeClassname: "fas fa-brain" },
    { skillName: "FastAPI", fontAwesomeClassname: "fas fa-bolt" },
    { skillName: "ROS2", fontAwesomeClassname: "fas fa-robot" },
    { skillName: "Gazebo", fontAwesomeClassname: "fas fa-cube" },
    { skillName: "CrewAI", fontAwesomeClassname: "fas fa-users" },
    { skillName: "n8n", fontAwesomeClassname: "fas fa-network-wired" },
    { skillName: "make", fontAwesomeClassname: "fas fa-cogs" },
    { skillName: "Docker", fontAwesomeClassname: "fab fa-docker" },
    { skillName: "AutoGPT", fontAwesomeClassname: "fas fa-robot" },
    { skillName: "Kubernetes", fontAwesomeClassname: "fas fa-server" },
    { skillName: "Tableau", fontAwesomeClassname: "fas fa-chart-bar" },
    { skillName: "Power BI", fontAwesomeClassname: "fas fa-chart-pie" },
    { skillName: "ReactJS", fontAwesomeClassname: "fab fa-react" },
    { skillName: "HTML5", fontAwesomeClassname: "fab fa-html5" },
    { skillName: "CSS3", fontAwesomeClassname: "fab fa-css3-alt" },
    { skillName: "Sass", fontAwesomeClassname: "fab fa-sass" },
    { skillName: "Git", fontAwesomeClassname: "fab fa-git" },
    { skillName: "GitHub", fontAwesomeClassname: "fab fa-github" }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "Manipal Institute of Technology",
      logo: require("./assets/images/manipalLogo.png"),
      subHeader: "Bachelor of Technology in Computer Science and Engineering",
      duration: "2023 – 2027",
      desc: "Pursuing comprehensive education in computer science with focus on machine learning, artificial intelligence, and software engineering. Developing expertise in cutting-edge technologies and practical applications.",
      descBullets: [
        "Specializing in AI/ML, Full-Stack Development, and Data Analytics",
        "Actively working on projects involving Deep Learning, NLP, and Computer Vision"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Machine Learning & AI", //Insert stack or technology you have experience in
      progressPercentage: "85%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Full-Stack Development",
      progressPercentage: "80%"
    },
    {
      Stack: "Python & Data Science",
      progressPercentage: "90%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const industrialExperiences = {
  display: true, //Set it to true to show workExperiences Section
  title: "Industrial Experience & Side Hustles",
  experience: [
    {
      role: "LLM Engineer Intern",
      company: "ProcUrPal",
         companylogo: require("./assets/images/procurpal logo.png"),
      companyUrl: "",
      date: "Dec 2025 – Mar 2026",
      desc: "Built AI-driven procurement workflows using LLMs (Claude via AWS Bedrock). Assisted in fine-tuning domain-specific LLMs through prompt engineering and evaluation. Developed scalable backend APIs with NestJS and PostgreSQL. Contributed to full-stack SaaS features using Next.js and AWS in an agile setup.",
      descBullets: [
        "Built AI-driven procurement workflows using LLMs (Claude via AWS Bedrock)",
        "Assisted in fine-tuning domain-specific LLMs through prompt engineering and evaluation",
        "Developed scalable backend APIs with NestJS and PostgreSQL",
        "Contributed to full-stack SaaS features using Next.js and AWS in an agile setup"
      ]
    },
    {
      role: "App Development & UI/UX Intern",
      company: "ElectraWireless",
      companylogo: require("./assets/images/electrawireless logo.png"),
      companyUrl: "",
      date: "Nov 2025 – Present",
      desc: "Assisting in mobile app development and UI/UX flows. Designing wireframes, improving user journey, and testing features. Collaborating with AI teams for app integration and model deployment. Supporting both front-end and back-end development tasks. Conducting research to enhance usability and performance.",
      descBullets: [
        "Assisting in mobile app development and UI/UX flows",
        "Designing wireframes, improving user journey, and testing features",
        "Collaborating with AI teams for app integration and model deployment",
        "Supporting both front-end and back-end development tasks",
        "Conducting research to enhance usability and performance"
      ]
    },
    {
      role: "AI Developer Intern",
      company: "Fraction Labs",
      companylogo: require("./assets/images/fractionLabsLogo.png"),
      companyUrl: "https://github.com/prabhsimarsinghdhingra/fraction-labs-intern-work/",
      date: "February 2025 – April 2025",
      desc: "Built and optimized deep learning features for production systems. Designed scalable ML pipelines and backend AI architecture. Performed dataset preparation, experimentation, and model evaluation. Collaborated with cross-functional teams on AI-driven features.",
      descBullets: [
        "Built and optimized deep learning features for production systems",
        "Designed scalable ML pipelines and backend AI architecture",
        "Performed dataset preparation, experimentation, and model evaluation",
        "Collaborated with cross-functional teams on AI-driven features"
      ]
    },
    {
      role: "AI Research Intern",
      company: "IIT Ropar",
      companylogo: require("./assets/images/iitRoparLogo.png"),
      companyUrl: "https://github.com/prabhsimarsinghdhingra/iit-ropar-internship-",
      date: "Summer 2024",
      desc: "Project: AI-Based Chemical Structure Segmentation from PDF Literature. Built automated pipeline to detect and segment chemical structures from scientific PDFs. Converted PDFs to images using PyMuPDF / pdf2image. Implemented preprocessing: normalization, denoising, augmentation. Trained Mask R-CNN with ResNet backbone for instance segmentation. Added morphological filtering, mask refinement, and NMS. Developed reusable modules for segmentation pipeline. Prepared segmentation masks suitable for SMILES conversion.",
      descBullets: [
        "Built automated pipeline to detect and segment chemical structures from scientific PDFs",
        "Converted PDFs to images using PyMuPDF / pdf2image",
        "Implemented preprocessing: normalization, denoising, augmentation",
        "Trained Mask R-CNN with ResNet backbone for instance segmentation",
        "Added morphological filtering, mask refinement, and NMS",
        "Developed reusable modules for segmentation pipeline",
        "Prepared segmentation masks suitable for SMILES conversion"
      ]
    }
  ]
};

const clubExperiences = {
  display: true, //Set it to true to show workExperiences Section
  title: "College Clubs & Chapters",
  experience: [
    {
      role: "Technical Head",
      company: "Apex Community",
      companylogo: require("./assets/images/apexLogo.png"),
      companyUrl: "https://apex-website-gules.vercel.app/",
      date: "2024 – 2025",
      desc: "Leading the technical team and maintaining the organization's web platform and event management systems. Providing mentorship and handling technical support for campus-wide events and hackathons.",
      descBullets: [
        "Led the technical team and maintained the organization's web platform",
        "Provided mentorship and handled technical support for campus-wide events and hackathons"
      ]
    },
    {
      role: "Graphic Designer",
      company: "NULL-MIT BLR",
      companylogo: require("./assets/images/nullChapterLogo.png"),
      companyUrl: "",
      date: "November 2023 – March 2025",
      desc: "Full-time graphic design role creating visual content and designs for the NULL chapter at MIT Bengaluru. Contributed to branding, event materials, and digital content for the cybersecurity community.",
      descBullets: [
        "Designed visual content for cybersecurity events and workshops",
        "Created branding materials and promotional graphics for the NULL community",
        "Collaborated with the team to develop engaging digital content"
      ]
    },
    {
      role: "Executive Secretary",
      company: "SDG CLUB-MIT BLR",
      companylogo: require("./assets/images/sdgLogo.png"),
      companyUrl: "",
      date: "April 2025 – August 2025",
      desc: "Full-time Executive Secretary role at SDG Club MIT Bengaluru, working towards promoting Sustainable Development Goals and organizing initiatives aligned with UN SDG objectives.",
      descBullets: [
        "Coordinated and organized club events and workshops focused on sustainability",
        "Managed communications and documentation for SDG initiatives",
        "Collaborated with team members to implement projects promoting environmental and social awareness"
      ]
    },
    {
      role: "Vice President Public Relations",
      company: "Toastmania",
      companylogo: require("./assets/images/toastmaniaLogo.png"),
      companyUrl: "",
      date: "September 2024 – July 2025",
      desc: "Full-time Vice President Public Relations at Toastmania, MIT Bengaluru's premier public speaking and leadership club. Leading communications strategy and member engagement initiatives.",
      descBullets: [
        "Led public relations and communications strategy for club events and activities",
        "Developed speaking and leadership skills through structured Toastmasters programs",
        "Managed member engagement and coordinated outreach initiatives",
        "Organized and hosted public speaking workshops and networking events"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "INNOVATIVE PROJECTS THAT DEMONSTRATE MY TECHNICAL EXPERTISE",
  projects: [
    {
      image: require("./assets/images/speedcareLogo.png"),
      projectName: "SPEEDY CARE – Smart Emergency Response System",
      projectDesc: "Real-time ambulance dispatch with Flutter front-end and GPS tracking. Hardware module with vitals sensing, injuries labeling, pain scoring. Multilingual communication and AR navigation integration.",
      footerLink: []
    },
    {
      image: require("./assets/images/iitRoparLogo.png"),
      projectName: "AI-Based Chemical Structure Segmentation",
      projectDesc: "Software to detect and segment molecular structures from scientific papers using image processing and ML models. Applied to polymer discovery research for fuel cells.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/prabhsimarsinghdhingra/iit-ropar-internship-"
        }
      ]
    },
    {
      image: require("./assets/images/mlModelIcon.png"),
      projectName: "Machine Learning Models Portfolio",
      projectDesc: "Built and evaluated ML models for lung cancer detection, suicide analysis in India, and solar power optimization. Applied advanced techniques in healthcare and energy analytics.",
      footerLink: [
        {
          name: "View on GitHub",
          url: "https://github.com/prabhsimarsinghdhingra/ml_models"
        }
      ]
    },
    {
      image: require("./assets/images/webDevLogo.png"),
      projectName: "Web Development Projects",
      projectDesc: "Developed and deployed responsive front-end websites including Suvidha Foundation, Apex Community, and Tech Solstice using HTML, CSS, JavaScript, and modern frameworks. Built scalable REST API with FastAPI for MIT-BLR fests.",
      footerLink: [
        {
          name: "View Fest-API on GitHub",
          url: "https://github.com/k-srivastava/Fest-API/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  achievementsCards: [
    {
      title: "FINALIST – Blueprint 2025, IIT Delhi",
      subtitle: "Top national-level innovation competition",
      image: require("./assets/images/Indian_Institute_of_Technology_Delhi_Logo.svg.png"),
      imageAlt: "Blueprint IIT Delhi Logo",
      footerLink: []
    },
    {
      title: "InternNation Leadership Tour",
      subtitle: "Chosen among top 45 delegates out of 25,000+ applicants",
      image: require("./assets/images/internnation leadership tour logo.png"),
      imageAlt: "InternNation Logo",
      footerLink: []
    },
    {
      title: "Girlsscript summer of code 2024 Contributor",
      subtitle: "Open source contributor",
      image: require("./assets/images/GSSOC LOGO.jpeg"),
      imageAlt: "Girlsscript Logo",
      footerLink: []
    },
    {
      title: "Women Safety Device (Wearable Smart Band/Watch) – Patent published",
      subtitle: "Patent published for innovative wearable safety device",
      image: patentIcon,
      imageAlt: "Patent Logo",
      footerLink: [ { name: "View Patent", url: "" } ]
    },
  ],
  title: emoji("Achievements And Certifications  "),
  subtitle:
    "Professional Certifications and Academic Achievements that showcase my expertise in technology and research!",
  certifications: [
    {
      title: "Neural Networks and Deep Learning",
      subtitle:
        "DeepLearning.AI Certification - Specialized in neural networks, backpropagation, and deep learning architectures.",
      image: require("./assets/images/deeplearningIcon.png"),
      imageAlt: "DeepLearning.AI Logo",
      footerLink: [
        {
          name: "View Certification",
          url: ""
        }
      ]
    },
    {
      title: "Python for Data Science, AI & Development",
      subtitle:
        "IBM Certification covering Python programming fundamentals, data science libraries, and AI/ML development skills.",
      image: require("./assets/images/ibmIcon.png"),
      imageAlt: "IBM Python Logo",
      footerLink: [
        {
          name: "View Certification",
          url: "/certificates/CourseraPython.pdf"
        }
      ]
    },
    {
      title: "Artificial Intelligence on Microsoft Azure",
      subtitle:
        "Microsoft Certification covering AI fundamentals, machine learning models, and cloud-based AI solutions on Azure platform.",
      image: require("./assets/images/azureIcon.png"),
      imageAlt: "Microsoft Azure AI Logo",
      footerLink: [
        {
          name: "View Certification",
          url: "/certificates/CourseraAzureAI.pdf"
        }
      ]
    },
    {
      title: "Foundations of Cybersecurity - Google",
      subtitle: "Google Certification covering cybersecurity fundamentals, threat detection, and security best practices.",
      image: require("./assets/images/googleAssistantLogo.webp"),
      imageAlt: "Google Cybersecurity Logo",
      footerLink: [
        {
          name: "View Certification",
          url: "/certificates/CourseraCybersecurity.pdf"
        }
      ]
    },
    {
      title: "Introduction to Front-End Development - Meta",
      subtitle: "Meta Certification covering modern front-end development practices, responsive design, and web accessibility.",
      image: require("./assets/images/metaIcon.png"),
      imageAlt: "Meta Front-End Logo",
      footerLink: [
        {
          name: "View Certification",
          url: "/certificates/CourseraMETA.pdf"
        }
      ]
    },
    {
      title: "NULL Chapter - Graphic Design Certificate",
      subtitle: "Certificate of recognition for contributions as Graphic Designer at NULL-MIT BLR chapter. Created visual content for cybersecurity events and community initiatives.",
      image: require("./assets/images/nullChapterLogo.png"),
      imageAlt: "NULL Chapter Logo",
      footerLink: [
        {
          name: "View Certificate",
          url: "/certificates/NullCertificate.png"
        }
      ]
    },
    {
      title: "Falak IT Organizing Committee - Tech Head",
      subtitle: "Certificate of recognition as IT Head for Falak, the annual cultural fest at MIT Bengaluru. Led the technical team in building and organizing the official fest website and managing technical operations.",
      image: require("./assets/images/manipalLogo.png"),
      imageAlt: "Falak Fest Logo",
      footerLink: [
        {
          name: "View Certificate",
          url: "/certificates/FalakITOCCertificate.png"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    // Add your blog posts here
  ],
  display: false // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    // Add your talks/presentations here
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    // Add your podcast links here
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section

// Resume section removed as requested

const contactInfo = {
  title: emoji("Contact Me "),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91-7204846445",
  email_address: "prabhsimarsinghdhingra@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  industrialExperiences,
  clubExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable
};
