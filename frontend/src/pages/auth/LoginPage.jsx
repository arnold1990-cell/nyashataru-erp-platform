import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/apiClient";
import { useAuth } from "../../context/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("admin@nyashataru.com");
  const [password, setPassword] = useState("Admin@123");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const { data } = await api.post("/auth/login", { email, password });
      login(data);
      navigate("/dashboard");
    } catch {
      setError("Login failed. Verify credentials.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <form onSubmit={onSubmit} className="glass-card w-full max-w-md rounded-3xl p-8">
        <h2 className="text-2xl font-semibold text-[#0F4C97]">Sign in to Genies Business Consultancy ERP</h2>
        <p className="mt-2 text-sm text-[#0F4C97]">Admin: admin@nyashataru.com / Admin@123 | Client: client@nyashataru.com / Client@123</p>
        <div className="mt-6 grid gap-3">
          <input className="field" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
          <input className="field" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
          {error && <p className="text-sm text-rose-500">{error}</p>}
          <button className="neon-btn" type="submit">Login</button>
        </div>
      </form>
    </div>
  );
}



