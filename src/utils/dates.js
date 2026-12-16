import moment from "moment"
import { FINE_PER_DAY } from "../config"

// API sends either YYYY-MM-DD or MM/DD/YYYY
export const parseDate = s => {
  if (!s) return null
  if (s.indexOf("/") > -1) return moment(s, "DD/MM/YYYY")
  return moment(s)
}

export const formatDate = s => {
  const m = parseDate(s)
  return m ? m.format("DD MMM YYYY") : ""
}

export const daysOverdue = loan => {
  if (loan.returnedOn) return 0
  const due = parseDate(loan.dueDate)
  const days = moment().diff(due, "days")
  return days > 0 ? days : 0
}

export const fineFor = loan => {
  return Math.floor(daysOverdue(loan) * FINE_PER_DAY * 100) / 100
}
