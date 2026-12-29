import type {
    Profile,
    Experience,
    Project,
    SkillGroup,
    Education,
} from "@/types/portfolio";

export const profile: Profile = {
    name: "Justin Rosales",
    title: "CS Student & Developer",
    university: "University of Michigan — Ann Arbor",
    degree: "BSE Computer Science (College of Engineering)",
    bio: "I'm interested in fullstack, infrastructure, and distributed systems. I enjoy learning how software works under the hood and building things that people find useful.",
    email: "justin06.rosales@gmail.com",
    socials: [
        {
            label: "GitHub",
            url: "https://github.com/justinr25",
            icon: "github",
        },
        {
            label: "LinkedIn",
            url: "https://linkedin.com/in/justin-rosales",
            icon: "linkedin",
        },
    ],
};

export const siteDescription =
    "Justin Rosales is a computer science student at the University of Michigan interested in backend development, infrastructure, and distributed systems.";

export const experiences: Experience[] = [
    {
        id: "claws-infrastructure-member",
        role: "Backend Engineer",
        organization:
            "CLAWS (Collaborative Lab for Advancing Work in Space), University of Michigan",
        dateRange: "September 2026 – Present",
        location: "Ann Arbor, MI",
        description:
            "Developing a Go-based UDP telemetry client and gRPC backend hub for the NASA SUITS Challenge",
    },
    {
        id: "mako-frontend-developer",
        role: "Frontend Developer",
        organization: "MAKO Streaming",
        dateRange: "August 2026 – Present",
        location: "Ann Arbor, MI",
        description:
            "Developing film discovery and rewards features for MAKO’s streaming website",
    },
    {
        id: "nurse-friend-dev",
        role: "Software Developer",
        organization: "University of Michigan School of Nursing",
        dateRange: "May 2026 – Present",
        location: "Ann Arbor, MI",
        description:
            "Building an accessible mobile app for family caregivers with React Native and Firebase",
    },
    {
        id: "umich-research-assistant",
        role: "Research Assistant",
        organization:
            "University of Michigan — Civil & Environmental Engineering",
        dateRange: "May 2026 – August 2026",
        location: "Ann Arbor, MI",
        description:
            "Built Python tools to automate data analysis and plotting for atmospheric chemistry research",
    },
];

