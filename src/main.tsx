import React from "react";
import { createRoot } from "react-dom/client";
import { Toaster } from "sonner";
import { useLocation } from "wouter";
import "./index.css";

import About from "@/pages/About";
import Admin from "@/pages/Admin";
import Apply from "@/pages/Apply";
import Contact from "@/pages/Contact";
import Gallery from "@/pages/Gallery";
import Home from "@/pages/Home";
import Notices from "@/pages/Notices";
import Programs from "@/pages/Programs";
import NoticePopup from "@/components/NoticePopup";

function App() {
  const [location] = useLocation();
  const path = location.replace(/\/+$/, "") || "/";

  let Page = Home;

  if (path === "/about") Page = About;
  else if (path === "/programs" || path.startsWith("/programs/")) Page = Programs;
  else if (path === "/gallery") Page = Gallery;
  else if (path === "/academics/notices" || path === "/notices") Page = Notices;
  else if (path === "/contact") Page = Contact;
  else if (path === "/apply") Page = Apply;
  else if (path === "/admin") Page = Admin;

  return (
    <>
      <Page />
      {path !== "/admin" && <NoticePopup />}
      <Toaster richColors position="top-right" />
    </>
  );
}

const root = document.getElementById("root");

if (!root) {
  throw new Error("Root element #root was not found.");
}

createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
