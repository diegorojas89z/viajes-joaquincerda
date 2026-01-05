// Fondo dinámico Patagonia chilena
const fondos = [
  "https://images.unsplash.com/photo-1600634051152-bb6b3fcde930?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1584382296084-ffcd8a6300e1?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1516302350523-4c0de54c0c52?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1529510483561-6b3da5e76d3a?auto=format&fit=crop&w=1600&q=80"
];

let i = 0;
function cambiarFondo() {
  document.body.style.backgroundImage = `url('${fondos[i]}')`;
  i = (i + 1) % fondos.length;
}

cambiarFondo();
setInterval(cambiarFondo, 8000);