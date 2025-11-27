import React, { useState } from "react"; import { X } from "lucide-react"; const LoginForm = ({ onClose, openSignup }) => { const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const handleLogin = (e) => { e.preventDefault();
alert(`Logged in with ${email}`); onClose(); }; return (
<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white p-6 w-full max-w-md rounded-xl shadow-xl relative">
        <button className="absolute top-3 right-3 text-gray-600" onClick={onClose}>
          <X />
        </button>

        <h2 className="text-2xl font-bold text-center mb-4">Login</h2>

        <form className="flex flex-col gap-3" onSubmit={handleLogin}>
            <input type="email" placeholder="Email" className="p-2 border rounded-md" value={email} onChange={(e)=> setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" className="p-2 border rounded-md" value={password} onChange={(e)=> setPassword(e.target.value)} required />

            <button className="bg-green-600 text-white py-2 rounded-md font-semibold">
            Login
          </button>
        </form>

        <p className="mt-4 text-center text-gray-600">
            Don’t have an account?{" "}
            <button onClick={openSignup} className="text-blue-600 underline">
            Sign Up
          </button>
        </p>
    </div>
</div>
); }; export default LoginForm;