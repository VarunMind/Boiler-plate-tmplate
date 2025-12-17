import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./style/index.css";
import App from "./App.tsx";
import { NotificationContextApiProvider } from "./context/notification/NotificationContextApi.tsx";
import Notification from "./components/Notification.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <NotificationContextApiProvider>
      <App />
      <Notification />
    </NotificationContextApiProvider>
  </StrictMode>,
);
