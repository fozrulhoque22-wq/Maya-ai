import { useState } from "react";
import { SpeechRecognition } from "@capacitor-community/speech-recognition";
import { TextToSpeech } from "@capacitor-community/text-to-speech";
import "./App.css";

export default function App() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);

  const speak = async (text) => {
    try {
      await TextToSpeech.speak({
        text,
        lang: "hi-IN",
        rate: 0.9,
        pitch: 1
      });
    } catch (error) {
      console.log(error);
    }
  };

  const startListening = async () => {
    try {
      const permission = await SpeechRecognition.requestPermissions();

      if (permission.speechRecognition !== "granted") {
        alert("Microphone permission allow karo.");
        return;
      }

      setListening(true);

      const result = await SpeechRecognition.start({
        language: "hi-IN",
        maxResults: 1,
        partialResults: false,
        popup: true
      });

      if (result.matches?.length) {
        setMessage(result.matches[0]);
      }
    } catch (error) {
      alert("Voice recognition available nahi hai.");
    } finally {
      setListening(false);
    }
  };

  const sendMessage = async () => {
    const userText = message.trim();
    if (!userText || loading) return;

    setMessages(old => [...old, { text: userText, type: "user" }]);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:3000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userText })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI connection error");
      }

      const reply = data.reply || "Mujhe jawab nahi mila.";

      setMessages(old => [...old, { text: reply, type: "maya" }]);
      await speak(reply);

    } catch (error) {
      const reply = "Maya server se connect nahi ho pa rahi. Server check karo.";
      setMessages(old => [...old, { text: reply, type: "maya" }]);
      console.log(error);
    } finally {
      setLoading(false);
    }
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
            <p className="hint">
              Namaste! Main Maya hoon. Aapki kya madad kar sakti hoon?
            </p>
          )}

          {messages.map((m, i) => (
            <div className="user-message" key={i}>
              {m.type === "maya" ? "Maya: " : "You: "}
              {m.text}
            </div>
          ))}

          {loading && <p className="hint">Maya jawab taiyar kar rahi hai...</p>}
        </div>
      </main>

      <div className="bottom">
        <button className="mic" onClick={startListening} disabled={loading}>
          {listening ? "🎙️" : "🎤"}
        </button>

        <input
          value={message}
          onChange={e => setMessage(e.target.value)}
          onKeyDown={e => e.key === "Enter" && sendMessage()}
          placeholder="Maya se baat karein..."
        />

        <button className="send" onClick={sendMessage} disabled={loading}>
          ➤
        </button>
      </div>

      <footer>MAYA AI • YOUR DIGITAL ASSISTANT</footer>
    </div>
  );
}