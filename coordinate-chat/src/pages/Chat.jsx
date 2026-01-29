// import { useEffect, useState, useContext } from "react"
// import { AuthContext } from "../context/AuthContext"
// import api from "../api/axios"
// import "./Chat.css"

// export default function Chat() {
//   const { user, logout } = useContext(AuthContext)
//   const [users, setUsers] = useState([])
//   const [selectedUser, setSelectedUser] = useState(null)
//   const [messages, setMessages] = useState([])
//   const [newMessage, setNewMessage] = useState("")

//   // Fetch users safely
//   useEffect(() => {
//     const fetchUsers = async () => {
//       try {
//         const res = await api.get("/users")
//         if (user) setUsers(res.data.filter(u => u._id !== user._id))
//       } catch (err) {
//         console.error(err)
//       }
//     }
//     fetchUsers()
//   }, [user])

//   const handleSend = async () => {
//     if (!newMessage.trim() || !selectedUser) return
//     setMessages(prev => [
//       ...prev,
//       { _id: Math.random(), content: newMessage, senderId: user._id },
//     ])
//     setNewMessage("")
//   }

//   return (
//     <div className="chat-page">
//       <div className="sidebar">
//         <h3>Users</h3>
//         <button className="logout-btn" onClick={logout}>
//           Logout
//         </button>
//         <ul>
//           {users.map(u => (
//             <li
//               key={u._id}
//               className={selectedUser?._id === u._id ? "active" : ""}
//               onClick={() => setSelectedUser(u)}
//             >
//               {u.name}
//             </li>
//           ))}
//         </ul>
//       </div>

//       <div className="chat-area">
//         {selectedUser ? (
//           <>
//             <h3>Chat with {selectedUser.name}</h3>
//             <div className="messages">
//               {messages.map(msg => (
//                 <div
//                   key={msg._id}
//                   className={`message ${msg.senderId === user._id ? "own" : ""}`}
//                 >
//                   {msg.content}
//                 </div>
//               ))}
//             </div>
//             <div className="message-input">
//               <input
//                 value={newMessage}
//                 onChange={e => setNewMessage(e.target.value)}
//                 placeholder="Type a message..."
//               />
//               <button onClick={handleSend}>Send</button>
//             </div>
//           </>
//         ) : (
//           <div className="empty-chat">Select a user to start chat</div>
//         )}
//       </div>
//     </div>
//   )
// }
// ----------------------------------------------------------------
// for trail
import { useState, useContext, useEffect } from "react"
import { AuthContext } from "../context/AuthContext"
import "./Chat.css"

export default function Chat() {
  const { user, logout } = useContext(AuthContext)
  const [users, setUsers] = useState([])
  const [selectedUser, setSelectedUser] = useState(null)
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState("")

  // Mock users
  useEffect(() => {
    setUsers([
      { _id: "1", name: "John Doe" },
      { _id: "2", name: "Jane Doe" },
      { _id: "3", name: "Alice Smith" },
    ])
  }, [])

  // Mock messages per conversation
  useEffect(() => {
    if (!selectedUser) return

    // Create some initial messages
    setMessages([
      {
        _id: Math.random(),
        senderId: selectedUser._id,
        content: `Hello, I'm ${selectedUser.name}`,
      },
      {
        _id: Math.random(),
        senderId: user?._id || "0",
        content: "Hi! How are you?",
      },
    ])
  }, [selectedUser, user])

  // Handle sending new message
  const handleSend = () => {
    if (!newMessage.trim() || !selectedUser) return

    setMessages(prev => [
      ...prev,
      { _id: Math.random(), senderId: user?._id || "0", content: newMessage },
    ])
    setNewMessage("")
  }

  return (
    <div className="chat-page">
      {/* Sidebar */}
      <div className="sidebar">
        <h3>Users</h3>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
        <ul>
          {users.map(u => (
            <li
              key={u._id}
              className={selectedUser?._id === u._id ? "active" : ""}
              onClick={() => setSelectedUser(u)}
            >
              {u.name}
            </li>
          ))}
        </ul>
      </div>

      {/* Chat Area */}
      <div className="chat-area">
        {selectedUser ? (
          <>
            <h3>Chat with {selectedUser.name}</h3>
            <div className="messages">
              {messages.map(msg => (
                <div
                  key={msg._id}
                  className={`message ${
                    msg.senderId === user?._id ? "own" : ""
                  }`}
                >
                  {msg.content}
                </div>
              ))}
            </div>
            <div className="message-input">
              <input
                value={newMessage}
                onChange={e => setNewMessage(e.target.value)}
                placeholder="Type a message..."
              />
              <button onClick={handleSend}>Send</button>
            </div>
          </>
        ) : (
          <div className="empty-chat">Select a user to start chat</div>
        )}
      </div>
    </div>
  )
}
