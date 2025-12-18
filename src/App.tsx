import { BrowserRouter, Route, Routes } from "react-router";
import AuthPages from "./pages/auth";
import Dashboard from "./pages/dashboard";
import ProtectedLayout from "./routes/ProtectedLayout";
import ProtectedRoute from "./routes/protectedRoute";
import { RedirectToSignInPage } from "./utils/helper/Helper";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/auth/*" element={<AuthPages />} />
        <Route element={<ProtectedLayout path="/auth/sign-in" />}>
          <Route
            path="/"
            element={<ProtectedRoute element={<Dashboard />} />}
          />
        </Route>

        <Route path="*" element={<RedirectToSignInPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
