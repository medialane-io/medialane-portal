import { describe, expect, test } from "bun:test";
import { briefLink } from "./project-brief";

const empty = { need: "", size: "", date: "", details: "" };
const parts = (link: string) => {
  const query = new URLSearchParams(link.split("?")[1]);
  return { subject: query.get("subject"), body: query.get("body") };
};

describe("the project brief", () => {
  test("opens a message to the contact address", () => {
    expect(briefLink({ ...empty, need: "IP Ticketing" })).toStartWith("mailto:dao@medialane.org?subject=");
  });

  test("lists what was filled in, one per line", () => {
    const link = briefLink({ need: "IP Ticketing", size: "300 people", date: "March 2027", details: "A concert" });
    expect(parts(link)).toEqual({
      subject: "Project: IP Ticketing",
      body: "Service: IP Ticketing\r\nSize: 300 people\r\nDate: March 2027\r\n\r\nA concert",
    });
  });

  test("leaves out what is empty", () => {
    expect(parts(briefLink({ ...empty, size: " 20 items " }))).toEqual({ subject: "Project", body: "Size: 20 items" });
    expect(briefLink(empty)).toBe("mailto:dao@medialane.org?subject=Project");
  });

  test("keeps line breaks, ampersands and accents", () => {
    const link = briefLink({ ...empty, details: "Música & arte\nSão Paulo" });
    expect(link).toContain("M%C3%BAsica%20%26%20arte%0D%0AS%C3%A3o%20Paulo");
    expect(link).not.toContain("+");
  });
});
