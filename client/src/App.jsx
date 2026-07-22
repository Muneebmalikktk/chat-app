import { useState } from "react";
import viteLogo from "/vite.svg";
import Register from "./components/auth/Register";
import Login from "./components/auth/Login";
import ChatLayout from "./components/layout/ChatLayout";
import Congrats from "./components/feedback/congrats";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
 return(
   <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<ChatLayout />} />
        <Route path="/congrats" element={<Congrats />} />
      </Routes>
    </BrowserRouter>
 )
}

export default App;
