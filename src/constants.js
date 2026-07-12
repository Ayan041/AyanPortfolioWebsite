// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';

import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';

import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';

import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';

import cLogo from './assets/tech_logo/c.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';

import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';

// Experience Section Logo's
import launchedGlobalLogo from './assets/company_logo/launched_logo.png';
import codeHelpLogo from './assets/company_logo/codehelp_logo.png';
import corelynxLogo from './assets/company_logo/corelynx_inc_logo.jpg'
// import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import bwuLogo from './assets/education_logo/bwu_logo.jpeg';
import bmnLogo from './assets/education_logo/bmn_logo.jpeg';

// Project Section Logo's
import TextUtils from './assets/work_logo/TextUtils.png';
import GoFood from './assets/work_logo/GoFood.png';
import CodeReview from './assets/work_logo/CodeReview.png';
import Recipy from './assets/work_logo/Recipy.png';
import FinanceTracker from "./assets/work_logo/FinanceTracker.png";
import clkclk from "./assets/work_logo/clkclk.png";


export const SkillsInfo = [
    {
        title: 'Frontend',
        skills: [
            { name: 'HTML', logo: htmlLogo },
            { name: 'CSS', logo: cssLogo },
            { name: 'JavaScript', logo: javascriptLogo },
            { name: 'React JS', logo: reactjsLogo },
            { name: 'Tailwind CSS', logo: tailwindcssLogo },
            { name: 'Bootstrap', logo: bootstrapLogo },
        ],
    },
    {
        title: 'Backend',
        skills: [
            { name: 'Springboot', logo: springbootLogo },
            { name: 'Node JS', logo: nodejsLogo },
            { name: 'Express JS', logo: expressjsLogo },
            { name: 'MySQL', logo: mysqlLogo },
            { name: 'MongoDB', logo: mongodbLogo },
        ],
    },
    {
        title: 'Languages',
        skills: [
            { name: 'C', logo: cLogo },
            { name: 'Java', logo: javaLogo },
            { name: 'Python', logo: pythonLogo },
            { name: 'JavaScript', logo: javascriptLogo },
        ],
    },
    {
        title: 'Tools',
        skills: [
            { name: 'Git', logo: gitLogo },
            { name: 'GitHub', logo: githubLogo },
            { name: 'VS Code', logo: vscodeLogo },
            { name: 'Postman', logo: postmanLogo },
            { name: 'Compass', logo: mcLogo },
            { name: 'Vercel', logo: vercelLogo },
            { name: 'Netlify', logo: netlifyLogo },
        ],
    },
];

export const experiences = [
    {
        id: 1,
        img: corelynxLogo,
        role: "Associate Developper -Trainee",
        company: "Corelynx Solution Pvt Ltd",
        date: "Feb 2026 - Present",
        desc: "Working as a Full Stack MERN Developer on the ClkClk CRM project, contributing to the design, development, and maintenance of scalable CRM features. Developed and integrated RESTful APIs using Node.js and Express.js, built responsive user interfaces with React.js, and managed data using MongoDB. Implemented authentication, role-based access control, automation workflows, email notifications, subscription management, and third-party integrations. Collaborated with cross-functional teams in an Agile environment, participated in code reviews, resolved production and staging issues, and optimized application performance to deliver secure, reliable, and user-friendly CRM solutions.",
        skills: [
            "React JS",
            "Node JS",
            "Express JS",
            "MongoDB",
            "JWT",
            "BootStrap 3 CSS",
            "Node-cron",
            "Stripe",
            "QuickBooks online",
            "Git",
        ],
    },
    {
        id: 2,
        img: launchedGlobalLogo,
        role: "Fullstack Web3 Developer",
        company: "Launched Global",
        date: "July 2025 - August 2025",
        desc: "Contributing to the development of decentralized web applications with a focus on blockchain integration. Built and optimized full-stack features using the MERN stack, integrated Web3 functionalities, and collaborated on smart contract interactions. Worked in a fast-paced, agile environment to deliver scalable and secure DApps.",
        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "React JS",
            "Node JS",
            "Express JS",
            "MongoDB",
            "Web3.js",
            "Tailwind CSS",
            "Smart Contracts",
            "Git",
        ],
    },
    {
        id: 3,
        img: codeHelpLogo,
        role: "MERN Stack Trainee",
        company: "CodeHelp by Love Babbar",
        date: "August 2024 - June 2025",
        desc: "Completed an intensive MERN Stack course covering full-stack development using MongoDB, Express.js, React.js, and Node.js. Built real-world projects including authentication systems, CRUD applications, and RESTful APIs. Gained hands-on experience with Git, deployment, and performance optimization.",
        skills: [
            "HTML",
            "CSS",
            "JavaScript",
            "React JS",
            "Node JS",
            "Express JS",
            "MongoDB",
            "Tailwind CSS",
            "Git",
            "REST API",
            "Postman",
        ],
    },
];

