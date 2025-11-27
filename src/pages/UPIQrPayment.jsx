import React from "react"; const UPIQrPayment = () => { const handlePaid = () => { alert("✅ Payment Received!\nThank you for completing your UPI payment."); }; return (
<div className="pt-28 px-6 flex justify-center">
    <div className="bg-white p-6 shadow-lg rounded-xl w-full max-w-md text-center">
        <h1 className="text-2xl font-bold mb-4">UPI Payment</h1>
        <p className="text-gray-600 mb-4">Scan the QR Code to Pay</p>

        <img src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=freshmart@upi" alt="UPI QR Code" className="mx-auto mb-4 border rounded-lg shadow" />

        <p className="text-gray-700 font-semibold">
            UPI ID: <span className="text-blue-600">freshmart@upi</span>
        </p>

        <button onClick={handlePaid} className="mt-6 bg-green-600 text-white w-full py-2 rounded-lg hover:bg-green-700 transition">
          I Have Paid
        </button>
    </div>
</div>
); }; export default UPIQrPayment;