# Kiran S S | Personal Portfolio 🚀

[![Live Portfolio](https://img.shields.io/badge/Live-portfolio--kiran--ss.vercel.app-B415FF?style=for-the-badge&logo=vercel&logoColor=white)](https://portfolio-kiran-ss.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![CSS3](https://img.shields.io/badge/CSS3-Modern_Styling-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)

> A modern, lightweight, and fully responsive personal portfolio website showcasing my skills, educational background, featured projects, certifications, and contact information. Built with React 19 and Vite 8 featuring dark-mode aesthetics (`#161513`), frosted glassmorphism, smooth scroll navigation, and a keyless real-session visitor counter.

---

## 🌟 Key Features

- **⚡ Fast Static Performance:** Powered by Vite 8 with optimized image assets and clean modular stylesheets.
- **🎨 Modern Dark Aesthetic:** Curated dark theme (`#161513`) with purple-to-orange gradient accents, frosted glass navbar, and hover transitions.
- **🧭 Smooth Section Navigation:** Integrated smooth scrolling (`react-scroll`) following the section flow: **Home → About Me → Education → Projects → Certifications → Contact**.
- **💼 Featured Projects Grid:** Showcases 4 projects with flush `16:9` previews, tech badges, Live Demo links, and GitHub links — led by **PromptShield AI**.
- **🏆 Certifications Showcase:** Displays 4 verified certifications (`AVISHKAAR 2026 – 24 Hrs Hackathon`, `SQL (Basic)`, `Python Full Stack Development`, and `Machine Learning using Python`) with direct PDF viewing and credential/project links.
- **👁️ Genuine Visitor Counter (`VisitorCounter`):** Persistent, zero-signup footer visit counter powered by [Abacus](https://abacus.jasoncameron.dev) with a 24-hour `localStorage` deduplication window to prevent page-reload inflation.
- **📬 Working Contact Form:** Web3Forms-integrated contact form with a silent honeypot spam trap.
- **📱 Responsive Design:** Tested across desktop, tablet, and mobile viewports with a slide-in mobile navigation drawer.

---

## 🛠️ Tech Stack

### Core Technologies
- **Frontend Library:** [React 19](https://react.dev/) (`react`, `react-dom`)
- **Bundler & Build Tool:** [Vite 8](https://vitejs.dev/) (`@vitejs/plugin-react`)
- **Icons:** [React Icons](https://react-icons.github.io/react-icons/) (`react-icons`)
- **Navigation & Scrolling:** [React Scroll](https://www.npmjs.com/package/react-scroll) (`react-scroll`)
- **Styling & Typography:** Vanilla CSS3 & Google Fonts (`Outfit`)
- **APIs & Hosting:** Web3Forms API, Abacus Hit Counter API (`abacus.jasoncameron.dev`), Vercel
- **Code Quality:** ESLint (`eslint`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

### Skills Highlighted in Portfolio
| Category | Technologies |
|---|---|
| **Frontend** | HTML5, CSS3, JavaScript, React.js, Tailwind CSS, Redux Toolkit |
| **Backend & Databases** | Java, Python, MySQL |
| **Tools & Platforms** | Git, GitHub, VS Code, Postman, Vite, Vercel |

---

## 📂 Project Structure

```text
portfolio/
├── public/
│   ├── certificates/
│   │   ├── Hackathon.pdf
│   │   ├── HackerRank_SQL_Basic.pdf
│   │   ├── Python ML Intern.pdf
│   │   └── Python_Full_Stack.pdf
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── My Resume.pdf
│   │   ├── mywork_data.js
│   │   ├── project_1.jpg ... project_4.jpg
│   │   └── ...
│   ├── Components/
│   │   ├── Navbar/          # Frosted glass header with mobile slide-in menu
│   │   ├── Hero/            # Hero headline, avatar, resume & connect CTAs
│   │   ├── About/           # Bio summary and categorized tech stack pills
│   │   ├── Education/       # Academic timeline (MCA & BCA)
│   │   ├── Portfolio/       # Featured projects grid (ProjectCard)
│   │   ├── Certifications/  # Certifications grid (CertificationCard)
│   │   ├── Contact/         # Contact details & spam-protected Web3Forms form
│   │   └── Footer/          # Social links, VisitorCounter & copyright
│   ├── App.jsx              # Main section composition
│   ├── main.jsx             # React DOM root entry
│   └── index.css            # Global typography and base styling
├── eslint.config.js
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Featured Projects

1. **[PromptShield AI](https://prompt-shield-ai-ten.vercel.app/)**
   - LLM & RAG security platform detecting prompt injection, data poisoning & leaks via OWASP probes (`Python`, `SQLite`, `JavaScript`, `ReportLab`).
   - [GitHub Repository](https://github.com/kiranss7/PromptShield-AI)
2. **[JNNCE MCA Website](https://jnnce-mca-website.vercel.app/)**
   - Mobile-first MCA department portal built with HTML5, CSS3 & Vanilla JS featuring responsive glass UI (`HTML5`, `CSS3`, `Vanilla JS`, `Vercel`).
   - [GitHub Repository](https://github.com/kiranss7/JNNCE_MCA_Website)
3. **[Travel Explore Webpage](https://travel-explore-webpage.vercel.app/)**
   - Karnataka travel discovery platform with live search, category filters, and budget calculator (`HTML5`, `CSS3`, `Vanilla JS (ES6+)`).
   - [GitHub Repository](https://github.com/kiranss7/Travel-Explore-Webpage)
4. **[Food Ordering Website](https://food-ordering-website-theta-mauve.vercel.app/)**
   - Responsive React food ordering app using Redux Toolkit, Tailwind CSS, and persistent cart UI (`React.js`, `Vite`, `Redux Toolkit`, `Tailwind CSS`).
   - [GitHub Repository](https://github.com/kiranss7/Food-Ordering-Website)

---

## 🏆 Certifications

1. **AVISHKAAR 2026 – 24 Hrs Hackathon** — JNNCE (CS&E & IEEE SB) (`Nov – Dec 2026 • 24 Hours`)
   - *Certificate of Participation • PromptShield AI* — [Live Project](https://prompt-shield-ai-ten.vercel.app/)
2. **SQL (Basic) Skill Certification** — HackerRank (`Jan 2025`, ID: `A6804DFC6FDF`)
   - [Verify Online](https://www.hackerrank.com/certificates/a6804dfc6fdf)
3. **Python Full Stack Development** — Pentagon Space (`2024 – 2025`, `PS1594 / Batch #002`)
4. **Machine Learning using Python (Internship)** — Cranes Varsity (PES ITAM) (`Mar 2024 • 80 Hours`, `AICTE Reg: 61216204108051630495236`)

---

## 💻 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (version 18 or higher recommended)
- `npm`

### Installation & Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/kiranss7/Portfolio-Kiran_SS.git
   ```

2. Navigate to the project directory:
   ```bash
   cd Portfolio-Kiran_SS
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

5. Lint and build for production:
   ```bash
   npm run lint
   npm run build
   ```

---

## 📬 Connect With Me

- **Portfolio:** [portfolio-kiran-ss.vercel.app](https://portfolio-kiran-ss.vercel.app/)
- **GitHub:** [@kiranss7](https://github.com/kiranss7)
- **LinkedIn:** [Kiran S S](https://linkedin.com/in/kiranss-in)
- **Email:** [kiranss2709@gmail.com](mailto:kiranss2709@gmail.com)
- **Location:** Shivamogga, Karnataka, India
