import { create } from "zustand";

type TStep = {
  currentStep: number;
  setCurrentStep: (step: number) => void;
  totalStep: number;
};

export const useCurrentStep = create<TStep>()((set) => ({
  totalStep: 4,
  currentStep: 1,
  setCurrentStep: (step) => set({ currentStep: step }),
}));
