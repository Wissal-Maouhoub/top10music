const express = require("express");   // charge la bibliothèque Express (serveur web)

const app = express();                // crée l'application : c'est sur "app" qu'on déclare les routes
app.use(express.static("public"));    // renvoie automatiquement les fichiers du dossier public (index.html, script.js)

/*
  [QUESTION 1] Rôle de app.get
  app.get(chemin, fonction) déclare une ROUTE :
  "quand le navigateur envoie une requête GET sur /api/top10,
   exécute cette fonction (callback)".
  - req (request)  : ce que le navigateur envoie (adresse, arguments)
  - res (response) : ce que le serveur renvoie au navigateur
*/

/*
  [QUESTION 2] async / await
  "async" devant la fonction permet d'utiliser "await" à l'intérieur.
  La fonction renvoie alors une promesse.
*/
app.get("/api/top10", async (req, res) => {

  // Argument du GET : pour /api/top10?type=albums, req.query.type vaut "albums".
  // Si ce n'est pas "albums", on prend "songs" (titres) par défaut.
  const type = req.query.type === "albums" ? "albums" : "songs";

  // Adresse du fichier JSON d'Apple. ${type} est remplacé par songs ou albums.
  const url = `https://rss.marketingtools.apple.com/api/v2/us/music/most-played/10/${type}.json`;

  try {
    /*
      [QUESTION 2] await
      fetch(url) appelle Apple. Cela prend du temps (réseau) : fetch renvoie
      une PROMESSE ("le résultat arrivera plus tard").
      "await" attend la fin de la promesse avant de continuer, sans bloquer
      le serveur (il peut répondre à d'autres visiteurs pendant l'attente).
    */
    const response = await fetch(url);

    /*
      [QUESTION 3] response.json()
      response contient la réponse brute d'Apple (du texte JSON).
      response.json() la convertit en OBJET JavaScript utilisable.
      C'est aussi une promesse, d'où le second "await".
    */
    const data = await response.json();

    // data.feed.results est un TABLEAU D'OBJETS (les 10 musiques d'Apple).
    // map parcourt chaque objet et construit un nouveau tableau simplifié.
    // index commence à 0, donc rang = index + 1 (de 1 à 10).
    const resultats = data.feed.results.map((item, index) => ({
      rang: index + 1,
      nom: item.name,
      artiste: item.artistName,
      date: item.releaseDate,
      image: item.artworkUrl100
    }));

    // Renvoie le tableau au navigateur au format JSON.
    // C'est la réponse à la requête GET envoyée par script.js.
    res.json(resultats);

  } catch (erreur) {
    // Si Apple est injoignable ou si le JSON est invalide : erreur 500, sans planter le serveur.
    res.status(500).json({ erreur: "Impossible de joindre Apple" });
  }
});

// Le serveur écoute sur le port 3000 et attend les requêtes.
app.listen(3000, () => console.log("Serveur lancé sur http://localhost:3000"));