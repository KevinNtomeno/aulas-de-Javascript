
let dinheiroAtual = localStorage.getItem("dinheiroAtual");
localStorage.setItem("dinheiroAtual", dinheiroAtual);
Number(dinheiroAtual);
consultarDinheiro()

function consultarDinheiro(){
    let dinheiroTotalNaConta = document.querySelector("#dinheiroTotalNaConta");
    dinheiroTotalNaConta.textContent = dinheiroAtual.toLocaleString('pt-br', {style: 'currency', currency: 'USD'});
    localStorage.setItem("dinheiroAtual", dinheiroAtual);
    console.log("Dinheiro Atual: ", dinheiroTotalNaConta.textContent.toLocaleString('pt-br', {style: 'currency', currency: 'USD'}))

}

let dinheiroAEntrar = document.querySelector("#dinheiroAEntrar");
let dinheiroASair = document.querySelector("#dinheiroASair");
let btSaque = document.querySelector("#btSaque");
let btDeposito = document.querySelector("#btDeposito");


//Meter money
btDeposito.addEventListener("click", ()=>{

    let verificadorDeLimites = Number(dinheiroAEntrar.value)
    if(verificadorDeLimites < 0){
        alert("Não é possível inserir valor negativo")
        dinheiroAEntrar.value = ""
    }
    else if(dinheiroAEntrar.value === ""){
        alert("Preencha os campos")
    }
    else{
    console.log("Entrou: ", dinheiroAEntrar.value);
    dinheiroAtual = Number(dinheiroAtual) + Number(dinheiroAEntrar.value)
    localStorage.setItem("dinheiroAtual", Number(dinheiroAtual));
    consultarDinheiro()
    dinheiroAEntrar.value = ""
    fecharJanela(id_fazerEntradaDeDinheiro)        
    }


})


//tirar money
btSaque.addEventListener("click", ()=>{
    console.log("Saiu: ", dinheiroASair.value);

    let verificadorDeLimites = Number(dinheiroAtual) - Number(dinheiroASair.value)
    if(verificadorDeLimites < 0){
        alert("Dinheiro Insuficiente")
    }
    else if(dinheiroASair.value === ""){
        alert("Preencha os campos")
    }
    else{
        dinheiroAtual = Number(dinheiroAtual) - Number(dinheiroASair.value)
        localStorage.setItem("dinheiroAtual", dinheiroAtual);
        consultarDinheiro()
        fecharJanela(id_fazerSaidaDeDinheiro)
        dinheiroASair.value = ""
    }



})









