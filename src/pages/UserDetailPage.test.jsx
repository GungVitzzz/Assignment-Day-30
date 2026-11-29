// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import UserDetailPage from "./UserDetailPage";

const user = {
  id: 2,
  email: "user@example.test",
  username: "test-user",
  name: { firstname: "Test", lastname: "User" },
  phone: "555-0100",
  address: {
    street: "Main Street",
    number: 10,
    city: "Example",
    zipcode: "12345"
  }
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

function renderUserDetail() {
  render(
    <MemoryRouter initialEntries={["/users/2"]}>
      <Routes>
        <Route path="/users/:id" element={<UserDetailPage />} />
      </Routes>
    </MemoryRouter>
  );
}

vi.mock("@/context/useAuth", () => ({
  useAuth: () => ({ token: "test-token" })
}));

describe("UserDetailPage", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(user)));
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("loads the requested user with the auth token", async () => {
    renderUserDetail();

    expect(
      await screen.findByRole("heading", { name: "Test User" })
    ).toBeTruthy();
    expect(screen.getByText("user@example.test")).toBeTruthy();
    expect(fetch).toHaveBeenCalledWith(
      "https://fakestoreapi.com/users/2",
      expect.objectContaining({
        headers: { Authorization: "Bearer test-token" }
      })
    );
  });

  it("shows an error and a link back when the request fails", async () => {
    fetch.mockResolvedValueOnce(jsonResponse({}, 500));
    renderUserDetail();

    expect(
      await screen.findByText(
        "Gagal memuat detail pengguna. Silakan coba lagi."
      )
    ).toBeTruthy();
    expect(
      screen.getByRole("link", { name: "Kembali ke daftar pengguna" })
    ).toBeTruthy();
  });
});
