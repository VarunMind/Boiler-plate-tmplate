import { Navigate } from "react-router";
export const RedirectToSignInPage = () => {
  return <Navigate to={"/auth/sign-in"} />;
};
