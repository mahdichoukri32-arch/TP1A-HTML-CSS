/*
TP1 - Numéro B
Nom : Mariam-Choukri Mahdi
Session : Hiver 2026
*/

const EXEMPTION_BASE = 11138;
const EXEMPTION_ENFANT = 2255;

const LIMITE1 = 43953;
const LIMITE2 = 87907;
const LIMITE3 = 136278;

const TAUX1 = 0.15;
const TAUX2 = 0.22;
const TAUX3 = 0.26;
const TAUX4 = 0.29;

let continuer;
let numeroCas = 1;
do {
    document.write("<hr>");
    document.write("<h2>Cas " + numeroCas + "</h2>");
    let revenuEmploi = Number(prompt("Revenus d'emploi :"));
    let assuranceEmploi = Number(prompt("Assurance emploi:"));
    let autresRevenus = Number(prompt("Autres revenus :"));


    let revenuTotal = revenuEmploi + assuranceEmploi + autresRevenus;

    
    document.write("<br>Revenus d'emploi :" + revenuEmploi.toFixed(2));
    document.write("<br>Assurance emploi :" + assuranceEmploi.toFixed(2));
    document.write("<br>Revenu total :" + revenuTotal.toFixed(2) + "<br><br>");
    
    let deductionEmploi = Number (prompt("Déduction pour l'emploi :"));
    let rrq = Number (prompt("Contribution au RRQ"));
    let assuranceEMP = Number (prompt("Contribution d'assurance-emploi :"));

    let deductionsGenerales = deductionEmploi + rrq + assuranceEMP; 

    document.write("Déduction pour l'emploi :" + deductionEmploi.toFixed(2) + "<br>");
    document.write("Contribution au RRQ :" + rrq.toFixed(2) + "<br>");
    document.write("Contribution d'assurance-emploi:" + assuranceEMP.toFixed(2) + "<br>");
    document.write("Déductions générales :" + deductionsGenerales.toFixed(2) + "<br><br>");

    let nbEnfants = Number(prompt("Nombre d'enfants âgés de moins de 18 ans :"));
    let donCharite = Number (prompt("Montant des dons de charité :"));

    let exemptionEnfants = nbEnfants * EXEMPTION_ENFANT;

    let deductionsPersonnelles =
      EXEMPTION_BASE +
      donCharite +
      exemptionEnfants;

    let trancheREER = Number(prompt("Montant d'un tranche de RÉER"));

    document.write("Exemption de base : " + EXEMPTION_BASE.toFixed(2) + "<br>");
    document.write("Exemption pour enfants : " + exemptionEnfants.toFixed(2) + "<br>");
    document.write("Nombre d'enfants : " + nbEnfants.toFixed(2) + "<br>");
    document.write("Dons de charité : " + donCharite.toFixed(2) + "<br>");
    document.write("Déductions personnelles : " + deductionsPersonnelles.toFixed(2) + "<br><br>");
    document.write("<strong>Montant d'une tranche de RÉER :</strong> " + trancheREER.toFixed(2) + "<br><br>");

for (let nbTranches =0; nbTranches <= 5; nbTranches++) { 

let deductionsReer = nbTranches * trancheREER;

let revenuImposable =
  revenuTotal -
  deductionsGenerales -
  deductionsPersonnelles -
  (nbTranches * trancheREER) ;

if (revenuImposable < 0) {
  revenuImposable = 0;
} 

let impot;
let tauxUtilise;

if (revenuImposable <= LIMITE1) {
    impot = revenuImposable * TAUX1;
    tauxUtilise = TAUX1;
}
else if (revenuImposable <= LIMITE2) {
    impot = (revenuImposable - LIMITE1) * TAUX2 + 6593;
    tauxUtilise = TAUX2;
}
else if (revenuImposable <= LIMITE3) {
    impot = (revenuImposable - LIMITE2) * TAUX3 + 16263;
    tauxUtilise = TAUX3;
}
else {
    impot = (revenuImposable - LIMITE3) * TAUX4 + 28837;
    tauxUtilise = TAUX4;
}

let tauxImposition = (impot / revenuTotal) * 100;


document.write("<br><strong>Simulation avec "
    + nbTranches + " tranche(s) de RÉER</strong><br>");

document.write("RÉER utilisé : "
    + deductionsReer.toFixed(2) + "<br>");

document.write("Revenu imposable : "
    + revenuImposable.toFixed(2) + "<br>");

document.write("Taux marginal utilisé : "
    + (tauxUtilise * 100).toFixed(0) + "%<br>");

document.write("Total impôt : "
    + impot.toFixed(2) + "<br>");

document.write("Taux d'imposition effectif : "
    + tauxImposition.toFixed(1) + "%<br><br>");
}

continuer = prompt("Y'a-t-il une autre déclaration à traiter ? (oui/non)")
numeroCas++;
} while (continuer === "oui");
  
