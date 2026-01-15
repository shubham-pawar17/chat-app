import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

interface User {
    socket: WebSocket;
    room: string;
}

let allSockets: User[] = [];

wss.on("connection", (socket) => {
    socket.on("message", (message) => {
        const parseMessage = JSON.parse(message as unknown as string);
        if (parseMessage.type == "join") {
            allSockets.push({
                socket,
                room: parseMessage.payload.roomId
            })
        }
        if (parseMessage.type == "chat") {

            //@ts-ignore
            const currentUserRoom = allSockets.find((x) => x.socket == socket).room;

            for (let i = 0; i < allSockets.length; i++) {
                //@ts-ignore
                if (allSockets[i].room == currentUserRoom) {
                    allSockets[i]?.socket.send(parseMessage.payload.message)
                }
            }
        }
    })
})
