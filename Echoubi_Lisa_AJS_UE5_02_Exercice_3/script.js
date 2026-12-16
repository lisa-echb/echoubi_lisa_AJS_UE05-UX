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

if (localStorage.getItem("titre") !== null && localStorage.getItem("annee") !== null && localStorage.getItem("categorie") !== null && localStorage.getItem("budget") !== null) {

    const titreALire = localStorage.getItem("titre");
    const anneeALire = localStorage.getItem("annee");
    const categorieALire = localStorage.getItem("categorie");
    const budgetALire = localStorage.getItem("budget");

    visualisation.style.whiteSpace = 'pre-line';
    visualisation.textContent = "VOTRE LIVRE : \r\n Titre : " + titreALire + ", Année : " + anneeALire + ", Catégorie : " + categorieALire + ", Budget : " + budgetALire + "-CHF";
}

const form = document.getElementById("monFormulaire");
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(form);
    const titre = formData.get("titre");
    const annee = formData.get("annee");
    const categorie = formData.get("categorie");
    const budget = formData.get("budget");

    if (titre === null || titre === '' || titre.length < 5) {
        afficherErreur("Le titre n'est pas valide.")
        return;
    }

    if (annee === null || annee === '' || annee < 1900 || annee > 2027) {
        afficherErreur("L'année n'est pas valide.");
        return;
    }

    if (categorie === null || categorie === '') {
        afficherErreur("La catégorie n'est pas valide.");
        return;
    }

    if (budget === null || budget === '' || budget < 5) {
        afficherErreur("Le budget n'est pas valide.");
        return;
    }

    if (titre.length >= 5 && annee >= 1900 && annee <= 2027 && budget >= 5) {
        afficherSucces("Tous les champs sont valides ");

        //Je choisis localStorage car je souhaite garder ce livre même après avoir fermé ma fenêtre pour pouvoir le retrouver
        localStorage.setItem("titre", titre);
        localStorage.setItem("annee", annee);
        localStorage.setItem("categorie", categorie);
        localStorage.setItem("budget", budget);

        const titreALire = localStorage.getItem("titre");
        const anneeALire = localStorage.getItem("annee");
        const categorieALire = localStorage.getItem("categorie");
        const budgetALire = localStorage.getItem("budget");

        console.log(titreALire + " " + anneeALire + " " + categorieALire + " " + budgetALire);

        const livre = { titre: titreALire, annee: anneeALire, categorie: categorieALire, budget: budgetALire }

        localStorage.setItem("livre", JSON.stringify(livre));

        const texte = localStorage.getItem("livre");
        const data = JSON.parse(texte);
        console.log(data.titre);

        form.reset();

        confirmation.textContent = "Votre livre est en attente d'ajout.";
        visualisation.style.whiteSpace = 'pre-line';
        visualisation.textContent = "VOTRE LIVRE : \r\n Titre : " + titreALire + ", Année : " + anneeALire + ", Catégorie : " + categorieALire + ", Budget : " + budgetALire + "-CHF";
    }
});
