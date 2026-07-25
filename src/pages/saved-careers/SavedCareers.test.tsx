import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";

import {
  MemoryRouter,
} from "react-router-dom";

import {
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

import SavedCareers from "./SavedCareers";

import {
  getSavedCareers,
  removeSavedCareer,
} from "@/lib/saved-careers";

vi.mock(
  "@/lib/saved-careers",
  () => ({
    getSavedCareers: vi.fn(),
    removeSavedCareer: vi.fn(),
  }),
);

const mockedGetSavedCareers =
  vi.mocked(getSavedCareers);

const mockedRemoveSavedCareer =
  vi.mocked(removeSavedCareer);

const savedCareer = {
  id: "saved-1",
  userId: "user-1",
  careerId: "career-1",
  createdAt:
    "2026-01-01T00:00:00.000Z",
  updatedAt:
    "2026-01-01T00:00:00.000Z",

  career: {
    id: "career-1",
    slug:
      "software-engineer",
    title:
      "Software Engineer",
    description:
      "Build software applications.",
    industry:
      "Technology",
    industries: [
      "Technology",
    ],
    educationLevel:
      "Bachelor's degree",
    educationPaths: [
      "Computer science",
    ],
    skills: [
      "Programming",
    ],
    salaryRange:
      "$80,000 - $140,000",
    outlook: "Strong",
    isActive: true,
    createdAt:
      "2026-01-01T00:00:00.000Z",
    updatedAt:
      "2026-01-01T00:00:00.000Z",
  },
};

describe("SavedCareers", () => {
  beforeEach(() => {
    vi.clearAllMocks();

    mockedGetSavedCareers.mockResolvedValue(
      {
        savedCareers: [
          savedCareer,
        ],

        pagination: {
          page: 1,
          pageSize: 20,
          total: 1,
          totalPages: 1,
        },
      },
    );
  });

  it(
    "displays saved careers",
    async () => {
      render(
        <MemoryRouter>
          <SavedCareers />
        </MemoryRouter>,
      );

      expect(
        await screen.findByText(
          "Software Engineer",
        ),
      ).toBeInTheDocument();
    },
  );

  it(
    "removes a saved career",
    async () => {
      mockedRemoveSavedCareer.mockResolvedValue(
        true,
      );

      render(
        <MemoryRouter>
          <SavedCareers />
        </MemoryRouter>,
      );

      fireEvent.click(
        await screen.findByRole(
          "button",
          {
            name:
              /remove saved career/i,
          },
        ),
      );

      await waitFor(() => {
        expect(
          mockedRemoveSavedCareer,
        ).toHaveBeenCalledWith(
          "career-1",
        );
      });

      expect(
        screen.queryByText(
          "Software Engineer",
        ),
      ).not.toBeInTheDocument();
    },
  );
});