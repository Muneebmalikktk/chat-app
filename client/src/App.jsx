import { useState } from 'react';
import viteLogo from '/vite.svg';
import Register from './components/auth/Register';
import Login from "./components/auth/Login";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
 return(
   <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
 )
}

export default App;
