import { useState } from "react";
import Login from "./Login";
import StudentDashboard from "./StudentDashboard";

function App() {
  const [user, setUser] = useState(null);

  if (!user) {
    return <Login onLogin={setUser} />;
  }

  return <StudentDashboard user={user} />;
}

export default App;