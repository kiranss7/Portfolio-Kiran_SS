import project1_img from './project_1.jpg'
import project2_img from './project_2.jpg'
import project3_img from './project_3.png'
import project4_img from './project_4.jpg'

const mywork_data = [
    {
        w_no: 1,
        w_name: "PromptShield AI",
        w_img: project4_img,
        description: "LLM & RAG security platform detecting prompt injection, data poisoning & leaks via OWASP probes.",
        technologies: ["Python", "SQLite", "JavaScript", "ReportLab"],
        demo_link: "https://prompt-shield-ai-ten.vercel.app/",
        github_link: "https://github.com/kiranss7/PromptShield-AI"
    },
    {
        w_no: 2,
        w_name: "JNNCE MCA Website",
        w_img: project1_img,
        description: "Mobile-first MCA department portal with HTML5, CSS3 & Vanilla JS featuring responsive glass UI.",
        technologies: ["HTML5", "CSS3", "Vanilla JS", "Vercel"],
        demo_link: "https://jnnce-mca-website.vercel.app/",
        github_link: "https://github.com/kiranss7/JNNCE_MCA_Website"
    },
    {
        w_no: 3,
        w_name: "Travel Explore Webpage",
        w_img: project2_img,
        description: "Karnataka travel discovery platform with live search, category filters, and budget calculator.",
        technologies: ["HTML5", "CSS3", "Vanilla JS (ES6+)"],
        demo_link: "https://travel-explore-webpage.vercel.app/",
        github_link: "https://github.com/kiranss7/Travel-Explore-Webpage"
    },
    {
        w_no: 4,
        w_name: "Food Ordering Website",
        w_img: project3_img,
        description: "Responsive React food ordering app using Redux Toolkit, Tailwind CSS, and persistent cart UI.",
        technologies: ["React.js", "Vite", "Redux Toolkit", "Tailwind CSS"],
        demo_link: "https://food-ordering-website-theta-mauve.vercel.app/",
        github_link: "https://github.com/kiranss7/Food-Ordering-Website"
    }
]

export default mywork_data;