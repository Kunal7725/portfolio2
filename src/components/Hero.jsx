// import React from 'react';
// import './Hero.css';

// const Hero = () => {
//     return (
//         <header className="hero container">
//             <h1 className="hero-title">I'm [Your Name].</h1>
//             <p className="hero-subtitle">Frontend Developer & UI Designer</p>
//             <p className="hero-description">
//                 Crafting purposeful digital experiences with clean code and minimalist design.
//             </p>
//         </header>
//     );
// };
// export default Hero;
import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <header className="hero container">
            <div className="hero-content">
                {/* Left Side: Text */}
                <div className="hero-left reveal">
                    <h1 className="hero-title">I'm [ Kunal Mengoliya ].</h1>
                    <p className="hero-subtitle">Frontend Developer & UI Designer</p>
                    <p className="hero-description">
                        Crafting purposeful digital experiences with clean code and minimalist design.
                    </p>
                    <div className="hero-cta">
                        <a href="#projects" className="hero-button">View Work</a>
                    </div>
                </div>

                {/* Right Side: Image */}
                <div className="hero-right reveal">
                    <div className="image-wrapper">
                        {/* Replace the src with your actual image path */}
                        <img 
                            src="https://via.placeholder.com/400x500" 
                            alt="Profile" 
                            className="hero-image" 
                        />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Hero;