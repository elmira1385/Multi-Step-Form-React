import React from "react";

const PaymentInformation = () => {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold">Payment Information</h2>
      <label htmlFor="">Card Number</label>

      <input
        type="text"
        placeholder="2565 2563 5879 5562"
        className="w-full border border-gray-300 rounded-lg p-3  focus:outline-none focus:ring-2 focus:ring-green-500"
      />
      <label htmlFor="">Expiry Date</label>

      <input
        type="text"
        placeholder="MM/YY"
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
      />
    </div>
  );
};

export default PaymentInformation;
