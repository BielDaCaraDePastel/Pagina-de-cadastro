function calcularDigitoCpf(base) {
  const soma = base.reduce((total, digito, indice) => {
    const peso = base.length + 1 - indice;
    return total + digito * peso;
  }, 0);

  const resto = (soma * 10) % 11;
  return resto === 10 ? 0 : resto;
}

export function isValidCpf(valor) {
  if (!/^[\d.\-\s]+$/.test(valor.trim())) {
    return false;
  }

  const digitos = valor.replace(/\D/g, "").split("").map(Number);

  if (digitos.length !== 11) {
    return false;
  }

  if (digitos.every((digito) => digito === digitos[0])) {
    return false;
  }

  const primeiroDigito = calcularDigitoCpf(digitos.slice(0, 9));
  const segundoDigito = calcularDigitoCpf(digitos.slice(0, 10));

  return primeiroDigito === digitos[9] && segundoDigito === digitos[10];
}

export function isValidPhone(valor) {
  const telefone = valor.trim();

  if (!/^[+\d\s().-]+$/.test(telefone)) {
    return false;
  }

  const quantidadeDeDigitos = telefone.replace(/\D/g, "").length;

  if (/^(\d)\1+$/.test(telefone.replace(/\D/g, ""))) {
    return false;
  }

  return quantidadeDeDigitos === 10 || quantidadeDeDigitos === 11;
}

export function isValidBirthDate(valor) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) {
    return false;
  }

  const [ano, mes, dia] = valor.split("-").map(Number);
  const data = new Date(ano, mes - 1, dia);

  const dataReal =
    data.getFullYear() === ano &&
    data.getMonth() === mes - 1 &&
    data.getDate() === dia;

  if (!dataReal) {
    return false;
  }

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  return data <= hoje;
}

export function formatCpf(valor) {
  const digitos = valor.replace(/\D/g, "").slice(0, 11);

  if (digitos.length <= 3) return digitos;
  if (digitos.length <= 6) {
    return `${digitos.slice(0, 3)}.${digitos.slice(3)}`;
  }
  if (digitos.length <= 9) {
    return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6)}`;
  }

  return `${digitos.slice(0, 3)}.${digitos.slice(3, 6)}.${digitos.slice(6, 9)}-${digitos.slice(9)}`;
}

export function formatPhone(valor) {
  const digitos = valor.replace(/\D/g, "").slice(0, 11);

  if (digitos.length <= 2) {
    return digitos ? `(${digitos}` : "";
  }

  const ddd = digitos.slice(0, 2);
  const numero = digitos.slice(2);

  if (digitos.length <= 6) {
    return `(${ddd}) ${numero}`;
  }

  if (digitos.length <= 10) {
    return `(${ddd}) ${numero.slice(0, 4)}-${numero.slice(4)}`;
  }

  return `(${ddd}) ${numero.slice(0, 5)}-${numero.slice(5)}`;
}
