// src/App.tsx
import { AppRoutes } from "./app/routes/AppRoutes";
import { GlobalLayout } from "./layout/GlobalLayout";

function App() {
  return (
    <GlobalLayout>
      <AppRoutes />
    </GlobalLayout>
  );
}

export default App;
