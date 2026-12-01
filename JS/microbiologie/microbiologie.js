//! Fonctions communes à ECBU, ECBC et ORL
//* Choisir un germe au hasard dans une liste
function getRandomGerm(germList) {
  return germList[Math.floor(Math.random() * germList.length)];
}
//* Générer un antibiogramme : "Sensible" ou "Résistant" pour chaque antibiotique de la liste
function generateAntibiogram(germe, atbList) {
  const isFungus = fungalGerms.includes(germe);
  const knownResistances = (resistancesConnues[germe] || []).flatMap((name) => [
    name,
    ...(atbAliases[name] || []),
  ]);

  const antibiogram = {};
  atbList.forEach((atb) => {
    // Un champignon n'est testé qu'avec des antifongiques, une bactérie qu'avec des antibiotiques
    if (antifungalATB.includes(atb) !== isFungus) return;
    antibiogram[atb] = knownResistances.includes(atb) ? "Résistant" : "Sensible";
  });
  return antibiogram;
}
//* Formater l'antibiogramme dans l'ordre de la liste
function formatAntibiogram(antibiogram, atbList) {
  return atbList.map((atb) => `${atb}: ${antibiogram[atb] || "Non testé"}`).join("\n");
}
//* Afficher le germe et son antibiogramme au clic sur le bouton
function setupGermButton(prefix, germList, atbList) {
  const buttonId = `generate${prefix.toUpperCase()}GermButton`;
  document.getElementById(buttonId).addEventListener("click", function () {
    const germe = getRandomGerm(germList);
    const antibiogram = generateAntibiogram(germe, atbList);

    const resultElement = document.getElementById(`${prefix}Result`);
    resultElement.textContent = `Germe : ${germe}`;
    resultElement.classList.remove("hidden");

    const atbResultElement = document.getElementById(`${prefix}ATBResult`);
    atbResultElement.textContent = "Antibiogramme :\n\n" + formatAntibiogram(antibiogram, atbList);
    atbResultElement.classList.remove("hidden");

    showNextElement(buttonId);
  });
}
setupGermButton("ecbu", urinaryGerms, urinaryATB);
setupGermButton("ecbc", pulmonaryGerms, pulmonaryATB);
setupGermButton("orl", orlGerms, orlATB);
//? Générer des germes aléatoires <--

//? --> Afficher toute la section au clic sur le bouton
scrollToSection("generateECBUGermButton", "ecbuSection");
scrollToSection("generateECBCGermButton", "ecbcSection");
scrollToSection("generateORLGermButton", "orlSection");
//? Afficher toute la section au clic sur le bouton <--

//? Masquer la section au clic sur la croix
document.getElementById("ecbuClose").addEventListener("click", function () {
  hideElements(["ecbuClose", "ecbuResult", "ecbuATBResult"]);
});
document.getElementById("ecbcClose").addEventListener("click", function () {
  hideElements(["ecbcClose", "ecbcResult", "ecbcATBResult"]);
});
document.getElementById("orlClose").addEventListener("click", function () {
  hideElements(["orlClose", "orlResult", "orlATBResult"]);
});
//? Masquer la section au clic sur la croix <--

//TODO: Automatiser Grippe/Covid
