import React from "react";

const ReviewAndConfirm = () => {
  return (
    <div className="flex flex-col gap-9">
      <h2 className="text-2xl font-bold ">Review & Confirm</h2>

      <div className="bg-gray-100 rounded-2xl py-10  flex flex-col gap-10 items-center justify-center">
        <p className="text-gray-600 ">
          Please review your information before submitting.
        </p>

        <div className="w-16 h-16 rounded-full bg-bg-green flex items-center justify-center text-white text-3xl">
          ✓
        </div>
      </div>
    </div>
  );
};

export default ReviewAndConfirm;
