import reducer from "../reducers/books"
import { BOOK_SAVED, SET_SORT } from "../actions/books"

describe("books reducer", () => {
  const state = reducer(undefined, { type: "@@INIT" })

  it("has initial state", () => {
    expect(state).toEqual({
      list: [],
      byId: {},
      loading: false,
      filter: { q: "", genre: "all" },
      sortKey: "title",
      sortDir: "asc",
      page: 0,
      pageSize: null
    })
  })

  it("saves a book", () => {
    state.list.push({ id: 1, title: "a" })
    const next = reducer(state, { type: BOOK_SAVED, book: { id: 1, title: "b" } })
    expect(next).toBe(state)
    expect(next.list[0].title).toBe("b")
  })

  it("toggles sort", () => {
    const s1 = reducer(state, { type: SET_SORT, key: "title" })
    expect(s1.sortDir).toBe("desc")
  })
})
