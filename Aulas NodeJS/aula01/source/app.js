import express, { response } from 'express'


const app = express()
app.use(express.json())


const games = [
    {"id": 1, "jogo": "GTA V"},
    {"id": 2, "jogo": "GTA SAN ANDREAS"},
    {"id": 3, "jogo": "CALL OF DUTY"},
    {"id": 4, "jogo": "GTA VI ULTIMATE EDITION"}
]

//ROTA PADRAO
app.get('/', (require, response) =>{
    response.send('Hello World!')
})


app.get('/games', (require, response)=>{
    response.status(200).send(games)

})

app.post('/games', (require, response) =>{
    games.push(require.body)
    response.status(201).send("Jogo Novo!")
})

function buscarPorId(id){
    return games.filter(games => games.id == id)
}

export default app