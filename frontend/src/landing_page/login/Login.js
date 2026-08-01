import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const loginUser = async () => {
    try {
      const res = await axios.post("http://localhost:3002/api/auth/login", {
        email,
        password,
      });

      // save token
      localStorage.setItem("token", res.data.token);

      alert("Login successful!");
      navigate("/dashboard");
    } catch (err) {
      alert("Login failed");
       
    }
  };
const styles = {
  container: {
    width: "300px",
    margin: "100px auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    textAlign: "center",
  },
  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },
  buttonone: {
    padding: "10px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  buttontwo: {
    padding: "10px",
    backgroundColor: "black",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};

return (
  <div style={styles.container}>
    <h1>Login</h1>
 

    <input
      style={styles.input}
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      style={styles.input}
      type="password"
      placeholder="Password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />

     <button style={styles.buttonone} onClick={loginUser}>Login</button>
     <p>
        Don't have an account?
        <button style={styles.buttontwo} onClick={() => navigate("/signup")}>
          Signup
        </button>
      </p>
  </div>
);
}
export default Login;