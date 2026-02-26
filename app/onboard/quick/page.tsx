import { OnboardQuickSingle } from "@/components/onboard/onboard-quick-single";
import { parseLandingParam } from "@/lib/landing-config";

export const dynamic = "force-dynamic";

export default async function OnboardQuickPage({
  searchParams,
}: {
  searchParams: Promise<{ landing?: string }>;
}) {
  const params = await searchParams;
  const landing = parseLandingParam(params.landing ?? null);

  return <OnboardQuickSingle landing={landing} />;
}
