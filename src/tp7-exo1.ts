
class Commande {
    article: string;
    nombre: number;
    prixUnitaire: number;

    constructor(article: string, nombre: number, prixUnitaire: number) {
        this.article = article;
        this.nombre = nombre;
        this.prixUnitaire = prixUnitaire;
    }

    calculerCoutTotal(): number {
        return this.nombre * this.prixUnitaire;
    }
}

// Création de la première commande
const commande1 = new Commande("T-shirt", 3, 15);

// Création de la deuxième commande
const commande2 = new Commande("Pull", 2, 35);

// Affichage des commandes et de leurs coûts totaux
console.log("Première commande :");
console.log(commande1);
console.log("Coût total :", commande1.calculerCoutTotal(), "€");

console.log("Deuxième commande :");
console.log(commande2);
console.log("Coût total :", commande2.calculerCoutTotal(), "€");
