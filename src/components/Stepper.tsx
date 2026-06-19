import { useState } from "react";
import type { IconType } from "react-icons";
import { FaUser } from "react-icons/fa";
import { FaFileAlt } from "react-icons/fa";
import { FaCreditCard } from "react-icons/fa";
import { FaCheck } from "react-icons/fa";
import { useCurrentStep } from "../store/useCurrentStep";

interface TItem {
  id: number;
  title: string;
  icon: IconType;
}
const Stepper = () => {
  const items: TItem[] = [
    {
      id: 1,
      title: "Account",
      icon: FaUser,
    },
    {
      id: 2,
      title: "Details",
      icon: FaFileAlt,
    },
    {
      id: 3,
      title: "Payment",
      icon: FaCreditCard,
    },
    {
      id: 4,
      title: "Review",
      icon: FaCheck,
    },
  ];
  const{currentStep,totalStep}=useCurrentStep()
  const progress = ((currentStep - 1) / (totalStep - 1)) * 100;
  return (
    <section className="flex flex-col relative">
      <div className="flex gap-4 justify-between items-center  p-4  z-40">
        {items.map((item) => {
          const Icons = item.icon;
          return (
            <div
              key={item.id}
              className="flex flex-col justify-center items-center gap-2 p-4 "
            >
              {item.id < currentStep ? (
                <div
                  className={`p-3 rounded-full ${item.id <= currentStep ? "bg-bg-green" : ""}`}
                >
                  <FaCheck
                    className={
                      item.id <= currentStep ? "text-white" : "text-gray-300"
                    }
                  />
                </div>
              ) : (
                <div
                  className={`p-3 rounded-full ${item.id === currentStep ? "bg-bg-green" : "bg-bg-gray-200"}`}
                >
                  <Icons
                    className={
                      item.id <= currentStep ? "text-white" : "text-textGray-400"
                    }
                  />
                </div>
              )}

              <p
                className={`text-sm ${item.id <= currentStep ? "text-bg-green" : "text-textGray-400"}`}
              >
                {item.title}
              </p>
            </div>
          );
        })}
      </div>
      <div
        style={{ width: `${progress}%` }}
        className="bg-bg-green h-1 rounded-full absolute bottom-20 left-0 transition-all z-10"
      ></div>
   
    </section>
  );
};

export default Stepper;
