import AppRouter from "./router";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-background-primary">
        <AppRouter />
      </div>
    </AuthProvider>
  );
}

export default App;
