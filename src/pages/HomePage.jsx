import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
    return (
        <div className="home-page">
            <h1>Welcome to the Language Learning Application</h1>
            <p>This application helps you learn new languages through interactive lessons.</p>
            <div>
                <Link to="/lessons" className="btn btn-primary">View Lessons</Link>
                <Link to="/about" className="btn btn-secondary">About Us</Link>
            </div>
        </div>
    );
};

export default HomePage;