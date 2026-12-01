
class CalculMoyenne {
    nombres: number[];

    constructor() {
        this.nombres = [];
    }

    ajout(nombre: number): void {
        this.nombres.push(nombre);
    }

    calcul(): number {
        let somme = 0;

        for (const nombre of this.nombres) {
            somme += nombre;
        }

        return somme / this.nombres.length;
    }
}

// Création d'une instance de CalculMoyenne
const moyenne = new CalculMoyenne();

// Ajout des nombres au tableau
moyenne.ajout(12);
moyenne.ajout(15);
moyenne.ajout(18);
moyenne.ajout(14);

// Affichage du tableau et de la moyenne
console.log("Nombres :", moyenne.nombres);
console.log("Moyenne :", moyenne.calcul());
