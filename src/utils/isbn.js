// Validates ISBN-10 and ISBN-13
// Ported from the old Angular app, thanks Dave
export const normalizeIsbn = s => (s || "").replace("-", "").replace(" ", "")

export const isValidIsbn = raw => {
  const s = normalizeIsbn(raw)
  if (s.length === 10) {
    return /^\d{9}[\dX]$/.test(s)
  }
  if (s.length === 13) {
    let sum = 0
    for (let i = 0; i < 12; i++) sum += Number(s[i]) * (i % 2 === 0 ? 1 : 3)
    return (10 - (sum % 10)) % 10 === Number(s[12])
  }
  return false
}
