const app=require('express')
const server=app() 

server.get('/',(req,res)=>{
          res.end('hello from express');
})
server.get('/user',(req,res)=>{
          res.end('hello from user');
})
server.get('/product',(req,res)=>{
          res.end('hello from prpduct');
})
const port=3006;
server.listen(port,()=>{
          console.log(`http:\\locvalhost:${port}`)
})









