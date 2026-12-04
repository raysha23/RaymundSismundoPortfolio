import type { PortfolioData } from "../types";

// Everything visible on the site is edited here.
// Items marked "placeholder" should be replaced with your own information or files.
export const portfolio: PortfolioData = {
  name: "Raymund Sismundo",
  initials: "RS",
  role: "Full-Stack Developer | Freelance Software Developer",
  tagline: "Building practical digital solutions through technology.",
  intro:
    "I build modern websites and custom software solutions that help businesses simplify their operations, improve workflows, and manage their daily activities more efficiently.",
  location: "Based in Cebu, Philippines",
  availability: "Open to Freelance Projects",
  email: "css.raymund@gmail.com", // placeholder — replace with your email
  facebook: "https://www.facebook.com/raysha23", // placeholder — replace with your profile
  github: "https://github.com/raysha23",
  portrait: "/images/profile/profile.jpg",
  resumeFile: "/resume/Raymund-Sismundo-Resume.pdf",

  about: [
    `Hi! I'm Raymund, a Full-Stack Developer based in Cebu, Philippines.`,
    `I enjoy developing software solutions that solve real-world problems. My experience includes building business management systems, developing frontend and backend applications, designing databases, and deploying applications for actual business operations.`,
    `One of my most valuable experiences has been independently developing and maintaining a production booking and management system for a real business.`,
    `I am continuously improving my technical skills, exploring new technologies, and looking for opportunities to collaborate with businesses and fellow developers.`,
  ],
  characteristics: [
    "Full-Stack Development",
    "Problem Solving",
    "Database Design",
    "Business Process Automation",
    "System Deployment and Maintenance",
  ],

  socials: [
    { label: "GitHub", url: "https://github.com/raysha23", icon: "github" },
    { label: "Facebook", url: "https://www.facebook.com/", icon: "facebook" },
    { label: "Email", url: "mailto:raymund@example.com", icon: "mail" },
  ],

  services: [
    {
      title: "Website Development",
      description:
        "Develop responsive and modern websites for businesses, organizations, and individuals.",
      icon: "globe",
    },
    {
      title: "Custom Business Systems",
      description:
        "Build customized systems for booking, inventory, sales, financial monitoring, and business management.",
      icon: "layers",
    },
    {
      title: "Database Development",
      description:
        "Design, structure, and integrate databases for reliable and organized business applications.",
      icon: "database",
    },
    {
      title: "System Maintenance and Improvement",
      description:
        "Provide technical support, bug fixing, feature improvements, and ongoing system maintenance.",
      icon: "tools",
    },
  ],

  projects: [
    {
      id: "jojos-lechon",
      title: "Jojo's Lechon Booking and Management System",
      category: "Professional / Real-world",
      summary:
        "Developed and deployed a booking and management system for Jojo's Lechon, helping the business manage customer bookings, orders, payments, inventory, and daily operations. It includes a daily settlement module for sales, collections, expenses, and financial summaries.",
      functionalities: [
        "Booking and order management",
        "Customer and payment management",
        "Inventory management for lechon and belly products",
        "Order tracking and management workflows",
        "Daily sales monitoring and settlement summaries",
        "Expense recording and categorization",
        "Collection and previous payment tracking",
        "Administrative and encoder functionalities",
      ],
      responsibilities: [
        "Full-stack development",
        "Frontend development using React",
        "Backend API development using ASP.NET Core Web API",
        "Database design and management using SQL Server",
        "Daily settlement module development",
        "Production deployment and system maintenance",
      ],
      technologies: [
        "React",
        "JavaScript",
        "Tailwind CSS",
        "C#",
        "ASP.NET Core Web API",
        "Entity Framework Core",
        "SQL Server",
      ],
      screenshots: [
        "/images/Jojo%27s%20Lechon/1.png",
        "/images/Jojo%27s%20Lechon/2.png",
        "/images/Jojo%27s%20Lechon/3.png",
      ],
      // Paste the deployed URL here to activate the "View Live" button.
      liveUrl: "https://jojolechon.runasp.net/",
      note: "The daily settlement module is part of this single production system, not a separate client project.",
    },
    // {
    //   id: 'barcode-attendance',
    //   title: 'Student Barcode Monitoring System',
    //   category: 'Professional / Real-world',
    //   summary:
    //     'A paid client project that automates school attendance and record management using barcode IDs and a barcode scanner. It handles in/out logging for students and employees and replaces manual attendance recording.',
    //   functionalities: [
    //     'Barcode-based check-in and check-out for students and employees',
    //     'Automated attendance logging with timestamps',
    //     'Student and employee record management',
    //     'In/out monitoring and attendance history',
    //     'Attendance record lookup and filtering',
    //   ],
    //   contributions: [
    //     'Developed the frontend using React, TypeScript, and Tailwind CSS',
    //     'Built backend APIs with the Laravel framework',
    //     'Designed and integrated PostgreSQL database tables for attendance records',
    //     'Implemented the barcode scanning flow for in/out logging',
    //     'Participated in system testing and feature improvements',
    //   ],
    //   technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Laravel', 'PostgreSQL'],
    //   screenshots: [
    //     '/images/StudentBarcode/1.png',
    //     '/images/StudentBarcode/2.png',
    //     '/images/StudentBarcode/3.png',
    //   ],
    //   note: 'Paid client project for a school. Teachers gave positive feedback after it was used.',
    // },
    {
      id: "server-monitoring",
      title: "Server Monitoring System",
      category: "Internship",
      summary:
        "Developed a server monitoring system during my internship at CoreDev Solutions Inc., working across frontend and backend features to manage and display server-related information.",
      contributions: [
        "Developed frontend interfaces using React",
        "Worked on backend functionalities using Laravel",
        "Integrated application data with PostgreSQL",
        "Participated in system development, testing, and improvements",
      ],
      technologies: ["Laravel", "React", "PostgreSQL"],
    },

    // Draft academic entries — review details and add your actual tech stack.
    {
      id: "seminar-booking-system",
      title: "Seminar Booking System",
      category: "Academic",
      summary:
        "An academic web application that helps administrators manage seminars, organize event schedules, track participants, and monitor system activity from a single admin portal.",
      functionalities: [
        "Seminar creation and schedule management",
        "Participant booking and capacity tracking",
        "Dashboard with upcoming seminars and recent activity",
        "Activity logs for monitoring admin actions",
        "User management for administrator accounts",
      ],
      contributions: [
        "Developed the admin portal and its core seminar management features",
        "Built dashboard views for upcoming seminars and recent system activity",
        "Implemented activity logging and user management modules",
        "Deployed the application to a live hosting environment",
      ],
      technologies: [
        "C#",
        "ASP.NET Core MVC",
        "Entity Framework Core",
        "SQL Server",
        "Razor",
      ],
      screenshots: [
        "/images/SeminarBooking/dashboard.png",
        "/images/SeminarBooking/serminar.png",
        "/images/SeminarBooking/about.png",
      ],
      liveUrl: "https://sismundo.runasp.net",
      note: "Academic project built to practice full-stack web development and solve a real record-keeping problem for seminar management.",
    },
    {
      id: "student-information-system",
      title: "Student Information System",
      category: "Academic",
      summary:
        "A Windows Forms desktop application for managing student records and school-related information. It provides a structured interface for adding, viewing, searching, and maintaining student profiles.",
      functionalities: [
        "Student profile and record management",
        "Enrollment and student information handling",
        "Search and filtering of student records",
        "Desktop-based data entry and updates",
      ],
      contributions: [
        "Built the desktop application using C# and Windows Forms",
        "Designed the forms and navigation flow for managing student records",
        "Implemented record entry, viewing, and search features",
      ],
      technologies: ["C#", "Windows Forms", "Microsoft Visual Studio"],
      screenshots: [
        "/images/StudentInformationSystem/1.png",
        "/images/StudentInformationSystem/2.png",
        "/images/StudentInformationSystem/3.png",
      ],
      note: "Academic project focused on practicing desktop application development and structured record management.",
    },
    {
      id: "mini-lonely-survivor",
      title: "MiniLonelySurvivor",
      category: "Academic",
      summary:
        "Academic game project inspired by the mobile survival genre, focused on gameplay mechanics and interactive controls.",
      functionalities: [
        "Player movement and controls",
        "Survival gameplay loop",
        "Score and progress tracking",
      ],
      technologies: [],
    },
    {
      id: "shopless",
      title: "ShopLess",
      category: "Academic",
      summary:
        "A simple e-commerce website built with Node.js, HTML, Tailwind CSS, and JavaScript. It provides a clean storefront for browsing products, managing a shopping cart, and moving through the buying flow.",
      functionalities: [
        "Product listing and browsing",
        "Shopping cart handling",
        "Responsive storefront layout",
        "Simple checkout flow",
      ],
      contributions: [
        "Built the storefront pages using HTML, Tailwind CSS, and JavaScript",
        "Set up the Node.js application to serve the site",
        "Implemented product browsing and cart interactions",
      ],
      technologies: ["Node.js", "JavaScript", "Tailwind CSS", "HTML5"],
      screenshots: [
        "/images/ShopLess/1.png",
        "/images/ShopLess/2.png",
        "/images/ShopLess/3.png",
      ],
      note: "Academic e-commerce project covering the core customer flow of an online shop.",
    },
    {
      id: "ragnarok-game-clone",
      title: "Ragnarok Game Clone",
      category: "Academic",
      summary:
        "A Windows Forms desktop application that wraps a Ragnarok Online-inspired game clone. The game itself is built with JavaScript, HTML, and CSS, then embedded inside the desktop app using WebView2.",
      functionalities: [
        "Ragnarok Online-inspired game interface",
        "Character movement and in-game controls",
        "Gameplay flow recreated as a learning exercise",
        "Web game hosted inside a desktop application",
      ],
      contributions: [
        "Built the game interface with JavaScript, HTML, and CSS",
        "Developed the Windows Forms host application",
        "Embedded and displayed the web game using WebView2",
      ],
      technologies: [
        "C#",
        "Windows Forms",
        "WebView2",
        "JavaScript",
        "HTML5",
        "CSS3",
      ],
      screenshots: [
        "/images/RagnarokGameClone/1.png",
        "/images/RagnarokGameClone/2.png",
        "/images/RagnarokGameClone/3.png",
        "/images/RagnarokGameClone/4.png",
        "/images/RagnarokGameClone/5.png",
      ],
      note: "Academic project recreating core mechanics of Ragnarok Online as a learning exercise in game and desktop development.",
    },
    {
      id: "clinic-chatbot",
      title: "Clinic Chatbot",
      category: "Academic",
      summary:
        "A web-based clinic assistant designed for ACT students. Students can talk to the clinic chatbot and check the schedules of doctors and nurses, making common clinic inquiries faster and easier.",
      functionalities: [
        "Conversational chat interface for clinic inquiries",
        "Doctor and nurse schedule viewing",
        "Quick answers to common clinic questions",
        "Student-friendly web interface",
      ],
      contributions: [
        "Built the chat interface and page layout with HTML and CSS",
        "Implemented the interactive chatbot behavior using JavaScript",
        "Organized the doctor and nurse schedule display",
      ],
      technologies: ["JavaScript", "HTML5", "CSS3"],
      // screenshots: [
      //   "/images/Clinic-Chatbot/1.png",
      //   "/images/Clinic-Chatbot/2.png",
      //   "/images/Clinic-Chatbot/3.png",
      // ],
      note: "Academic project designed around the daily clinic needs of ACT students.",
    },
    {
      id: "hydrocontrol",
      title: "HydroControl",
      category: "Academic",
      summary:
        "An IoT-based dam gate control system built with an ESP32 and C++. The ESP32 hosts a small web application on its own Wi-Fi network, so a device can connect to it, open the controller through the ESP32 IP address, and open or close the dam gates in real time.",
      functionalities: [
        "ESP32-hosted Wi-Fi access point",
        "Browser-based dam gate controller reachable through the ESP32 IP address",
        "Open and close dam gates in real time",
        "Hardware control driven by C++ firmware",
      ],
      contributions: [
        "Programmed the ESP32 firmware using C++",
        "Built the web controller with JavaScript, HTML, and CSS",
        "Connected the web interface to the ESP32 gate controls",
        "Created the IoT concept from hardware to browser interface",
      ],
      technologies: ["C++", "ESP32", "IoT", "JavaScript", "HTML5", "CSS3"],
      // screenshots: [
      //   "/images/HydroControl/1.png",
      //   "/images/HydroControl/3.png",
      // ],
      video: "/images/HydroControl/2video.mp4",
      note: "Academic IoT project demonstrating hardware control through a web app served directly by the ESP32.",
    },

    // Draft personal entries — review details and add your actual tech stack.
    {
      id: "basketball-scoreboard",
      title: "Basketball Scoreboard",
      category: "Personal Project",
      summary:
        "Personal project for tracking basketball scores and displaying game information digitally.",
      functionalities: [
        "Score tracking",
        "Game clock",
        "Team and player display",
      ],
      technologies: [],
    },
    {
      id: "pycc-website",
      title: "Parish Youth Coordination Council (PYCC) Website",
      category: "Personal Project",
      summary:
        "Personal website project for the Parish Youth Coordination Council, built to share organization information and updates.",
      functionalities: [
        "Organization profile pages",
        "Activity and event updates",
        "Contact information",
      ],
      technologies: [],
    },
  ],

  skillGroups: [
    {
      title: "Frontend",
      icon: "code",
      skills: ["React", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      title: "Backend",
      icon: "server",
      skills: ["C#", "ASP.NET Core Web API", "Laravel"],
    },
    {
      title: "Database",
      icon: "database",
      skills: ["Microsoft SQL Server", "PostgreSQL", "MySQL"],
    },
    {
      title: "Tools and Development",
      icon: "tools",
      skills: ["Git", "GitHub", "Visual Studio Code", "Postman", "Vite"],
    },
  ],

  experience: [
    {
      role: "Software Developer",
      organization: "Jojo's Lechon",
      period: "2026 Apr – Present", // placeholder dates
      context: "Real Business System Development",
      points: [
        "Developed and deployed a booking and management system.",
        "Developed inventory and daily settlement functionalities.",
        "Managed frontend, backend, and database development.",
        "Handled production deployment and system maintenance.",
        "Worked with actual business requirements and operational workflows.",
      ],
    },
    {
      role: "Intern Developer",
      organization: "CoreDev Solutions Inc.",
      period: "2026 Jun – 2026 Sept", // placeholder dates
      context: "250 Hours of Internship",
      points: [
        "Developed a server monitoring system using Laravel, React, and PostgreSQL.",
        "Built frontend interfaces and backend functionalities.",
        "Designed and integrated database structures.",
        "Participated in system testing and feature improvements.",
      ],
    },
  ],

  education: {
    school: "Asian College of Technology",
    degree: "Bachelor of Science in Computer Science",
    period: "Expected Graduation: 2027",
  },

  achievements: [
    {
      title: "Dean's Lister",
      detail: "2025",
      icon: "award",
    },
    {
      title: "Champion — School Programming Competition",
      detail: "2025",
      icon: "trophy",
    },
    {
      title: "Participant — Cash 30 Hackathon",
      detail: "Professional activity",
      icon: "users",
    },
  ],

  navigation: [
    { label: "Home", href: "#home", icon: "home" },
    { label: "About", href: "#about", icon: "user" },
    { label: "Services", href: "#services", icon: "layers" },
    { label: "Projects", href: "#projects", icon: "grid" },
    { label: "Skills", href: "#skills", icon: "code" },
    { label: "Experience", href: "#experience", icon: "briefcase" },
    { label: "Achievements", href: "#achievements", icon: "award" },
    { label: "Contact", href: "#contact", icon: "mail" },
  ],
};
