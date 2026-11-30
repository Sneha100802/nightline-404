// Zero-dependency local server that returns a true 404 for missing routes.
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'public');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
http.createServer((req,res)=>{
  let p=req.url.split('?')[0];
  if(p==='/') p='/index.html';
  const file=path.join(root,path.normalize(p));
  const ok=file.startsWith(root+path.sep)&&fs.existsSync(file)&&fs.statSync(file).isFile();
  const target=ok?file:path.join(root,'404.html');
  res.writeHead(ok?200:404,{'Content-Type':types[path.extname(target)]||'application/octet-stream'});
  if(req.method==='HEAD') return res.end();
  fs.createReadStream(target).pipe(res);
}).listen(process.env.PORT||3000,()=>console.log('http://localhost:'+(process.env.PORT||3000)));
