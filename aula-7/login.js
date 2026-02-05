window.onload = function (e) {

    var btn1 = document.getElementById("btn1");

    var txtEmail = document.getElementById("txtEmail");

    var txtSenha = document.getElementById("txtSenha");

    txtEmail.focus();

    btn1.onclick = function (e) {

        e.preventDefault();

        var email = txtEmail.value;

        var senha = txtSenha.value;

        if (email == "") {
            exibirErro("Campo E-mail obrigatorio.");
        }
        else if (senha == "") {
            exibirErro("Campo Senha obrigatorio.");
        }
        else {
            realizarLogin(email, senha);
        }
    };

    function exibirErro(mensagem){

        var spnErro = document.getElementById("spnErro");

        spnErro.innerText = mensagem;

        spnErro.style.display = "block";

        setTimeout(function () {
            spnErro.style.display = "none";
        }, 5000);
    }
    function realizarLogin(email, senha) {
        alert("O login foi realizado para o usario " + email);
    }

}