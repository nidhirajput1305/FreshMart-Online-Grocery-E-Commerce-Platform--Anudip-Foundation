import React, { useState } from "react"; import { X } from "lucide-react"; const SignUpForm = ({ onClose }) => { const [name, setName] = useState(""); const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const handleSignUp
= (e) => { e.preventDefault(); alert(`Account created for ${name}`); onClose(); }; return (
<div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
    <div className="bg-white p-6 w-full max-w-md rounded-xl shadow-xl relative">
        <button className="absolute top-3 right-3" onClick={onClose}>
          <X />
        </button>

        <h2 className="text-2xl font-bold text-center mb-4">Create Account</h2>

        <form className="flex flex-col gap-3" onSubmit={handleSignUp}>
            <input className="border p-2 rounded-md" placeholder="Full Name" value={name} onChange={(e)=> setName(e.target.value)} required />
            <input className="border p-2 rounded-md" placeholder="Email" value={email} onChange={(e)=> setEmail(e.target.value)} required />
            <input className="border p-2 rounded-md" placeholder="Password" type="password" value={password} onChange={(e)=> setPassword(e.target.value)} required />

            <button className="bg-green-600 text-white py-2 rounded-md">
            Sign Up
          </button>
        </form>
    </div>
</div>
); }; export default SignUpForm;