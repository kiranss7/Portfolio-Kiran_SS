import project1_img from './project_1.svg'
import project2_img from './project_2.svg'
import project3_img from './project_3.svg'
import project4_img from './project_4.svg'

const mywork_data = [
    {
        w_no: 1,
        w_name: "PromptShield AI",
        w_img: project4_img,
        description: "An LLM, RAG, and agentic AI security assessment platform for detecting prompt injection, data poisoning, sensitive data disclosure, and excessive tool agency. Features dual-posture benchmarking (vulnerable vs. protected), an interactive OWASP Top 10 probe dashboard, a controlled sample AI/RAG target, SQLite telemetry, and HTML/PDF audit reporting.",
        technologies: ["Python", "SQLite", "HTML5", "CSS3", "Vanilla JavaScript", "ReportLab"],
        demo_link: "https://prompt-shield-ai-ten.vercel.app/",
        github_link: "https://github.com/kiranss7/PromptShield-AI"
    },
    {
        w_no: 2,
        w_name: "JNNCE MCA Website",
        w_img: project1_img,
        description: "A modern, mobile-first MCA department portal built using pure HTML, CSS, and Vanilla JavaScript. Designed with a clean responsive UI, optimized performance, smooth animations, glassmorphism-inspired components, and user-focused navigation to deliver a premium, fast, and accessible web experience across desktop, Android, and iPhone devices.",
        technologies: ["HTML5", "CSS3", "Vanilla JavaScript", "Vercel"],
        demo_link: "https://jnnce-mca-website.vercel.app/",
        github_link: "https://github.com/kiranss7/JNNCE_MCA_Website"
    },
    {
        w_no: 3,
        w_name: "Travel Explore Webpage",
        w_img: project2_img,
        description: "A modern, responsive travel discovery and trip-planning platform showcasing Karnataka’s diverse destinations, heritage, beaches, hills, and wildlife. Users can explore destinations through live search and category filters, view detailed attractions and travel information, calculate personalized trip budgets, save favorite destinations, and browse scenic galleries with an interactive, user-friendly interface.",
        technologies: ["HTML5", "CSS3", "Vanilla JavaScript (ES6+)"],
        demo_link: "https://travel-explore-webpage.vercel.app/",
        github_link: "https://github.com/kiranss7/Travel-Explore-Webpage"
    },
    {
        w_no: 4,
        w_name: "Food Ordering Website",
        w_img: project3_img,
        description: "Food Ordering Website is a responsive food ordering application built with React.js, Redux Toolkit, and Tailwind CSS. Users can browse items by category, search for dishes, manage their shopping cart, and view order totals. It utilizes Redux Toolkit for state management and LocalStorage for cart persistence to deliver a seamless experience.",
        technologies: ["React.js", "Vite", "Redux Toolkit", "Tailwind CSS"],
        demo_link: "https://food-ordering-website-theta-mauve.vercel.app/",
        github_link: "https://github.com/kiranss7/Food-Ordering-Website"
    }
]

export default mywork_data;