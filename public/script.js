async function charger() {
  const provider = document.getElementById("provider").value;

  const response = await fetch("/api/top10?provider=" + provider);   // GET avec argument
  const musiques = await response.json();

  const corps = document.getElementById("corps");
  if (!response.ok) {                                                // erreur renvoyée par le serveur
    corps.innerHTML = `<tr><td colspan="5">${musiques.erreur}</td></tr>`;
    return;
  }

  corps.innerHTML = musiques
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

document.getElementById("provider").addEventListener("change", charger);

charger();