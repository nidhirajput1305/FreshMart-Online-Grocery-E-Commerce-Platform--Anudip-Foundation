import React, { useState } from "react"; import LoginForm from "./LoginFormjsx"; import SignUpForm from "./SignUp"; const UserAuthBox = ({ user }) => { const [loginOpen, setLoginOpen] = useState(false); const [signupOpen, setSignupOpen] = useState(false);
const isLoggedIn = !!user; return (
<div className="w-full">

    {/* If NOT logged in */} {!isLoggedIn && (
    <div className="bg-white p-4 rounded-md shadow flex flex-col gap-3">
        <h2 className="text-lg font-semibold">Welcome to FreshMart</h2>

        <button className="bg-green-600 text-white py-2 rounded-md" onClick={()=> setLoginOpen(true)}
          >
            Login
          </button>

        <button className="bg-gray-200 text-gray-800 py-2 rounded-md" onClick={()=> setSignupOpen(true)}
          >
            Create Account
          </button>
    </div>
    )} {/* LOGIN POPUP */} {loginOpen && (
    <LoginForm onClose={()=> setLoginOpen(false)} openSignup={() => { setLoginOpen(false); setSignupOpen(true); }} /> )} {/* SIGNUP POPUP */} {signupOpen && (
        <SignUpForm onClose={()=> setSignupOpen(false)} /> )}

</div>
); }; export default UserAuthBox;