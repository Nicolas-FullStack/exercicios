window.onload = function (e) {
    var txtNome = document.getElementById("txtNome");

    txtNome.focus();

    var form = document.getElementById("frmCadastro");

    form.onsubmit = function (e) {

        e.preventDefault();

        var nome = txtNome.value;

        var sobrenome = document.getElementById("txtSobrenome").value;

        var senha = document.getElementById("txtSenha").value;

        var telefone = document.getElementById("txtTelefone").value;

        var email = document.getElementById("txtEmail").value;

        var genero = document.getElementById("slcGenero").value;

        if (nome == "" ||
            sobrenome == "" ||
            senha == "" ||
            telefone == "" ||
            email == "") {

            var mensagem = "Os campos acima sao obrigatorios";

            exibirMensagemErro(mensagem);
        }
        else {

            fazerCadastro(nome, sobrenome, email, telefone, senha, genero)
        }
    };

    function fazerCadastro(nome, sobrenome, email, telefone, senha, genero) {
        // WARNING: For POST requests, body is set to null by browsers.
        var data = JSON.stringify({
            "nome": nome,
            "sobrenome": sobrenome,
            "email": email,
            "telefone": telefone,
            "genero": genero,
            "senha": senha
        });

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {

                var result = JSON.parse(this.responseText);

                if (result.sucesso) {
                    alert("Cadastro realizado com sucesso");
                }
                else {
                    exibirMensagemErro(result.mensagem);
                }
            }
        });

        xhr.open("POST", "https://localhost:44322/api/usuario/Cadastro");
        xhr.setRequestHeader("Content-Type", "application/json");

        xhr.send(data);

    }
    function exibirMensagemErro(mensagem) {
        var spnErro = document.getElementById("spnErro");

        spnErro.innerText = mensagem;

        spnErro.style.display = "block";

        setTimeout(function () {
            spnErro.style.display = "none";
        }, 5000);

    }
}
