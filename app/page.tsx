import { AiHomepage } from "@/components/ai-homepage";
import { JsonLd } from "@/components/json-ld";
import { homepageFaqs } from "@/content/offer";
import { getSeoRoute, metadataForPath } from "@/content/seo";
import { faqSchema, graphSchema, packageServiceSchemas, webPageSchema } from "@/schemas/seo";

export const metadata = metadataForPath("/");

export default function HomePage() {
  const seo = getSeoRoute("/")!;
  const schema = graphSchema([
    webPageSchema({ path: "/", name: seo.title, description: seo.description }),
    ...packageServiceSchemas(),
    faqSchema(homepageFaqs, "/")
  ]);

  return (
    <>
      <JsonLd data={schema} />
      <AiHomepage />
    </>
  );
}
