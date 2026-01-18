const http=require('http');
const server=http.createServer((req,res)=>{
	res.end("hello from docker+ci");
});
server.listen(3000,()=>{
	console.log("Server runinng on port 3000");
});
