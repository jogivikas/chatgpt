import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { MyContext } from './MyContext';
import './LandingPage.css';

const LandingPage = () => {
    const { user } = useContext(MyContext);

    return (
        <div className="landing-container">
            <nav className="landing-nav">
                <div className="logo">AI Bot</div>
                <div className="nav-links">
                    {user ? (
                        <Link to="/chat" className="nav-btn signup-link">Go to Chat</Link>
                    ) : (
                        <>
                            <Link to="/login" className="nav-btn login-link">Login</Link>
                            <Link to="/signup" className="nav-btn signup-link">Sign Up</Link>
                        </>
                    )}
                </div>
            </nav>

            <main className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Experience the Future of <span className="gradient-text">AI Conversations</span>
                    </h1>
                    <p className="hero-subtitle">
                        Unlock creativity, productivity, and knowledge with our advanced AI assistant.
                        Your intelligent companion is just a click away.
                    </p>
                    <div className="cta-container">
                        {user ? (
                            <Link to="/chat" className="cta-button primary">Launch App</Link>
                        ) : (
                            <>
                                <Link to="/signup" className="cta-button primary">Get Started</Link>
                                <Link to="/login" className="cta-button secondary">Log In</Link>
                            </>
                        )}
                    </div>
                </div>
                <div className="hero-graphic">
                    <div className="orb orb-1"></div>
                    <div className="orb orb-2"></div>
                </div>
            </main>
        </div>
    );
};

export default LandingPage;
