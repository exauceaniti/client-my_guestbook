import { h, render } from 'preact';
import { Router, Link } from 'preact-router';
import { useState, useEffect } from 'preact/hooks';

import { findConferences } from './api/api';
import Home from './pages/home';
import Conference from './pages/conference';
import '../assets/styles/app.scss';

function App() {
    const [conferences, setConferences] = useState(null);

    useEffect(() => {
        findConferences()
            .then(data => {
                console.log("Données reçues :", data);
                setConferences(data);
            })
            .catch(err => {
                console.error("Erreur API :", err);
                setConferences([]);
            });
    }, []);

    if (conferences === null) {
        return <div className="text-center pt-5">Loading..</div>;
    }

    return (
        <div>
            <header className="header">

                <nav className="navbar navbar-light bg-light">
                    {/* On transforme l'objet en tableau pour le menu */}
                    {conferences && Object.values(conferences).map((conference) => (
                        <Link key={conference.id} className="nav-conference p-2" href={'/conference/' + conference.slug}>
                            {conference.city} {conference.year}
                        </Link>
                    ))}
                </nav>

            </header>

            <Router>
                <Home path="/" conferences={conferences} />
                <Conference path="/conference/:slug" conferences={conferences} />
            </Router>
        </div>
    );
}

render(<App />, document.getElementById('app'));