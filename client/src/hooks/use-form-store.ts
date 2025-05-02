import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { FormData, formSteps, defaultFormData } from '@/types/form';

interface FormStore {
  currentStep: number;
  formData: FormData;
  isSubmitting: boolean;
  isComplete: boolean;
  applicationId: number | null;
  setCurrentStep: (step: number) => void;
  updateFormData: <T extends keyof FormData>(
    step: T,
    data: Partial<FormData[T]>
  ) => void;
  resetForm: () => void;
  nextStep: () => void;
  prevStep: () => void;
  setSubmitting: (isSubmitting: boolean) => void;
  setComplete: (isComplete: boolean) => void;
  setApplicationId: (id: number | null) => void;
}

export const useFormStore = create<FormStore>()(
  persist(
    (set, get) => ({
      currentStep: 1,
      formData: defaultFormData,
      isSubmitting: false,
      isComplete: false,
      applicationId: null,
      setCurrentStep: (step) => {
        // Only allow steps that exist
        if (step >= 1 && step <= formSteps.length) {
          set({ currentStep: step });
        }
      },
      updateFormData: (step, data) => {
        set((state) => ({
          formData: {
            ...state.formData,
            [step]: {
              ...state.formData[step],
              ...data,
            },
          },
        }));
      },
      resetForm: () => {
        set({
          currentStep: 1,
          formData: defaultFormData,
          isSubmitting: false,
          isComplete: false,
          applicationId: null,
        });
      },
      nextStep: () => {
        const { currentStep } = get();
        if (currentStep < formSteps.length) {
          set({ currentStep: currentStep + 1 });
        }
      },
      prevStep: () => {
        const { currentStep } = get();
        if (currentStep > 1) {
          set({ currentStep: currentStep - 1 });
        }
      },
      setSubmitting: (isSubmitting) => set({ isSubmitting }),
      setComplete: (isComplete) => set({ isComplete }),
      setApplicationId: (applicationId) => set({ applicationId }),
    }),
    {
      name: 'leap-application-form', // name of the item in localStorage
      partialize: (state) => ({
        currentStep: state.currentStep,
        formData: state.formData,
        applicationId: state.applicationId,
        isComplete: state.isComplete,
      }),
    }
  )
);
