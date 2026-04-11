import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const navigate = useNavigate();

 const handleSubmit = async (e) => {
  e.preventDefault();

  console.log("FORM:", form);

  try {
    const res = await API.post("/login", form);

    console.log("RESPONSE:", res.data);

    // ✅ IMPORTANT
    localStorage.setItem("token", res.data.token);

    // ✅ FIX ROLE ACCESS
    const role = res.data.user.role;

    if (role === "admin") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }

  } catch (err) {
    console.log("ERROR:", err.response?.data);
    alert("Invalid credentials");
  }
};
  return (
    <div style={{ textAlign: "center" }}>
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) =>
            setForm({ ...form, username: e.target.value })
          }
        />

        <br /><br />

        <input
          type="password"
          value={form.password}
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        <br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}