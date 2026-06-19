import React from "react";

const CreateAccount = () => {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold ">Create Account</h2>
      <label htmlFor="">Email</label>
      <input
        type="email"
        placeholder="you@example.com"
        className="w-full border border-gray-300 rounded-lg p-3  focus:outline-none focus:ring-2 focus:ring-green-500"
      />
      <label htmlFor="">Password</label>

      <input
        type="password"
        placeholder="Enter password"
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
      />
    </div>
  );
};

export default CreateAccount;
