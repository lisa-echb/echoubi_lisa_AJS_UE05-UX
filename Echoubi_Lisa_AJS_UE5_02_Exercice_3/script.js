'use strict';

/* 
NOM: ECHOUBI 
PRENOM: Lisa 
CLASSE: P2A 
TITRE DE L'EXERCICE : livres 
*/

function totauxParGenre(livres) {
    return livres.reduce(function (acc, livre) {
        const cle = livre.genre;

        if (acc[cle] === undefined) {
            acc[cle] = 0;
        }

        acc[cle] += livre.pages;

        return acc;
    }, {});
}

const totaux = totauxParGenre(livres);

const labels = Object.keys(totaux);
const data = Object.values(totaux);

const graph = document.getElementById("graphique-categorie");

new Chart(graph, {
    type: "bar",
    data: {
        labels: labels,
        datasets: [{
            label: "Nombre total de pages par genre",
            data: data,
        }]
    }
});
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

