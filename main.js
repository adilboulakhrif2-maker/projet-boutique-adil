import "./jeux.js";
import {Boutique} from "./boutique.js";
import "./fonctions.js";
import { tabjeux } from "./data/jeux";

tabjeux.foreach((jeu) => {
    console.log(jeu.nom); 
});


const shop = new Boutique();


// DOM

const listjeux = document.getElementById("liste-jeux");
const compteur = document.querySelector("#compteur");


