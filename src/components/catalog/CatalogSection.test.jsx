// @vitest-environment jsdom

import {
  cleanup,
  render,
  screen,
  waitFor,
  within
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import CatalogSection from "./CatalogSection";

vi.mock("@/context/useAuth", () => ({
  useAuth: () => ({ isAdmin: true })
}));

const productsUrl = "https://fakestoreapi.com/products";
const categoriesUrl = `${productsUrl}/categories`;
const initialProduct = {
  id: 1,
  title: "Trail Backpack",
  category: "electronics",
  description: "A durable backpack.",
  image: "https://example.test/backpack.png",
  price: 19.99,
  rating: { rate: 4, count: 10 }
};
const otherProducts = [
  { ...initialProduct, id: 2, title: "Canvas Tote", price: 29.99 },
  { ...initialProduct, id: 3, title: "Travel Case", price: 39.99 },
  { ...initialProduct, id: 4, title: "Desk Lamp", category: "home", price: 49.99 },
  { ...initialProduct, id: 5, title: "Storage Box", category: "home", price: 59.99 },
  { ...initialProduct, id: 6, title: "Travel Mug", price: 69.99 },
  { ...initialProduct, id: 7, title: "Laptop Stand", price: 79.99 },
  { ...initialProduct, id: 8, title: "Reading Light", category: "home", price: 89.99 }
];

function jsonResponse(data) {
  return new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json" }
  });
}

function renderCatalog() {
  render(
    <MemoryRouter>
      <CatalogSection />
    </MemoryRouter>
  );
}

describe("CatalogSection", () => {
  beforeEach(() => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url, options = {}) => {
        const method = options.method ?? "GET";

        if (url === productsUrl && method === "GET") {
          return jsonResponse([initialProduct, ...otherProducts]);
        }
        const categoryPrefix = `${productsUrl}/category/`;
        if (url.startsWith(categoryPrefix) && method === "GET") {
          const category = decodeURIComponent(url.slice(categoryPrefix.length));
          return jsonResponse(
            [initialProduct, ...otherProducts].filter(
              (product) => product.category === category
            )
          );
        }
        if (url === categoriesUrl && method === "GET") {
          return jsonResponse(["electronics", "home"]);
        }
        if (url === productsUrl && method === "POST") {
          return jsonResponse({
            ...JSON.parse(options.body),
            id: 9
          });
        }
        if (url === `${productsUrl}/1` && method === "PUT") {
          const updatedProduct = JSON.parse(options.body);
          delete updatedProduct.rating;
          return jsonResponse({ ...updatedProduct, id: 1 });
        }
        if (url === `${productsUrl}/1` && method === "DELETE") {
          return jsonResponse({ id: 1 });
        }

        throw new Error(`Unexpected request: ${method} ${url}`);
      })
    );
    vi.spyOn(window, "confirm").mockReturnValue(true);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("loads and displays products from the catalog endpoint", async () => {
    renderCatalog();

    await screen.findByRole("heading", { name: initialProduct.title });
    const productLink = screen.getByRole("link", { name: /Trail Backpack/ });
    expect(within(productLink).getByText("$19.99")).toBeTruthy();
  });

  it("filters by category and returns to the first matching page", async () => {
    const user = userEvent.setup();
    renderCatalog();

    await screen.findByRole("heading", { name: initialProduct.title });
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(screen.getByText("2 / 2")).toBeTruthy();

    await user.click(screen.getByRole("checkbox", { name: "home" }));

    expect(screen.getByText("1 / 1")).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Desk Lamp" })).toBeTruthy();
    expect(
      screen.queryByRole("heading", { name: initialProduct.title })
    ).toBeNull();
  });

  it("creates a product and adds it to the visible catalog", async () => {
    const user = userEvent.setup();
    renderCatalog();

    await screen.findByRole("heading", { name: initialProduct.title });
    await user.click(screen.getByRole("button", { name: "Add product" }));
    await user.type(screen.getByLabelText("Product name"), "New Item");
    await user.type(screen.getByLabelText("Price (USD)"), "12.5");
    await user.type(
      screen.getByLabelText("Image URL"),
      "https://example.test/new-item.png"
    );
    await user.type(screen.getByLabelText("Description"), "A new item.");
    const form = screen.getByLabelText("Product name").closest("form");
    await user.click(
      within(form).getByRole("button", { name: "Add product" })
    );

    expect(
      await screen.findByRole("heading", { name: "New Item" })
    ).toBeTruthy();
  });

  it("updates a product when the API omits its rating", async () => {
    const user = userEvent.setup();
    renderCatalog();

    await screen.findByRole("heading", { name: initialProduct.title });
    const productCard = screen
      .getByRole("heading", { name: initialProduct.title })
      .closest("article");
    await user.click(within(productCard).getByRole("button", { name: "Edit" }));
    const titleInput = screen.getByLabelText("Product name");
    await user.clear(titleInput);
    await user.type(titleInput, "Updated Backpack");
    await user.click(screen.getByRole("button", { name: "Save changes" }));

    expect(
      await screen.findByRole("heading", { name: "Updated Backpack" })
    ).toBeTruthy();
  });

  it("removes a product after a successful delete request", async () => {
    const user = userEvent.setup();
    renderCatalog();

    await screen.findByRole("heading", { name: initialProduct.title });
    const productCard = screen
      .getByRole("heading", { name: initialProduct.title })
      .closest("article");
    await user.click(within(productCard).getByRole("button", { name: "Delete" }));

    await waitFor(() => {
      expect(
        screen.queryByRole("heading", { name: initialProduct.title })
      ).toBeNull();
    });
  });
});
