import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Memories from "./components/Memories";
import LoveLetter from "./components/LoveLetter";
import LoveReasons from "./components/LoveReasons";
import Song from "./components/Song";
import Surprise from "./components/Surprise";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Memories />
      <LoveLetter />
      <LoveReasons />
      <Song />
      <Surprise />
      <Footer />
    </div>
  );
}
