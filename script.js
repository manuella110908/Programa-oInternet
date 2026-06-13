//Exercício 1
let inputLadoX = document.querySelector ("#inputLadoX");
let inputLadoY = document.querySelector ("#inputLadoY");
let inputLadoZ = document.querySelector ("#inputLadoZ");
let btVerificarTriangulo = document.querySelector ("#btVerificarTriangulo");
let resultadoTriangulo = document.querySelector ("#resultadoTriangulo");


function verificar () {
    let Xlado = Number(inputLadoX.value);
    let Ylado = Number(inputLadoY.value);
    let Zlado = Number(inputLadoZ.value);
    let conclusao = "";

    if ((Xlado < (Ylado+Zlado)) && (Ylado < (Xlado+Zlado)) && (Zlado < (Xlado+Ylado))) {
        if (Xlado === Ylado && Ylado === Zlado) {
            conclusao = "É um triângulo equilátero.";

        }
        else if(Xlado === Ylado || Xlado === Zlado || Ylado === Zlado){
            conclusao = "É um triângulo isósceles.";

        }else{
            conclusao = "É um triangulo escaleno.";
        }

    }
    else{
        conclusao = "Não é possível formar um triângulo."
    }

    resultadoTriangulo.innerHTML = 
    conclusao
}
btVerificarTriangulo.onclick = function (){
    verificar();
}

//Exercicio 2

let inputAltura = document.querySelector("#inputAltura");
let inputPeso = document.querySelector("#inputPeso");
let btVerificarImc = document.querySelector("#btVerificarImc");
let resultadoImc = document.querySelector ("#resultadoImc");

function calcular(){
    let altura = Number(inputAltura.value);
    let peso = Number (inputPeso.value);
    let classificacao = "";

    let IMC = peso/(altura*altura);

    if(IMC<=18.5){
        classificacao = "Abaixo do peso."
    }
    else if (IMC>=18.5 && IMC<=24.9){
        classificacao = "Peso normal."
    }
    else if (IMC>=25 && IMC<=29.9){
        classificacao = "Sobrepeso."
    }
    else if (IMC>=30 && IMC<=34.9){
        classificacao = "Obesidade grau 1."
    }
    else if (IMC>=35 && IMC<=39.9){
        classificacao = "Obesidade grau 2."
    }
    else if (IMC>=40){
        classificacao = "Obesidade grau 3."
    }else{
        classificacao = "Não é possível definir."
    }
    

    resultadoImc.innerHTML =
    "O IMC é: "+IMC.toFixed(2)+
    "<br><br>A sua classificação é: "+classificacao;

}

btVerificarImc.onclick = function (){
    calcular();
}

//Exercicio 3

let inputAno = document.querySelector("#inputAno");
let inputValor = document.querySelector ("#inputValor");
let btCalcularImposto = document.querySelector ("#btCalcularImposto");
let h2ResultadoImposto = document.querySelector ("#h2ResultadoImposto");

function resultar (){
    let ano = Number(inputAno.value);
    let valor = Number(inputValor.value);
    let oImposto = "";

    if(ano<1990){
        oImposto = valor*(1/100);
    }else{
        oImposto = valor*(1.5/100);
    }

    h2ResultadoImposto.innerHTML = 
    "O imposto a ser pago será: "+oImposto.toFixed(2);
}

btCalcularImposto.onclick = function (){
    resultar();
}

//Exercício 4

let inputCodigo = document.querySelector ("#inputCodigo");
let inputSalario = document.querySelector ("#inputSalario");
let botaoSalario = document.querySelector ("#botaoSalario");
let h2Salario = document.querySelector ("#h2ResultadoSalario");

function conceder (){
    let codigo = Number(inputCodigo.value);
    let salario = Number(inputSalario.value);
    let porcentagem = "";

    if(codigo==101){
        porcentagem = 10;
    }
    else if (codigo==102){
        porcentagem = 20;
    }
    else if(codigo==103){
        porcentagem = 30;
    }else{
        porcentagem = 40;
    }

    let novoSalario = salario + (salario * (porcentagem/100));
    let diferenca = novoSalario - salario;

    h2Salario.innerHTML =
    "Salário Antigo: "+salario+
    "<br><br>Salário Novo: "+novoSalario+
    "<br><br>Diferença: "+diferenca;
}

botaoSalario.onclick = function (){
    conceder();

}

//Exercício 5
    
let inputSaldo = document.querySelector ("#inputSaldo");
let btSaldo = document.querySelector ("#btSaldo");
let h2SaldoFinal = document.querySelector ("#h2SaldoFinal");

function achar (){
    let Saldo = Number(inputSaldo.value);
    let valorDoCredito = "";

    if(Saldo>=201 && Saldo<=400){
        valorDoCredito = Saldo * (20/100);

    }
    else if(Saldo>=401 && Saldo<=600){
        valorDoCredito = Saldo * (30/100);

    }
    else if (Saldo>=601){
        valorDoCredito = Saldo * (40/100);
    }
    else{
        valorDoCredito = "Nenhum Crédito";
    }

    h2SaldoFinal.innerHTML = 
    "O Saldo Médio é: "+Saldo+
    "<br><br>Valor do Crédito é: "+valorDoCredito;

    }
 btSaldo.onclick = function(){
    achar()
 }

 //Exercício 6

 let inputCodigoItem = document.querySelector("#inputCodigoItem");
