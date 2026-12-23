const fs = require("fs").promises;
const path = require("path");

const IMAGE_PAR_DEFAUT = "data:image/svg+xml," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='50' height='50'><rect width='50' height='50' fill='#ddd'/><text x='25' y='34' font-size='24' text-anchor='middle'>♪</text></svg>"
);

// Classe mère
class Provider {

  async recuperer() {
    throw new Error("recuperer() doit être définie dans la classe fille");
  }

  musique(index, nom, artiste, date, image) {
    return {
      rang: index + 1,
      nom,
      artiste,
      date,
      image
    };
  }
}

// Apple
class ProviderApple extends Provider {

  async recuperer() {
    const response = await fetch(
      "https://rss.marketingtools.apple.com/api/v2/us/music/most-played/10/songs.json"
    );

    const data = await response.json();

    return data.feed.results.map((item, index) =>
      this.musique(index, item.name, item.artistName,
        item.releaseDate, item.artworkUrl100)
    );
  }
}

// Deezer
class ProviderDeezer extends Provider {

  async recuperer() {
    const response = await fetch(
      "https://api.deezer.com/chart/0/tracks?limit=10"
    );

    const data = await response.json();

    const fiches = await Promise.all(
      data.data.map(async t =>
        (await fetch("https://api.deezer.com/track/" + t.id)).json()
      )
    );

    return data.data.map((t, index) =>
      this.musique(index, t.title, t.artist.name,
        fiches[index].release_date || "-", t.album.cover_small)
    );
  }
}

// Local
class ProviderLocal extends Provider {

  async recuperer() {
    const contenu = await fs.readFile(
      path.join(__dirname, "..", "top10.json"), "utf8"
    );

    const titres = JSON.parse(contenu);

    return titres.slice(0, 10).map((t, index) =>
      this.musique(index, t.titre, t.artiste, t.date,
        t.image || IMAGE_PAR_DEFAUT)
    );
  }
}

module.exports = {
  ProviderApple,
  ProviderDeezer,
  ProviderLocal
};