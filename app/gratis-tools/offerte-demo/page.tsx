import { QuoteDemo } from "@/components/tools/quote-demo";
import { ToolPage } from "@/components/tools/tool-page";
import { metadataForPath } from "@/content/seo";

export const metadata = metadataForPath("/gratis-tools/offerte-demo/");

export default function Page() {
  return <ToolPage slug="offerte-demo"><QuoteDemo /></ToolPage>;
}
