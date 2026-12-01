
class CompteBancaire {
    private numero: string;
    private solde: number;

    constructor(numero: string, solde: number) {
        this.numero = numero;
        this.solde = solde;
    }

    // Getter du numéro
    getNumero(): string {
        return this.numero;
    }

    // Setter du numéro
    setNumero(nouveauNumero: string): void {
        this.numero = nouveauNumero;
    }

    // Getter du solde
    getSolde(): number {
        return this.solde;
    }

    // Setter du solde
    setSolde(nouveauSolde: number): void {
        this.solde = nouveauSolde;
    }
}

// Classe CompteTaux qui hérite de CompteBancaire
class CompteTaux extends CompteBancaire {
    private taux: number;

    constructor(numero: string, solde: number, taux: number) {
        super(numero, solde);
        this.taux = taux;
    }

    // Getter du taux
    getTaux(): number {
        return this.taux;
    }

    // Setter du taux
    setTaux(nouveauTaux: number): void {
        this.taux = nouveauTaux;
    }
}

// Création d'un tableau de 4 comptes
const comptes: CompteBancaire[] = [
    new CompteBancaire("CB001", 500),
    new CompteBancaire("CB002", 1200),
    new CompteTaux("CT001", 2000, 3),
    new CompteTaux("CT002", 3500, 2.5)
];

// Affichage de l'ensemble des comptes
for (const compte of comptes) {
    console.log("Numéro :", compte.getNumero());
    console.log("Solde :", compte.getSolde(), "€");

    if (compte instanceof CompteTaux) {
        console.log("Taux de rémunération :", compte.getTaux(), "%");
    }

    console.log("--------------------");
}
