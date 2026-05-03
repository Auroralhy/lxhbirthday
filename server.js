const http = require("http");
const fs = require("fs");
const path = require("path");
const server = http.createServer((req, res) => {
  let filePath = "." + req.url;
  if (filePath === "./") filePath = "./birthday_final.html";
  const ext = path.extname(filePath);
  const mime = {".html":"text/html;charset=utf-8",".jpg":"image/jpeg",".png":"image/png"};
  const contentType = mime[ext]; "text/plain";
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); res.end("Not found"); return; }
    res.writeHead(200, {"Content-Type": contentType});
    res.end(data);
  });
});
server.listen(3721, () => console.log("Server running at http://localhost:3721/"));
