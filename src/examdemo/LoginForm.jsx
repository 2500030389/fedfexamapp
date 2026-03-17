import { useState } from "react";
import "./loginform.css";

export default function LoginForm() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!user || !pass) {
      alert("Fill all fields");
    } else if (user === "bhargavi" && pass === "1234") {
      alert("Login Successful");
    } else {
      alert("Invalid Login");
    }

    setUser("");
    setPass("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-6 w-72 mx-auto mt-20 shadow rounded">
      <h2>Login</h2>

      <input
        placeholder="Username"
        value={user}
        onChange={(e) => setUser(e.target.value)}
        className="block w-full mb-3 p-2 border"
      />

      <input
        type="password"
        placeholder="Password"
        value={pass}
        onChange={(e) => setPass(e.target.value)}
        className="block w-full mb-3 p-2 border"
      />

      <button className="w-full p-2 bg-blue-500 text-white">
        Login
      </button>
    </form>
  );
}