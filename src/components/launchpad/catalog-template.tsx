"use client";

import { Download } from "lucide-react";
import { Button } from "@medialane/ui/button";

const TEMPLATE = [
  "name,description,ip_type,file,image,Author",
  '"Quarterly report","Findings for the third quarter",Documents,report.pdf,cover.png,Ana',
  '"Street study",,Photography,street.jpg,,Rui',
].join("\n");

function downloadTemplate() {
  const url = URL.createObjectURL(new Blob([TEMPLATE], { type: "text/csv" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "catalog.csv";
  a.click();
  URL.revokeObjectURL(url);
}

export function CatalogTemplateButton() {
  return (
    <Button variant="outline" size="sm" onClick={downloadTemplate}>
      <Download className="mr-2 h-4 w-4" />
      Download the template
    </Button>
  );
}
