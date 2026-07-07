function monstrarPopUp(mensagem){
    let elemento = document.createElement("span");
    elemento.innerHTML = `<p> ${mensagem} </p>`
    elemento.classList.add('mensagem')
    document.body.appendChild(elemento)
    setTimeout(()=>{
        elemento.style.display = "none"
    }, 2000)

}

function abrirEfecharAlgumaJanela(aQueFecha, aQueAbre){
    aQueFecha.style.display = "none";
    aQueAbre.style.display = "block";
}

function abrirAlgumaJanela(idDaJanela){
    idDaJanela.style.display = "block"
}

function fecharJanela(idDaJanela){
    idDaJanela.style.display = "none"
}
