import React, { useState } from "react";
import axios from "axios";
import "./styles.css";

function App() {

  const [form, setForm] = useState({
    hcp_name: "",
    interaction_type: "",
    date: "",
    time: "",
    attendees: "",
    topics: "",
    materials: "",
    sentiment: "",
    outcomes: "",
    followup: ""
  });

  const [aiInput, setAiInput] = useState("");
  const [aiResult, setAiResult] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submitInteraction = async () => {

    try {

      await axios.post(
        "http://127.0.0.1:8000/interaction",
        form
      );

      alert("Interaction saved");

    } catch {

      alert("Backend error");

    }

  };

  const askAI = async () => {

    try {

      const res = await axios.post(
        "http://127.0.0.1:8000/ai/chat",
        { message: aiInput }
      );

      setAiResult(res.data);

    } catch {

      alert("AI service error");

    }

  };

  return (

    <div className="container">

      <h1>Log HCP Interaction</h1>

      <div className="layout">

        {/* Interaction Form */}

        <div className="formPanel">

          <h2>Interaction Form</h2>

          <input
            name="hcp_name"
            placeholder="HCP Name"
            onChange={handleChange}
          />

          <input
            name="interaction_type"
            placeholder="Interaction Type"
            onChange={handleChange}
          />

          <div className="row">

            <input
              type="date"
              name="date"
              onChange={handleChange}
            />

            <input
              type="time"
              name="time"
              onChange={handleChange}
            />

          </div>

          <input
            name="attendees"
            placeholder="Attendees"
            onChange={handleChange}
          />

          <textarea
            name="topics"
            placeholder="Topics Discussed"
            onChange={handleChange}
          />

          <textarea
            name="materials"
            placeholder="Materials Shared"
            onChange={handleChange}
          />

          <input
            name="sentiment"
            placeholder="Sentiment"
            onChange={handleChange}
          />

          <textarea
            name="outcomes"
            placeholder="Outcomes"
            onChange={handleChange}
          />

          <textarea
            name="followup"
            placeholder="Follow up"
            onChange={handleChange}
          />

          <button onClick={submitInteraction}>
            Submit
          </button>

        </div>

        {/* AI Assistant */}

        <div className="aiPanel">

          <h2>AI Assistant</h2>

          <textarea
            placeholder="Describe interaction"
            value={aiInput}
            onChange={(e)=>setAiInput(e.target.value)}
          />

          <button onClick={askAI}>
            Log
          </button>

          {aiResult && (

            <div className="aiResult">

              <p><b>Summary:</b> {aiResult.summary}</p>

              <p><b>Sentiment:</b> {aiResult.sentiment}</p>

              <p><b>Followup:</b> {aiResult.followup}</p>

            </div>

          )}

        </div>

      </div>

    </div>

  );

}

export default App;