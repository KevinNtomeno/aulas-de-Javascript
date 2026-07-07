let numeroUsuarioBanco = "9092";
let pinUsuarioBanco = "9092";
let numeroDoUsuario = document.querySelector("#numeroDoUsuario");
let pinDoUsuario = document.querySelector("#pinDoUsuario");
let BotaoEntrarNaConta =  document.querySelector("#BotaoEntrarNaConta");
let BotaoDeReset = document.querySelector("#BotaoDeReset");

BotaoDeReset.addEventListener("click", ()=>{
    numeroDoUsuario.value = ""
    pinDoUsuario.value = ""
})

BotaoEntrarNaConta.addEventListener("click", ()=>{
    if(numeroDoUsuario.value === numeroUsuarioBanco && pinDoUsuario.value === pinUsuarioBanco){
        abrirEfecharAlgumaJanela(id_appBanco, id_appBancoOpen)
    }
    else if(numeroDoUsuario.value ==="" || pinDoUsuario.value ===""){
        alert("Preencha os campos vazios")
        console.log(BotaoEntrarNaConta)
    }
    else{
        alert("Dados Invalidos")
    }

})