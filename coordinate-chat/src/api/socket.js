import { Client } from "@stomp/stompjs"
import SockJS from "sockjs-client"

let stompClient = null

export const connectSocket = (onMessageReceived, onUserStatusChange, token) => {
  const socket = new SockJS("http://localhost:8080/ws") // WebSocket base URL
  stompClient = new Client({
    webSocketFactory: () => socket,
    connectHeaders: { Authorization: `Bearer ${token}` },
    debug: (str) => console.log(str),
    onConnect: () => {
      console.log("Connected to WebSocket")
      // Subscribe to messages
      stompClient.subscribe("/topic/chat", onMessageReceived)
      // Subscribe to presence updates
      stompClient.subscribe("/topic/presence", onUserStatusChange)
    },
  })
  stompClient.activate()
}

export const sendMessage = (conversationId, content) => {
  if (!stompClient) return
  stompClient.publish({
    destination: "/app/chat.send",
    body: JSON.stringify({ conversationId, content, type: "TEXT" }),
  })
}

export const sendTypingEvent = (conversationId) => {
  if (!stompClient) return
  stompClient.publish({
    destination: "/app/chat.typing",
    body: JSON.stringify({ conversationId }),
  })
}

export const disconnectSocket = () => {
  if (stompClient) stompClient.deactivate()
}
