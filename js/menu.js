const menuBtn = document.getElementById('menu-btn');
const menu = document.getElementById('menu-principal');

menuBtn.addEventListener('click', () => {
    const menuAberto = menu.classList.toggle('aberto');

    if (menuAberto) {
        menuBtn.setAttribute('aria-expanded', 'true');
        menuBtn.setAttribute('aria-label', 'Fechar menu');
    } else {
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.setAttribute('aria-label', 'Abrir menu');
    }
});