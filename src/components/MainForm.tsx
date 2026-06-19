import CreateAccount from "./forms/CreateAccount";
import { useCurrentStep } from "../store/useCurrentStep";
import type React from "react";
import PersonalDetails from "./forms/PersonalDetails";
import PaymentInformation from "./forms/PaymentInformation";
import ReviewAndConfirm from "./forms/ReviewAndConfirm";

interface TComponents {
  [key: number]: React.ReactNode;
}
const MainForm = () => {
  const { currentStep } = useCurrentStep();
  const eachOfForm: TComponents = {
    1: <CreateAccount/>,
    2: <PersonalDetails/>,
    3: <PaymentInformation/>,
    4: <ReviewAndConfirm/>,
  };
  return <>{eachOfForm[currentStep]}</>;
};

export default MainForm;