export const projects: Project[] = [
    {
        id: "minlift",
        name: "MinLift",
        description:
            "A highly opinionated workout app tailored to my personal gym logging workflow, cutting out paywalls and social bloat. Built as a universal iOS and Web app using Expo Router and NativeWind, with Zustand for instant offline tracking and Supabase PostgreSQL.",
        techStack: [
            "Expo",
            "React Native",
            "TypeScript",
            "Supabase",
            "PostgreSQL",
            "NativeWind",
        ],
        featured: true,
        links: {
            github: "https://github.com/justinr25/MinLift",
        },
    },
    {
        id: "splitr",
        name: "Splitr",
        description:
            "A secure expense-splitting web app featuring 100% client-side real-time facial recognition via TensorFlow.js to dynamically track user presence and allocate utility costs, integrated with Auth0 authentication. Won 1st Place for 'Best Use of Auth0' at MHacks 2025.",
        techStack: [
            "Python",
            "Flask",
            "Auth0",
            "Tailwind CSS",
            "TensorFlow.js",
            "face-api.js",
        ],
        featured: true,
        links: {
            devpost: "https://devpost.com/software/splitr-vbt924",
            github: "https://github.com/justinr25/splitr",
        },
    },
    {
        id: "arithmetic-battle",
        name: "Arithmetic Battle",
        description:
            "A real-time competitive mental math duel game where players race head-to-head solving arithmetic problems within a 120-second time limit using deterministic seeded problem generation for fairness.",
        techStack: ["React", "TypeScript", "Tailwind CSS", "Firebase"],
        featured: true,
        links: {
            github: "https://github.com/justinr25/arithmetic-battle",
            live: "https://arithmetic-battle.vercel.app/",
        },
    },
    {
        id: "flappy-bird-ai",
        name: "Flappy Bird AI",
        description:
            "A neuroevolution simulation in Python evolving feedforward neural networks via the NEAT algorithm to play Flappy Bird autonomously, surpassing human-level consistency within 10 generations of 50 agents.",
        techStack: ["Python", "Pygame", "NEAT", "NumPy", "Matplotlib"],
        featured: true,
        links: {
            github: "https://github.com/justinr25/flappy-bird-ai",
        },
    },
    {
        id: "scratchpad",
        name: "Scratchpad",
        description:
            "A full-stack notes web application built on the MERN stack featuring client-side SPA routing, dynamic per-IP rate limiting via Upstash Redis, and a modern responsive UI styled with Tailwind CSS v4 and DaisyUI v5.",
        techStack: [
            "React",
            "Express",
            "MongoDB",
            "Redis",
            "Tailwind CSS",
            "DaisyUI",
        ],
        featured: false,
        links: {
            github: "https://github.com/justinr25/scratchpad",
            live: "https://scratchpad-ur89.onrender.com/",
        },
    },
    {
        id: "web-image-scraper",
        name: "Web Image Scraper",
        description:
            "A lightweight, full-stack web application that autonomously scrapes, extracts lazy-loaded image assets from user-provided URLs, and manages media downloads with SQLite and a Bootstrap interface.",
        techStack: ["Python", "Flask", "SQLite", "HTML", "Bootstrap"],
        featured: false,
        links: {
            github: "https://github.com/justinr25/web-image-scraper",
        },
    },
    {
        id: "sudoku-solver",
        name: "Sudoku Solver",
        description:
            "A responsive web-based puzzle solver and generator featuring a step-by-step backtracking visualizer that animates algorithmic decision-making and solution discovery in real time.",
        techStack: ["HTML", "CSS", "JavaScript", "Algorithms"],
        featured: false,
        links: {
            github: "https://github.com/justinr25/sudoku-solver",
            live: "https://justinr25.github.io/sudoku-solver/",
        },
    },
    {
        id: "pokemon-battle-simulator",
        name: "Pokémon Battle Simulator",
        description:
            "A turn-based battle simulator that fetches live combat stats and move pools from the PokéAPI with animated combat transitions and dynamic health bars via GSAP. Helped me learn basic HTML, CSS, JavaScript, and how to incorporate external web APIs.",
        techStack: ["HTML", "CSS", "JavaScript"],
        featured: false,
        links: {
            github: "https://github.com/justinr25/pokemon-battle-simulator",
            live: "https://justinr25.github.io/pokemon-battle-simulator/",
        },
    },
    {
        id: "flappy-circle",
        name: "Flappy Circle",
        description:
            "A responsive 2D arcade game built with HTML5 Canvas and vanilla JavaScript featuring custom gravity kinematics, collision detection, and persistent high scores via localStorage. Helped me learn HTML, CSS, and object-oriented programming with JavaScript",
        techStack: ["HTML", "CSS", "JavaScript", "Canvas API"],
        featured: false,
        links: {
            github: "https://github.com/justinr25/flappy-circle",
            live: "https://justinr25.github.io/flappy-circle/",
        },
    },
    {
        id: "pygame-flappy-bird",
        name: "Pygame Flappy Bird",
        description:
            "A modular object-oriented 2D desktop game in Python using Pygame, featuring dynamic collision detection, responsive fullscreen scaling, and persistent high scores. Helped me learn object-oriented programming in Python, and how to code game logic.",
        techStack: ["Python", "Pygame"],
        featured: false,
        links: {
            github: "https://github.com/justinr25/pygame-flappy-bird",
        },
    },
    {
        id: "todo-list",
        name: "Todo List",
        description:
            "A responsive task management web application with priority tagging, due date scheduling, active filter controls, and persistent browser storage synchronization. Helped me learn basic HTML, CSS, and JavaScript basics.",
        techStack: ["HTML", "CSS", "JavaScript"],
        featured: false,
        links: {
            github: "https://github.com/justinr25/todo-list",
            live: "https://justinr25.github.io/todo-list/",
        },
    },
];

export const skillGroups: SkillGroup[] = [
    {
        category: "Languages",
        skills: ["TypeScript", "Python", "C/C++", "JavaScript"],
    },
    {
        category: "Frameworks & Libraries",
        skills: [
            "React",
            "React Native",
            "Tailwind CSS",
            "DaisyUI",
            "TensorFlow.js",
            "PyTorch",
            "OpenCV",
            "NumPy",
            "Pandas",
        ],
    },
    {
        category: "Backend & Databases",
        skills: [
            "Node.js",
            "Express",
            "Flask",
            "PostgreSQL",
            "Supabase",
            "MongoDB",
            "SQLite",
            "Redis",
            "Firebase",
            "Auth0",
        ],
    },
    {
        category: "Tools & Other",
        skills: [
            "Git",
            "GitHub",
            "Neovim",
            "Vercel",
            "Render",
            "Postman",
            "ROS",
        ],
    },
];

export const education: Education[] = [
    {
        id: "umich",
        school: "University of Michigan",
        degree: "BSE Computer Science",
        location: "Ann Arbor, MI",
        coursework: [
            "EECS 485: Web Systems",
            "EECS 489: Computer Networks",
            "EECS 484: Database Management Systems",
            "EECS 481: Software Engineering",
        ],
        foundationalCourses: [
            "EECS 281: Data Structures and Algorithms",
            "EECS 370: Computer Organization",
            "EECS 280: Programming and Data Structures",
            "EECS 203: Discrete Mathematics",
            "EECS 201: Computer Science Pragmatics",
        ],
    },
    {
        id: "kamsc",
        school: "Kalamazoo Area Mathematics and Science Center",
        degree: "High School Diploma",
        location: "Kalamazoo, MI",
        coursework: ["AP CSA", "AP CSP", "AP Physics C", "AP Calculus BC"],
    },
];
