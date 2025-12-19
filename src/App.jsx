import { Route, Routes } from "react-router-dom";
import UserPage from "./components/pages/user";
import AboutPage from "./components/pages/about";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<UserPage />} />
      <Route path="/about" element={<AboutPage />} />
    </Routes>
  );
}
