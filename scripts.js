const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const cpf = document.getElementById("cpf").value;
    const dataNascimento = document.getElementById("dataNascimento").value;
    const endereco = document.getElementById("endereco").value;
    const escolaridade = document.getElementById("escolaridade").value;

    const sexoSelecionado = document.querySelector('input[name="sexo"]:checked');

    let sexo = "";

    if (sexoSelecionado) {
        sexo = sexoSelecionado.value;
    } else {
        sexo = "Não informado";
    }

    const areaTexto = document.getElementById("resultado");

    areaTexto.value =
        "Nome: " + nome + "\n" +
        "CPF: " + cpf + "\n" +
        "Data de Nascimento: " + dataNascimento + "\n" +
        "Endereço: " + endereco + "\n" +
        "Sexo: " + sexo + "\n" +
        "Escolaridade: " + escolaridade;

});