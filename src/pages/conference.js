import { h } from 'preact';
import { useState, useEffect } from 'preact/hooks';
import { findComments } from '../api/api';

function Comment({ comments }) {
    if (!comments) {
        console.log(comments);
        return <div className="text-center pt-4">Loading comments...</div>;
    }

    const commentsList = comments.member || (Array.isArray(comments) ? comments : []);

    if (commentsList.length === 0) {
        return <div className="text-center pt-4">No comments yet</div>;
    }

    // console.log("Affichage des commentaires :", commentsList);

    return (
        <div className="pt-4">
            {commentsList.map(comment => (
                <div key={comment.id} className="shadow border rounded-3 p-3 mb-4">
                    <h5 className="font-weight-light mt-3 mb-0">{comment.author}</h5>
                    <div className="comment-text">{comment.text}</div>
                    {comment.photoFilename && (
                        <img
                            src={ENV_API_ENDPOINT + 'uploads/photos/' + comment.photoFilename}
                            style={{ maxWidth: '200px' }}
                            className="mt-2"
                        />
                    )}
                </div>
            ))}
        </div>
    );
}

export default function Conference({ conferences, slug }) {
    const conference = conferences ? Object.values(conferences).find(c => c.slug === slug) : null;

    const [comments, setComments] = useState(null);

    useEffect(() => {
        if (conference) {
            setComments(null);
            findComments(conference)
                .then(data => {
                    console.log("Commentaires reçus :", data);
                    setComments(data);
                })
                .catch((err) => {
                    console.error("Erreur API :", err);
                    setComments([])
                });
        }
    }, [slug, conference]);

    if (!conference) {
        return <div className="p-3 text-center">Conference not found</div>;
    }

    return (
        <div className="p-3">
            <h4>{conference.city} {conference.year}</h4>
            <Comment comments={comments} />
        </div>
    );
}