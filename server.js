import { WebSocketServer, WebSocket } from "ws";
const wss = new WebSocketServer({ port : 8080 });

//connection
wss.on("connection",(socket, request)=>{
    const ip = request.socket.remoteAddress
    socket.on("message",(rawData)=>{
        const message = rawData.toString()
        console.log({rawData});

        wss.clients.forEach((client)=>{
            if (client.readyState === WebSocket.OPEN) client.send("server Broadcast : " + message)
        })
    })
    socket.on("error",(err)=>{
        console.error(`Err ${err.message} : ${ip}`);
    })
    socket.on("close",()=>{{
        console.log(`Client Disconnected`);
        
    }})
})
console.log(`Server is live on ws://localhost:8080`);
