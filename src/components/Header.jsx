const Header = ({ currentView, setCurrentView, isAuthenticated, onLogout }) => {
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
          <span className="nav-link" onClick={onLogout}>Cerrar sesión</span>
        </nav>
      )}
    </header>
  );
};