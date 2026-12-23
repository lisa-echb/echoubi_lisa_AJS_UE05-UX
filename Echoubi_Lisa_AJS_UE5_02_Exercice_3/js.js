// Fonction qui calcule le total des ventes pour chaque genre/catégorie
function totauxParGenre(ventes) {

    // reduce() parcourt toutes les ventes et additionne les montants
    return ventes.reduce((acc, vente) => {

        // On récupère la catégorie de la vente actuelle
        const cle = vente.categorie;

        // Si cette catégorie n'existe pas encore, on initialise son total à 0
        if (acc[cle] === undefined) {
            acc[cle] = 0;
        }

        // On ajoute le montant de la vente au total de sa catégorie
        acc[cle] += vente.montant;

        // On retourne l'accumulateur pour passer à la vente suivante
        return acc;

    }, {}); // L'accumulateur commence avec un objet vide
}


// Fonction qui calcule le total des ventes pour chaque mois
function totauxParMois(ventes) {

    // reduce() permet de regrouper les ventes par mois
    return ventes.reduce((acc, vente) => {

        // On récupère le mois de la vente actuelle
        const cle = vente.mois;

        // Si le mois n'existe pas encore, on initialise son total à 0
        if (acc[cle] === undefined) {
            acc[cle] = 0;
        }

        // On additionne le montant de la vente au total du mois
        acc[cle] += vente.montant;

        return acc;

    }, {});
}


// On récupère les données des ventes dans le fichier JSON
fetch("librairie_du_lac_ventes_2026.json")

    // On transforme la réponse en données JavaScript
    .then(function (reponse) {
        return reponse.json();
    })

    // On utilise les données récupérées pour créer les graphiques
    .then(function (ventes) {

        // On calcule les ventes totales par catégorie
        const totaux = totauxParGenre(ventes);

        // On récupère l'élément HTML dans lequel afficher le graphique
        const graph = document.getElementById("graphique-categorie");

        // Création du graphique en barres avec Chart.js
        new Chart(graph, {
            type: "bar",
            data: {
                // Les catégories deviennent les étiquettes du graphique
                labels: Object.keys(totaux),

                datasets: [{
                    label: "Total des ventes par catégorie",

                    // Les montants deviennent les valeurs du graphique
                    data: Object.values(totaux)
                }]
            }
        });


        // On calcule les ventes totales par mois
        const totauxMois = totauxParMois(ventes);

        // On récupère l'élément HTML du deuxième graphique
        const graphMois = document.getElementById("graphique-mois");

        // Création du graphique en ligne avec Chart.js
        new Chart(graphMois, {
            type: "line",
            data: {
                // Les mois sont utilisés comme étiquettes
                labels: Object.keys(totauxMois),

                datasets: [{
                    label: "Total des ventes par mois",
                    data: Object.values(totauxMois)
                }]
            }
        });
    });


// Fonction qui affiche les livres sous forme de cartes HTML
function afficherlivres(livres) {

    // On parcourt chaque livre du tableau
    for (const livre of livres) {

        // On crée une nouvelle div pour contenir la carte
        const carte = document.createElement("div");

        // On ajoute des classes Bootstrap pour la mise en page
        carte.className = "col-md-3 mb-3";

        // On ajoute les informations du livre dans la carte
        carte.innerHTML = `
            <div class="card">
                <div class="card-body">
                    <h5 class="card-title">${livre.titre}</h5>
                    <p class="card-text">${livre.auteur}</p>
                    <p class="card-text">${livre.genre}</p>
                </div>
            </div>`;

        // On ajoute la carte dans la liste HTML
        liste.appendChild(carte);
    }
}


// On récupère les informations du fichier JSON contenant les livres
fetch("livres.json")

    // On transforme la réponse en données JavaScript
    .then(function (reponse) {
        return reponse.json();
    })

    // On affiche les livres récupérés
    .then(function (livres) {
        afficherlivres(livres);
    });



// On récupère les éléments HTML nécessaires
const message = document.getElementById("message");
const visualisation = document.getElementById("visualisation");
const confirmation = document.getElementById("confirmation");


// Fonction qui affiche un message d'erreur
function afficherErreur(texte) {

    // On modifie le texte du message
    message.textContent = texte;

    // On ajoute la classe CSS erreur
    message.classList.add("erreur");

    // On retire la classe CSS ok
    message.classList.remove("ok");
}


