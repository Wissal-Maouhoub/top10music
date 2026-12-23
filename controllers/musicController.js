const { obtenirTop10 } = require("../services/musicService");

// Controller
async function afficherTop10(req, res) {

  const choix = req.query.provider || "apple";

  try {

    const resultats = await obtenirTop10(choix);

    res.json(resultats);

  } catch (erreur) {

    console.error(erreur);

    res.status(500).json({
      erreur: "Impossible de joindre le provider " + choix
    });
  }
}

module.exports = { afficherTop10 };