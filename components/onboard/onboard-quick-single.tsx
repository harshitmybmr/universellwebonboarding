"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type {
  OnboardAnswers,
  Industry,
  BusinessSize,
  ThreeWay,
} from "@/lib/onboard-types";
import { INDUSTRIES, BUSINESS_SIZES } from "@/lib/onboard-types";
import { generateRecommendations } from "@/lib/recommendations";
import { getLandingPreset, type LandingId } from "@/lib/landing-config";
import {
  Building2,
  Sparkles,
  Package,
  Scissors,
  Store,
  Globe,
  Users,
  UserCog,
  Megaphone,
  CreditCard,
  Zap,
  Heart,
  Truck,
  BarChart3,
  FileSignature,
  Calendar,
  TrendingUp,
  ArrowRight,
  Loader2,
  PenLine,
  Smartphone,
  Shield,
  GripVertical,
  Eye,
  Link2,
  Layout,
  ShoppingBag,
  QrCode,
  Palette,
  Check,
  Lock,
  Wifi,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CHALLENGES = [
  { id: "inventory", label: "Inventory tracking", icon: Package },
  { id: "crm", label: "Customer management", icon: Users },
  { id: "marketing", label: "Marketing campaigns", icon: Megaphone },
  { id: "payments", label: "Payments & invoicing", icon: CreditCard },
  { id: "employees", label: "Employees & schedules", icon: UserCog },
  { id: "online", label: "Online presence", icon: Globe },
  { id: "loyalty", label: "Customer loyalty", icon: Heart },
  { id: "orders", label: "Order fulfillment", icon: Truck },
  { id: "analytics", label: "Business analytics", icon: BarChart3 },
  { id: "agreements", label: "Contracts & e-sign", icon: FileSignature },
  { id: "appointments", label: "Appointment booking", icon: Calendar },
];

const GOAL_OPTIONS = [
  { id: "sales", label: "Increase sales" },
  { id: "customers", label: "Grow customer base" },
  { id: "efficiency", label: "Improve efficiency" },
  { id: "online-store", label: "Launch online store" },
  { id: "loyalty", label: "Build loyalty" },
  { id: "automate", label: "Automate tasks" },
  { id: "data", label: "Understand data" },
  { id: "team", label: "Manage team" },
];

const GOAL_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  sales: TrendingUp,
  customers: Users,
  efficiency: Zap,
  "online-store": Globe,
  loyalty: Heart,
  automate: Zap,
  data: BarChart3,
  team: Users,
};

const STORAGE_KEY = "universell-onboard-quick-state";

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

interface Props {
  landing?: LandingId;
}

