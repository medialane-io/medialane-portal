"use client";

import { Download } from "lucide-react";
import { Button } from "@medialane/ui/button";
import { downloadFile } from "@/lib/download";

const TEMPLATE = [
  "name,description,ip_type,file,image,Author",
  '"Quarterly report","Findings for the third quarter",Documents,report.pdf,cover.png,Ana',
  '"Street study",,Photography,street.jpg,,Rui',
].join("\n");

const downloadTemplate = () => downloadFile("catalog.csv", "text/csv", TEMPLATE);

export function CatalogTemplateButton() {
  return (
    <Button variant="soft" size="sm" onClick={downloadTemplate}>
      <Download className="mr-2 h-4 w-4" />
      Download the template
    </Button>
  );
}
