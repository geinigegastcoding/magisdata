import Link from "next/link";
import { ArrowUpRight, Cable, Clock3, FileText, FolderOpen, Radar, ScrollText } from "lucide-react";
import { getTool, toolPath } from "@/content/tools";

const tiles = [
  { icon: FileText, slug: "offerte-demo" },
  { icon: Radar, slug: "offertes-opvolgen" },
  { icon: FolderOpen, slug: "klantdossier" },
  { icon: ScrollText, slug: "ai-spelregels" }
].map(({ icon, slug }) => ({ icon, title: getTool(slug).name, text: getTool(slug).tile, href: toolPath(slug) }));

export function ToolTiles({ compact = false }: { compact?: boolean }) {
  const items = [
    // Op de homepage alleen de drie delen van het systeem; de calculator staat daar al.
    ...(compact ? tiles.slice(0, 3) : tiles),
    { icon: Cable, title: "Koppelingen", text: "Kies je programma’s en zie wat er mogelijk wordt.", href: "/koppelingen/" },
    ...(compact ? [] : [{ icon: Clock3, title: "Tijdsbesparing", text: "Reken uit wat terugkerend werk je kost.", href: "/#rekenen" }])
  ];

  return (
    <div className={compact ? "tool-tiles is-compact" : "tool-tiles"} data-scroll-reveal>
      {items.map(({ icon: Icon, ...item }) => (
        <Link className="focus-ring" data-track-cta="tool-tegel" href={item.href} key={item.href}>
          <span><Icon aria-hidden="true" size={26} strokeWidth={1.6} /><ArrowUpRight aria-hidden="true" size={19} /></span>
          <strong>{item.title}</strong>
          <small>{item.text}</small>
        </Link>
      ))}
    </div>
  );
}
