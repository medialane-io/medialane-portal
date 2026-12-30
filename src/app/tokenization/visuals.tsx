import type { CSSProperties } from "react";
import { AudioLines, Box, Braces, Database, FileText, Film, Image as ImageIcon, type LucideIcon } from "lucide-react";

/* Visuals that belong to the Tokenization page only. */

const tone = (hue: string) => ({ "--h": `var(--brand-${hue})` }) as CSSProperties;

const TILES: { label: string; icon: LucideIcon; hue: string; className: string }[] = [
  { label: "Images", icon: ImageIcon, hue: "blue", className: "col-span-2 row-span-2" },
  { label: "Audio", icon: AudioLines, hue: "purple", className: "" },
  { label: "Video", icon: Film, hue: "rose", className: "" },
  { label: "Documents", icon: FileText, hue: "maeve", className: "" },
  { label: "Data", icon: Database, hue: "orange", className: "row-span-2" },
  { label: "3D models", icon: Box, hue: "purple", className: "" },
  { label: "Software", icon: Braces, hue: "blue", className: "col-span-2" },
];

/** Every kind of digital work that can become an asset, as a mosaic of solid brand tiles. */
export function AssetMosaic() {
  return (
    <ul aria-label="Kinds of work that can be tokenized" className="grid w-full max-w-[34rem] auto-rows-[5.5rem] grid-cols-2 gap-3 sm:auto-rows-[6.5rem] sm:grid-cols-4">
      {TILES.map(({ label, icon: Icon, hue, className }) => (
        <li
          key={label}
          style={tone(hue)}
          className={`flex flex-col justify-between rounded-[1.4rem] bg-[hsl(var(--h))] p-4 text-white ${className}`}
        >
          <Icon aria-hidden className="h-6 w-6 opacity-90" strokeWidth={1.8} />
          <span className="font-display text-[1.05rem] font-semibold leading-tight">{label}</span>
        </li>
      ))}
    </ul>
  );
}
