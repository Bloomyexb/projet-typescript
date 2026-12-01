
abstract class Operation {
    date: string;
    montant: number;

    constructor(date: string, montant: number) {
        this.date = date;
        this.montant = montant;
    }

    abstract getType(): string;
}

// Classe Credit qui hérite de Operation
class Credit extends Operation {
    constructor(date: string, montant: number) {
        super(date, montant);
    }

    getType(): string {
        return "CREDIT";
    }
}

// Classe Debit qui hérite de Operation
class Debit extends Operation {
    constructor(date: string, montant: number) {
        super(date, montant);
    }

    getType(): string {
        return "DEBIT";
    }
}

// Création du tableau des opérations
const operations: Operation[] = [
    new Credit("01/12/2026", 500),
    new Debit("02/12/2026", 150),
    new Credit("03/12/2026", 300),
    new Debit("04/12/2026", 100)
];

// Affichage des opérations et calcul du montant global
let montantGlobal = 0;

for (const operation of operations) {
    console.log("Date :", operation.date);
    console.log("Montant :", operation.montant, "€");
    console.log("Type :", operation.getType());

    if (operation.getType() === "CREDIT") {
        montantGlobal += operation.montant;
    } else {
        montantGlobal -= operation.montant;
    }

    console.log("--------------------");
}

// Affichage du montant global
console.log("Montant global :", montantGlobal, "€");
