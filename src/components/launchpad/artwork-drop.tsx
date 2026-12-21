"use client";

import { FileInput } from "@medialane/ui";
import { acceptFor } from "@medialane/ui/utils/upload-limits";
import Image from "next/image";
import { Upload } from "lucide-react";

export function ArtworkDrop({
  preview,
  onChoose,
  disabled,
  label = "Artwork",
}: {
  preview: string | null;
  onChoose: (file: File | undefined) => void;
  disabled: boolean;
  label?: string;
}) {
  return (
    <label
      className="relative flex h-32 w-32 shrink-0 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border-2 border-dashed border-border text-center transition-colors hover:border-primary/50"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        onChoose(e.dataTransfer.files?.[0]);
      }}
    >
      <FileInput accept={acceptFor("image")} disabled={disabled} onChange={(e) => onChoose(e.target.files?.[0])} />
      {preview ? (
        <Image src={preview} alt="" fill sizes="128px" className="rounded-[10px] object-cover" />
      ) : (
        <span className="flex flex-col items-center gap-1.5 text-muted-foreground">
          <Upload className="h-5 w-5" />
          {label}
        </span>
      )}
    </label>
  );
}
