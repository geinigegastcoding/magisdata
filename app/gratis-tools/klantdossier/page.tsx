import { DossierDemo } from "@/components/tools/dossier-demo";
import { ToolPage } from "@/components/tools/tool-page";
import { metadataForPath } from "@/content/seo";

export const metadata = metadataForPath("/gratis-tools/klantdossier/");

export default function Page() {
  return <ToolPage slug="klantdossier"><DossierDemo /></ToolPage>;
}
