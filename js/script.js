// aqui estamos inicializando as variáveis do contador e total do carrinho
let contador = 0;
let total = 0;
// aqui estamos selecionando os elementos do contador, total e os botões de carrinho para adicionar os eventos de clique
const contadorCarrinho = document.querySelector("#contador");
// aqui estamos selecionando o elemento do total do carrinho para atualizar o valor total quando um produto for adicionado
const totalCarrinho = document.querySelector("#total");
// aqui estamos selecionando todos os botões de carrinho para adicionar o evento de clique em cada um deles
const botoesCarrinho = document.querySelectorAll(".btn-carrinho");
// aqui estamos adicionando um evento de clique para cada botão de carrinho, onde ao clicar, o preço do produto é adicionado ao total e o contador é incrementado. além disso, uma animação é aplicada ao botão para dar a sensação de toque.
botoesCarrinho.forEach(function(botao) {
  botao.addEventListener("click", function() {
    const preco = Number(botao.getAttribute("data-preco"));
    // aqui estamos atualizando o contador e o total do carrinho, e também aplicando a animação ao botão :)
    contador++;
    total += preco;

    contadorCarrinho.textContent = contador;
    totalCarrinho.textContent = total;

    botao.classList.add("animar");
    // aqui estamos removendo a animação após 400ms 
    setTimeout(function() {
      botao.classList.remove("animar");
    }, 400);

  });
});

