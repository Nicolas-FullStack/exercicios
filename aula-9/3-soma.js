window.onload = function (e) {

    var btn1 = document.getElementById("btn1");

    var txt1 = document.getElementById("valor1");

    var txt2 = document.getElementById("valor2");

    btn1.onclick = function (e) {

        var txt4 = valor1.value;

        var txt5 = valor2.value;


        resultado(txt4, txt5);
    }

    function resultado(txt4, txt5) {

        // WARNING: For GET requests, body is set to null by browsers.

        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;

        xhr.addEventListener("readystatechange", function () {
            if (this.readyState === 4) {
                var mensagem = this.responseText;

                alert(mensagem);
            }
        });

        xhr.open("GET", "https://localhost:44322/api/aula8/somar?valor1=" + txt4 + "&valor2=" + txt5);

        xhr.send();
    }

    
}