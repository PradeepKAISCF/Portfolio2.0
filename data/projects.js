// ============================================================
//  PROJECTS DATA — Edit this file to add/remove projects
// ============================================================
//  Each project has:
//    - title, description, image (optional)
//    - tags: technologies used (also used for filtering)
//    - liveUrl, githubUrl: links (set to null to hide button)
//    - featured: true to highlight with larger card
// ============================================================

const projects = [
    {
        title: 'E-Commerce Platform',
        description:
            'A full-featured e-commerce platform with real-time inventory, Stripe payments, and an admin dashboard. Built with React and Node.js.',
        tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        featured: true,
    },
    {
        title: 'AI Chat Application',
        description:
            'Real-time chat app powered by GPT integration. Features markdown rendering, conversation history, and voice input.',
        tags: ['TypeScript', 'Next.js', 'OpenAI', 'WebSocket'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        featured: true,
    },
    {
        title: 'Task Management Dashboard',
        description:
            'Kanban-style project management tool with drag-and-drop, team collaboration, and real-time updates.',
        tags: ['Vue.js', 'Firebase', 'Tailwind CSS'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        featured: false,
    },
    {
        title: 'Weather Analytics App',
        description:
            'Beautiful weather dashboard with interactive charts, 7-day forecasts, and location-based data. Uses OpenWeatherMap API.',
        tags: ['JavaScript', 'Chart.js', 'REST APIs'],
        liveUrl: 'https://example.com',
        githubUrl: 'https://github.com',
        featured: false,
    },
    {
        title: 'Portfolio Website',
        description:
            'A modern, interactive portfolio website built with vanilla JavaScript and CSS. Features dark mode, scroll animations, and a data-driven architecture.',
        tags: ['HTML', 'CSS', 'JavaScript', 'Vite'],
        liveUrl: null,
        githubUrl: 'https://github.com',
        featured: false,
    },
    {
        title: 'Blockchain Voting System',
        description:
            'Decentralized voting platform using Ethereum smart contracts. Ensures transparent and tamper-proof elections.',
        tags: ['Solidity', 'React', 'Ethers.js', 'Hardhat'],
        liveUrl: null,
        githubUrl: 'https://github.com',
        featured: true,
    },
];

export default projects;
