const botao = document.getElementById('botao-fugitivo');

botao.addEventListener("mouseover", function fugir() {
    let x = Math.random() * 90;
    let y = Math.random() * 90;

    botao.style.left = x + "%";
    botao.style.top  = y + "%";
});