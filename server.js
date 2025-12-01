const http=require('http')
const port=3004;

const server=http.createServer((req,res)=>{
          res.end('hello server is running')
})

server.listen(port,()=>
{
        console.log(`http://localhost:${port}/`)  
})
