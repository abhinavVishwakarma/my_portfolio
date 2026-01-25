import { FaLaptopCode, FaServer } from 'react-icons/fa6';
import { FaMobileAlt, FaProjectDiagram } from 'react-icons/fa';

module.exports = [
    {
        title: 'API Development',
        description: 'Build fast, secure, and scalable APIs tailored to your application’s needs.',
        features: ['RESTful APIs', 'Authentication & Authorization', 'Third-party Integrations', 'Optimized Performance'],
        icon: <FaServer size={24} className="text-black" />,
    },
    {
        title: 'Web Development',
        description: 'Develop responsive, modern, and high-performance web applications.',
        features: ['Responsive UI', 'SEO Optimized', 'Custom Designs', 'Fast Loading'],
        icon: <FaLaptopCode size={24} className="text-black" />,
    },
    {
        title: 'Full Stack Development',
        description: 'Complete end-to-end development from frontend to backend.',
        features: ['Frontend & Backend', 'Database Design', 'Cloud Deployment', 'Scalable Architecture'],
        icon: <FaProjectDiagram size={24} className="text-black" />,
    },
    {
        title: 'Android Development',
        description: 'Build smooth and feature-rich Android applications tailored to your requirements.',
        features: ['Kotlin / Java', 'Material Design', 'Performance Optimized', 'Play Store Deployment'],
        icon: <FaMobileAlt size={24} className="text-black" />,
    },
];