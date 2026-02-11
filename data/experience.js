// ============================================================
//  EXPERIENCE DATA — Edit this file to update your timeline
// ============================================================
//  type: 'work' | 'education'
//  Each entry: title, organization, location, startDate,
//              endDate ('Present' for current), description[]
// ============================================================

const experience = [
    {
        type: 'work',
        title: 'Senior Frontend Developer',
        organization: 'TechCorp Inc.',
        location: 'San Francisco, CA',
        startDate: 'Jan 2024',
        endDate: 'Present',
        description: [
            'Led the frontend architecture migration from jQuery to React, reducing load time by 40%',
            'Built a reusable component library used across 5 products',
            'Mentored junior developers and conducted code reviews',
            'Implemented CI/CD pipelines for automated testing and deployment',
        ],
    },
    {
        type: 'work',
        title: 'Full Stack Developer',
        organization: 'StartupXYZ',
        location: 'Remote',
        startDate: 'Jun 2022',
        endDate: 'Dec 2023',
        description: [
            'Developed and maintained RESTful APIs serving 100K+ daily requests',
            'Designed and implemented a real-time notification system using WebSockets',
            'Reduced server costs by 30% through database query optimization',
        ],
    },
    {
        type: 'work',
        title: 'Junior Web Developer',
        organization: 'DigitalAgency Co.',
        location: 'New York, NY',
        startDate: 'Aug 2021',
        endDate: 'May 2022',
        description: [
            'Built responsive landing pages and marketing websites for clients',
            'Integrated third-party APIs including payment gateways and CMS platforms',
            'Collaborated with designers to translate Figma mockups into pixel-perfect code',
        ],
    },
    {
        type: 'education',
        title: 'B.S. Computer Science',
        organization: 'State University',
        location: 'Boston, MA',
        startDate: '2017',
        endDate: '2021',
        description: [
            'GPA: 3.8/4.0 — Dean\'s List every semester',
            'Relevant coursework: Data Structures, Algorithms, Web Development, Database Systems',
            'Senior capstone: Peer-to-peer file sharing application using WebRTC',
        ],
    },
];

export default experience;
