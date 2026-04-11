import { useEffect, useState } from "react";
import API from "../api";

export default function Admin() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    API.get("/admin")
      .then(res => setMsg(res.data.message))
      .catch(() => setMsg("Access Denied"));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Welcome Admin 👑</h2>

      <h3>{msg}</h3>

      <br />

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}