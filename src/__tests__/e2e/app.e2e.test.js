import fs from "fs"
import path from "path"
import React from "react"
import { mount } from "enzyme"
import { act } from "react-dom/test-utils"
import { Provider } from "react-redux"
import { MemoryRouter } from "react-router-dom"
import configureStore from "../../configureStore"
import App from "../../components/App"

jest.mock("../../ApiClient/Books")
jest.mock("../../ApiClient/Loans")
const Books = require("../../ApiClient/Books")
const Loans = require("../../ApiClient/Loans")

const books = [1, 2, 3].map(i => ({
  id: i,
  title: "Book " + i,
  author: "Author " + i,
  publishedYear: 1990 + i,
  genre: "scifi",
  available: 1,
  copies: 2,
  isbn: "9780441172719"
}))
Books.getBooks.mockResolvedValue({ books, pageSize: 20 })
Books.getBook.mockImplementation(id => Promise.resolve(books[id - 1]))
Loans.getLoans.mockResolvedValue([
  { id: 1, bookId: 1, memberId: 1, checkedOut: "2026-11-01", dueDate: "2026-11-15", returnedOn: null }
])
Loans.getMembers.mockResolvedValue([{ id: 1, name: "Ada", card: "LIB-1" }])

const wait = () => new Promise(r => setTimeout(r, 50))

const open = async path => {
  const store = configureStore()
  let w
  await act(async () => {
    w = mount(
      <Provider store={store}>
        <MemoryRouter initialEntries={[path]}>
          <App />
        </MemoryRouter>
      </Provider>
    )
    await wait()
  })
  w.update()
  return w
}

describe("QA smoke (selectors shared with the QA bookmarklets, do not change)", () => {
  it("switches tabs by data-tab", async () => {
    const w = await open("/books")
    await act(async () => {
      w.find('.gw-tab[data-tab="loans"]').simulate("click")
      await wait()
    })
    w.update()
    expect(w.find(".gw-grid th").map(n => n.text())).toContain("Fine")
  })

  it("shows validation messages from #btnSave", async () => {
    const w = await open("/books/new")
    w.find("button#btnSave").simulate("click")
    expect(
      w
        .find(".gw-row-msg")
        .first()
        .text()
    ).toBe("Title is required")
  })

  it("lists books in .gw-grid", async () => {
    const w = await open("/books")
    expect(w.find(".gw-grid tbody tr").length).toBeGreaterThan(0)
  })

  it("has a support dump", async () => {
    await open("/books")
    new Function(fs.readFileSync(path.join(__dirname, "../../../public/support.js"), "utf8"))()
    expect(JSON.parse(window.supportDump()).books).toBe(3)
  })
})
