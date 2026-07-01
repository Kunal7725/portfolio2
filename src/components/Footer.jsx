import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <hr className="footer-line" />
                <div className="footer-content">
                    <p>© {new Date().getFullYear()} Your Name</p>
                    <p>Built with React & Vanilla CSS</p>
                </div>
            </div>
        </footer>
    );
};
export default Footer;