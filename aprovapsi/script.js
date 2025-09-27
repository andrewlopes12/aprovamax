const sideMenu = document.getElementById('sideMenu');
const overlay = document.getElementById('overlay');

function openMenu() {
  sideMenu.style.width = '250px';
  overlay.style.display = 'block';
  sideMenu.classList.add('open'); // ativa animação dos links
}

function closeMenu() {
  sideMenu.style.width = '0';
  overlay.style.display = 'none';
  sideMenu.classList.remove('open');
}

// Botão da hero rolando suavemente para a seção de cursos
const heroBtn = document.querySelector('.hero-btn-red');
if (heroBtn) {
  heroBtn.addEventListener('click', function(e){
    e.preventDefault(); // bloqueia apenas o scroll da hero
    document.querySelector('#cursos').scrollIntoView({ behavior: 'smooth' });
  });
}

// Nenhuma alteração nos botões .btn-comprar
// Eles continuarão funcionando normalmente como links <a href="..." target="_blank">
