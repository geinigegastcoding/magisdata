import { AiLandingRoute, aiLandingMetadata } from "@/components/ai-landing-page";

export const metadata = aiLandingMetadata("ai-offerte-assistent");

export default function Page() {
  return <AiLandingRoute slug="ai-offerte-assistent" />;
}
