const http =require("http")
const fs = require("fs")

const myServer=http.createServer((req,res)=>{
fs.readFile("index.html", "utf-8", (err, data) => {
if (err){
    res.writeHead(500,{"Content-Type":'text/plain'})
    res.write("Internal server Error")
    res.end()
    return
}else{
    res.writeHead(200,{"Content-Type":'text/html'})
    res.write(data)
    console.log(res.end())
    res.end()

}
})
})
myServer.listen(2000)
