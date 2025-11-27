import React from "react"; const CODPayment = () => { const handleCOD = () => { alert("🎉 Your order is confirmed! You selected Cash on Delivery."); }; return (
<div className="pt-28 px-6 flex justify-center">
    <div className="bg-white p-6 shadow-lg rounded-xl w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-3">Cash on Delivery</h1>
        <p className="text-gray-700 mb-4">
            Confirm your order. You will pay at the time of delivery.
        </p>

        <button onClick={handleCOD} className="bg-gray-900 text-white w-full py-2 rounded-lg hover:bg-black">
          Confirm COD Order
        </button>
    </div>
</div>
); }; export default CODPayment;