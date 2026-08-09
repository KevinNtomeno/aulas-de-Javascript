//ESCUTAR PORTAS
import app from "./source/app.js";

const port = 9092

app.listen(port, ()=>{
    console.log(`Servidor rodando na porta http://localhost:${port}`)
})