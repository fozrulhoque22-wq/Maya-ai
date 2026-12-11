import { useState } from "react";
import "./App.css";

export default function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [listening, setListening] = useState(false);

  const sendMessage = () => {
    if (!message.trim()) return;
    setMessages([...messages, { text: message, type: "user" }]);
    setMessage("");
  };

  return (
    <div className="app">
      <header>
        <div className="logo">M</div>
        <div>
          <h2>MAYA AI</h2>
          <small>PERSONAL AI ASSISTANT</small>
        </div>
        <span className="status">● ONLINE</span>
      </header>

      <main>
        <div className="welcome">
          <div className="orb">
            <div className="orb-inner">M</div>
          </div>
          <h1>I AM MAYA</h1>
          <p>Your personal AI assistant</p>
          <span className="ready">SYSTEM READY</span>
        </div>

        <div className="chat">
          {messages.length === 0 && (
            <p className="hint">Namaste! Main Maya hoon. Aapki kya madad kar sakti hoon?</p>
          )}
          {messages.map((m, i) => (
            <div className="user-message" key={i}>{m.text}</div>
          ))}
        </div>
      </main>

      <div className="bottom">
        <button className="mic" onClick={() => setListening(!listening)}>
          {listening ? "🎙️" : "🎤"}
        </button>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          placeholder="Ask Maya anything..."
        />
        <button className="send" onClick={sendMessage}>➤</button>
      </div>

      <footer>MAYA AI • YOUR DIGITAL ASSISTANT</footer>
    </div>
  );
}
