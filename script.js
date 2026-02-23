let imagem = document.querySelector(".starbucks");
let fundo = document.querySelector(".circulo");


function trocaImagem(endereco) {
    imagem.src = endereco
}

function trocaFundo(cor) {
    fundo.style.backgroundColor = cor
}

// Obtém referências para os elementos HTML usando seus IDs
const btnMostrar = document.getElementById('btnMostrarForm');
const btnFechar = document.getElementById('btnFecharForm');
const containerForm = document.getElementById('containerFormulario');

// Adiciona um ouvinte de evento 'click' ao botão de mostrar
btnMostrar.addEventListener('click', function() {
    // Define o estilo 'display' como 'block' para exibir o formulário
    containerForm.style.display = 'block';
});

// Adiciona um ouvinte de evento 'click' ao botão de fechar (opcional, mas recomendado)
btnFechar.addEventListener('click', function() {
    // Define o estilo 'display' como 'none' para ocultar o formulário novamente
    containerForm.style.display = 'none';
});


