import { carregarTransacoes, salvarTransacoes } from "./storage.js";
import type { Transacao } from "./types.js";

export function renderizarTransacoes(
  transacoes: Transacao[],
  abrirModal: () => void,
  definirIndice: (index: number) => void,
): void {
  const listaTransacoes =
    document.querySelector<HTMLDivElement>("#transaction-list");

  if (!listaTransacoes) return;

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

    day.textContent = dia ?? "";
    month.textContent = mes ?? "";
    year.textContent = ano ?? "";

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

      const descricao = document.querySelector<HTMLInputElement>(
        '[name="description"]',
      );
      const valor = document.querySelector<HTMLInputElement>('[name="amount"]');
      const data = document.querySelector<HTMLInputElement>('[name="date"]');
      const categoria =
        document.querySelector<HTMLInputElement>('[name="category"]');

      if (!descricao || !valor || !data || !categoria) return;

      if (!transacaoSelecionada) return;

      descricao.value = transacaoSelecionada.descricao;
      valor.value = String(transacaoSelecionada.valor);
      data.value = transacaoSelecionada.data;
      categoria.value = transacaoSelecionada.categoria;

      const btnSubmit = document.querySelector<HTMLButtonElement>(
        '#form button[type="submit"]',
      );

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
