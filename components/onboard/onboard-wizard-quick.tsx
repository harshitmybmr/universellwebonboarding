"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { OnboardProgress } from "./onboard-progress";
import { StepBusinessBasics } from "./step-business-basics";
import { StepOperationsAndChallenges } from "./step-operations-and-challenges";
import { StepGoalsAndReview } from "./step-goals-and-review";
import type { OnboardAnswers } from "@/lib/onboard-types";
import { generateRecommendations } from "@/lib/recommendations";
import { getLandingPreset, type LandingId } from "@/lib/landing-config";

const STORAGE_KEY = "universell-onboard-quick-state";

const STEPS = [
  { id: 1, name: "Business" },
  { id: 2, name: "Operations & Challenges" },
  { id: 3, name: "Goals & Review" },
];

function getInitialAnswers(landing: LandingId): OnboardAnswers {
  const preset = getLandingPreset(landing);
  return {
    businessName: "",
    industry: "",
    businessSize: "",
    sellsProducts: false,
    offersServices: false,
    hasPhysicalStore: false,
    sellsOnline: "",
    hasEmployees: false,
    painPoints: preset.defaultPainPoints,
    goals: preset.defaultGoals,
    ...preset.defaultAnswers,
  };
}

interface OnboardWizardQuickProps {
  landing?: LandingId;
}

export function OnboardWizardQuick({ landing = "general" }: OnboardWizardQuickProps) {
  const router = useRouter();
  const preset = getLandingPreset(landing);

  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<OnboardAnswers>(() =>
    getInitialAnswers(landing)
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.answers) setAnswers(parsed.answers);
        if (parsed.step) setCurrentStep(parsed.step);
      }
    } catch {
      // ignore
    }
  }, []);

  const persist = useCallback(
    (newAnswers: OnboardAnswers, step: number) => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ answers: newAnswers, step })
        );
      } catch {
        // ignore
      }
    },
    []
  );

  const updateAnswers = (partial: Partial<OnboardAnswers>) => {
    const updated = { ...answers, ...partial };
    setAnswers(updated);
    persist(updated, currentStep);
  };

  const nextStep = () => {
    const next = Math.min(currentStep + 1, STEPS.length);
    setCurrentStep(next);
    persist(answers, next);
  };

  const prevStep = () => {
    const prev = Math.max(currentStep - 1, 1);
    setCurrentStep(prev);
    persist(answers, prev);
  };

  const goToStep = (step: number) => {
    if (step >= 1 && step <= STEPS.length) {
      setCurrentStep(step);
      persist(answers, step);
    }
  };

  const handleSkipStep2 = () => {
    const preset = getLandingPreset(landing);
    const updated = {
      ...answers,
      painPoints: preset.defaultPainPoints,
    };
    setAnswers(updated);
    persist(updated, 3);
    setCurrentStep(3);
  };

  const handleSkipStep3 = () => {
    handleGenerate({
      ...answers,
      goals: getLandingPreset(landing).defaultGoals,
    });
  };

  const handleGenerate = (finalAnswers?: OnboardAnswers) => {
    const data = finalAnswers ?? answers;
    const landingHint =
      landing !== "general"
        ? (landing as "esign" | "ecommerce" | "invoices")
        : undefined;
    const recommendations = generateRecommendations(data, landingHint);
    const state = {
      answers: data,
      recommendations,
      moduleProgress: {} as Record<string, { stepsCompleted: string[] }>,
    };
    localStorage.setItem("universell-onboard-result", JSON.stringify(state));
    router.push("/dashboard/setup");
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <StepBusinessBasics
            data={answers}
            onUpdate={updateAnswers}
            onNext={nextStep}
          />
        );
      case 2:
        return (
          <StepOperationsAndChallenges
            data={answers}
            onUpdate={updateAnswers}
            onNext={nextStep}
            onBack={prevStep}
            onSkip={handleSkipStep2}
          />
        );
      case 3:
        return (
          <StepGoalsAndReview
            data={answers}
            onUpdate={updateAnswers}
            onGenerate={() => handleGenerate()}
            onBack={prevStep}
            onSkip={handleSkipStep3}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero / value messaging */}
      <div className="text-center space-y-2 px-4">
        <h1 className="text-lg font-semibold text-foreground">
          {preset.heroHeadline}
        </h1>
        <p className="text-sm text-muted-foreground max-w-md mx-auto">
          {preset.heroSubtext ??
            "Answer a few questions to get a personalized dashboard—no setup guesswork."}
        </p>
      </div>

      <OnboardProgress
        steps={STEPS}
        currentStep={currentStep}
        onStepClick={goToStep}
      />
      <div className="bg-card rounded-xl border shadow-sm">{renderStep()}</div>
    </div>
  );
}
