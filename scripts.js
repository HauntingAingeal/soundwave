document.addEventListener("DOMContentLoaded", () => {
  const artistsData = [
    { name: "Ozzy", image: "./img/Ozzy.jpg" },
    { name: "System", image: "./img/System.jpg" },
    { name: "Slipknot", image: "./img/Slipknot.jpg" },
    { name: "Gorillaz", image: "./img/Gorillaz.jpg" },
    { name: "Guns", image: "./img/Guns.jpg" },
  ];

  const albumsData = [
    { name: "Arctic Monkeys", image: "./img/505.jpg" },
    { name: "ACDC", image: "./img/acdc.jpg" },
    { name: "Toxicity", image: "./img/Toxicity.jpg" },
    { name: "Billie Eilish", image: "./img/Billie2.jpg" },
    { name: "Gorillaz", image: "./img/Gorilaz.jpg" },
  ];

  const artistGrid = document.querySelector(".artists-grid");
  const albumGrid = document.querySelector(".albums-grid"); // caso queira usar depois

  artistsData.forEach((artist) => {
    const artistCard = document.createElement("div");
    artistCard.classList.add("artist-card");
    artistCard.innerHTML = `
      <img src="${artist.image}" alt="${artist.name}">
      <h3>${artist.name}</h3>
      <p>Artist</p>
    `;
    artistGrid.appendChild(artistCard);
  });
  albumsData.forEach((albums) => {
    const albumCard = document.createElement("div");
    albumCard.classList.add("albums-card");
    albumCard.innerHTML = `
      <img src="${albums.image}" alt="${albums.name}">
      <p>${albums.name}</p>
    `;
    albumGrid.appendChild(albumCard);
  });
});
