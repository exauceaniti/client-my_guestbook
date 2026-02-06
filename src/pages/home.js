import { h } from 'preact';
import { Link } from 'preact-router';

export default function Home({ conferences }) {
    // 1. Sécurité : si les données ne sont pas encore là
    if (!conferences) {
        return <div className="p-3 text-center">Chargement...</div>;
    }

    // 2. On transforme l'objet en liste pour l'affichage
    const list = Object.values(conferences);

    return (
        <div className="p-3">
            {list.map((c) => (
                <div key={c.id} className="card mb-3 shadow-sm">
                    <div className="card-body">
                        <h4 className="card-title">{c.city} {c.year}</h4>
                        <Link className="btn btn-primary" href={'/conference/' + c.slug}>
                            View
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    );
}