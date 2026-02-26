"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { OnboardAnswers } from "@/lib/onboard-types";
import {
  INDUSTRIES,
  BUSINESS_SIZES,
  PAIN_POINTS,
  GOALS,
} from "@/lib/onboard-types";
import {
  ArrowLeft,
  Sparkles,
  Loader2,
  Target,
  TrendingUp,
  UserPlus,
  Zap,
  ShoppingBag,
  Heart,
  Bot,
  PieChart,
  UsersRound,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  data: OnboardAnswers;
  onUpdate: (data: Partial<OnboardAnswers>) => void;
  onGenerate: () => void;
  onBack: () => void;
  onSkip?: () => void;
}

const GOAL_CARDS = [
  { id: "sales", label: "Increase Sales", icon: TrendingUp },
  { id: "customers", label: "Grow Customer Base", icon: UserPlus },
  { id: "efficiency", label: "Improve Efficiency", icon: Zap },
  { id: "online-store", label: "Launch Online Store", icon: ShoppingBag },
  { id: "loyalty", label: "Build Loyalty", icon: Heart },
  { id: "automate", label: "Automate Tasks", icon: Bot },
  { id: "data", label: "Understand Data", icon: PieChart },
  { id: "team", label: "Manage Team", icon: UsersRound },
];

export function StepGoalsAndReview({
  data,
  onUpdate,
  onGenerate,
  onBack,
  onSkip,
}: Props) {
  const [isGenerating, setIsGenerating] = useState(false);

  const toggleGoal = (id: string) => {
    const current = data.goals;
    const updated = current.includes(id)
      ? current.filter((g) => g !== id)
      : [...current, id];
    onUpdate({ goals: updated });
  };

  const industryLabel =
    INDUSTRIES.find((i) => i.value === data.industry)?.label || data.industry;
  const sizeLabel =
    BUSINESS_SIZES.find((s) => s.value === data.businessSize)?.label ||
    data.businessSize;
  const painLabels = data.painPoints.map(
    (id) => PAIN_POINTS.find((p) => p.id === id)?.label || id
  );
  const goalLabels = data.goals.map(
    (id) => GOALS.find((g) => g.id === id)?.label || id
  );

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      onGenerate();
    }, 1500);
  };

  const selectedCount = data.goals.length;

  if (isGenerating) {
    return (
      <div className="p-8 md:p-12 flex flex-col items-center justify-center min-h-[400px] space-y-6">
        <div className="relative">
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
            <Sparkles className="w-10 h-10 text-primary" />
          </div>
          <div className="absolute -inset-2 rounded-full border-2 border-primary/20 animate-ping" />
        </div>
        <div className="text-center space-y-2">
          <h2 className="text-xl font-bold">Setting up your dashboard...</h2>
          <p className="text-muted-foreground">
            Preparing your personalized recommendations...
          </p>
        </div>
        <Loader2 className="w-6 h-6 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 space-y-6 animate-fade-in-up max-h-[calc(100vh-16rem)] overflow-y-auto">
      {/* Goals section */}
      <div className="space-y-4">
        <div className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-500/10 flex items-center justify-center">
            <Target className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h2 className="text-xl font-bold">What are your top goals?</h2>
          <p className="text-muted-foreground text-sm">
            Select all that apply. We&apos;ll tailor your plan to achieve them.
          </p>
          {selectedCount > 0 && (
            <p className="text-xs font-medium text-primary">{selectedCount} selected</p>
          )}
        </div>
        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {GOAL_CARDS.map((item) => {
              const isSelected = data.goals.includes(item.id);
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleGoal(item.id)}
                  className={cn(
                    "relative flex items-start gap-3 p-3 rounded-xl border-2 text-left transition-all",
                    isSelected
                      ? "border-primary bg-primary/5 shadow-sm"
                      : "border-border hover:border-primary/30 hover:bg-muted/30"
                  )}
                >
                  <div
                    className={cn(
                      "shrink-0 w-8 h-8 rounded-lg flex items-center justify-center",
                      isSelected ? "bg-primary/20" : "bg-muted"
                    )}
                  >
                    <Icon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <p className="font-semibold text-sm leading-tight pt-1">{item.label}</p>
                  <div
                    className={cn(
                      "shrink-0 w-4 h-4 rounded-full border-2 absolute top-3 right-3 flex items-center justify-center",
                      isSelected ? "bg-primary border-primary" : "border-border"
                    )}
                  >
                    {isSelected && (
                      <Check className="w-2.5 h-2.5 text-primary-foreground" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Review summary */}
      <div className="space-y-4 pt-4 border-t">
        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wider">
          Your summary
        </h3>
        <div className="rounded-xl border p-4 space-y-3 text-sm">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{data.businessName || "—"}</Badge>
            <Badge variant="secondary">{industryLabel}</Badge>
            <Badge variant="secondary">{sizeLabel}</Badge>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.sellsProducts && <Badge variant="outline">Products</Badge>}
            {data.offersServices && <Badge variant="outline">Services</Badge>}
            {data.hasPhysicalStore && <Badge variant="outline">Store</Badge>}
            {data.sellsOnline === "yes" && <Badge variant="outline">Online</Badge>}
            {data.hasEmployees && <Badge variant="outline">Employees</Badge>}
          </div>
          {painLabels.length > 0 && (
            <div className="flex flex-wrap gap-1">
              <span className="text-muted-foreground text-xs">Challenges:</span>
              {painLabels.map((l, i) => (
                <Badge key={i} variant="outline" className="text-xs">
                  {l}
                </Badge>
              ))}
            </div>
          )}
          {goalLabels.length > 0 && (
            <div className="flex flex-wrap gap-1">
              <span className="text-muted-foreground text-xs">Goals:</span>
              {goalLabels.map((l, i) => (
                <Badge key={i} variant="outline" className="text-xs">
                  {l}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-center gap-3 pt-4 flex-wrap">
        <Button variant="outline" onClick={onBack} size="lg" className="px-6 gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        {onSkip && (
          <Button variant="ghost" onClick={onSkip} size="lg" className="px-6">
            Skip to dashboard
          </Button>
        )}
        <Button onClick={handleGenerate} size="lg" className="px-8 gap-2">
          <Sparkles className="w-4 h-4" />
          See My Recommendations
        </Button>
      </div>
    </div>
  );
}
