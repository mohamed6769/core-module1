const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/user") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      const data = JSON.parse(body);
      const filePath = path.resolve(__dirname, "data.json");
      fs.readFile(filePath, "utf8", (err, fileData) => {
        console.log(fileData);
        if (err) {
          console.error("Error reading file:", err);
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Error" }));
          return;
        }
        const jsonData = JSON.parse(fileData);
        console.log(jsonData);
        data.id = Date.now();
        jsonData.push(data);
        fs.writeFile(filePath, JSON.stringify(jsonData), (err) => {
          if (err) {
            console.error("Error writing file:", err);
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Error" }));
            return;
          }
          res.writeHead(201, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ message: "Data added successfully" }));
        });
      });
    });
  }
  if (req.method === "PATCH" && req.url.startsWith('/users/')) {
    const id = parseInt(req.url.split("/")[2]);
    let body = "";
    req.on("data", (chunk) => {
      body += chunk.toString();
    });
    req.on("end", () => {
      const data = JSON.parse(body);
      const filePath = path.resolve(__dirname, "data.json");
      fs.readFile(filePath, "utf8", (err, fileData) => {
        if (err) {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Error" }));
          return;
        }
        const jsonData = JSON.parse(fileData);
        const index = jsonData.findIndex((item) => item.id === id);
        if (index === -1) {
          res.writeHead(404, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Data not found" }));
          return;
        }
        jsonData[index] = { ...jsonData[index], ...data };
        fs.writeFile(filePath, JSON.stringify(jsonData), (err) => {
          if (err) {
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Error" }));
            return;
          }
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ message: "Data updated successfully" }));
        });
      });
    });
  }
  if (req.method === "DELETE" && req.url.startsWith("/users/")) {
    const id = Number(req.url.split("/")[2]);
    const filePath = path.resolve(__dirname, "data.json");
    fs.readFile(filePath, "utf8", (err, fileData) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Error" }));
        return;
      }
      const jsonData = JSON.parse(fileData);
      const index = jsonData.findIndex((item) => item.id === id);
      if (index === -1) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Data not found" }));
        return;
      }
      jsonData.splice(index, 1);
      fs.writeFile(filePath, JSON.stringify(jsonData), (err) => {
        if (err) {
          res.writeHead(500, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Error" }));
          return;
        }
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Data deleted successfully" }));
      });
    });
  }
  if (req.method === "GET" && req.url === "/users") {
    const filePath = path.resolve(__dirname, "data.json");
    fs.readFile(filePath, "utf8", (err, fileData) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Error" }));
        return;
      }
      const jsonData = JSON.parse(fileData);
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(jsonData));
    });
  }
  if (req.method === "GET" && req.url.startsWith("/users/")) {
    const id = Number(req.url.split("/")[2]);
    const filePath = path.resolve(__dirname, "data.json");
    fs.readFile(filePath, "utf8", (err, fileData) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Error" }));
        return;
      }
      const jsonData = JSON.parse(fileData);
      const user = jsonData.find((item) => item.id === id);
      if (!user) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "User not found." }));
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(user));
    });
  }
});
let port = 3000;
server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
