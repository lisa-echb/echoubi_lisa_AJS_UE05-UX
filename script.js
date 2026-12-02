'use strict';

/* 
NOM: ECHOUBI 
PRENOM: Lisa 
CLASSE: P2A 
TITRE DE L'EXERCICE : livres 
*/
function monFiltre(livres) {
    const bouton = document.getElementById("btn-roman");
    bouton.addEventListener("click", function () {
        const romans = livres.filter(function (livre) {
            if (livre.genre === "Roman") {
                
                return livre.genre = "Roman";
            }
        });
        liste.innerHTML = "";
        afficherlivres(romans);
    });
}

function afficherlivres(livres) {
    for (const livre of livres) {
        const carte = document.createElement("div");
        carte.className = "col-md-3 mb-3";
        carte.innerHTML = `
            <div class="card"><div class="card-body">
            <h5 class="card-title">${livre.titre}</h5>
            <p class="card-text">${livre.auteur} · ${livre.annee}</p>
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
        monFiltre(livres);
    });