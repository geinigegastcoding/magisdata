import { LegalPage } from "@/components/legal-page";
import { terms } from "@/content/legal";
import { metadataForPath } from "@/content/seo";

export const metadata = metadataForPath("/algemene-voorwaarden/");

export default function TermsPage() {
  return <LegalPage content={terms} other={{ label: "Privacybeleid", href: "/privacybeleid/" }} path="/algemene-voorwaarden/" />;
}
