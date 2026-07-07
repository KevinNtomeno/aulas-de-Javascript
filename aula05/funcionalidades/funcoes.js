
let id_appBanco = document.querySelector("#appBanco");
let id_appBancoOpen = document.querySelector("#appBancoOpen");
let id_fazerEntradaDeDinheiro_acoesDoBanco = document.querySelector("#fazerEntradaDeDinheiro_acoesDoBanco");
let id_consultaDoDinheiro_acoesDoBanco = document.querySelector("#consultaDoDinheiro_acoesDoBanco");
let id_fazerSaidaDeDinheiro_acoesDoBanco = document.querySelector("#fazerSaidaDeDinheiro_acoesDoBanco");
let id_fazerEntradaDeDinheiro = document.querySelector("#fazerEntradaDeDinheiro");
let id_fazerSaidaDeDinheiro = document.querySelector("#fazerSaidaDeDinheiro");
let id_consultaDoDinheiro = document.querySelector("#consultaDoDinheiro");
let botaoDeSair1 = document.querySelector("#botaoDeSair1");
let botaoDeSair2 = document.querySelector("#botaoDeSair2");
let botaoDeSair3 = document.querySelector("#botaoDeSair3");
let janelaAberta = document.querySelector(".janelaAberta")
let botaoDeSairDoApp = document.querySelector("#botaoDeSairDoApp")

botaoDeSair1.addEventListener("click", ()=>{
    fecharJanela(id_fazerEntradaDeDinheiro)
})

botaoDeSair2.addEventListener("click", ()=>{
    fecharJanela(id_fazerSaidaDeDinheiro)
})

botaoDeSair3.addEventListener("click", ()=>{
    fecharJanela(id_consultaDoDinheiro)
})






id_fazerEntradaDeDinheiro_acoesDoBanco.addEventListener("click", ()=>{
    abrirAlgumaJanela(id_fazerEntradaDeDinheiro);
});

id_consultaDoDinheiro_acoesDoBanco.addEventListener("click", ()=>{
    abrirAlgumaJanela(id_consultaDoDinheiro);
});

id_fazerSaidaDeDinheiro_acoesDoBanco.addEventListener("click", ()=>{
    abrirAlgumaJanela(id_fazerSaidaDeDinheiro);
});




botaoDeSairDoApp.addEventListener("click", ()=>{

    let questao = confirm("Quer Sair do App?")
    if(questao === true){
        abrirEfecharAlgumaJanela(id_appBancoOpen, id_appBanco)
    }
    else{
        alert("Continue no app")
    }
})