let horaAtual_id = document.querySelector("#horaAtual")
let imagemAserTrocada = document.querySelector("#imagemAserTrocada")
let corpo = document.querySelector(".corpo")
horaAtual = new Date().getHours()
horaAtual = 14

horaAtual_id.innerHTML = `Agora são ${horaAtual} horas`

if (horaAtual < 12){
    imagemAserTrocada.src = "imgs/Manha.png"
    corpo.style.backgroundColor = "rgb(18,78,168)"
}
else if(horaAtual >= 12 && horaAtual < 18){
    imagemAserTrocada.src = "imgs/Tarde.png"
    corpo.style.backgroundColor = "rgb(173, 118, 14)"
}
else{
    imagemAserTrocada.src = "imgs/Noite.png"
    corpo.style.backgroundColor = "rgb(30,32,35)"

}