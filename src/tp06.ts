
class Departement {
    code: string;
    nom: string;

    constructor(code: string, nom: string) {
        this.code = code;
        this.nom = nom;
    }

    afficher(): void {
        console.log(this.code + " - " + this.nom.toUpperCase());
    }

    modifierCode(nouveauCode: string): void {
        this.code = nouveauCode;
    }

    getCode(): string {
        return this.code;
    }

    modifierNom(nouveauNom: string): void {
        this.nom = nouveauNom;
    }

    getNom(): string {
        return this.nom;
    }
}

class Ville {
    nom: string;
    population: number;
    departement: Departement;

    constructor(nom: string, population: number, departement: Departement) {
        this.nom = nom;
        this.population = population;
        this.departement = departement;
    }
}

// Création du département de l'Hérault
const herault = new Departement("34", "Hérault");

// Création de la ville de Montpellier
const montpellier = new Ville("Montpellier", 300000, herault);

// Affichage du département
herault.afficher();

// Test de la modification et récupération du code
herault.modifierCode("30");
console.log("Nouveau code :", herault.getCode());

// Test de la modification et récupération du nom
herault.modifierNom("Gard");
console.log("Nouveau nom :", herault.getNom());

// Remise des informations d'origine
herault.modifierCode("34");
herault.modifierNom("Hérault");

// Affichage du département après modification
herault.afficher();

// Affichage de la ville
console.log(montpellier);
