import { useState } from "react";
import { auth } from "./firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";

const App = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isLogin, setIsLogin] = useState(true); // toggle login/signup

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (isLogin) {
        // Login
        const user = await signInWithEmailAndPassword(auth, email, password);
        setMessage(`Welcome back, ${user.user.email}`);
      } else {
        // Signup
        const user = await createUserWithEmailAndPassword(auth, email, password);
        setMessage(`Account created for ${user.user.email}`);
      }
    } catch (error) {
      setMessage(error.message);
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <form 
        onSubmit={handleSubmit} 
        style={{ padding: "20px", border: "1px solid #ccc", borderRadius: "10px", width: "300px" }}
      >
        <h2>{isLogin ? "Login" : "Signup"}</h2>

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
          required
        />
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
          required
        />

        <button 
          type="submit" 
          style={{ width: "100%", padding: "10px", background: "blue", color: "white", border: "none", borderRadius: "5px" }}
        >
          {isLogin ? "Login" : "Signup"}
        </button>

        <p 
          style={{ marginTop: "10px", cursor: "pointer", color: "blue" }}
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin ? "Don't have an account? Signup" : "Already have an account? Login"}
        </p>

        {message && <p style={{ marginTop: "10px", color: "green" }}>{message}</p>}
      </form>
    </div>
  );
};

export default App;
