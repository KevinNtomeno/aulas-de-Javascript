let nomeDeAlunos = []

nomeDeAlunos.push("Kevin Ntomeno")
nomeDeAlunos.push("Filipe Baptista")
nomeDeAlunos.push("Minato Namikaze")
nomeDeAlunos.push("Naruto Uzumaki")
nomeDeAlunos.push("Zenitsu Kimitsu")
nomeDeAlunos.push("Itachi Sola")

console.log(nomeDeAlunos.join())

for(let posicao in nomeDeAlunos){
    console.log("--> ", nomeDeAlunos[posicao])
}