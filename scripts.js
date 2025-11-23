let circulo = document.querySelector(".circulo")
let imagemCopo = document.querySelector(".imagem-copo")
let tituloTexto = document.querySelector(".texto-starbucks")
let botao = document.querySelector(".botao")

function mudarCor(cor){

    circulo.style.backgroundColor = cor
    tituloTexto.style.color = cor
    botao.style.backgroundColor = cor
}

function trocaImagem(imagem){
    imagemCopo.src = imagem
}

