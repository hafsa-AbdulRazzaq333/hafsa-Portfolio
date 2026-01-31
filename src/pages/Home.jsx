import React from "react";
import "./Home.css";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import About from "../components/About";
import Skills from "../components/Skills";
import Projsection from "../components/Projsection";
import Contactsection from "../components/Contactsection";

const Home = () => {
  return (
    <div className="home">
      <Navbar/>
      <Hero />
      <About/>
      <Skills/>
      <Projsection/>
      <Contactsection/>
    </div>
  );
};

export default Home;
