const InputNome = document.getElementById("nome");
const botao = document.getElementById("enviar");
const resultado = document.getElementById("resultado");
const continuacao = document.getElementById("continuação_da_mensagem");
const imagens = document.querySelector(".photos");

if (botao && InputNome) {
    botao.addEventListener("click", () => {
        const nome = InputNome.value.trim();

        if (nome === "") {
            resultado.textContent = "Por favor, digite seu nome!";
            continuacao.textContent = "";
            if (imagens) imagens.style.display = "none";
            return;
        }

        resultado.textContent = `Olá, ${nome}!`;
        continuacao.textContent = "Agora que nos conhecemos, que tal explorar um pouquinho da nossa página? Aqui temos os mais queridos da galera:";

        if (imagens) {
            imagens.style.display = "flex";
        }
    });
}

const selectProduto = document.getElementById("produto");
const inputQuantidade = document.getElementById("quantidade");
const btnAdicionar = document.getElementById("adicionarPedido");
const btnFinalizar = document.getElementById("finalizarPedido");
const listaPedidos = document.getElementById("listaPedidos");
const valorTotalEl = document.getElementById("valorTotal");
const mensagemConfirmacao = document.getElementById("mensagemConfirmacao");

if (btnAdicionar && selectProduto && inputQuantidade && listaPedidos && valorTotalEl) {
    let total = 0;
    let carrinho = [];
    let timeoutConfirmacao;

    function atualizarTotal() {
        valorTotalEl.textContent = `Total: R$ ${total.toFixed(2).replace(".", ",")}`;
    }

    function mostrarConfirmacao(texto) {
        if (!mensagemConfirmacao) return;

        mensagemConfirmacao.textContent = texto;
        mensagemConfirmacao.style.display = "block";

        clearTimeout(timeoutConfirmacao);
        timeoutConfirmacao = setTimeout(() => {
            mensagemConfirmacao.style.display = "none";
        }, 3000);
    }

    btnAdicionar.addEventListener("click", () => {
        const opcao = selectProduto.options[selectProduto.selectedIndex];
        const nomeProduto = opcao.value;
        const precoUnitario = parseFloat(opcao.getAttribute("data-preco"));
        const quantidade = parseInt(inputQuantidade.value, 10);

        if (isNaN(quantidade) || quantidade < 1) {
            alert("Informe uma quantidade válida (mínimo 1).");
            return;
        }

        const subtotal = precoUnitario * quantidade;
        total += subtotal;

        const registro = { nome: nomeProduto, quantidade, subtotal };
        carrinho.push(registro);

        const itemLi = document.createElement("li");
        itemLi.textContent = `${quantidade}x ${nomeProduto} — R$ ${subtotal.toFixed(2).replace(".", ",")}`;

        const btnRemover = document.createElement("button");
        btnRemover.textContent = "Remover";
        btnRemover.className = "removerPedido";

        btnRemover.addEventListener("click", () => {
            total -= subtotal;
            if (total < 0) total = 0;
            carrinho = carrinho.filter((i) => i !== registro);
            listaPedidos.removeChild(itemLi);
            atualizarTotal();
        });

        itemLi.appendChild(btnRemover);
        listaPedidos.appendChild(itemLi);

        atualizarTotal();
        mostrarConfirmacao(`${quantidade}x ${nomeProduto} adicionado!`);
        inputQuantidade.value = 1;
    });

    if (btnFinalizar) {
        btnFinalizar.addEventListener("click", () => {
            if (carrinho.length === 0) {
                alert("Seu carrinho está vazio!");
                return;
            }

            const resumo = carrinho
                .map((i) => `• ${i.quantidade}x ${i.nome} (R$ ${i.subtotal.toFixed(2).replace(".", ",")})`)
                .join("\n");

            alert(`Pedido confirmado!\n\n${resumo}\n\nTotal: R$ ${total.toFixed(2).replace(".", ",")}`);

            carrinho = [];
            total = 0;
            listaPedidos.innerHTML = "";
            atualizarTotal();
            mostrarConfirmacao("✔ Pedido finalizado!");
        });
    }
}