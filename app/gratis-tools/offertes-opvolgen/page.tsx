import { FollowUpRadar } from "@/components/tools/follow-up-radar";
import { ToolPage } from "@/components/tools/tool-page";
import { metadataForPath } from "@/content/seo";

export const metadata = metadataForPath("/gratis-tools/offertes-opvolgen/");

export default function Page() {
  return <ToolPage slug="offertes-opvolgen"><FollowUpRadar /></ToolPage>;
}
