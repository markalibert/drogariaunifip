const inputNome = document.querySelector('#inputNome');
const inputValor = document.querySelector('#inputValor');
const inputDescricao = document.querySelector('#inputDescricao');
const inputImagem = document.querySelector('#inputImagem');
const inputQuantidade = document.querySelector('#inputQuantidade');
const btnAdicionar = document.querySelector('#btnAdicionar');
const listaProdutos = document.querySelector('#listaProdutos');
const mensagem = document.querySelector('#mensagem');
const contadorProdutos = document.querySelector('#contadorProdutos');
const campoBusca = document.getElementById("busca");
const btnTema = document.querySelector('#btnTema')


btnAdicionar.addEventListener('click', ()=> {
    if(inputNome.value === '' | inputValor.value === '' | inputDescricao.value == '' ) {
     mensagem.textContent = 'Preencha todos os dados!!!'
        return
  } 

const li = document.createElement('li')
li.classList.add('produto');

const img = document.createElement('img')
const arquivo = inputImagem.files[0]
const urlImagem = URL.createObjectURL(arquivo)
img.src = urlImagem
img.classList.add('produto__imagem')

const divInfos = document.createElement('div')
divInfos.classList.add('produto__info')

const nome = document.createElement('h3')
nome.textContent = inputNome.value
nome.classList.add('produto__nome')

const valor = document.createElement('p')
valor.textContent = "R$ "+inputValor.value
valor.classList.add('produto__valor')

const quantidade = document.createElement('p')
quantidade.textContent = 'Quantidade Disponível: '+inputQuantidade.value
quantidade.classList.add('produto__quantidade')

const descricao = document.createElement('p')
descricao.textContent = inputDescricao.value
descricao.classList.add('produto__descricao')

divInfos.append(nome,valor, descricao, quantidade)

const divAcoes = document.createElement('div')
divAcoes.classList.add('produto_acoes')

const btnAumentar = document.createElement('button')
btnAumentar.textContent = '+'
btnAumentar.classList.add('btn', 'btn--success')

const btnDiminuir = document.createElement('button')
btnDiminuir.textContent = '-'
btnDiminuir.classList.add('btn', 'btn--success')


const btnExcluir = document.createElement('button')
btnExcluir.textContent = 'Excluir'
btnExcluir.classList.add('btn', 'btn--danger')

divAcoes.append(btnAumentar, btnDiminuir, btnExcluir)


li.append(img, divInfos, divAcoes)
listaProdutos.append(li)

let contadorP = Number(contadorProdutos.textContent)
contadorP++
contadorProdutos.textContent = contadorP

let contador = Number(inputQuantidade.value)
btnAumentar.addEventListener('click', ()=> {
contador++
quantidade.textContent = 'Quantidade Disponível: ' + contador})

btnDiminuir.addEventListener('click', ()=> {
contador--
if (contador <= 1 ){
    contador = 1
}
quantidade.textContent = 'Quantidade Disponível: ' + contador})

btnExcluir.addEventListener('click', ()=> {
li.remove()
let contadorP = Number(contadorProdutos.textContent)
contadorP--
contadorProdutos.textContent = contadorP
})


inputNome.value = ''
inputQuantidade.value = ''
inputValor.value = ''
inputImagem.value = ''
inputDescricao.value = ''
mensagem.textContent = ''

campoBusca.addEventListener("input", () => {

  const texto = campoBusca.value.toLowerCase();

  const produtos = listaProdutos.querySelectorAll(".produto");

  produtos.forEach(produto => {

    const nomeProduto = produto
      .querySelector(".produto__nome")
      .textContent
      .toLowerCase();

    if (nomeProduto.includes(texto)) {
      produto.style.display = "";
    } else {
      produto.style.display = "none";
    }

  });

});
})
btnTema.addEventListener('click', () => {

  document.body.classList.toggle('dark')

  if(document.body.classList.contains('dark')) {
    btnTema.textContent = '☀️'
  } else {
    btnTema.textContent = '🌙'
  }

})