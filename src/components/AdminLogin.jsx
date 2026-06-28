import { useState } from "react";
import { Lock } from "lucide-react";

function AdminLogin({ onLogin }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password === "admin123") {
      onLogin();
    }else if(password === ""){
        setError("Password cannot be empty");
    }
     else {
      setError("Wrong password");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 pt-20">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-sm border border-slate-100"
      >
        <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center mb-4">
          <Lock className="text-emerald-600" size={22} />
        </div>

        <h2 className="text-2xl font-bold text-slate-800 mb-2">Admin Login</h2>
        <p className="text-sm text-slate-500 mb-5">
          Enter admin password to access dashboard.
        </p>

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
          className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-300"
        />

        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

        <button
          type="submit"
          className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-xl mt-5"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default AdminLogin;