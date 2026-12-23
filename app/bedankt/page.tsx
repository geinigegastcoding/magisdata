import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { metadataForPath } from "@/content/seo";

export const metadata = metadataForPath("/bedankt/");

export default function ThanksPage() {
  return (
    <main className="grid min-h-[62vh] place-items-center bg-blue-soft px-6 py-24 text-center">
      <div>
        <CheckCircle2 aria-hidden="true" className="mx-auto h-10 w-10 text-blue" strokeWidth={1.6} />
        <h1 className="mt-6 text-balance text-[2.8rem] font-medium leading-none tracking-[-0.07em] text-navy sm:text-[4.8rem]">Bedankt voor je bericht.</h1>
        <p className="mx-auto mt-5 max-w-md leading-7 text-muted">We lezen je vraag en reageren meestal binnen een werkdag.</p>
        <Link className="text-link mt-8" href="/">Terug naar de homepage <ArrowRight aria-hidden="true" size={17} /></Link>
      </div>
    </main>
  );
}
