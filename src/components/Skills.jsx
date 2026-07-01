import React from 'react';
import './Skills.css';

const Skills = () => {
    const skills = [
        { name: "React.js", icon: "⚛️" },
        { name: "JavaScript", icon: "⚡" },
        { name: "HTML5", icon: "🌐" },
        { name: "CSS3", icon: "🎨" },
        { name: "Node.js", icon: "🟢" },
        { name: "UI/UX", icon: "✨" },
        { name: "Git", icon: "📦" },
        { name: "Responsive", icon: "📱" }
    ];
    return (
        <section id="skills" className="container">
            <h2 className="section-title reveal">Skills</h2>
            <div className="skills-container">
                {skills.map((skill, index) => (
                    <div key={index} className="skill-card reveal" style={{ transitionDelay: `${index * 0.1}s` }}>
                        <span className="skill-icon">{skill.icon}</span>
                        <h3 className="skill-name">{skill.name}</h3>
                    </div>
                ))}
            </div>
        </section>
    );
};
export default Skills;