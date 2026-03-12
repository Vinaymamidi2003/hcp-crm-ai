import React, { useState } from "react";
import axios from "axios";

function InteractionForm() {

  const [form,setForm] = useState({
    hcp_name:"",
    interaction_type:"",
    date:"",
    topics:"",
    materials:"",
    sentiment:"",
    followup:""
  });

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };

  const submitForm = async () => {

    await axios.post(
      "http://127.0.0.1:8000/interaction",
      form
    );

    alert("Interaction Saved");

  };

  return (

    <div className="form">

      <h2>Log Interaction</h2>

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

      <input
        name="date"
        placeholder="Date"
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
        name="followup"
        placeholder="Followup"
        onChange={handleChange}
      />

      <button onClick={submitForm}>
        Submit
      </button>

    </div>

  );
}

export default InteractionForm;