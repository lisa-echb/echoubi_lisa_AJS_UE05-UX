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

const message = document.getElementById("message");
const visualisation = document.getElementById("visualisation");
const confirmation = document.getElementById("confirmation");

function afficherErreur(texte) {
    message.textContent = texte;
    message.classList.add("erreur");
    message.classList.remove("ok");
}

function afficherSucces(texte) {
    message.textContent = texte;
    message.classList.add("ok");
    message.classList.remove("erreur");
}

function afficherLivres() {
    let data = localStorage.getItem("livres");
    let livres;

    if (data !== null) {
        livres = JSON.parse(data);
    } else {
        livres = [];
    }

    visualisation.style.whiteSpace = "pre-line";

    if (livres.length === 0) {
        visualisation.textContent = "Aucun livre enregistré.";
        return;
    }

    let resultat = "VOTRE LISTE DE LIVRES :\n\n";

    livres.forEach(function (livre) {
        resultat += "Titre : " + livre.titre + "\n";
        resultat += "Année : " + livre.annee + "\n";
        resultat += "Catégorie : " + livre.categorie + "\n";
        resultat += "Budget : " + livre.budget + "-CHF\n\n";
    });

    visualisation.textContent = resultat;
}

afficherLivres();

const form = document.getElementById("monFormulaire");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const formData = new FormData(form);

    const titre = formData.get("titre");
    const annee = Number(formData.get("annee"));
    const categorie = formData.get("categorie");
    const budget = Number(formData.get("budget"));

    if (titre === null || titre.trim() === '' || titre.trim().length < 5) {
        afficherErreur("Le titre n'est pas valide.");
        return;
    }

    if (!formData.get("annee") || annee < 1900 || annee > 2027) {
        afficherErreur("L'année n'est pas valide.");
        return;
    }

    if (categorie === null || categorie === '') {
        afficherErreur("La catégorie n'est pas valide.");
        return;
    }

    if (!formData.get("budget") || budget < 5) {
        afficherErreur("Le budget n'est pas valide.");
        return;
    }

    afficherSucces("Tous les champs sont valides.");

    const livre = { titre: titre, annee: annee, categorie: categorie, budget: budget };

    let livres = JSON.parse(localStorage.getItem("livres")) || [];

    livres.push(livre);

    // On enregistre la liste dans localStorage
    localStorage.setItem("livres", JSON.stringify(livres));

    form.reset();

    confirmation.textContent = "Votre livre a été ajouté à votre liste de livres.";

    afficherLivres();

});
