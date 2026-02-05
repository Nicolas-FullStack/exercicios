window.onload = function (e) {

    var txtEmail = document.getElementById("txtEmail");

    txtEmail.focus();

    var form = document.getElementById("frmEsqueceusenha");

    form.onsubmit = function (e) {

        e.preventDefault();

        var email = txtEmail.value;

        if (email == "") {
            var spnErro = document.getElementById("spnErro");

            spnErro.innerText = "Os campos acima são obrigatórios.";

            spnErro.style.display = "block";

            setTimeout(function () {
                spnErro.style.display = "none";
            }, 5000);
        }
        else {
            Recuperar(email);
        }
    };

    function Recuperar(email) {
        alert("Codigo enviado para o usuario " + email);
    }

}