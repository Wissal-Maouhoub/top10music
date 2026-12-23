const {
  ProviderApple,
  ProviderDeezer,
  ProviderLocal
} = require("../providers/musicProviders");

// Création des instances
const providers = {
  apple: new ProviderApple(),
  deezer: new ProviderDeezer(),
  local: new ProviderLocal()
};

// Logique métier
async function obtenirTop10(choix) {

  if (!Object.hasOwn(providers, choix)) {
    choix = "apple";
  }

  return await providers[choix].recuperer();
}

module.exports = { obtenirTop10 };