import { useEffect, useState } from "react";
import io from "socket.io-client";

// const socket = io("http://localhost:3001");
const socket = io("/");

export default function App() {
  const [messages, setMessages] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    socket.on("message", receiveMessage)

    return () => {
      socket.off("message", receiveMessage);
    };
  }, []);

  const receiveMessage = (message) =>
    setMessages(state => [message, ...state]);


  const handleSubmit = (e) => {
    e.preventDefault();
    const newMessage = {
      body: message,
      from: "Me",
    };
    setMessages(state => [newMessage, ...state]);
    setMessage("");
    socket.emit("message", newMessage.body);
  };

  return (
    <div className="h-screen bg-zinc-700 text-white flex items-center justify-center">
      
      <form onSubmit={handleSubmit} className="bg-slate-900 p-10  w-full md:w-1/2 lg:w-1/3 rounded-md flex flex-col gap-4">
        <h1 className="text-2xl font-bold my-2 text-center">Chat Global</h1>
     

        <ul className="h-80 overflow-y-auto">
          {messages.map((message, index) => (
            <li
              key={index}
              className={`m-2 p-2 table text-sm rounded-md ${message.from === "Me"  ? "bg-teal-600"  :  "bg-green-500"
                }`}
            >
              <b>{message.from}</b>: {message.body}
            </li>
          ))}
        </ul>
        <h1 className="text-lg font-semibold">Escribe un mensaje</h1>
        <p className="text-sm text-gray-400 mb-2">
          Puedes escribir un mensaje y presionar Enter para enviarlo.
        </p>
           <input
          name="message"
          type="text"
          placeholder="Escribe un mensaje"
          onChange={(e) => setMessage(e.target.value)}
          className="border-2 border-zinc-500 p-2 text-black"
          value={message}
          autoFocus
        />
      </form>
    </div>
  );
}
