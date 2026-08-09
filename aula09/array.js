let num = [9, 8, 5, 4, 7, 1]
num.sort() //Esse eh para organizar o Array!
console.log("Array Organizado: ", num)
console.log(`Esse array tem ${num.length} elementos`)

num.push(10) // para adicionar valores!

console.log("Organizando Array com virgula: ", num.join())
/*
for(let pos in num){
    console.log(`Posicao ${pos} e valor: ${num[pos]}`)
}
*/
for(let kv = 11; kv < 150; kv++){
    num.push(kv)
}
console.log(num.join())
