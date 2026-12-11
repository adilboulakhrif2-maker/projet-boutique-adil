import "./jeux.js";
import {Boutique} from "./boutique.js";
import "./fonctions.js";
import { tabjeux } from "./data/jeux";

tabjeux.foreach((jeu) => {
    console.log(jeu.nom); 
});


const shop = new Boutique();


// DOM

const listfilm = document.getElementById("liste-jeux");


function afficherJeux() {
    listjeux.innerHTML = "";

    shop.afficherJeux().forEach((jeu) => {
        listjeux.innerHTML += `
        <div class="listjeux"> `
    })

}


tabjeux.forEach((fiche) => {
    shop.
})