import React from "react"; const CardPayment = () => { return (
<div className="pt-28 px-6 flex justify-center">
    <div className="bg-white p-6 shadow-lg rounded-xl w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Card Payment</h1>

        <form className="space-y-4">
            <input type="text" placeholder="Card Holder Name" className="w-full p-2 border rounded" />

            <input type="text" placeholder="Card Number" maxLength="16" className="w-full p-2 border rounded" />

            <div className="flex gap-3">
                <input type="text" placeholder="MM/YY" className="w-1/2 p-2 border rounded" />
                <input type="password" placeholder="CVV" maxLength="3" className="w-1/2 p-2 border rounded" />
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded-lg">
            Pay Now
          </button>
        </form>
    </div>
</div>
); }; export default CardPayment;