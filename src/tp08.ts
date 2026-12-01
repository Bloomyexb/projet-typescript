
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

// Création d'un compte bancaire
const compte = new CompteBancaire("FR123456789", 500);

// Modification du numéro et du solde avec les setters
compte.setNumero("FR987654321");
compte.setSolde(1200);

// Affichage des attributs avec les getters
console.log("Numéro du compte :", compte.getNumero());
console.log("Solde du compte :", compte.getSolde(), "€");
