let carrinho = [];

function adicionar(item) {
  carrinho.push(item);
  renderCarrinho();
}

function remover(i) {
  carrinho.splice(i, 1);
  renderCarrinho();
}

function limparCarrinho() {
  carrinho = [];
  renderCarrinho();
}

function renderCarrinho() {
  let lista = document.getElementById("carrinho");
  lista.innerHTML = "";
  if (carrinho.length === 0) {
    lista.innerHTML = "<p>Carrinho vazio</p>";
    return;
  }
  carrinho.forEach((item, i) => {
    lista.innerHTML += `
      <div class="d-flex justify-content-between align-items-center mb-2">
        <span>${item}</span>
        <button class="btn btn-sm btn-danger" onclick="remover(${i})">x</button>
      </div>`;  
  });
}

function suporte() {
  alert("Entre em contato pelo WhatsApp: (49) 99157-2408");
}

function modoEscuro() {
  document.body.classList.toggle("dark-mode");
}
