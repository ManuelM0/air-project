//import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Services from "./components/Services";
import Home from "./components/Home";
import Contact from "./components/Contact";
import CorsoNuoto from "./components/CorsoNuoto";
import SalaPesi from "./components/SalaPesi";
import PrivacyPolicy from "./components/PrivacyPolicy";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/air-project/" element={<Home />}></Route>
        <Route path="/air-project/servizi" element={<Services />}></Route>
        <Route path="/air-project/contatti" element={<Contact />}></Route>
        <Route path="/air-project/corsonuoto" element={<CorsoNuoto />}></Route>
        <Route path="/air-project/salapesi" element={<SalaPesi />}></Route>
        <Route
          path="/air-project/privacypolicy"
          element={<PrivacyPolicy />}
        ></Route>
      </Routes>
    </BrowserRouter>
  );
}
export default App;
