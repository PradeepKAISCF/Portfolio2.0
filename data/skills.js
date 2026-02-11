// ============================================================
//  SKILLS DATA — Edit this file to update your skills
// ============================================================
//  Each category has:
//    - name:  Category title
//    - icon:  Phosphor icon class (https://phosphoricons.com)
//    - items: Array of { name, level (0-100) }
// ============================================================

const skills = [
    {
        name: 'Frontend',
        icon: 'ph ph-browser',
        items: [
            { name: 'HTML / CSS', level: 95 },
            { name: 'JavaScript', level: 90 },
            { name: 'React', level: 85 },
            { name: 'Vue.js', level: 75 },
            { name: 'TypeScript', level: 80 },
            { name: 'Tailwind CSS', level: 85 },
        ],
    },
    {
        name: 'Backend',
        icon: 'ph ph-hard-drives',
        items: [
            { name: 'Node.js', level: 88 },
            { name: 'Express', level: 85 },
            { name: 'Python', level: 78 },
            { name: 'Django', level: 70 },
            { name: 'REST APIs', level: 90 },
            { name: 'GraphQL', level: 72 },
        ],
    },
    {
        name: 'Database',
        icon: 'ph ph-database',
        items: [
            { name: 'MongoDB', level: 85 },
            { name: 'PostgreSQL', level: 80 },
            { name: 'Redis', level: 70 },
            { name: 'Firebase', level: 75 },
        ],
    },
    {
        name: 'DevOps & Tools',
        icon: 'ph ph-wrench',
        items: [
            { name: 'Git / GitHub', level: 92 },
            { name: 'Docker', level: 75 },
            { name: 'CI/CD', level: 70 },
            { name: 'Linux', level: 78 },
            { name: 'AWS', level: 65 },
        ],
    },
];

export default skills;
