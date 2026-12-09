import Image from "next/image";
import type { LiveCollection } from "@/lib/live-data";
import { TextLink } from "./content";

export function CollectionGallery({ collections, columns = 3 }: { collections: LiveCollection[]; columns?: 3 | 4 }) {
  if (collections.length === 0) return null;
  return (
    <ul className={`grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:gap-x-8 lg:gap-y-10 ${columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {collections.map((collection) => (
        <li key={collection.href}>
          <TextLink href={collection.href} className="block space-y-3">
            <span className="relative block aspect-square overflow-hidden rounded-2xl bg-foreground/[0.06]">
              <Image src={collection.image} alt="" fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-cover" />
            </span>
            <span className="block space-y-0.5">
              <span className="block truncate font-display text-lg font-semibold">{collection.name}</span>
              <span className="block text-[0.9375rem] text-foreground/70">
                {collection.items.toLocaleString("en-US")} {collection.items === 1 ? "item" : "items"}
              </span>
            </span>
          </TextLink>
        </li>
      ))}
    </ul>
  );
}
