// variáveis
const imageContainer = document.querySelector(".image-container")
const btnElemento = document.querySelector(".btn")
// botão
btnElemento.addEventListener("click", ()=>{
    imageNum = 5;
    adicionarImagens();
});
// função pra adicionar imagens
function adicionarImagens(){
    // pra cada bloquinho
    for(let i=0; i < imageNum; i++){
    // aqui se cria um novo elemento na div do html
        const newImgEl = document.createElement("img");
    // busca a variáveis dentro da função forçando a atualizar buscando a imagem na fonte picsum, no aleatório com o Math.floor e Math.random
        newImgEl.src = `https://picsum.photos/300?random==${Math.floor(Math.random()* 1000)}`
    // appendChild(newImgEl) faz com que adicione no html logo depois de carregar 
        imageContainer.appendChild(newImgEl)
    }
}