export function OnboardQuickSingle({ landing = "general" }: Props) {
  const router = useRouter();
  const preset = getLandingPreset(landing);

  const [answers, setAnswers] = useState<OnboardAnswers>(() =>
    getInitialAnswers(landing)
  );
  const [isGenerating, setIsGenerating] = useState(false);

  const updateAnswers = (partial: Partial<OnboardAnswers>) => {
    setAnswers((prev) => ({ ...prev, ...partial }));
  };

  const togglePainPoint = (id: string) => {
    const next = answers.painPoints.includes(id)
      ? answers.painPoints.filter((p) => p !== id)
      : [...answers.painPoints, id];
    updateAnswers({ painPoints: next });
  };

  const toggleGoal = (id: string) => {
    const next = answers.goals.includes(id)
      ? answers.goals.filter((g) => g !== id)
      : [...answers.goals, id];
    updateAnswers({ goals: next });
  };

  const handleSubmit = () => {
    setIsGenerating(true);
    const landingHint =
      landing !== "general"
        ? (landing as "esign" | "ecommerce" | "invoices")
        : undefined;
    const recommendations = generateRecommendations(answers, landingHint);
    const state = {
      answers,
      recommendations,
      moduleProgress: {} as Record<string, { stepsCompleted: string[] }>,
    };
    localStorage.setItem("universell-onboard-result", JSON.stringify(state));
    setTimeout(() => router.push("/dashboard/setup"), 800);
  };

  const handleSkip = () => {
    const withDefaults = {
      ...answers,
      businessName: answers.businessName || "My Business",
      painPoints: preset.defaultPainPoints,
      goals: preset.defaultGoals,
      ...preset.defaultAnswers,
    };
    setIsGenerating(true);
    const landingHint =
      landing !== "general"
        ? (landing as "esign" | "ecommerce" | "invoices")
        : undefined;
    const recommendations = generateRecommendations(withDefaults, landingHint);
    const state = {
      answers: withDefaults,
      recommendations,
      moduleProgress: {} as Record<string, { stepsCompleted: string[] }>,
    };
    localStorage.setItem("universell-onboard-result", JSON.stringify(state));
    setTimeout(() => router.push("/dashboard/setup"), 800);
  };

  const isValid =
    answers.businessName.trim() && answers.industry && answers.businessSize;

  if (isGenerating) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] py-16 px-4">
        <div className="relative mb-6">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <div className="absolute -inset-1 rounded-2xl border-2 border-primary/20 animate-pulse" />
        </div>
        <h2 className="text-xl font-semibold mb-1">Building your dashboard</h2>
        <p className="text-sm text-muted-foreground mb-4">
          Preparing your customized module recommendations...
        </p>
        <Loader2 className="w-6 h-6 text-primary animate-spin" />
      </div>
    );
  }

  const showLandingInfographic = landing === "esign" || landing === "ecommerce";

  return (
    <div className={cn("w-full", showLandingInfographic ? "" : "max-w-4xl mx-auto")}>
      <div
        className={cn(
          showLandingInfographic ? "lg:grid lg:grid-cols-2 lg:items-start lg:gap-10 xl:gap-16" : "space-y-6"
        )}
      >
        {/* Form column (left when landing infographic shown) */}
        <div className={cn(showLandingInfographic && "min-w-0", showLandingInfographic && "lg:order-1")}>
          {/* Hero - compact when infographic shown */}
          <div className={cn("mb-8", showLandingInfographic ? "text-left" : "text-center mb-10")}>
            <h1 className="text-2xl font-bold tracking-tight mb-2">
              {preset.heroHeadline}
            </h1>
            <p
              className={cn(
                "text-base text-muted-foreground leading-relaxed",
                showLandingInfographic ? "" : "max-w-md mx-auto"
              )}
            >
              {preset.heroSubtext ??
                "Share a few details about your business and the challenges you face. We'll create a personalized dashboard with the right tools for you."}
            </p>
          </div>

          {/* Single form card */}
          <div className="bg-card rounded-2xl border shadow-sm overflow-hidden">
            <div className="p-6 sm:p-8 space-y-8">
          {/* Business */}
          <section className="space-y-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-primary" />
                <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                  Your business
                </h2>
              </div>
              <p className="text-sm text-muted-foreground">
                We use this to tailor module recommendations for your industry and size.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2 space-y-2">
                <Label className="text-sm">Business name</Label>
                <Input
                  placeholder="e.g. Sunrise Cafe & Bakery"
                  value={answers.businessName}
                  onChange={(e) => updateAnswers({ businessName: e.target.value })}
                  className="h-10"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Team size</Label>
                <Select
                  value={answers.businessSize}
                  onValueChange={(v) =>
                    updateAnswers({ businessSize: v as BusinessSize })
                  }
                >
                  <SelectTrigger className="h-10">
                    <SelectValue placeholder="Select size" />
                  </SelectTrigger>
                  <SelectContent>
                    {BUSINESS_SIZES.map((s) => (
                      <SelectItem key={s.value} value={s.value}>
                        {s.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-sm">Industry</Label>
              <Select
                value={answers.industry}
                onValueChange={(v) =>
                  updateAnswers({ industry: v as Industry })
                }
              >
                <SelectTrigger className="h-10">
                  <SelectValue placeholder="Select your industry" />
                </SelectTrigger>
                <SelectContent>
                  {INDUSTRIES.map((i) => (
                    <SelectItem key={i.value} value={i.value}>
                      {i.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </section>

          {/* Operations - compact pills */}
          <section className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                How you operate
              </h2>
              <p className="text-sm text-muted-foreground">
                Select all that apply. This helps us understand your day-to-day setup.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Pill
                active={answers.sellsProducts}
                onClick={() =>
                  updateAnswers({ sellsProducts: !answers.sellsProducts })
                }
              >
                <Package className="w-4 h-4 shrink-0" />
                Products
              </Pill>
              <Pill
                active={answers.offersServices}
                onClick={() =>
                  updateAnswers({ offersServices: !answers.offersServices })
                }
              >
                <Scissors className="w-4 h-4 shrink-0" />
                Services
              </Pill>
              <Pill
                active={answers.hasPhysicalStore}
                onClick={() =>
                  updateAnswers({
                    hasPhysicalStore: !answers.hasPhysicalStore,
                  })
                }
              >
                <Store className="w-4 h-4 shrink-0" />
                Store
              </Pill>
              <Pill
                active={answers.hasEmployees}
                onClick={() =>
                  updateAnswers({ hasEmployees: !answers.hasEmployees })
                }
              >
                <Users className="w-4 h-4 shrink-0" />
                Employees
              </Pill>
              <span className="inline-flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Online:</span>
                <ThreeWayPills
                  value={answers.sellsOnline}
                  onChange={(v) => updateAnswers({ sellsOnline: v })}
                />
              </span>
            </div>
          </section>

          {/* Challenges */}
          <section className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                What challenges do you face?
              </h2>
              <p className="text-sm text-muted-foreground">
                Select the areas where you need the most support. We'll prioritize the right modules for you.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {CHALLENGES.map((c) => {
                const Icon = c.icon;
                const active = answers.painPoints.includes(c.id);
                return (
                  <Pill
                    key={c.id}
                    active={active}
                    onClick={() => togglePainPoint(c.id)}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {c.label}
                  </Pill>
                );
              })}
            </div>
          </section>

          {/* Goals */}
          <section className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                What are your top goals?
              </h2>
              <p className="text-sm text-muted-foreground">
                We'll align your setup with what you want to achieve in the coming months.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {GOAL_OPTIONS.map((g) => {
                const GoalIcon = GOAL_ICONS[g.id] || Zap;
                return (
                  <Pill
                    key={g.id}
                    active={answers.goals.includes(g.id)}
                    onClick={() => toggleGoal(g.id)}
                  >
                    <GoalIcon className="w-4 h-4 shrink-0" />
                    {g.label}
                  </Pill>
                );
              })}
            </div>
          </section>
            </div>

            {/* Actions */}
            <div className="border-t bg-muted/30 px-6 sm:px-8 py-5 flex flex-col sm:flex-row gap-4 sm:justify-between sm:items-center">
          <p className="text-sm text-muted-foreground">
            In a hurry?{" "}
            <button
              type="button"
              onClick={handleSkip}
              className="text-primary font-medium hover:underline underline-offset-2"
            >
              Skip and use smart defaults
            </button>
          </p>
          <Button
            onClick={handleSubmit}
            disabled={!isValid}
            size="lg"
            className="gap-2 font-semibold shrink-0"
          >
            See my personalized dashboard
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
        </div>

        {/* Landing infographic (right half when esign or ecommerce) */}
        {landing === "esign" && (
          <div className="lg:sticky lg:top-8 lg:order-2">
            <EsignInfographic />
          </div>
        )}
        {landing === "ecommerce" && (
          <div className="lg:sticky lg:top-8 lg:order-2">
            <EcommerceInfographic />
          </div>
        )}
      </div>
    </div>
  );
}

function EsignInfographic() {
  const stats = [
    { value: "100%", label: "Digital & paperless" },
    { value: "1M+", label: "Hours saved" },
    { value: "10x", label: "Faster signing" },
  ];

  const features = [
    {
      icon: GripVertical,
      title: "Drag-and-drop editor",
      desc: "Turn any document into a sign-ready contract in minutes.",
    },
    {
      icon: PenLine,
      title: "Branded signing experience",
      desc: "Your colors, logo, and identity—fully white-labeled.",
    },
    {
      icon: Smartphone,
      title: "Mobile optimized",
      desc: "Sign seamlessly on desktop, tablet, or smartphone.",
    },
    {
      icon: CreditCard,
      title: "Integrated payments",
      desc: "Collect payments as documents are signed—no separate links.",
    },
    {
      icon: Shield,
      title: "Chargeback reduction",
      desc: "Signed agreements tied directly to payment transactions.",
    },
  ];

  const flowSteps = [
    "Select a template or upload your document",
    "Add fields, pricing, and contract terms",
    "Send via email or secure link for signing",
    "Payment captures when the document is signed",
  ];

  return (
    <div className="bg-gradient-to-b from-primary/5 to-primary/10 rounded-2xl border border-primary/10 p-6 lg:p-8 space-y-6 lg:space-y-8 h-fit">
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-foreground">
          E-sign + payments in one flow
        </h2>
        <p className="text-sm text-muted-foreground">
          Create professional agreements in minutes. Sign and get paid—no separate steps.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 lg:gap-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-card rounded-xl border p-4 lg:p-5 text-center"
          >
            <p className="text-2xl lg:text-3xl font-bold text-primary">{s.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Flow */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
          E-sign + payment flow
        </h3>
        <ul className="space-y-2">
          {flowSteps.map((step, i) => (
            <li
              key={i}
              className="flex gap-2 text-sm text-muted-foreground"
            >
              <span className="shrink-0 w-5 h-5 rounded-full bg-primary/20 text-primary text-xs font-semibold flex items-center justify-center">
                {i + 1}
              </span>
              {step}
            </li>
          ))}
        </ul>
      </div>

      {/* Features */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
          Powerful signing tools
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="flex gap-3 p-3 lg:p-4 rounded-xl bg-card/80 border"
              >
                <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium">{f.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {f.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function EcommerceInfographic() {
  return (
    <div className="space-y-5 h-fit">
      {/* Hero card with store mockup */}
      <div className="relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/5 via-background to-primary/10 p-6 lg:p-8">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
        <div className="relative space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1">
            <ShoppingBag className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold text-primary uppercase tracking-wider">FastShop</span>
          </div>
          <h2 className="text-xl font-bold text-foreground leading-tight">
            Your store, live in seconds
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            No coding. No complexity. Launch a professional online store and start selling immediately.
          </p>
        </div>

        {/* Mini store preview mockup */}
        <div className="mt-6 rounded-xl border bg-card shadow-sm overflow-hidden">
          <div className="flex items-center gap-1.5 px-3 py-2 bg-muted/50 border-b">
            <div className="w-2 h-2 rounded-full bg-red-400/60" />
            <div className="w-2 h-2 rounded-full bg-yellow-400/60" />
            <div className="w-2 h-2 rounded-full bg-green-400/60" />
            <div className="ml-2 flex-1 h-4 rounded-md bg-muted/80 max-w-[140px]" />
          </div>
          <div className="p-3 space-y-2">
            <div className="h-16 rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 flex items-center justify-center">
              <span className="text-[10px] font-semibold text-primary/60 uppercase tracking-widest">Your Brand Banner</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-1.5">
                  <div className="h-10 rounded-md bg-muted/60" />
                  <div className="h-1.5 rounded-full bg-muted/40 w-3/4" />
                  <div className="h-1.5 rounded-full bg-primary/20 w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* How it works - vertical timeline */}
      <div className="rounded-2xl border bg-card p-5 lg:p-6">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
          How it works
        </h3>
        <div className="space-y-0">
          {[
            { icon: Zap, label: "Create your store", sub: "Sign up and go live instantly" },
            { icon: Palette, label: "Make it yours", sub: "Logo, banner, colors—live preview" },
            { icon: Package, label: "Add products", sub: "Sync inventory from Universell, Clover" },
            { icon: QrCode, label: "Share & sell", sub: "Link, QR code, social, email" },
          ].map((step, i, arr) => {
            const Icon = step.icon;
            return (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className="w-8 h-8 rounded-full bg-primary/10 border-2 border-primary/20 flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                  </div>
                  {i < arr.length - 1 && (
                    <div className="w-px flex-1 bg-primary/15 my-1" />
                  )}
                </div>
                <div className={cn("pb-4", i === arr.length - 1 && "pb-0")}>
                  <p className="text-sm font-medium text-foreground">{step.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{step.sub}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feature highlights - alternating accent cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-xl border bg-card p-4 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-green-500/10 flex items-center justify-center">
            <Eye className="w-4 h-4 text-green-600" />
          </div>
          <p className="text-sm font-medium">Live preview</p>
          <p className="text-xs text-muted-foreground leading-relaxed">See every edit before you publish</p>
        </div>
        <div className="rounded-xl border bg-card p-4 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
            <Truck className="w-4 h-4 text-blue-600" />
          </div>
          <p className="text-sm font-medium">Orders & shipping</p>
          <p className="text-xs text-muted-foreground leading-relaxed">One dashboard for every order</p>
        </div>
        <div className="rounded-xl border bg-card p-4 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
            <Layout className="w-4 h-4 text-purple-600" />
          </div>
          <p className="text-sm font-medium">Pro storefront</p>
          <p className="text-xs text-muted-foreground leading-relaxed">Custom domain & branded design</p>
        </div>
        <div className="rounded-xl border bg-card p-4 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
            <Link2 className="w-4 h-4 text-amber-600" />
          </div>
          <p className="text-sm font-medium">Sell everywhere</p>
          <p className="text-xs text-muted-foreground leading-relaxed">Social, email, SMS, QR code</p>
        </div>
      </div>

      {/* Trust bar */}
      <div className="rounded-xl border bg-muted/30 p-4 flex items-center gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center shrink-0">
            <Lock className="w-3.5 h-3.5 text-green-600" />
          </div>
          <div>
            <p className="text-xs font-medium text-foreground">Secure & always online</p>
            <p className="text-[11px] text-muted-foreground">SSL encrypted checkout, 24/7 hosting included</p>
          </div>
        </div>
        <div className="flex items-center gap-3 flex-1">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Wifi className="w-3.5 h-3.5 text-primary" />
          </div>
          <div>
            <p className="text-xs font-medium text-foreground">Integrations</p>
            <p className="text-[11px] text-muted-foreground">Clover, Piggy Bank, Universell Inventory</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Pill({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all",
        active
          ? "bg-primary text-primary-foreground shadow-sm"
          : "bg-muted/80 text-muted-foreground hover:bg-muted hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}

function ThreeWayPills({
  value,
  onChange,
}: {
  value: ThreeWay | "";
  onChange: (v: ThreeWay) => void;
}) {
  return (
    <span className="inline-flex gap-1 p-0.5 rounded-full bg-muted/80">
      {(["yes", "no", "planning"] as ThreeWay[]).map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={cn(
            "px-2.5 py-1 rounded-full text-xs font-medium transition-all",
            value === opt
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {opt === "yes" ? "Yes" : opt === "planning" ? "Planning" : "No"}
        </button>
      ))}
    </span>
  );
}
