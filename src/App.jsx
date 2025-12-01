import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header.jsx";
import "./Components/Header.css"; 
import Footer from "./Components/Footer.jsx";
import "./Components/Footer.css"; 
import About from "./Pages/About";
import Card from "./Components/Card.jsx";
import UserGreeting from "./Usergreeting.jsx";
import Login from "./Pages/Login.jsx";
import UserInfoProvider from "./Providers/UserInfoProviders.jsx";
import LinkProvider from "./Providers/LinkProvider.jsx";
import { Demo5 } from "./Pages/Demo5.jsx";

function App() {
  return (
    <>
    <BrowserRouter>
    <LinkProvider>
    <UserInfoProvider>
      <Header />

      

      <Routes>
      <Route path="/" element={<h2>Home Page</h2>} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<h2>Contact Page</h2>} />
<Route path="/card" element={<Card />} />
<Route path="/login" element={<Login />} />
<Route path="/demoer" element={<Demoer />} />
<Route path="/demo5" element={<Demo5 />}/>


      </Routes>
      
      <UserGreeting isLoggedIn={true} username="shantanu"/>
      <Footer />
      </UserInfoProvider>
      </LinkProvider>


    </BrowserRouter>
    </>

  );
}

export default App;
