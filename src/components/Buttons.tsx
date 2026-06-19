
import { useCurrentStep } from '../store/useCurrentStep';

const Buttons = () => {
  const{currentStep,setCurrentStep,totalStep}=useCurrentStep()
  return (
    <div className='flex gap-4 justify-between items-center '>
         <button
        disabled={currentStep === 1}
        onClick={() => {
          if (currentStep > 1) {
            setCurrentStep( currentStep-1);
          }
        }}
        className={` px-9 py-2 font-bold  rounded-xl ${currentStep === 1 ? "bg-gray-100 text-textGray-400 cursor-not-allowed" : "bg-bg-gray-200 text-black cursor-pointer"}`}
      >
        Previous
      </button>
      <button className='bg-bg-green px-11 py-2  font-bold text-white rounded-xl cursor-pointer'
        onClick={() => {
          if (currentStep < totalStep) {
            setCurrentStep(currentStep + 1);
          } else {
            alert("Form submitted successfully! 🎉");
            setCurrentStep(1);
          }
        }}
      >
        {currentStep < totalStep ? "Next!" : "Submit"}
      </button>
    </div>
  )
}

export default Buttons