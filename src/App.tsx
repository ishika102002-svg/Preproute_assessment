import AppRoutes from "./routes/AppRoutes";
import { TestProvider } from "./context/TestContext";

function App() {
  return (
    <TestProvider>
      <AppRoutes />
    </TestProvider>
  );
}

export default App;