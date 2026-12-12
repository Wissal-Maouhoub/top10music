/*
  [QUESTION 2] async / await (côté navigateur)
  La fonction est "async" car elle attend la réponse du serveur.
*/
async function chargerTop() {

  /*
    Envoie une requête GET à NOTRE serveur (pas à Apple) avec l'argument type=songs.
    fetch renvoie une promesse : "await" attend la réponse du serveur.
  */
  const response = await fetch("/api/top10?type=songs");

  /*
    [QUESTION 3] response.json()
    Convertit le JSON reçu en tableau d'objets JavaScript.
    Promesse aussi, donc "await".
  */
  const musiques = await response.json();

  // map transforme CHAQUE objet en une ligne HTML <tr>.
  // join("") colle les 10 lignes en un seul texte.
  // innerHTML place ce texte dans le <tbody id="corps"> : le tableau s'affiche.
  document.getElementById("corps").innerHTML = musiques
    .map(m => `
      <tr>
        <td>${m.rang}</td>
        <td><img src="${m.image}" width="50"></td>
        <td>${m.nom}</td>
        <td>${m.artiste}</td>
        <td>${m.date}</td>
      </tr>`)
    .join("");
}

// Appelle la fonction au chargement de la page.
chargerTop();