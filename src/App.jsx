import React from "react";
import { Routes, Route } from "react-router-dom";
import About from "./components/About";
import Packages from "./components/Packages";
import Contact from "./components/Contact";
import Booking from "./components/Booking";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";

export default function App() {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Hero />} />
      <Route path="/about" element={<About />} />
      <Route path="/packages" element={<Packages />} />
      <Route path="/Contact" element={<Contact />} />
      <Route path="/Booking" element={<Booking />} />
      </Routes></>
  );
}
