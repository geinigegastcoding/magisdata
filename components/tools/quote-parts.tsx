import { formatAmount } from "@/lib/follow-up";
import type { Mark } from "@/lib/quote-demo";

export const euro = (amount: number) => `€ ${formatAmount(Math.round(amount * 100) / 100)}`;

/** De aanvraag met gemarkeerde diensten, klant en datum. */
export function MarkedText({ text, marks }: { text: string; marks: Mark[] }) {
  let cursor = 0;
  return (
    <p className="quote-read">
      {marks.map((mark, index) => {
        const before = text.slice(cursor, mark.start);
        cursor = mark.end;
        return (
          <span key={mark.start}>
            {before}
            <mark className={`is-${mark.kind}`} style={{ animationDelay: `${index * 140}ms` }}>{text.slice(mark.start, mark.end)}</mark>
          </span>
        );
      })}
      {text.slice(cursor)}
    </p>
  );
}
