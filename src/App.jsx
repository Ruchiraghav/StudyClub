import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Register from './components/Register.jsx';
import Navbar from './components/Navbar.jsx';
import Login from './components/Login.jsx';
import JoinClub from "./components/Joinclub.jsx";
import CreateClub from "./components/Createclub.jsx";
import ClubsList from "./components/ClubsList.jsx";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
         <Route path="/join" element={<JoinClub />} />
         <Route path="/create-club" element={<CreateClub />} />
         <Route path="/clubs" element={<ClubsList />} />
      </Routes>
    </>
  );
}

export default App;


