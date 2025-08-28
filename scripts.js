const form = document.getElementById("formCadastro");
const campos = ["cep", "logradouro", "bairro", "cidade", "estado", "numero"];

//Função que salva os campos no localStorage
function salvarDados() {
    campos.forEach(campo => {
        const valor = document.getElementById(campo).value;
        localStorage.setItem(campo,valor);
    });
}

//Função que restaura os dados no localStorage
function restaurarDados() {
    campos.forEach(campo => {
        const valor = localStorage.getItem(campo);
        if (valor){
            document.getElementById(campo).value = valor;
        }
    });
}

//Função que atualiza o endereço pelo CEP
function buscarCep() {
    const cepInput = document.getElementById("cep");
    const cep = cepInput.value;

    if (!/^\d{8}$/.test(cep)) return;

    fetch(`https://viacep.com.br/ws/${cep}/json/`)
    .then(response => response.json())
    .then(data => {
        if (!data.erro) {
                document.getElementById("logradouro").value = data.logradouro;
                document.getElementById("bairro").value = data.bairro;
                document.getElementById("cidade").value = data.localidade;
                document.getElementById("estado").value = data.uf;

                salvarDados();
        }else{
            alert("CEP não encontrado.");
        }
    })
    .catch(error => console.error("Erro ao buscar CEP:", error));
}

//Busca CEP quando sai do campo cep
document.getElementById("cep").addEventListener("blur", buscarCep);

//Salva quando um campo é alterado
campos.forEach(campo=> {
    document.getElementById(campo).addEventListener("input", salvarDados);
});

//Evita recarregamento do formulário 
form.addEventListener("submit", e => {
    e.preventDefault();
    alert("Cadastro salvo com sucesso!");
});

document.addEventListener("DOMContentLoaded", restaurarDados);