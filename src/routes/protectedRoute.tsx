import {
  clearLocalSessionStorage,
  getDataFromLocalStorage,
  getDataFromSessionStorage,
} from "../utils/helper/HelperFunctions";
import { Navigate } from "react-router";

function ProtectedRoute({ element }: { element: React.ReactElement }) {
  const isAuthenticated =
    getDataFromLocalStorage("AuthToken") ||
    getDataFromSessionStorage("AuthToken");
  if (!isAuthenticated) {
    clearLocalSessionStorage();
  }
  return typeof isAuthenticated === "string" &&
    isAuthenticated?.trim() !== "" ? (
    element
  ) : (
    <Navigate to={"/auth/sign-in"} />
  );
}

export default ProtectedRoute;
