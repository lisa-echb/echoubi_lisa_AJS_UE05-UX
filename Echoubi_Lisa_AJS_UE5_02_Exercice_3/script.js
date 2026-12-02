'use strict';

/* 
NOM: ECHOUBI 
PRENOM: Lisa 
CLASSE: P2A 
TITRE DE L'EXERCICE : livres 
*/

function afficherlivres(livres) {
    for (const livre of livres) {
        const carte = document.createElement("div");
        carte.className = "col-md-3 mb-3";
        carte.innerHTML = `
            <div class="card"><div class="card-body">
            <h5 class="card-title">${livre.titre}</h5>
            <p class="card-text">${livre.auteur}</p>
            <p class="card-text">${livre.genre}</p>
            </div></div>`;
        liste.appendChild(carte);
    }
}

fetch("livres.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (livres) {
        afficherlivres(livres);
    });