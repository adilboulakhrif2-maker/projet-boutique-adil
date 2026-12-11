import "./classes/jeu.js";
import {Boutique} from "./classes/boutique.js";
import { calculerReduction } from  "./fonctions/fonctions.js";
import { verifierPrix } from "./fonctions/fonctions.js";
import { tabjeux } from "./data/jeux.js";
import { jeux } from "./classes/jeu.js";


tabjeux.forEach((jeu) => {
    console.log(jeu.nom);
})


const shop = new Boutique();

tabjeux.forEach((fiche) => {
  const jeu = new jeux (fiche.nom, fiche.prix, fiche.categorie);
  shop.ajouterJeu(jeu);
});





// DOM

const listjeux = document.getElementById("liste-jeux");
const compteur = document.querySelector("#compteur");


function afficherJeux() {
    listjeux.innerHTML = "";

    shop.afficherJeux().forEach((jeu) => {
        listjeux.innerHTML += `
        <div class="list-jeux">
        <h2>${jeu.nom}</h2>
        <p>Prix : ${jeu.prix}€</p>
        <p>Categorie : ${jeu.categorie}</p>
        <p>${verifierPrix(jeu.prix)}</p>
        <button class="suppr">Supprimer</button>
    </div>
`;
    });

    compteur.textContent = "Nombre de jeux : " + shop.nombreJeux();


    // bouton suppr

    const boutonSuppr = document.querySelectorAll(".suppr");

    boutonSuppr.forEach((bouton, position) => {
        bouton.addEventListener("click",() => {
            shop.supprimerJeu(position);
            afficherJeux();
        })
    })

}

afficherJeux();


// Formulaire

const formJeu = document.querySelector("#formulaire");
const champNom = document.querySelector("#nom");
const champPrix = document.querySelector("#prix");
const champCategorie = document.querySelector("#categorie");

// submit 
formJeu.addEventListener("submit", (event) => {
    event.preventDefault();

    const nom = champNom.value;
    const prix = champPrix.value;
    const categorie = champCategorie.value;

    if (champNom.value === "" || champPrix.value === "" || champCategorie.value === ""){
        return;
    }

    const nouveauJeu = new jeux(nom, prix, categorie);
    shop.ajouterJeu(nouveauJeu);
    afficherJeux();
})














const boutonCher = document.querySelector("#btn-cher");

boutonCher.addEventListener("click", () => {
    const cartes = document.querySelectorAll("#list-jeux");

    cartes.forEach((carte, position) => {
        if (shop.afficherJeux()[position].prix > 60) {
            carte.classlist.add("jeux-cher");
        }
    })
})