import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { MyContext } from './MyContext';
import './LandingPage.css';

const LandingPage = () => {
    const { user } = useContext(MyContext);

    return (
        <div className="landing-container">
            <nav className="landing-nav">
                <div className="logo">AI Chat</div>
                <div className="nav-links">
                    {user ? (
                        <Link to="/chat" className="nav-btn primary-btn">Go to Chat</Link>
                    ) : (
                        <>
                            <Link to="/login" className="nav-btn login-btn">Login</Link>
                            <Link to="/signup" className="nav-btn signup-btn">Sign Up</Link>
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
                        Your intelligent AI assistant for productivity, creativity, and knowledge. Start chatting today.
                    </p>
                    <div className="cta-container">
                        {user ? (
                            <Link to="/chat" className="cta-button primary">Launch App</Link>
                        ) : (
                            <>
                                <Link to="/signup" className="cta-button primary">Get Started Free</Link>
                                <Link to="/login" className="cta-button secondary">Sign In</Link>
                            </>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LandingPage;
