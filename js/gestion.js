// Chambre d’hôtel
//Un hôtel possède 10 chambres, elles pourront simplement être rangées dans un tableau hotels[].
//Créer la classe Chambre, une chambre est définie par une superficie, le nombre de personnes pouvant occuper la chambre, l’information 
// libre ou occupée sera sauvegardée dans l’attribut « reservation ».
//Les méthodes reserverChambre() et libererChambre() sont à créer. Attention Une chambre ne peut être réservée deux fois.
//Créer une fonction dans le programme principal qui parcours le tableau et renvoie le nombre de chambres libres.-

import { Chambre } from "./Chambre.js";

// Création du tableau de 10 chambres

// Création du tableau de 10 chambres
let hotels = [
    new Chambre(20, 2),
    new Chambre(18, 2),
    new Chambre(25, 3),
    new Chambre(15, 2),
    new Chambre(30, 4),
    new Chambre(22, 2),
    new Chambre(17, 1),
    new Chambre(19, 2),
    new Chambre(28, 3),
    new Chambre(16, 2)
];

// Réserver certaines chambres
// Afficher l'état de chaque chambre
for (let i = 0; i < hotels.length; i++) {
    if (hotels[i].estLibre()) {
        console.log(`Chambre ${i + 1} est libre (superficie: ${hotels[i].superficie}m², pour ${hotels[i].nbPersonnes} personnes)`);
    } else {
        console.log(`Chambre ${i + 1} est occupée (superficie: ${hotels[i].superficie}m², pour ${hotels[i].nbPersonnes} personnes)`);
    }
}


