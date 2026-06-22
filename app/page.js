"use client";
import { useState } from "react";
import Step1 from "./_components/Step1";
import Step2 from "./_components/Step2";
import Step3 from "./_components/Step3";

export default function Home() {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-[#EBEBEB] flex items-center justify-center">
      {step === 1 && <Step1 onNext={() => setStep(2)} />}
      {step === 2 && (
        <Step2 onBack={() => setStep(1)} onNext={() => setStep(3)} />
      )}
      {step === 3 && <Step3 onBack={() => setStep(2)} />}
    </div>
  );
}
