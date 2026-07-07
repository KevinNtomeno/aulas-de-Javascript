let botao = document.querySelector("#botao")
let container = document.querySelector("#container")


botao.addEventListener("click", ()=>{
    alert("Clicou nesse botao porqueee?")
    let escolhaDoUser = confirm("Para Criar mais Ola mundo?")
    if(escolhaDoUser == true){
        let numeroDeOlaMundo = prompt("Quantos Ola mundo?")
        let contador = -1
        for(let inicio = 0; inicio <= numeroDeOlaMundo; inicio++){
            contador += 1
            let h1Criado = document.createElement("h1")
            h1Criado.textContent = `Ola mundo ${contador}`
            container.appendChild(h1Criado)
        }
    }
    else{
        alert("OKAYYY!")
    }

})


/*
COMENTARIOS

*/