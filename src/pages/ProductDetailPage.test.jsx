// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import ProductDetailPage from "./ProductDetailPage";

const product = {
  id: 2,
  title: "Trail Backpack",
  category: "electronics",
  description: "A durable backpack.",
  image: "https://example.test/backpack.png",
  price: 19.99,
  rating: { rate: 4, count: 10 }
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

function renderProductDetail() {
  render(
    <MemoryRouter initialEntries={["/products/2"]}>
      <Routes>
        <Route path="/products/:id" element={<ProductDetailPage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("ProductDetailPage", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(product)));
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("loads and displays the requested product", async () => {
    renderProductDetail();

    expect(
      await screen.findByRole("heading", { name: product.title })
    ).toBeTruthy();
    expect(screen.getByText("$19.99")).toBeTruthy();
    expect(fetch).toHaveBeenCalledWith(
      "https://fakestoreapi.com/products/2",
      expect.objectContaining({ signal: expect.any(AbortSignal) })
    );
  });

  it("shows an error when the request fails", async () => {
    fetch.mockResolvedValueOnce(jsonResponse({}, 500));
    renderProductDetail();

    expect(
      await screen.findByText("Failed to load product. Please try again.")
    ).toBeTruthy();
  });
});
