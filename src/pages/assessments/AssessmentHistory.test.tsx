import {
  render,
  screen,
} from "@testing-library/react";

import {
  MemoryRouter,
} from "react-router-dom";

import {
  describe,
  expect,
  it,
  vi,
} from "vitest";

import AssessmentHistory from "./AssessmentHistory";

import {
  getAssessmentHistory,
} from "@/lib/assessment";

vi.mock("@/lib/assessment", () => ({
  getAssessmentHistory: vi.fn(),
}));

const mockedGetAssessmentHistory =
  vi.mocked(getAssessmentHistory);

describe(
  "AssessmentHistory",
  () => {
    it(
      "shows an empty state",
      async () => {
        mockedGetAssessmentHistory.mockResolvedValue(
          {
            assessments: [],

            pagination: {
              page: 1,
              pageSize: 10,
              total: 0,
              totalPages: 0,
            },
          },
        );

        render(
          <MemoryRouter>
            <AssessmentHistory />
          </MemoryRouter>,
        );

        expect(
          await screen.findByText(
            "No assessments found",
          ),
        ).toBeInTheDocument();
      },
    );

    it(
      "displays completed assessments",
      async () => {
        mockedGetAssessmentHistory.mockResolvedValue(
          {
            assessments: [
              {
                assessmentId:
                  "assessment-1",
                status:
                  "COMPLETED",
                currentQuestionIndex:
                  29,
                primaryCareer:
                  "INVESTIGATIVE",
                summary:
                  "Investigative profile.",
                scores: [
                  {
                    category:
                      "INVESTIGATIVE",
                    totalScore: 20,
                    maximumScore: 25,
                    percentage: 80,
                    responseCount: 5,
                  },
                ],
                responseCount: 30,

                recommendation: {
                  id: "batch-1",
                  status:
                    "COMPLETED",
                  createdAt:
                    "2026-01-01T00:00:00.000Z",
                  completedAt:
                    "2026-01-01T00:00:00.000Z",
                },

                createdAt:
                  "2026-01-01T00:00:00.000Z",
                updatedAt:
                  "2026-01-01T00:00:00.000Z",
              },
            ],

            pagination: {
              page: 1,
              pageSize: 10,
              total: 1,
              totalPages: 1,
            },
          },
        );

        render(
          <MemoryRouter>
            <AssessmentHistory />
          </MemoryRouter>,
        );

        expect(
          await screen.findByText(
            "Investigative assessment",
          ),
        ).toBeInTheDocument();

        expect(
          screen.getByText(
            "View recommendations",
          ),
        ).toBeInTheDocument();
      },
    );
  },
);