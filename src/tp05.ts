
class Departement {
    code: string;
    nom: string;

    constructor(code: string, nom: string) {
        this.code = code;
        this.nom = nom;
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

// Affichage de la ville
console.log(montpellier);
