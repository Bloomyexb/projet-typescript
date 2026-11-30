
class Departement {
    code!: string;
    nom!: string;
}

class Ville {
    nom!: string;
    population!: number;
    departement!: Departement;
}

// Création du département de l'Hérault
const herault = new Departement();
herault.code = "34";
herault.nom = "Hérault";

// Création de la ville de Montpellier
const montpellier = new Ville();
montpellier.nom = "Montpellier";
montpellier.population = 307101;
montpellier.departement = herault;

// Affichage de la ville
console.log(montpellier);