// Fonction qui affiche un message de réussite
function afficherSucces(texte) {

    // On affiche le message de réussite
    message.textContent = texte;

    // On ajoute la classe CSS ok
    message.classList.add("ok");

    // On retire la classe CSS erreur
    message.classList.remove("erreur");
}


// Fonction qui affiche les livres enregistrés dans localStorage
function afficherLivres() {

    // On récupère les livres enregistrés dans le navigateur
    let data = localStorage.getItem("livres");

    let livres;

    // Si des livres existent déjà dans localStorage
    if (data !== null) {

        // On transforme le texte JSON en tableau JavaScript
        livres = JSON.parse(data);

    } else {

        // Sinon, on crée un tableau vide
        livres = [];
    }

    // Permet de conserver les retours à la ligne dans l'affichage
    visualisation.style.whiteSpace = "pre-line";

    // Si aucun livre n'est enregistré
    if (livres.length === 0) {

        // On affiche un message et on arrête la fonction
        visualisation.textContent = "Aucun livre enregistré.";
        return;
    }

    // Création du texte qui contiendra la liste des livres
    let resultat = "VOTRE LISTE DE LIVRES :\n\n";

    // On parcourt chaque livre enregistré
    livres.forEach(function (livre) {

        // On ajoute le titre du livre
        resultat += "Titre : " + livre.titre + "\n";

        // On ajoute son année de publication
        resultat += "Année : " + livre.annee + "\n";

        // On ajoute sa catégorie
        resultat += "Catégorie : " + livre.categorie + "\n";

        // On ajoute son budget
        resultat += "Budget : " + livre.budget + "-CHF\n\n";
    });

    // On affiche le résultat dans la page HTML
    visualisation.textContent = resultat;
}


// On affiche les livres dès le chargement du script
afficherLivres();


// On récupère le formulaire HTML grâce à son identifiant
const form = document.getElementById("monFormulaire");


// On détecte l'envoi du formulaire
form.addEventListener("submit", function (event) {

    // Empêche le rechargement automatique de la page
    event.preventDefault();

    // On récupère les données saisies dans le formulaire
    const formData = new FormData(form);

    // On récupère chaque valeur grâce au nom du champ HTML
    const titre = formData.get("titre");
    const annee = Number(formData.get("annee"));
    const categorie = formData.get("categorie");
    const budget = Number(formData.get("budget"));


    // Vérification du titre : il doit exister et contenir au moins 5 caractères
    if (titre === null || titre.trim() === '' || titre.trim().length < 5) {

        afficherErreur("Le titre n'est pas valide.");
        return; // Arrête l'exécution si le titre est incorrect
    }


    // Vérification de l'année : elle doit être comprise entre 1900 et 2027
    if (!formData.get("annee") || annee < 1900 || annee > 2027) {

        afficherErreur("L'année n'est pas valide.");
        return;
    }


    // Vérification de la catégorie : elle ne doit pas être vide
    if (categorie === null || categorie === '') {

        afficherErreur("La catégorie n'est pas valide.");
        return;
    }


    // Vérification du budget : il doit être supérieur ou égal à 5
    if (!formData.get("budget") || budget < 5) {

        afficherErreur("Le budget n'est pas valide.");
        return;
    }


    // Si toutes les vérifications sont correctes, on affiche un succès
    afficherSucces("Tous les champs sont valides.");


    // On crée un objet contenant les informations du nouveau livre
    const livre = {
        titre: titre,
        annee: annee,
        categorie: categorie,
        budget: budget
    };


    // On récupère les livres déjà enregistrés dans localStorage
    // Si aucun livre n'existe, on utilise un tableau vide
    let livres = JSON.parse(localStorage.getItem("livres")) || [];


    // On ajoute le nouveau livre dans le tableau
    livres.push(livre);


    // On enregistre le tableau dans localStorage
    // JSON.stringify transforme le tableau JavaScript en texte JSON
    localStorage.setItem("livres", JSON.stringify(livres));


    // On vide les champs du formulaire après l'enregistrement
    form.reset();


    // On affiche un message de confirmation
    confirmation.textContent = "Votre livre a été ajouté à votre liste de livres.";


    // On actualise l'affichage pour montrer le nouveau livre
    afficherLivres();

});