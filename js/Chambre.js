export class Chambre {

    constructor(superficie, nbPersonnes) {
        this.superficie = superficie;       // superficie de la chambre
        this.nbPersonnes = nbPersonnes;     // nombre de personnes
        this.reservation = false;           // libre par défaut
    }

    // Méthode pour réserver la chambre
    reserverChambre() {
        if (!this.reservation) {
            this.reservation = true;
            console.log("Chambre réservée !");
        } else {
            console.log("Erreur : déjà occupée !");
        }
    }

    // Méthode pour libérer la chambre
    libererChambre() {
        this.reservation = false;
    }

    // Vérifie si la chambre est libre
    estLibre() {
        return !this.reservation;
    }
}

    
