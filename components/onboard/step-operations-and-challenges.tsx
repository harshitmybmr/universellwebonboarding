"use client";

import { Button } from "@/components/ui/button";
import type { OnboardAnswers, ThreeWay } from "@/lib/onboard-types";
import {
  ArrowRight,
  ArrowLeft,
  Package,
  Scissors,
  Store,
  Globe,
  Users,
  AlertTriangle,
  Megaphone,
  CreditCard,
  UserCog,
  Heart,
  Truck,
  BarChart3,
  FileSignature,
  Calendar,
  Check,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  data: OnboardAnswers;
  onUpdate: (data: Partial<OnboardAnswers>) => void;
  onNext: () => void;
  onBack: () => void;
  onSkip?: () => void;
}

const CHALLENGES = [
  { id: "inventory", label: "Inventory Tracking", icon: Package },
  { id: "crm", label: "Customer Management", icon: Users },
  { id: "marketing", label: "Marketing Campaigns", icon: Megaphone },
  { id: "payments", label: "Payments & Invoicing", icon: CreditCard },
  { id: "employees", label: "Employee & Schedules", icon: UserCog },
  { id: "online", label: "Online Presence", icon: Globe },
  { id: "loyalty", label: "Customer Loyalty", icon: Heart },
  { id: "orders", label: "Order Fulfillment", icon: Truck },
  { id: "analytics", label: "Business Analytics", icon: BarChart3 },
  { id: "agreements", label: "Contracts & e-sign", icon: FileSignature },
  { id: "appointments", label: "Appointment Scheduling", icon: Calendar },
];

function ToggleCard({
  icon,
  label,
  description,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-start gap-4 p-5 rounded-xl border-2 text-left transition-all w-full ${
        active
          ? "border-primary bg-primary/5 shadow-sm"
          : "border-border hover:border-primary/30 hover:bg-muted/50"
      }`}
    >
      <div
        className={`shrink-0 w-10 h-10 rounded-lg flex items-center justify-center ${
          active ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
        }`}
      >
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm">{label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>
      <div
        className={`shrink-0 w-5 h-5 rounded-full border-2 mt-0.5 transition-all ${
          active ? "border-primary bg-primary" : "border-border"
        }`}
      >
        {active && (
          <svg viewBox="0 0 20 20" fill="white" className="w-full h-full p-0.5">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </div>
    </button>
  );
}

function ThreeWayCard({
  icon,
  label,
  description,
  value,
  onChange,
}: {
  icon: React.ReactNode;
  label: string;
  description: string;
  value: ThreeWay | "";
  onChange: (value: ThreeWay) => void;
}) {
  return (
    <div className="p-5 rounded-xl border-2 border-border space-y-3">
      <div className="flex items-start gap-4">
        <div className="shrink-0 w-10 h-10 rounded-lg bg-muted text-muted-foreground flex items-center justify-center">
          {icon}
        </div>
        <div>
          <p className="font-semibold text-sm">{label}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
        </div>
      </div>
      <div className="flex gap-2 ml-14">
        {(["yes", "no", "planning"] as ThreeWay[]).map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
              value === opt
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            }`}
          >
            {opt === "yes" ? "Yes" : opt === "no" ? "No" : "Planning to"}
          </button>
        ))}
      </div>
    </div>
  );
}

export function StepOperationsAndChallenges({
  data,
  onUpdate,
  onNext,
  onBack,
  onSkip,
}: Props) {
  const togglePainPoint = (id: string) => {
    const current = data.painPoints;
    const updated = current.includes(id)
      ? current.filter((p) => p !== id)
      : [...current, id];
    onUpdate({ painPoints: updated });
  };

  const selectedCount = data.painPoints.length;

  return (
    <div className="p-6 md:p-10 space-y-8 animate-fade-in-up max-h-[calc(100vh-16rem)] overflow-y-auto">
      {/* Operations section */}
      <div className="space-y-4">
        <div className="text-center space-y-2">
          <h2 className="text-xl font-bold">How do you operate?</h2>
          <p className="text-muted-foreground text-sm">
            Help us understand your day-to-day business operations.
          </p>
        </div>
        <div className="max-w-lg mx-auto space-y-3">
          <ToggleCard
            icon={<Package className="w-5 h-5" />}
            label="Do you sell physical products?"
            description="Tangible goods that need inventory tracking"
            active={data.sellsProducts}
            onClick={() => onUpdate({ sellsProducts: !data.sellsProducts })}
          />
          <ToggleCard
            icon={<Scissors className="w-5 h-5" />}
            label="Do you offer services or appointments?"
            description="Bookable services like haircuts, consultations"
            active={data.offersServices}
            onClick={() => onUpdate({ offersServices: !data.offersServices })}
          />
          <ToggleCard
            icon={<Store className="w-5 h-5" />}
            label="Do you have a physical store location?"
            description="A brick-and-mortar location"
            active={data.hasPhysicalStore}
            onClick={() => onUpdate({ hasPhysicalStore: !data.hasPhysicalStore })}
          />
          <ThreeWayCard
            icon={<Globe className="w-5 h-5" />}
            label="Do you sell online?"
            description="E-commerce, online marketplace, or social selling"
            value={data.sellsOnline}
            onChange={(value) => onUpdate({ sellsOnline: value })}
          />
          <ToggleCard
            icon={<Users className="w-5 h-5" />}
            label="Do you have employees to manage?"
            description="Staff members who work in your business"
            active={data.hasEmployees}
            onClick={() => onUpdate({ hasEmployees: !data.hasEmployees })}
          />
        </div>
      </div>

      {/* Challenges section */}
      <div className="space-y-4 pt-4 border-t">
        <div className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 rounded-xl bg-orange-100 dark:bg-orange-500/10 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6 text-orange-600 dark:text-orange-400" />
          </div>
          <h2 className="text-xl font-bold">What challenges do you face?</h2>
          <p className="text-muted-foreground text-sm">
            Select all that apply. This helps us prioritize the right tools.
          </p>
          {selectedCount > 0 && (
            <p className="text-xs font-medium text-primary">{selectedCount} selected</p>
          )}
        </div>
        <div className="max-w-2xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {CHALLENGES.map((item) => {
              const isSelected = data.painPoints.includes(item.id);
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => togglePainPoint(item.id)}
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
                    {isSelected && <Check className="w-2.5 h-2.5 text-primary-foreground" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-3 pt-4 flex-wrap">
        <Button variant="outline" onClick={onBack} size="lg" className="px-6 gap-2">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        {onSkip && (
          <Button variant="ghost" onClick={onSkip} size="lg" className="px-6">
            Skip for now
          </Button>
        )}
        <Button
          onClick={onNext}
          size="lg"
          className="px-8 gap-2"
        >
          Continue
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
