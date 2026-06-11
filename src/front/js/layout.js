import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./views/Home";
import Signup from "./views/Signup";
import Login from "./views/Login";
import Private from "./views/Private";

const Layout = () => (
  <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/private" element={<Private />} />
    </Routes>
  </BrowserRouter>
);

export default Layout;
