import { Route, Routes } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./App.css";
import "./styles/global.css";
import HomePage from "./Pages/HomePage";
import LoginPage from "./Pages/LoginPage";
import LandingPage from "./Pages/LandingPage";
import TempletsPage from "./Pages/TempletsPage";
import ResumeBuilderPage from "./Pages/ResumeBuilderPage";
import ATSEvaluationPage from "./Pages/ATSEvaluationPage";

function App() {
  const token = localStorage.getItem("token");

  return (
    <>
      <Routes>
        <Route path="/" element={token ? <HomePage /> : <LandingPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/Login" element={<LoginPage />} />
        <Route path="/Home" element={<HomePage />} />
        <Route path="/Templets" element={<TempletsPage />} />
        <Route path="/ResumeBuilder" element={<ResumeBuilderPage />} />
        <Route path="/ATSEvaluation" element={<ATSEvaluationPage />} />
      </Routes>
    </>
  );
}

export default App;
