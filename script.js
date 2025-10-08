// Captura os elementos
const cepInput = document.getElementById("cep");
const logradouro = document.getElementById("logradouro");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const estado = document.getElementById("estado");

// Evento para buscar endereço ao sair do campo CEP
cepInput.addEventListener("blur", async () => {
  let cep = cepInput.value.replace(/\D/g, ""); // remove caracteres não numéricos

  if (cep.length !== 8) {
    alert("CEP inválido! Digite 8 números.");
    return;
  }

  try {
    let response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    let data = await response.json();

    if (data.erro) {
      alert("CEP não encontrado!");
      return;
    }

    // Preenche os campos com os dados da API
    logradouro.value = data.logradouro;
    bairro.value = data.bairro;
    cidade.value = data.localidade;
    estado.value = data.uf;

  } catch (error) {
    alert("Erro ao buscar o CEP. Tente novamente.");
  }
});

// Evento de submit
document.getElementById("form-endereco").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Formulário enviado com sucesso!");
});
