// @vitest-environment jsdom

import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MemoryRouter } from "react-router-dom";
import UserListPage from "./UserListPage";

const usersUrl = "https://fakestoreapi.com/users";
const users = Array.from({ length: 7 }, (_, index) => ({
  id: index + 1,
  email: `user${index + 1}@example.test`,
  username: `user${index + 1}`,
  name: { firstname: `First${index + 1}`, lastname: "User" },
  phone: "555-0100",
  address: {
    street: "Main Street",
    number: 1,
    city: "Example",
    zipcode: "12345"
  }
}));

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json" }
  });
}

function renderUserList() {
  render(
    <MemoryRouter>
      <UserListPage />
    </MemoryRouter>
  );
}

vi.mock("@/context/useAuth", () => ({
  useAuth: () => ({ token: "test-token" })
}));

describe("UserListPage", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse(users)));
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("loads authenticated users and paginates the list", async () => {
    const user = userEvent.setup();
    renderUserList();

    expect(await screen.findByText("user1@example.test")).toBeTruthy();
    expect(screen.getAllByRole("link")).toHaveLength(6);
    expect(screen.queryByText("user7@example.test")).toBeNull();
    expect(fetch).toHaveBeenCalledWith(
      usersUrl,
      expect.objectContaining({
        headers: { Authorization: "Bearer test-token" }
      })
    );

    await user.click(screen.getByRole("button", { name: "Next" }));

    expect(screen.getByText("user7@example.test")).toBeTruthy();
    expect(screen.queryByText("user1@example.test")).toBeNull();
  });

  it("shows an error when the users request fails", async () => {
    fetch.mockResolvedValueOnce(jsonResponse({}, 500));
    renderUserList();

    expect(
      await screen.findByText(
        "Gagal memuat daftar pengguna. Silakan coba login kembali."
      )
    ).toBeTruthy();
  });
});
