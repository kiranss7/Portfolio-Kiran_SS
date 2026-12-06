import project1_img from './project_1.svg'
import project2_img from './project_2.svg'
import project3_img from './project_3.svg'
import project4_img from './project_4.svg'

const mywork_data = [
    {
        w_no: 1,
        w_name: "PromptShield AI",
        w_img: project4_img,
        description: "LLM, RAG, and agentic AI security testing platform detecting prompt injection, data poisoning, and leaks via OWASP probes, SQLite telemetry, and HTML/PDF reports.",
        technologies: ["Python", "SQLite", "JavaScript", "ReportLab"],
        demo_link: "https://prompt-shield-ai-ten.vercel.app/",
        github_link: "https://github.com/kiranss7/PromptShield-AI"
    },
    {
        w_no: 2,
        w_name: "JNNCE MCA Website",
        w_img: project1_img,
        description: "Mobile-first MCA department portal built with HTML5, CSS3, and Vanilla JS featuring responsive UI, glassmorphism components, smooth animations, and fast navigation.",
        technologies: ["HTML5", "CSS3", "Vanilla JS", "Vercel"],
        demo_link: "https://jnnce-mca-website.vercel.app/",
        github_link: "https://github.com/kiranss7/JNNCE_MCA_Website"
    },
    {
        w_no: 3,
        w_name: "Travel Explore Webpage",
        w_img: project2_img,
        description: "Responsive Karnataka travel planner built with HTML5, CSS3, and ES6+ JS featuring live search, category filters, trip budget calculator, favorites, and galleries.",
        technologies: ["HTML5", "CSS3", "Vanilla JS (ES6+)"],
        demo_link: "https://travel-explore-webpage.vercel.app/",
        github_link: "https://github.com/kiranss7/Travel-Explore-Webpage"
    },
    {
        w_no: 4,
        w_name: "Food Ordering Website",
        w_img: project3_img,
        description: "Responsive food ordering app built with React.js, Redux Toolkit, and Tailwind CSS with category browsing, search, cart management, and LocalStorage persistence.",
        technologies: ["React.js", "Vite", "Redux Toolkit", "Tailwind CSS"],
        demo_link: "https://food-ordering-website-theta-mauve.vercel.app/",
        github_link: "https://github.com/kiranss7/Food-Ordering-Website"
    }
]

export default mywork_data;