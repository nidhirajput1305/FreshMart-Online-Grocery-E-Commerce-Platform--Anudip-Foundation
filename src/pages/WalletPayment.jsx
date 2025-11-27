import React from "react"; const WalletPayment = () => { return (
<div className="pt-28 px-6 flex justify-center">
    <div className="bg-white p-6 shadow-lg rounded-xl w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Wallet Payment</h1>

        <div className="space-y-4">
            <button className="w-full py-2 bg-orange-500 text-white rounded-lg">
            Pay with Paytm Wallet
          </button>

            <button className="w-full py-2 bg-blue-700 text-white rounded-lg">
            Pay with PhonePe Wallet
          </button>

            <button className="w-full py-2 bg-yellow-500 text-white rounded-lg">
            Pay with Amazon Pay Wallet
          </button>
        </div>
    </div>
</div>
); }; export default WalletPayment;