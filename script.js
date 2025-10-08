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

// Função para restaurar dados do localStorage ao carregar a página
function restaurarDados() {
    const savedData = localStorage.getItem('enderecoDados');
    if (savedData) {
        const data = JSON.parse(savedData);
        document.getElementById('cep').value = formatarCep(data.cep) || '';
        document.getElementById('logradouro').value = data.logradouro || '';
        document.getElementById('complemento').value = data.complemento || '';
        document.getElementById('bairro').value = data.bairro || '';
        document.getElementById('cidade').value = data.cidade || '';
        document.getElementById('uf').value = data.uf || '';
    }
}
// Restaurar dados ao carregar a página
document.addEventListener('DOMContentLoaded', restaurarDados);


// Evento de submit
document.getElementById("form-endereco").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Formulário enviado com sucesso!");
});
