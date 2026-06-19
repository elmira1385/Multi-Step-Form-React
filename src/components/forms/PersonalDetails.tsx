import React from "react";

const PersonalDetails = () => {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="text-2xl font-bold ">Personal Details</h2>
      <label htmlFor="">Full Name</label>
      <input
        type="text"
        placeholder="Full Name"
        className="w-full border border-gray-300 rounded-lg p-3  focus:outline-none focus:ring-2 focus:ring-green-500"
      />
      <label htmlFor="">Phone</label>

      <input
        type="text"
        placeholder="(555) 123-4567"
        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-green-500"
      />
    </div>
  );
};

export default PersonalDetails;