export const education = [
    {
        id: 0,
        img: bwuLogo,
        school: "Brainware University, Kolkata",
        date: "August 2024 - Present",
        grade: "Pursuing",
        desc: "I am currently pursuing my Master's degree (MCA) in Computer Applications at Brainware University. The program has equipped me with a solid foundation in software development, data structures, algorithms, database management, and full-stack web technologies. I have been actively involved in practical labs, project-based learning, and technical seminars, all of which are helping shape my skills as a professional developer.",
        degree: "Master of Computer Applications - MCA",
    },
    {
        id: 1,
        img: bwuLogo,
        school: "Brainware University, Kolkata",
        date: "August 2021 - July 2024",
        grade: "91.11%",
        desc: "I have completed my Bachelor's degree (BCA) in Computer Applications from Brainware University. Throughout the program, I gained strong fundamentals in programming, computer networks, operating systems, web development, and database management. I also worked on academic projects and participated in various technical events that enhanced my practical and collaborative skills.",
        degree: "Bachelor of Computer Applications - BCA",
    },
    {
        id: 2,
        img: bmnLogo,
        school: "Baita Mahendra Nath High School, West Bengal",
        date: "April 2019 - March 2021",
        grade: "81.6%",
        desc: "I completed my class 12 education from Baita Mahendra Nath High School under the West Bengal Council of Higher Secondary Education. My focus was on Science with Computer Applications, which laid the groundwork for my interest in programming and technology.",
        degree: "WBCHSE (XII) - Science with Computer Applications",
    },
    {
        id: 3,
        img: bmnLogo,
        school: "Baita Mahendra Nath High School, West Bengal",
        date: "January 2018 - March 2019",
        grade: "71.43%",
        desc: "I completed my class 10 education from Baita Mahendra Nath High School under the West Bengal Board of Secondary Education. The curriculum provided me with a foundational understanding of core subjects including Science, Mathematics, and Computer Applications.",
        degree: "WBBSE (X) - Science with Computer Applications",
    },
];

export const projects = [
    {
        id: 1,
        title: "Clkclk",
        description:
            "Wroking Phase: A full-stack CRM platform designed to manage customer loyalty and rewards programs. It enables businesses to create reward campaigns, automate customer engagement, track reward points, manage memberships and subscriptions, and enhance customer retention through a secure and scalable web application.",
        image: clkclk,
        tags: ["React", "Node", "Express", "Bootstrap 3 CSS", "MongoDb", "Stripe", "QuickBooks Online"],
        github: "https://www.clkclk.com/r",
        webapp: "https://www.clkclk.com/",
    },
    {
        id: 2,
        title: "Personal Financial Tracker",
        description:
            "A full-stack personal finance management application that enables users to track income and expenses, categorize transactions, monitor budgets, and visualize financial insights through an intuitive and responsive dashboard.",
        image: FinanceTracker,
        tags: ["React", "Node", "Express", "CSS", "MongoDb"],
        github: "https://github.com/Ayan041/personal-finance-tracker",
        webapp: "https://personal-finance-tracker-xi-three.vercel.app/",
    },
    {
        id: 3,
        title: "TextUtils",
        description:
            "A simple React-based text utility app where users can transform text, copy text, remove spaces, count words/characters and more.",
        image: TextUtils,
        tags: ["React", "JavaScript", "Bootstrap"],
        github: "https://github.com/Ayan041/textutils",
        webapp: "https://chat-application-jtbz.vercel.app/",
    },
    {
        id: 4,
        title: "GoFood",
        description:
            "A full-stack MERN food ordering web app with user authentication, cart system, admin panel, and MongoDB backend.",
        image: GoFood,
        tags: ["MERN", "Node.js", "Express", "MongoDB"],
        github: "https://github.com/Ayan041/GoFood",
        webapp: "https://github.com/Ayan041/GoFood",
    },
    {
        id: 5,
        title: "CodeReview",
        description:
            "An AI-powered MERN application that uses Gemini API to review code, highlight errors, and give improvement suggestions.",
        image: CodeReview,
        tags: ["React", "Node.js", "Gemini API", "MongoDB"],
        github: "https://github.com/Ayan041/Code-Reviewer",
        webapp: "https://github.com/Ayan041/Code-Reviewer",
    },
    {
        id: 6,
        title: "Recipy",
        description:
            "A recipe web app built using HTML, CSS and JavaScript showing recipe ingredients, steps, and cooking videos.",
        image: Recipy,
        tags: ["HTML", "CSS", "JavaScript"],
        github: "https://github.com/Ayan041/Yummy-Yards-Recipe-Page",
        webapp: "https://github.com/Ayan041/Yummy-Yards-Recipe-Page",
    },
];