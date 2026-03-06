import { useState } from "react";
import Welcome from "./Components/Welcome";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import AccountSettings from "./Components/Settings";

export default function App() {
  const [screen, setScreen] = useState("welcome");

  return (
    <div className="flex bg-white justify-center ">

      <div className="flex flex-col" style={{ width: "30%", minHeight: "100vh" }}>
        <div className="flex-1 flex flex-col" style={{ backgroundColor: "#F2F2F2", minHeight: "100vh" }}>
          {screen === "welcome" && (
            <Welcome onCreateAccount={() => setScreen("create")} onLogin={() => setScreen("login")} />
          )}

          {screen === "login" && (
            <Login onLogin={() => setScreen("settings")} />
          )}

          {screen === "create" && (
            <Signup onCreate={() => setScreen("settings")} />
          )}

          {screen === "settings" && <AccountSettings />}
        </div>


        <div className="flex gap-2 justify-center py-3 bg-white border-t border-gray-100">
          {["welcome", "login", "create", "settings"].map((s) => (
            <button
              key={s}
              onClick={() => setScreen(s)}
              className="text-xs px-3 py-1 rounded-full border transition-all"
              style={{
                backgroundColor: screen === s ? "#6C4EF2" : "white",
                color: screen === s ? "white" : "#6C4EF2",
                borderColor: "#6C4EF2",
              }}
            >
              {s === "welcome" ? "Welcome" : s === "login" ? "Login" : s === "create" ? "Register" : "Settings"}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}