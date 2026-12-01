import {
  formatCpf,
  formatPhone,
  isValidCpf,
  isValidPhone,
  isValidBirthDate,
} from "./validators.js";

const formulario = document.querySelector(".formulario");

const cpf = document.querySelector("#cpf");
const telefone = document.querySelector("#telefone");
const nascimento = document.querySelector("#data");

function atualizarErrosPersonalizados() {

  cpf.setCustomValidity(
    cpf.value.trim() === "" || isValidCpf(cpf.value)
      ? ""
      : "Digite um CPF válido."
  );

  telefone.setCustomValidity(
    telefone.value.trim() === "" || isValidPhone(telefone.value)
      ? ""
      : "Digite um telefone com DDD e 10 ou 11 dígitos, sem letras."
  );

  nascimento.setCustomValidity(
    nascimento.value.trim() === "" || isValidBirthDate(nascimento.value)
      ? ""
      : "Digite uma data de nascimento válida, que não seja futura."
  );
}

function aplicarMascara(campo, formatador) {
  const cursor = campo.selectionStart ?? campo.value.length;
  const digitosAntesDoCursor = campo.value.slice(0, cursor).replace(/\D/g, "").length;

  campo.value = formatador(campo.value);

  if (digitosAntesDoCursor === 0) {
    campo.setSelectionRange(0, 0);
    return;
  }

  let digitosEncontrados = 0;
  let novoCursor = campo.value.length;

  for (let indice = 0; indice < campo.value.length; indice += 1) {
    if (/\d/.test(campo.value[indice])) {
      digitosEncontrados += 1;

      if (digitosEncontrados === digitosAntesDoCursor) {
        novoCursor = indice + 1;
        while (novoCursor < campo.value.length && !/\d/.test(campo.value[novoCursor])) {
          novoCursor += 1;
        }
        break;
      }
    }
  }

  campo.setSelectionRange(novoCursor, novoCursor);
}

formulario.addEventListener("input", (evento) => {
  if (evento.target === cpf) {
    aplicarMascara(cpf, formatCpf);
  } else if (evento.target === telefone) {
    aplicarMascara(telefone, formatPhone);
  }
});

formulario.addEventListener("input", atualizarErrosPersonalizados);
formulario.addEventListener("change", atualizarErrosPersonalizados);

formulario.addEventListener("submit", (evento) => {
  // O projeto ainda não envia dados para um servidor ou data base.
  evento.preventDefault();

  atualizarErrosPersonalizados();

  if (!formulario.reportValidity()) {
    return;
  }

  alert("Os dados são válidos. O envio ainda não está conectado.");
});