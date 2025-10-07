import React, { useState } from "react";

const Header = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [currentView, setCurrentView] = useState(isAuthenticated ? "home" : "landing");

    const handleLogout = () => {
        setIsAuthenticated(false);
        setCurrentView("landing");
    };

    return (
        <header className="header">
            <div className="logo" onClick={() => setCurrentView(isAuthenticated ? 'home' : 'landing')}>
                Luodingo
            </div>
            {isAuthenticated && (
                <nav className="nav">
                    <span className="nav-link" onClick={() => setCurrentView('home')}>Inicio</span>
                    <span className="nav-link" onClick={() => setCurrentView('lessons')}>Lecciones</span>
                    <span className="nav-link" onClick={() => setCurrentView('exercises')}>Ejercicios</span>
                    <span className="nav-link" onClick={handleLogout}>Cerrar sesión</span>
                </nav>
            )}
        </header>
    );
};

export default Header;