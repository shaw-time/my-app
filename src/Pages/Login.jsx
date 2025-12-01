import { useState, useContext } from "react";
import "./Login.css";
import { UserInfoContext } from "../Context/UserInfoContext";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { userInfoDetails } = useContext(UserInfoContext);

  // Local fallback users
  const localUsers = [
    { username: "john", password: "1234" },
    { username: "jane", password: "abcd" },
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    // 1️⃣ Check Local users first
    const localMatch = localUsers.find(
      (u) => u.username === username && u.password === password
    );

    if (localMatch) {
      alert("Login Successful (Local User)");
      userInfoDetails(localMatch); 
      navigate('/');
      
    }

    // 2️⃣ Try DummyJSON login API
    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username,
          password,
          expiresInMins: 60,
        }),
      });

      if (!res.ok) {
        throw new Error("Invalid credentials");
      }

      const data = await res.json();
      alert("Login Successful (API User)");

      userInfoDetails(data); // Save context user data  
      // navigate("/dashboard"); -- optional

    } catch (err) {
      setError("Invalid username or password");
      console.error(err);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        {error && <p style={{ color: "red" }}>{error}</p>}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
