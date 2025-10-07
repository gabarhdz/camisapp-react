import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import HomePage from './pages/HomePage';
import LessonsPage from './pages/LessonsPage';
import AboutPage from './pages/AboutPage';

const App = () => {
    return (
        <Router>
            <Switch>
                <Route path="/" exact component={HomePage} />
                <Route path="/lessons" component={LessonsPage} />
                <Route path="/about" component={AboutPage} />
            </Switch>
        </Router>
    );
};

export default App;