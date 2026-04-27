import { useState } from "react";
import LandingPage from "./pages/LandingPage";
import FormPage from "./pages/FormPage";

export default function App() {
  const [page, setPage] = useState("landing");

  return page === "landing" ? (
    <LandingPage goToForm={() => setPage("form")} />
  ) : (
    <FormPage goBack={() => setPage("landing")} />
  );
}