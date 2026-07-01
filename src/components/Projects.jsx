import React from 'react';
import './Projects.css';

const Projects = () => {
    const projectList = [
        {
            id: 1,
            title: "Project Alpha",
            description: "A high-performance web application designed for real-time data visualization and management.",
            tags: ["React", "JavaScript", "CSS3"],
            link: "#"
        },
        {
            id: 2,
            title: "E-Commerce Interface",
            description: "A minimalist shopping experience focusing on typography and smooth transitions.",
            tags: ["HTML5", "CSS3", "React"],
            link: "#"
        },
        {
            id: 3,
            title: "Task Management Tool",
            description: "A clean dashboard that helps users organize complex workflows with ease.",
            tags: ["React.js", "Vanilla CSS"],
            link: "#"
        }
    ];

    return (
        <section id="projects" className="container">
            <h2 className="projects-section-title reveal">Selected Projects</h2>
            <div className="projects-grid">
                {projectList.map((project, index) => (
                    <div key={project.id} className="project-card reveal" style={{ transitionDelay: `${index * 0.2}s` }}>
                        <div className="project-content">
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                            <div className="project-tags">
                                {project.tags.map((tag, index) => (
                                    <span key={index} className="tag">{tag}</span>
                                ))}
                            </div>
                            <a href={project.link} className="project-link">
                                View Project <span>→</span>
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;