import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const signupUser = async () => {
    try {
      const res = await axios.post("http://localhost:3002/api/auth/register", {
        name,
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      alert("Signup successful");
      navigate("/dashboard"); // 👉 go to dashboard
    } catch (err) {
      alert("Signup failed");
    }
  };

  return (
    <div>
      <h1>Signup</h1>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

      <button onClick={signupUser}>Signup</button>

      {/* 👉 Back to login */}
      <p>
        Already have an account?
        <button onClick={() => navigate("/")}>
          Login
        </button>
      </p>
    </div>
  );
}

export default Signup;