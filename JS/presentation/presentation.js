//? --> Ouvrir la capture et les PDF dans une fenêtre par-dessus la page
const modal = document.getElementById("documentModal");
const modalContent = document.getElementById("modalContent");

//* Au clic sur une image ou un PDF (liens qui ont la classe "openModal")
document.querySelectorAll(".openModal").forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault(); // Empêche l'ouverture dans un nouvel onglet
    const url = link.getAttribute("href");

    if (url.endsWith(".pdf")) {
      // Un PDF s'affiche dans une <iframe> (le lecteur PDF du navigateur)
      modalContent.innerHTML = `<iframe src="${url}" title="Document PDF"></iframe>`;
    } else {
      // Une image s'affiche dans une balise <img>
      const alt = link.querySelector("img").getAttribute("alt");
      modalContent.innerHTML = `<img src="${url}" alt="${alt}" />`;
    }

    modal.showModal(); // Ouvre la fenêtre (la touche Échap la ferme aussi)
  });
});

//* Fermer au clic sur la croix
document.getElementById("modalClose").addEventListener("click", function () {
  modal.close();
});

//* Fermer au clic sur le fond sombre, en dehors de la fenêtre
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.close();
  }
});

//* Vider la fenêtre à la fermeture (pour ne pas garder le PDF chargé)
modal.addEventListener("close", function () {
  modalContent.innerHTML = "";
});
//? Ouvrir la capture et les PDF dans une fenêtre par-dessus la page <--
