function msgChange() {
    const textElement = document.getElementById('msgChange');
    textElement.textContent = 'Bem vindo a telinha interativa do garchomp!';
}
function megaEvolve() {
    const garchompImage = document.getElementById('garchomp');
    garchompImage.src = 'garchomp-mega.jpg';
}
function hideText() {
    const hideMsgElement = document.getElementById('hideMsg');
    const buttonElement = document.getElementById('change');
    if (hideMsgElement.style.display === 'none') {
        hideMsgElement.style.display = 'block';
        buttonElement.textContent = 'esconder o texto';
    } else {
        hideMsgElement.style.display = 'none';
        buttonElement.textContent = 'mostrar o texto';
    }
}

function changeText() {
    const buttonElement = document.getElementById('changeText');
    buttonElement.textContent = 'Garchomp é o melhor pokémon existente!';
}
