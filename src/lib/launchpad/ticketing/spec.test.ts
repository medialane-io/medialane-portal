import { describe, expect, test } from "bun:test";
import { withPreset } from "@/lib/launchpad/terms";
import { ticketingRunSpec, existingChoice, ticketTerms, type TicketingForm } from "./spec";

const form: TicketingForm = {
  collection: {
    kind: "new",
    name: "Gala",
    symbol: "GALA",
    description: "Gala night",
    externalLink: "",
    image: new File(["c"], "cover.png", { type: "image/png" }),
  },
  name: "General admission",
  description: "Doors at 8",
  artwork: new File(["xyz"], "a.png", { type: "image/png" }),
  validFrom: "",
  validUntil: "",
  supply: "",
  recipients: ["ana@x.com", "bruno@x.com"],
  terms: { ...ticketTerms(), royalty: 5 },
};

describe("the run spec for a ticketing run", () => {
  test("carries the collection, the ticket, the artwork's identity and the recipients", () => {
    const spec = ticketingRunSpec(form);
    expect(spec.collection).toEqual({
      kind: "new",
      name: "Gala",
      symbol: "GALA",
      description: "Gala night",
      image: { name: "cover.png", size: 1, type: "image/png" },
    });
    expect(spec.name).toBe("General admission");
    expect(spec.description).toBe("Doors at 8");
    expect(spec.artwork).toEqual({ name: "a.png", size: 3, type: "image/png" });
    expect(spec.guests).toEqual(["ana@x.com", "bruno@x.com"]);
  });

  test("a ticket's rights come from its license", () => {
    expect(ticketingRunSpec({ ...form, terms: ticketTerms() }).terms).toEqual({
      licenseType: "All Rights Reserved",
      commercialUse: "No",
      derivatives: "Not Allowed",
      attribution: "Required",
      territory: "Worldwide",
      aiPolicy: "Not Allowed",
      royalty: 0,
      transferable: "Allowed",
    });
    const open = ticketingRunSpec({ ...form, terms: withPreset(ticketTerms(), "CC BY") }).terms;
    expect([open.commercialUse, open.derivatives]).toEqual(["Yes", "Allowed"]);
  });

  test("leaves out what was not entered", () => {
    const spec = ticketingRunSpec({ ...form, artwork: null });
    expect(Object.keys(spec)).not.toContain("artwork");
    expect(Object.keys(spec)).not.toContain("supply");
    expect(Object.keys(spec)).not.toContain("validFrom");
    expect(Object.keys(spec)).not.toContain("validUntil");
  });

  test("includes the supply and the validity window when entered", () => {
    const spec = ticketingRunSpec({ ...form, supply: "100", validFrom: "2026-10-01T20:00", validUntil: "2026-10-02T02:00" });
    expect(spec.supply).toBe(100);
    expect(spec.validFrom).toBe(Math.floor(new Date("2026-10-01T20:00").getTime() / 1000));
    expect(spec.validUntil).toBe(Math.floor(new Date("2026-10-02T02:00").getTime() / 1000));
  });

  test("an existing group is named by its address alone", () => {
    const indexed = { collectionId: "7", contractAddress: "0xabc", name: "Spring tour" };
    const pending = { collectionId: null, contractAddress: "0xabc", name: null };
    expect(existingChoice(indexed)).toEqual({ kind: "existing", contractAddress: "0xabc" });
    expect(existingChoice(pending)).toEqual({ kind: "existing", contractAddress: "0xabc" });
  });
});
