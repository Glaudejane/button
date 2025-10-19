function pularLinha() {
    document.getElementById("resultado").innerHTML += "<br>";
}

function calcular() {
    const valor1 = parseFloat(document.getElementById("produto1").value);
    const valor2 = parseFloat(document.getElementById("produto2").value);
    const preco = parseFloat(document.getElementById("preco").value);

    const totalGeral = (valor1 + valor2) * preco;

    pularLinha();
    document.getElementById("resultado").innerHTML += "Produto 1:  " + valor1;
    pularLinha();
    document.getElementById("resultado").innerHTML += "Produto 2: " + valor2;
    pularLinha();
    document.getElementById("resultado").innerHTML += "Preço unitário: R$ " + preco.toFixed(2);
    pularLinha();
    document.getElementById("resultado").innerHTML += "Total a pagar: R$ " + totalGeral.toFixed(2);
}