let inputQuantidade = document.querySelector("#inputQuantidade");
let btCalcularLanche = document.querySelector("#btCalcularLanche");
let h2ResultadoLanche = document.querySelector("#h2ResultadoLanche");

function calcularLanche() {
    let codigo = Number(inputCodigoItem.value);
    let quantidade = Number(inputQuantidade.value);
    let precoUnitario = 0;
    let nomeProduto = "";

    if (codigo === 1) {
        nomeProduto = "Cachorro quente";
        precoUnitario = 11.00;
    } 
    else if (codigo === 2) {
        nomeProduto = "Bauru";
        precoUnitario = 8.50;
    } 
    else if (codigo === 3) {
        nomeProduto = "Misto Quente";
        precoUnitario = 8.00;
    } 
    else if (codigo === 4) {
        nomeProduto = "Hamburger";
        precoUnitario = 9.00;
    } 
    else if (codigo === 5) {
        nomeProduto = "Cheeseburger";
        precoUnitario = 10.00;
    } 
    else if (codigo === 6) {
        nomeProduto = "Refrigerante";
        precoUnitario = 4.50;
    } 
    else {
        nomeProduto = "Item Inválido";
        precoUnitario = 0;
    }

        let valorTotal = precoUnitario * quantidade;

        h2ResultadoLanche.innerHTML = 
            "Item: " + nomeProduto + 
            "<br><br>Quantidade: " + quantidade + 
            "<br><br>Total a Pagar: R$ " + valorTotal.toFixed(2);
}

btCalcularLanche.onclick = function() {
    calcularLanche();
}


//Exercício 7

let inputPrecoEtiqueta = document.querySelector("#inputPrecoEtiqueta");
let inputCondicao = document.querySelector("#inputCondicao");
let btCalcularVenda = document.querySelector("#btCalcularVenda");
let h2ResultadoVenda = document.querySelector("#h2ResultadoVenda");

function calcularVenda() {
    let preco = Number(inputPrecoEtiqueta.value);
    let condicao = inputCondicao.value.toUpperCase(); 
    let valorFinal = "";
    let descricaoPagamento = "";

    if (condicao === "A") {
        descricaoPagamento = "À vista (Dinheiro/Cheque) - 10% Desconto";
        valorFinal = preco - (preco * 0.10);
    } 
    else if (condicao === "B") {
        descricaoPagamento = "À vista no Cartão - 15% Desconto";
        valorFinal = preco - (preco * 0.15);
    } 
    else if (condicao === "C") {
        descricaoPagamento = "Em 2x sem juros";
        valorFinal = preco;
    } 
    else if (condicao === "D") {
        descricaoPagamento = "Em 2x com juros - 10% de Acréscimo";
        valorFinal = preco + (preco * 0.10);
    } 
    else {
        descricaoPagamento = "Código Inválido";
    }

        h2ResultadoVenda.innerHTML = 
            "Preço Original: R$ " + preco.toFixed(2) + 
            "<br><br>Condição: " + descricaoPagamento + 
            "<br><br>Total a Pagar: R$ " + valorFinal.toFixed(2);
}

btCalcularVenda.onclick = function() {
    calcularVenda();
}

//Exercício 8

let inputNivelProf = document.querySelector("#inputNivelProf");
let inputHorasSemana = document.querySelector("#inputHorasSemana");
let btCalcularSalarioProf = document.querySelector("#btCalcularSalarioProf");
let h2ResultadoProf = document.querySelector("#h2ResultadoProf");

function calcularPagamentoProf() {
    let nivel = Number(inputNivelProf.value);
    let qtdHoras = Number(inputHorasSemana.value);
    let valorHoraAula = 0;
    let valido = true;

    if (nivel === 1) {
        valorHoraAula = 12.00;
    } 
    else if (nivel === 2) {
        valorHoraAula = 17.00;
    } 
    else if (nivel === 3) {
        valorHoraAula = 25.00;
    } 
    else {
        valido = false;
    }

    if (valido === false) {
        h2ResultadoProf.innerHTML = "Nível de professor inválido. Digite 1, 2 ou 3.";
    } else {
    
        let salarioMensal = valorHoraAula * qtdHoras * 4.5;

        h2ResultadoProf.innerHTML = 
            "Professor Nível: " + nivel + 
            "<br><br>Valor Hora/Aula: R$ " + valorHoraAula.toFixed(2) +
            "<br><br>Horas Semanais: " + qtdHoras + "h" +
            "<br><br>Salário Mensal Estimado: R$ " + salarioMensal.toFixed(2);
    }
}

btCalcularSalarioProf.onclick = function() {
    calcularPagamentoProf();
}



    
