const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

let players = {};

io.on("connection", (socket) => {
    players[socket.id] = { x: 400, y: 300, nick: "player" };

    socket.emit("state", players);

    socket.on("move", (data) => {
        if(players[socket.id]){
            players[socket.id].x = data.x;
            players[socket.id].y = data.y;
            players[socket.id].nick = data.nick;
        }
        io.emit("state", players);
    });

    socket.on("disconnect", () => {
        delete players[socket.id];
        io.emit("state", players);
    });
});

http.listen(3000, () => {
    console.log("Server running http://localhost:3000");
});