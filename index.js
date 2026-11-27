//* part one

// #region Q1
// function logFileInfo() {
//   console.log({ File: __filename, Dir: __dirname });
// }

// logFileInfo();
// #endregion

// #region Q2
// const pathf = require("path");
// function  filePath(fileName) {
//   return pathf.basename(fileName);
// }
// let filePath1 = pathf.resolve(__filename);
// console.log(filePath(filePath1))
// #endregion

// #region Q3
// const pathf = require("path");
// function  filePath(fileName) {
//   return pathf.format(fileName);
// }
// let filePath4 = pathf.parse(__filename);
// console.log(filePath(filePath4))
// #endregion

// #region Q4
// const pathf = require("path");
// function  filePath(fileName) {
//   return pathf.extname(fileName);
// }
// let filePath2 = pathf.resolve(__filename);
// console.log(filePath(filePath2))
// #endregion

// #region Q5
// const pathf = require("path");
// function  filePath(fileName) {
//     let {name, ext} = fileName;
//     return `"name": "${name}", "ext": "${ext}"`;
// }
// let filePath5 = pathf.parse(__filename);
// console.log(filePath(filePath5));
// #endregion

// #region Q6
// const path = require("path");

// function isAbsolutePath(filePath) {
//   return path.isAbsolute(filePath);
// }

// console.log(isAbsolutePath("/home/user/file.txt"));
// console.log(isAbsolutePath("user/file.txt"));
// #endregion

// #region Q7
// const pathf = require("path");
// function  filePath(...fileName) {
//     return pathf.join(...fileName);
// }
// console.log(filePath("src", "components", "App.js"));
// #endregion

// #region Q8
// const pathf = require("path");
// function  filePath(fileName) {
//     return pathf.resolve(fileName);
// }
// let filePath5 = pathf.basename(__filename);
// console.log(filePath5);
// console.log(filePath(filePath5));
// #endregion

// #region Q9
// const pathf = require("path");
// function  joinFun(...fileName) {
//     return pathf.join(...fileName);
// }
// console.log(joinFun("/folder1" , "folder2/file.txt"));
// #endregion

// #region Q10
// const pathf = require("path");
// const fs = require("fs");

// function deletefile(filePath) {
//     fs.unlink(filePath, (err) => {
//         if (err) {
//             console.error("Error deleting file:", err);
//         } else {
//             console.log(`File deleted successfully.${filePath}`);
//         }
//     });
// }
// deletefile(pathf.resolve(__filename));
// #endregion

// #region Q11
// const pathf = require("path");
// const fs = require("fs");

// function createFolder() {
//   fs.mkdirSync(pathf.join(__dirname, "newFolder/lkl;k"), { recursive: true });
// }
// createFolder();
// #endregion

// #region Q12
// const EventEmitter = require("events");
// const emitter = new EventEmitter();
// emitter.on("start", () => {
//   console.log("Welcome event triggered!");
// });
// emitter.emit("start");
// #endregion

// #region Q13
// const EventEmitter = require("events");
// const emitter = new EventEmitter();
// emitter.on("login", (username) => {
//   console.log(`User logged in: ${username}`);
// });
// emitter.emit("login", "Ahmed");
// #endregion

// #region Q14
// const EventEmitter = require("events");
// const fs = require("fs");

// fs.readFile("text.txt", "utf8", (err, data) => {
//     if (err) {
//         console.error("Error reading file:", err);
//         return;
//     }
//     console.log("File content:", data);
// });
// #endregion

// #region Q15
// const EventEmitter = require("events");
// const fs = require("fs");
// fs.writeFile("text.txt", "Hello, World!dfsfdsfs sdkf'sd;lkf'sdf", {flag: "a"},  (err, data) => {
//     if (err) {
//         console.error("Error writing file:", err);
//         return;
//     }
//     console.log("File content:", data);
// });
// #endregion

// #region Q16
// const EventEmitter = require("events");
// const fs = require("fs");
// fs.exists("text.txt", (exists) => {
//     if (exists) {
//         console.log(exists)
//         console.log("File exists.");
//     } else {
//         console.log("File does not exist.");
//     }
// });
// #endregion

// #region Q17
// const os = require("os");
// function getSystemInfo() {
//   return { Platform: os.platform(), Arch: os.arch() };
// }
// console.log(getSystemInfo());
// #endregion

// #region Q18
// const fs = require("fs");
// const pathf = require("path");
// const fileToRead = pathf.resolve(__dirname, "text.txt");
// const readStream = fs.createReadStream(fileToRead, { encoding: "utf8" });
// readStream.on("data", (chunk) => {
//   console.log("chunk:", chunk);
// });
// readStream.on("end", () => {
//   console.log("Finished");
// });
// #endregion

// #region Q19
// const fs = require("fs");
// const pathf = require("path");
// const { pipeline } = require("stream");
// const fileToRead = pathf.resolve(__dirname, "text.txt");
// const readStream = fs.createReadStream(fileToRead, { encoding: "utf8" });
// const writeStream = fs.createWriteStream(pathf.resolve(__dirname, "output.txt"), { encoding: "utf8" });

// pipeline(readStream, writeStream, (err) => {
//   if (err) {
//     console.error("Pipeline failed:", err); 
//     } else {
//     console.log("Pipeline succeeded.");
//     }
// });
// #endregion

// #region Q20
// const fs = require("fs");
// const path = require("path");
// const { pipeline } = require("stream");
// const { createGzip } = require("zlib");
// const gzip = createGzip();

// const source = path.resolve(__dirname, "text.txt");
// const dest = path.resolve(__dirname, "text.txt.gz");

// const readStream = fs.createReadStream(source);
// const writeStream = fs.createWriteStream(dest);

// pipeline(readStream, gzip, writeStream, (err) => {
//   if (err) {
//     console.error("Pipeline failed:", err);
//   } else {
//     console.log("File compressed successfully.");
//   }
// });
// #endregion


//* part two in folder server