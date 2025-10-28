// Animação suave ao rolar
const links = document.querySelectorAll("nav a");
links.forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Seleciona todas as seções e itens animáveis
const animados = document.querySelectorAll('.secao, .item, .monte label');

function verificarAnimacao() {
  const triggerBottom = window.innerHeight * 0.85;

  animados.forEach(el => {
    const elTop = el.getBoundingClientRect().top;

    if(elTop < triggerBottom) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', verificarAnimacao);
window.addEventListener('load', verificarAnimacao);


