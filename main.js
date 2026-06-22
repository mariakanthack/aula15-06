function verificar() {

    let Idade =
    Number (document.getElementById("Idade animal").value);

    let time =
    document.getElementById("Preço").value;

    if (Idade >= 5) {
        alert("O animal é novo")}
        else
        {
        alert("O animal está na idade ideal");
    }
    
    if (Preço >=100.00) 
        {
        alert("Está em uma boa faixa de preço");
    }

    if (Preço <=100.00) {
        alert("Está com preço de mercado");
    }

    if (Preço <= 100.000 && Idade <=16) 
        {

        alert("Está muito caro e com preço acima da média")}

} 