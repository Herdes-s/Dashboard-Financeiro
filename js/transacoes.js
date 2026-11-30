import { carregarTransacoes, salvarTransacoes } from "./storage.js";
export function renderizarTransacoes(transacoes, abrirModal, definirIndice) {
    const listaTransacoes = document.querySelector("#transaction-list");
    if (!listaTransacoes)
        return;
    listaTransacoes.innerHTML = "";
    transacoes.forEach((transacao, index) => {
        const transaction = document.createElement("div");
        const date = document.createElement("div");
        const title = document.createElement("p");
        const price = document.createElement("span");
        const actions = document.createElement("div");
        const deleteButton = document.createElement("button");
        const editButton = document.createElement("button");
        const day = document.createElement("span");
        const month = document.createElement("span");
        const year = document.createElement("span");
        transaction.classList.add("transaction");
        date.classList.add("date");
        title.classList.add("transaction-title");
        price.classList.add("price");
        actions.classList.add("transaction-btns");
        deleteButton.classList.add("btn", "delete");
        editButton.classList.add("btn", "edit");
        const [ano, mes, dia] = transacao.data.split("-");
        title.textContent = transacao.descricao;
        price.textContent = transacao.valor.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
        });
        day.textContent = dia !== null && dia !== void 0 ? dia : "";
        month.textContent = mes !== null && mes !== void 0 ? mes : "";
        year.textContent = ano !== null && ano !== void 0 ? ano : "";
        deleteButton.textContent = "Excluir";
        editButton.textContent = "Editar";
        deleteButton.addEventListener("click", () => {
            const transacoesAtualizadas = carregarTransacoes();
            transacoesAtualizadas.splice(index, 1);
            salvarTransacoes(transacoesAtualizadas);
            renderizarTransacoes(transacoesAtualizadas, abrirModal, definirIndice);
        });
        editButton.addEventListener("click", () => {
            const transacoesAtuais = carregarTransacoes();
            const transacaoSelecionada = transacoesAtuais[index];
            definirIndice(index);
            const descricao = document.querySelector('[name="description"]');
            const valor = document.querySelector('[name="amount"]');
            const data = document.querySelector('[name="date"]');
            const categoria = document.querySelector('[name="category"]');
            if (!descricao || !valor || !data || !categoria)
                return;
            if (!transacaoSelecionada)
                return;
            descricao.value = transacaoSelecionada.descricao;
            valor.value = String(transacaoSelecionada.valor);
            data.value = transacaoSelecionada.data;
            categoria.value = transacaoSelecionada.categoria;
            const btnSubmit = document.querySelector('#form button[type="submit"]');
            if (btnSubmit) {
                btnSubmit.textContent = "Salvar alterações";
            }
            abrirModal();
        });
        actions.appendChild(deleteButton);
        actions.appendChild(editButton);
        date.appendChild(day);
        date.appendChild(month);
        date.appendChild(year);
        transaction.appendChild(date);
        transaction.appendChild(title);
        transaction.appendChild(price);
        transaction.appendChild(actions);
        listaTransacoes.appendChild(transaction);
    });
}
//# sourceMappingURL=transacoes.js.map