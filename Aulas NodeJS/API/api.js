URL = '';

//API 
async function chamarApi() {
    const respostaDaApi = await fetch(URL);
    if (respostaDaApi.status === 200){
        const objecto = await respostaDaApi.json()
        console.log(objecto) 
    }
    
}