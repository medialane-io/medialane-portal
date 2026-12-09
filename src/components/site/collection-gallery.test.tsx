import { afterEach, expect, test } from "bun:test";
import { cleanup, render, screen } from "@testing-library/react";
import { CollectionGallery } from "./collection-gallery";

afterEach(cleanup);

test("links each collection and counts its items", () => {
  render(
    <CollectionGallery
      collections={[
        { name: "World Cup 2026", image: "/a.png", items: 1050, href: "https://medialane.io/collections/starknet/0x1" },
        { name: "One", image: "/b.png", items: 1, href: "https://medialane.io/collections/starknet/0x2" },
      ]}
    />,
  );
  const link = screen.getByRole("link", { name: /World Cup 2026/ });
  expect(link.getAttribute("href")).toBe("https://medialane.io/collections/starknet/0x1");
  expect(link.textContent).toContain("1,050 items");
  expect(screen.getByRole("link", { name: /One/ }).textContent).toContain("1 item");
});

test("leaves nothing behind when there are no collections", () => {
  const { container } = render(<CollectionGallery collections={[]} />);
  expect(container.innerHTML).toBe("");
});
