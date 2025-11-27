import React, { useState } from "react";
import Logo from "../assets/Logo.png";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import CardComp from "./CardComp";
import { useSelector } from "react-redux";
import { HiMenuAlt1, HiMenuAlt3 } from "react-icons/hi";

const Navbar = ({ openLogin, openSignup }) => {
  const [isOpen, setIsOpen] = useState(false); // Cart Drawer
  const [isNavOpen, setIsNavOpen] = useState(false); // Mobile Nav
  const { cart } = useSelector((store) => store.cart);

  const onCloseCart = () => setIsOpen(false);

  // Prevent background scroll when cart is open
  isOpen
    ? (document.body.style.overflow = "hidden")
    : (document.body.style.overflow = "auto");

  return (
    <div>
      <div className="mx-auto flex justify-between items-center px-6 py-3 fixed top-0 z-20 bg-green-100 w-full shadow-xl">
        {/* Logo */}
        <Link to="/">
          <img src={Logo} alt="Logo" className="md:w-52 w-40" />
        </Link>

        {/* Desktop Menu */}
        <nav className="flex gap-5">
          <ul className="text-xl font-semibold md:flex items-center gap-7 hidden">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/shop">Shop</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/payment">Payment</Link></li>
          </ul>

          {/* Login / Signup Buttons */}
          <div className="hidden md:flex gap-4 items-center">
            <button onClick={openLogin} className="font-semibold">Login</button>
            <button
              onClick={openSignup}
              className="bg-green-600 px-3 py-1 rounded-md text-white font-semibold"
            >
              Sign Up
            </button>
          </div>

          {/* Cart Icon */}
          <div
            className="relative cursor-pointer"
            onClick={() => setIsOpen(true)}
          >
            <ShoppingCart className="w-6 h-6" />
            <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {cart.length}
            </span>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            {isNavOpen ? (
              <HiMenuAlt3
                className="h-7 w-7"
                onClick={() => setIsNavOpen(!isNavOpen)}
              />
            ) : (
              <HiMenuAlt1
                className="h-7 w-7"
                onClick={() => setIsNavOpen(!isNavOpen)}
              />
            )}
          </div>
        </nav>
      </div>

      {/* Mobile Dropdown Menu */}
      {isNavOpen && (
        <div className="md:hidden bg-white w-full shadow-md px-6 py-4 mt-16">
          <ul className="flex flex-col gap-4 text-xl font-semibold">
            <li><Link to="/" onClick={() => setIsNavOpen(false)}>Home</Link></li>
            <li><Link to="/shop" onClick={() => setIsNavOpen(false)}>Shop</Link></li>
            <li><Link to="/about" onClick={() => setIsNavOpen(false)}>About</Link></li>
            <li><Link to="/contact" onClick={() => setIsNavOpen(false)}>Contact</Link></li>
            <li><Link to="/payment" onClick={() => setIsNavOpen(false)}>Payment</Link></li>
          </ul>

          <div className="mt-4 flex flex-col gap-3">
            <button onClick={() => { openLogin(); setIsNavOpen(false); }} className="text-left font-semibold">
              Login
            </button>
            <button
              onClick={() => { openSignup(); setIsNavOpen(false); }}
              className="bg-green-600 text-white px-3 py-1 rounded-md w-fit"
            >
              Sign Up
            </button>
          </div>
        </div>
      )}

      {/* Cart Overlay */}
      {isOpen && (
        <div
          className="fixed top-0 left-0 w-full h-full bg-black/70 z-40"
          onClick={onCloseCart}
        ></div>
      )}
      <CardComp isOpen={isOpen} onClose={onCloseCart} />
    </div>
  );
};

export default Navbar;
