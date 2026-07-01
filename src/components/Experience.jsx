import React from 'react';
import './Experience.css';

const Experience = () => {
    const experiences = [
        {
            id: 1,
            role: "Senior Frontend Developer",
            company: "TechNova Solutions",
            duration: "Jan 2024 - Present",
            description: "Leading the frontend architecture and building high-performance reactant applications with stunning animations and glassmorphism."
        },
        {
            id: 2,
            role: "Frontend Developer",
            company: "Creative Web Agency",
            duration: "Jun 2022 - Dec 2023",
            description: "Developed and maintained dozens of client portfolios, integrating beautiful CSS filters and seamless user experiences."
        },
        {
            id: 3,
            role: "Junior Web Developer",
            company: "Startup Inc",
            duration: "Jan 2021 - May 2022",
            description: "Assisted in building UI components and translating design mockups into responsive logic."
        }
    ];

    return (
        <section id="experience" className="container">
            <h2 className="experience-section-title reveal">Experience</h2>
            <div className="experience-timeline">
                {experiences.map((exp, index) => (
                    <div key={exp.id} className="experience-card reveal" style={{ transitionDelay: `${index * 0.15}s` }}>
                        <div className="experience-header">
                            <h3 className="experience-role">{exp.role}</h3>
                            <span className="experience-duration">{exp.duration}</span>
                        </div>
                        <h4 className="experience-company">{exp.company}</h4>
                        <p className="experience-description">{exp.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;