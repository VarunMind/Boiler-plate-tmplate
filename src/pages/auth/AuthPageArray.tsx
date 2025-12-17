import type React from "react";
import SignIn from "./signIn";
import SignUp from "./signUp";
import ForgotPassword from "./forgotPassword";
import ResetPassword from "./resetPassword";

interface AuthPagesArrayInterface {
    id: string;
    path: string;
    element: React.ReactElement;
}

export const AuthPagesArray: AuthPagesArrayInterface[] = [
    {
        id: "sign-in",
        path: "/sign-in",
        element: <SignIn />,
    },
    {
        id: "sign-up",
        path: "/sign-up",
        element: <SignUp />,
    },
    {
        id: "forgot-password",
        path: "/forgot-password",
        element: <ForgotPassword />,
    },
    {
        id: "reset-password",
        path: "/reset-password",
        element: <ResetPassword />,
    },
];
