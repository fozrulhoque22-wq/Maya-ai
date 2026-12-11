require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json({ limit: "20kb" }));

app.get("/", (req, res) => {
  res.send("Maya AI Server is running");
});

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message missing" });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: "AI key is not configured" });
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{
              text: "Tum Maya ho, ek AI assistant. Hindi ya Hinglish mein seedhe, sahi aur chhote jawab do. Formal aur sanjida raho. Safe aur age-appropriate madad do."
            }]
          },
          contents: [{
            role: "user",
            parts: [{ text: message }]
          }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.log("AI error:", data);
      return res.status(502).json({ error: "AI service se jawab nahi mila" });
    }

    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map(part => part.text || "")
        .join("") || "Maya ko jawab nahi mila.";

    res.json({ reply });

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Server mein problem hai" });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Maya server running on port ${PORT}`);
});
