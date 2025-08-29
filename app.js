const express = require("express");
const app = express();
const path = require("path");
//socket io setup
const http = require("http");
const socketIo = require("socket.io");
const server = http.createServer(app);
const io = socketIo(server);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));   // <-- added views folder path
app.use(express.static(path.join(__dirname, "public"))); // <-- fixed static

io.on("connection", (socket) => {
    socket.on("send-location", (coords) => {
        io.emit("new-location", { id: socket.id, ...coords });
    });
    socket.on("disconnect", () => {
        io.emit("user-disconnected", socket.id);
    });
});

app.get("/", (req, res) => {
  res.render("index");
});

server.listen(3040, () => {
  console.log("Server is running on port 3040"); // <-- fixed port log
});
