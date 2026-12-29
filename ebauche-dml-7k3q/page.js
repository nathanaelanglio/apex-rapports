// La barre du téléphone s'efface quand les boutons de la page sont à l'écran.
const barre = document.querySelector('[data-barre]');
const vus = new Set();
const guet = new IntersectionObserver(entrees => {
  entrees.forEach(e => e.isIntersecting ? vus.add(e.target) : vus.delete(e.target));
  barre.classList.toggle('cachee', vus.size > 0);
});
document.querySelectorAll('[data-boutons]').forEach(b => guet.observe(b));

// Ébauche : les boutons n'ouvrent rien, ils le disent.
const avis = document.querySelector('[data-avis]');
let minuteur;
document.querySelectorAll('.bouton').forEach(b => b.addEventListener('click', () => {
  avis.textContent = avis.dataset.avis;
  clearTimeout(minuteur);
  minuteur = setTimeout(() => { avis.textContent = ''; }, 2600);
}));
