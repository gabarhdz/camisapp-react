import Header from '../components/Header.jsx'
const Home = ({ setCurrentView }) => {
    return (
        <div className="auth-container">
            <Header />
            <div className="card">
                <h1 className="card-title">Luodingo</h1>
                <p style={{ textAlign: 'center', color: '#ec4899', marginBottom: '2rem' }}>
                    ¡Aprende idiomas de forma divertida y efectiva!
                </p>
                <div className="flags-container">
                    <div className="flag-item">
                        <img className="flag-img" src="https://flagcdn.com/w80/fr.png" alt="Francia" />
                        <div className="flag-name">Francés</div>
                    </div>
                    <div className="flag-item">
                        <img className="flag-img" src="https://flagcdn.com/w80/us.png" alt="Estados Unidos" />
                        <div className="flag-name">Inglés</div>
                    </div>
                    <div className="flag-item">
                        <img className="flag-img" src="https://flagcdn.com/w80/br.png" alt="Brasil" />
                        <div className="flag-name">Portugués</div>
                    </div>
                    <div className="flag-item">
                        <img className="flag-img" src="https://flagcdn.com/w80/de.png" alt="Alemania" />
                        <div className="flag-name">Alemán</div>
                    </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <button className="btn btn-primary" onClick={() => setCurrentView('login')}>
                        Iniciar sesión
                    </button>
                    <button className="btn btn-secondary" onClick={() => setCurrentView('signup')}>
                        Crear cuenta
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Home;