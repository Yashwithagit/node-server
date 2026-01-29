// import createObject,{getPosts}  from "./util.js"


// const myObject=createObject('xxx',12)
// const myPosts=getPosts()
// console.log(myObject)
// console.log(myPosts)
import http from 'http'

const server=http.createServer((req,res)=>{
    console.log(req.url)
    console.log(req.method)
    res.setHeader('Content-Type','text/html')
    // res.writeHead(200,{'Content-Type':'text/html'})
    res.end('<h1>hello </h1>')
    //   if(req.method=='POST'){
    //     console.log('this is POST METHOD')
    //     res.end('this is POST METHOD')
    //   }else{
    // res.end('hello world');
    //   }
   
})
server.listen(process.env.PORT,()=>{
    console.log('server listen to port 5000')
})
