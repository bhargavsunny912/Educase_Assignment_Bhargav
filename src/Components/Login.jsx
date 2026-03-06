import { useState } from "react";

const Login=({onLogin})=>{
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="flex flex-col h-full px-6 pt-10 bg-gray-100">
      <h1 className="text-2xl font-bold text-gray-900 leading-tight mb-2">
        Signin to your<br />PopX account
      </h1>
      <p className="text-gray-500 text-sm leading-relaxed mb-8">
        Lorem ipsum dolor sit amet,<br />consectetur adipiscing elit,
      </p>

      <div className="flex flex-col gap-4">
        <div className="relative border border-gray-300 rounded-md bg-white px-3 pt-3 pb-2">
          <label className="absolute -top-2.5 left-3 text-xs font-medium px-1 bg-white" style={{ color: "#6C4EF2" }}>
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full text-sm text-gray-700 outline-none bg-transparent placeholder-gray-400"
            required
          />
        </div>

        <div className="relative border border-gray-300 rounded-md bg-white px-3 pt-3 pb-2">
          <label className="absolute -top-2.5 left-3 text-xs font-medium px-1 bg-white" style={{ color: "#6C4EF2" }}>
            Password
          </label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full text-sm text-gray-700 outline-none bg-transparent placeholder-gray-400"
            required
          />
        </div>

        <button
          onClick={onLogin}
          className="w-full py-3 rounded-md text-white font-semibold text-sm mt-2"
          style={{ backgroundColor: "#B0A8C4" }}
        >
          Login
        </button>
      </div>
    </div>
  );
}

export default Login;