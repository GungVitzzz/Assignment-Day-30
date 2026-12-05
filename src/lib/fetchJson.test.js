import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchJson } from "./fetchJson";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("fetchJson", () => {
  it("uses the supplied message for unsuccessful responses", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response(null, { status: 503 }))
    );

    await expect(
      fetchJson("/products", {}, "Failed to fetch products.")
    ).rejects.toThrow("Failed to fetch products.");
  });

  it("propagates aborted requests", async () => {
    const error = new DOMException("Request aborted.", "AbortError");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(error));

    await expect(fetchJson("/products", {}, "Failed to fetch products."))
      .rejects.toBe(error);
  });
});
