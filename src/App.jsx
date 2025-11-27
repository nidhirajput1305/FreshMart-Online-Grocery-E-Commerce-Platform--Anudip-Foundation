import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LoginForm from "./pages/LoginForm";
import SignUpForm from "./pages/SignUpForm";

import Home from "./pages/Home";
import Shop from "./pages/Shop";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Payment from "./pages/Payment";
import Careers from "./pages/Careers";
import ApplyForm from "./pages/ApplyForm";
import UPIQrPayment from "./pages/UPIQrPayment";
import CardPayment from "./pages/CardPayment";
import WalletPayment from "./pages/WalletPayment";
import CODPayment from "./pages/CODPayment";

const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  const openLogin = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  const openSignup = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  return (
    <BrowserRouter>
      <Navbar openLogin={openLogin} openSignup={openSignup} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/apply" element={<ApplyForm />} />
        <Route path="/payment/upi" element={<UPIQrPayment />} />
        <Route path="/payment/card" element={<CardPayment />} />
        <Route path="/payment/wallet" element={<WalletPayment />} />
        <Route path="/payment/cod" element={<CODPayment />} />
      </Routes>

      <Footer />

      {showLogin && (
        <LoginForm onClose={() => setShowLogin(false)} openSignup={openSignup} />
      )}

      {showSignup && (
        <SignUpForm onClose={() => setShowSignup(false)} openLogin={openLogin} />
      )}
    </BrowserRouter>
  );
};

export default App;
