/* Carrousels de la section Projects du site
Chaque carrousel = 1 vidéo + N images. La bande #container_imageX est un flex
dont chaque slide fait 100 % du cadre et on la déplace avec translateX(-index * 100%) */

function plage(prefixe, n) {
  const liste = [];
  for (let i = 1; i <= n; i++) liste.push(prefixe + i + ".png");
  return liste;
}

const CARROUSELS = [
  { bande: "container_image1", gauche: "g",  droite: "d",  video: "vid/VideoProjetSN-BOT.mp4",         images: plage("img/ProjectSNBOT", 3) },
  { bande: "container_image2", gauche: "g2", droite: "d2", video: "vid/Projet Playeur RUN.mp4",        images: plage("img/JeuImg", 2) },
  { bande: "container_image4", gauche: "g3", droite: "d3", video: "vid/video_presentation_stock.mp4",  images: plage("img/GestionDeStock", 4) },
  { bande: "container_image5", gauche: "g4", droite: "d4", video: "vid/Krojanty-video.mp4",            images: plage("img/Krojanty", 3) },
  { bande: "container_image6", gauche: "g5", droite: "d5", video: "vid/CROSSY-IA.mp4",                 images: plage("img/CROSSY", 3) },
];

function initCarrousel(cfg) { // 1 seul carousel pour tout les projets
  const bande = document.getElementById(cfg.bande);
  const boutonGauche = document.getElementById(cfg.gauche);
  const boutonDroite = document.getElementById(cfg.droite);
  if (!bande || !boutonGauche || !boutonDroite) return;

  // Slide 1 : la vidéo
  const slideVideo = document.createElement("div");
  slideVideo.className = "photo";
  const video = document.createElement("video");
  video.src = cfg.video;
  video.loop = true;
  video.muted = true;
  video.autoplay = true;
  video.playsInline = true;
  slideVideo.appendChild(video);
  bande.appendChild(slideVideo);

  // Slides suivantes : les images
  cfg.images.forEach(function (src) {
    const slide = document.createElement("div");
    slide.className = "photo";
    slide.style.backgroundImage = "url('" + src + "')";
    bande.appendChild(slide);
  });

  const total = 1 + cfg.images.length;
  let index = 0;

  function afficher() {
    bande.style.transform = "translateX(" + -index * 100 + "%)";
    boutonGauche.style.visibility = index === 0 ? "hidden" : "visible";
    boutonDroite.style.visibility = index === total - 1 ? "hidden" : "visible";
  }

  boutonGauche.addEventListener("click", function () {
    if (index > 0) { index--; afficher(); }
  });
  boutonDroite.addEventListener("click", function () {
    if (index < total - 1) { index++; afficher(); }
  });

  afficher();
}

function initTousLesCarrousels() {
  CARROUSELS.forEach(initCarrousel);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTousLesCarrousels);
} else {
  initTousLesCarrousels();
}
