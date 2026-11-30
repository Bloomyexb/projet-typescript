
type Apprenant = {
    nom: string;
    age: number;
    moyenne: number;
};

const apprenants: Apprenant[] = [
    { nom: "Alice", age: 22, moyenne: 15 },
    { nom: "Haerin", age: 17, moyenne: 9 },
    { nom: "Emma", age: 25, moyenne: 12 },
    { nom: "Lana", age: 19, moyenne: 18 },
    { nom: "Kokoro", age: 16, moyenne: 14 }
];

// Liste des apprenants admis avec filter()
const admis = apprenants.filter(
    apprenant => apprenant.moyenne >= 10
);

console.log("Liste des apprenants admis :");

for (const apprenant of admis) {
    console.log(apprenant.nom + " - " + apprenant.age + " ans" + " - " + apprenant.moyenne);
}

// Liste des noms des apprenants admis avec filter() et map()
const nomsAdmis = apprenants
    .filter(apprenant => apprenant.moyenne >= 10)
    .map(apprenant => apprenant.nom);

console.log("Noms des apprenants admis :");

for (const nom of nomsAdmis) {
    console.log(nom);
}
