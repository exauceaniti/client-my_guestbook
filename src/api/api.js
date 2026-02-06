function arrayToObject(array) {
    return array.reduce((obj, item) => {
        obj[item.id] = item;
        return obj;
    }, {});
}

// Cette fonction doit renvoyer les données BRUTES (un tableau)
function fetchCollection(path) {
    const url = ENV_API_ENDPOINT + path + (path.includes('?') ? '&' : '.') + 'json';
    return fetch(url)
        .then(resp => resp.json())
        .then(json => json['hydra:member'] || json);
}

// On transforme en OBJET seulement ici
export function findConferences() {
    return fetchCollection('api/conferences')
        .then(data => arrayToObject(data));
}

// On laisse en TABLEAU ici (très important pour le .map)
export function findComments(conference) {
    return fetchCollection('api/comments?conference=' + conference.id);
}