import { carregarTransacoes, salvarTransacoes } from "./storage.js";
import { renderizarTransacoes } from "./transacoes.js";
import type { Transacao } from "./types.js";

const modal = document.querySelector<HTMLDialogElement>("#modal");
const btnNew = document.querySelector<HTMLButtonElement>("#btn-new");
const btnCancelar = document.querySelector<HTMLButtonElement>("#btn-cancelar");
const form = document.querySelector<HTMLFormElement>("#form");
const btnSubmit = document.querySelector<HTMLButtonElement>(
  '#form button[type="submit"]',
);

let indiceEdicao: number | null = null;

export function definirIndice(index: number): void {
  indiceEdicao = index;
}

export function abrirModal(): void {
  if (modal && !modal.open) {
    modal.showModal();
  }
}

export function fecharModal(): void {
  if (modal?.open) {
    modal.close();
  }
}

export function inicializarModal(): void {
  btnNew?.addEventListener("click", () => {
    indiceEdicao = null;
    form?.reset();

    if (btnSubmit) {
      btnSubmit.textContent = "Adicionar transação";
    }

    abrirModal();
  });

  btnCancelar?.addEventListener("click", () => {
    indiceEdicao = null;
    form?.reset();

    if (btnSubmit) {
      btnSubmit.textContent = "Adicionar transação";
    }

    fecharModal();
  });

  if (!form) return;

  form.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();

    const formData = new FormData(form);
    const descricao = String(formData.get("description") ?? "").trim();
    const valor = Number(formData.get("amount"));
    const categoria = String(formData.get("category") ?? "").trim();
    const data = String(formData.get("date") ?? "");

    const novaTransacao: Transacao = {
      descricao,
      valor,
      categoria,
      data,
    };

    // A validação de cadastro será ampliada quando implementarmos as transações.
    if (
      !descricao ||
      !Number.isFinite(valor) ||
      valor <= 0 ||
      !categoria ||
      !data
    ) {
      form.reportValidity();
      return;
    }

    // carrega os dados salvos no navegador na variavel transacoes.
    const transacoes = carregarTransacoes();

    if (indiceEdicao !== null) {
      transacoes.splice(indiceEdicao, 1, novaTransacao);
      indiceEdicao = null;
    } else {
      transacoes.push(novaTransacao);
    }

    salvarTransacoes(transacoes);

    renderizarTransacoes(transacoes, abrirModal, definirIndice);

    fecharModal();
    form.reset();

    if (btnSubmit) {
      btnSubmit.textContent = "Adicionar transação";
    }
  });
}
