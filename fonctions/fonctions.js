

export function calculerReduction(prix) {
    if (prix > 60) {
        const nouveauPrix = prix / 100 * 0.10;
        return Math.round(nouveauPrix * 100) /100;
    } else {
        return prix
    }
}


export function verifierPrix(prix) {
    if (prix > 70) {
        return "Jeu cher"
    } else {
        return "Prix correct"
    }
}


