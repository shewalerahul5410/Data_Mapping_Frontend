import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Dashboard from "./Dashboard";
import MainPage from "./MainPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/page" element={<Dashboard />} />
        <Route path="/dash" element={<MainPage></MainPage>} />
      </Routes>
    </BrowserRouter>
  );
}
