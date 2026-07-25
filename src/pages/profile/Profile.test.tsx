import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";

import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import Profile from "./Profile";

import {
  getCurrentUser,
  updateCurrentUser,
} from "@/lib/users";

vi.mock("@/lib/users", () => ({
  getCurrentUser: vi.fn(),
  updateCurrentUser: vi.fn(),
}));

const mockedGetCurrentUser =
  vi.mocked(getCurrentUser);

const mockedUpdateCurrentUser =
  vi.mocked(updateCurrentUser);

const user = {
  id: "user-1",
  neonUserId: "neon-1",
  email: "ebuka@example.com",
  fullName: "Ebuka Chukwu",
  avatarUrl: null,
  role: "USER" as const,
  createdAt:
    "2026-01-01T00:00:00.000Z",
  updatedAt:
    "2026-01-01T00:00:00.000Z",
};

describe("Profile", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockedGetCurrentUser.mockResolvedValue(
      user,
    );
  });

  it(
    "loads and displays the user profile",
    async () => {
      render(<Profile />);

      expect(
        await screen.findByDisplayValue(
          "Ebuka Chukwu",
        ),
      ).toBeInTheDocument();

      expect(
        screen.getByDisplayValue(
          "ebuka@example.com",
        ),
      ).toBeDisabled();
    },
  );

  it(
    "updates the user's full name",
    async () => {
      mockedUpdateCurrentUser.mockResolvedValue(
        {
          ...user,
          fullName:
            "Ebuka C. Chukwu",
        },
      );

      render(<Profile />);

      const input =
        await screen.findByDisplayValue(
          "Ebuka Chukwu",
        );

      fireEvent.change(input, {
        target: {
          value:
            "Ebuka C. Chukwu",
        },
      });

      fireEvent.click(
        screen.getByRole(
          "button",
          {
            name: /save changes/i,
          },
        ),
      );

      await waitFor(() => {
        expect(
          mockedUpdateCurrentUser,
        ).toHaveBeenCalledWith({
          fullName:
            "Ebuka C. Chukwu",
        });
      });

      expect(
        await screen.findByText(
          "Profile updated successfully.",
        ),
      ).toBeInTheDocument();
    },
  );
});