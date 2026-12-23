import { LegalPage } from "@/components/legal-page";
import { privacyPolicy } from "@/content/legal";
import { metadataForPath } from "@/content/seo";

export const metadata = metadataForPath("/privacybeleid/");

export default function PrivacyPage() {
  return <LegalPage content={privacyPolicy} other={{ label: "Algemene voorwaarden", href: "/algemene-voorwaarden/" }} path="/privacybeleid/" />;
}
