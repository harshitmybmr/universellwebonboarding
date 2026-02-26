import { redirect } from "next/navigation";

const LANDING_QUICK = ["esign", "ecommerce", "invoices"];

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ landing?: string }>;
}) {
  const params = await searchParams;
  const landing = params.landing;

  if (landing && LANDING_QUICK.includes(landing.toLowerCase())) {
    redirect(`/onboard/quick?landing=${landing.toLowerCase()}`);
  }
  redirect("/onboard");
}
