import { RulesGenerator } from "@/components/tools/rules-generator";
import { ToolPage } from "@/components/tools/tool-page";
import { metadataForPath } from "@/content/seo";

export const metadata = metadataForPath("/gratis-tools/ai-spelregels/");

export default function Page() {
  return <ToolPage slug="ai-spelregels"><RulesGenerator /></ToolPage>;
}
