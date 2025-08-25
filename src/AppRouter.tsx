import { useState } from "react";
import Login from "./Login/Login";
import ArchiveApp from "./ArchiveApp/App";
import Dashboard from "./Dashboard/Dashboard";
import type { User } from "./types/User";

const AppRouter = () => {
  const [user, setUser] = useState<User | null>(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  // 🔥 لو المستخدم Admin يفتح لوحة التحكم
  if (user.role === "admin") {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }

  // 🔥 باقي المستخدمين
  return <ArchiveApp user={user} onLogout={handleLogout} />;
};

export default AppRouter;
