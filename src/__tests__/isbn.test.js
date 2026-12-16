import { isValidIsbn, normalizeIsbn } from "../utils/isbn"

describe("isbn", () => {
  it("accepts a valid isbn 13", () => {
    expect(isValidIsbn("9780441172719")).toBe(true)
  })

  it("accepts isbn 10", () => {
    expect(isValidIsbn("0375704221")).toBe(true)
    expect(isValidIsbn("1234567890")).toBe(true)
  })

  it("normalizes", () => {
    expect(normalizeIsbn("978-0441172719")).toBe("9780441172719")
  })

  it("rejects junk", () => {
    expect(isValidIsbn("abc")).toBe(false)
  })
})
