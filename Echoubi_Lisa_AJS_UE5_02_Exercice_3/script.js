'use strict';

/* 
NOM: ECHOUBI 
PRENOM: Lisa 
CLASSE: P2A 
TITRE DE L'EXERCICE : livres 
*/

function totauxParGenre(ventes) {
    return ventes.reduce((acc, vente) => {
        const cle = vente.categorie;

        if (acc[cle] === undefined) {
            acc[cle] = 0;
        }

        acc[cle] += vente.montant;

        return acc;
    }, {});
}

function totauxParMois(ventes) {
    return ventes.reduce((acc, vente) => {
        const cle = vente.mois;

        if (acc[cle] === undefined) {
            acc[cle] = 0;
        }

        acc[cle] += vente.montant;

        return acc;
    }, {});
}

fetch("librairie_du_lac_ventes_2026.json")
    .then(function (reponse) {
        return reponse.json();
    })
    .then(function (ventes) {

        const totaux = totauxParGenre(ventes);

        const graph = document.getElementById("graphique-categorie");

        new Chart(graph, {
            type: "bar",
            data: {
                labels: Object.keys(totaux),
                datasets: [{
                    label: "Total des ventes par catégorie",
                    data: Object.values(totaux)
                }]
            }
        });

        const totauxMois = totauxParMois(ventes);

        const graphMois = document.getElementById("graphique-mois");

        new Chart(graphMois, {
            type: "line",
            data: {
                labels: Object.keys(totauxMois),
                datasets: [{
                    label: "Total des ventes par mois",
                    data: Object.values(totauxMois)
                }]
            }
        });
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


function totauxParCategorie(ventes) {
  const parCategorie = {};
for (const vente of ventes) {
    const cle = vente.categorie;
if (parCategorie[cle] === undefined) {
parCategorie[cle] = 0;           
}
}
parVille[cle] = parCategorie[cle] + vente.montant;
}


function totauxParCategorie(ventes) {
  const resultat = {};
  for (const vente of ventes) {
    const cle = vente.categorie;
    if (resultat[cle] === undefined) {
      resultat[cle] = 0;
    }
    resultat[cle] = resultat[cle] + vente.montant;
  }
  return resultat;
}