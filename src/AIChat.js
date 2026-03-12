import React, { useState } from "react";
import axios from "axios";

function AIChat() {

  const [message, setMessage] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {

    if (message.trim() === "") {
      alert("Please enter interaction details");
      return;
    }

    try {

      setLoading(true);

      const res = await axios.post(
        "http://127.0.0.1:8000/ai/chat",
        {
          message: message
        }
      );

      setResponse(res.data);

    } catch (error) {

      console.error("Backend error:", error);

      alert("Backend connection error");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="chat">

      <h2>AI Assistant</h2>

      <textarea
        placeholder="Describe interaction"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <br />

      <button onClick={sendMessage}>

        {loading ? "Processing..." : "Ask AI"}

      </button>

      {response && (

        <div className="response">

          <h3>AI Response</h3>

          <p>
            <b>Summary:</b> {response.summary}
          </p>

          <p>
            <b>Sentiment:</b> {response.sentiment}
          </p>

          <p>
            <b>Followup:</b> {response.followup}
          </p>

        </div>

      )}

    </div>

  );

}

export default AIChat;