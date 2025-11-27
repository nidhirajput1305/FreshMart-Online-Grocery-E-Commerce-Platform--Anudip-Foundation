import React from "react"; import { ShieldCheck, CreditCard, Smartphone, Wallet } from "lucide-react"; import { useNavigate } from "react-router-dom"; const Payment = () => { const navigate = useNavigate(); return (
<div className="pt-28 px-6 bg-gray-50 min-h-screen">
    <div className="max-w-4xl mx-auto">

        {/* Heading */}
        <h1 className="text-4xl font-bold text-green-700 text-center mb-4">
            Secure Payment
        </h1>
        <p className="text-center text-gray-600 text-lg mb-10">
            Choose your preferred payment method and complete your purchase safely.
        </p>

        {/* Main container */}
        <div className="flex flex-col md:flex-row gap-10 items-start justify-center">

            {/* Right Payment Options */}
            <div className="w-full bg-white p-8 rounded-lg shadow-lg border-t-4 border-green-600 md:max-w-md">
                <h2 className="text-2xl font-semibold mb-6 text-green-700">
                    Payment Options
                </h2>

                {/* UPI */}
                <button onClick={()=> navigate("/payment/upi")}
              className="w-full flex items-center gap-3 py-3 px-4 bg-green-600 text-white rounded-md mb-4 hover:bg-green-700 transition"
            >
              <Smartphone className="w-6 h-6" />
              Pay with UPI (GPay / PhonePe / Paytm)
            </button> {/* Card Payment */}
                <button onClick={()=> navigate("/payment/card")}
              className="w-full flex items-center gap-3 py-3 px-4 bg-blue-600 text-white rounded-md mb-4 hover:bg-blue-700 transition"
            >
              <CreditCard className="w-6 h-6" />
              Pay with Debit / Credit Card
            </button> {/* Wallet */}
                <button onClick={()=> navigate("/payment/wallet")}
              className="w-full flex items-center gap-3 py-3 px-4 bg-purple-600 text-white rounded-md mb-4 hover:bg-purple-700 transition"
            >
              <Wallet className="w-6 h-6" />
              Pay using Wallets
            </button> {/* COD */}
                <button onClick={()=> navigate("/payment/cod")}
              className="w-full flex items-center gap-3 py-3 px-4 bg-gray-800 text-white rounded-md hover:bg-black transition"
            >
              <ShieldCheck className="w-6 h-6" />
              Cash on Delivery (COD)
            </button>
            </div>

        </div>
    </div>
</div>
); }; export default Payment;