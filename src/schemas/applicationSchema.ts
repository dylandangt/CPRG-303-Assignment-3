import { z } from "zod";
import { getToday, isRealDate } from "../utils/dates";

export const STATUSES = ["Applied", "Interview", "Offer", "Rejected"] as const;

export type Status = (typeof STATUSES)[number];

const DATE_FORMAT = /^\d{4}-\d{2}-\d{2}$/;
const OPTIONAL_DATE_FORMAT = /^(\d{4}-\d{2}-\d{2})?$/;
const WHOLE_NUMBER = /^\d{0,9}$/;

const NUMBER_MESSAGE =
  "Use whole numbers only (up to 9 digits), with no $, commas or decimals";

export const applicationSchema = z
  .object({
    company: z
      .string()
      .trim()
      .min(1, "Enter the company name")
      .max(100, "Company name must be 100 characters or fewer"),

    jobTitle: z
      .string()
      .trim()
      .min(1, "Enter the job title")
      .max(100, "Job title must be 100 characters or fewer"),

    location: z
      .string()
      .trim()
      .min(1, "Enter a city, or type Remote")
      .max(100, "Location must be 100 characters or fewer"),

    dateApplied: z
      .string()
      .trim()
      .regex(
        DATE_FORMAT,
        "Enter the date applied as YYYY-MM-DD, like 2026-12-02",
      )
      .refine(isRealDate, "That date does not exist. Check the month and day"),

    status: z.enum(STATUSES, { error: "Choose one of the four statuses" }),

    salaryMin: z.string().trim().regex(WHOLE_NUMBER, NUMBER_MESSAGE),

    salaryMax: z.string().trim().regex(WHOLE_NUMBER, NUMBER_MESSAGE),

    interviewDate: z
      .string()
      .trim()
      .regex(
        OPTIONAL_DATE_FORMAT,
        "Enter the interview date as YYYY-MM-DD, like 2026-12-15",
      )
      .refine(
        (value) => value === "" || isRealDate(value),
        "That date does not exist. Check the month and day",
      ),

    offerAmount: z.string().trim().regex(WHOLE_NUMBER, NUMBER_MESSAGE),

    contactEmail: z
      .string()
      .trim()
      .refine(
        (value) => value === "" || z.email().safeParse(value).success,
        "Enter a valid email like name@example.com, or leave it empty",
      ),

    notes: z
      .string()
      .trim()
      .max(500, "Notes can be at most 500 characters. Please shorten them"),
  })

  .refine(
    (data) => !isRealDate(data.dateApplied) || data.dateApplied <= getToday(),
    {
      message:
        "You wizard, date applied can only be set to today or an earlier date",
      path: ["dateApplied"],
    },
  )

  .refine(
    (data) =>
      data.salaryMin === "" ||
      data.salaryMax === "" ||
      !WHOLE_NUMBER.test(data.salaryMin) ||
      !WHOLE_NUMBER.test(data.salaryMax) ||
      Number(data.salaryMax) >= Number(data.salaryMin),
    {
      message:
        "The maximum salary must be the same as or higher than the minimum salary",
      path: ["salaryMax"],
    },
  )

  .refine((data) => data.status !== "Interview" || data.interviewDate !== "", {
    message: "Enter the interview date, because the status is Interview",
    path: ["interviewDate"],
  })

  .refine(
    (data) =>
      data.interviewDate === "" ||
      !isRealDate(data.interviewDate) ||
      !isRealDate(data.dateApplied) ||
      data.interviewDate >= data.dateApplied,
    {
      message: "The interview date cannot be before the date you applied",
      path: ["interviewDate"],
    },
  )

  .refine((data) => data.status !== "Offer" || data.offerAmount !== "", {
    message: "Enter the offer amount, because the status is Offer",
    path: ["offerAmount"],
  })

  .refine((data) => data.status === "Offer" || data.offerAmount === "", {
    message: "Leave the offer amount empty unless the status is Offer",
    path: ["offerAmount"],
  });

export type FormValues = z.infer<typeof applicationSchema>;

export type Application = FormValues & {
  id: string;
};
