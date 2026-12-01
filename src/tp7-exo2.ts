
class Facture {
    consommation: number;
    coutKwh: number;

    constructor(consommation: number, coutKwh: number) {
        this.consommation = consommation;
        this.coutKwh = coutKwh;
    }

    calculerMontant(): number {
        return this.consommation * this.coutKwh;
    }
}

// Création de la première facture
const facture1 = new Facture(250, 0.25);

// Création de la deuxième facture
const facture2 = new Facture(400, 0.20);

// Affichage de la première facture
console.log("Première facture :");
console.log(facture1);
console.log("Montant :", facture1.calculerMontant(), "€");

// Affichage de la deuxième facture
console.log("Deuxième facture :");
console.log(facture2);
console.log("Montant :", facture2.calculerMontant(), "€");
