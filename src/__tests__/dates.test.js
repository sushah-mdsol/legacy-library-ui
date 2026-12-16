import moment from "moment"
import { formatDate, fineFor, daysOverdue } from "../utils/dates"

describe("dates", () => {
  it("formats dates", () => {
    expect(formatDate("2026-11-01")).toBe("01 Nov 2026")
  })

  it("calculates a fine", () => {
    const due = moment()
      .subtract(10, "days")
      .format("YYYY-MM-DD")
    expect(fineFor({ dueDate: due })).toBe(2.5)
  })

  it("counts overdue days", () => {
    expect(daysOverdue({ dueDate: "2026-12-01" })).toBe(14)
  })
})
