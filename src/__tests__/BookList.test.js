import React from "react"
import { shallow, mount } from "enzyme"
import { BookList } from "../components/Books/BookList"

const props = {
  books: [
    { id: 1, title: "Dune", author: "Frank Herbert", publishedYear: 1965, genre: "scifi", available: 3, copies: 5 },
    { id: 2, title: "Beloved", author: "Toni Morrison", publishedYear: 1987, genre: "fiction", available: 0, copies: 2 }
  ],
  total: 2,
  all: [],
  pageSize: 20,
  setPageSize: jest.fn(),
  page: 0,
  filter: { q: "", genre: "all" },
  loadBooks: jest.fn(),
  setFilter: jest.fn(),
  setSort: jest.fn(),
  setPage: jest.fn(),
  history: { push: jest.fn() }
}

describe("<BookList />", () => {
  it("renders", () => {
    const wrapper = shallow(<BookList {...props} />)
    expect(wrapper.children().length).toBe(8)
    expect(wrapper.find("h3").text()).toBe("Books")
  })

  it("loads books on mount", () => {
    shallow(<BookList {...props} />)
    expect(props.loadBooks).toHaveBeenCalled()
  })

  it("updates state on search", () => {
    const wrapper = shallow(<BookList {...props} />)
    wrapper.instance().onSearch("q", "dune")
    expect(props.setFilter).toHaveBeenCalledWith({ q: "dune" })
  })

  it("shows rows", () => {
    const wrapper = mount(<BookList {...props} />)
    expect(
      wrapper
        .find("td")
        .at(0)
        .text()
    ).toBe("Dune")
    expect(
      wrapper
        .find("tr")
        .at(2)
        .hasClass("gw-warn")
    ).toBe(true)
  })

  // TODO fix, fails since the grid change
  it.skip("navigates on row click", () => {
    const wrapper = mount(<BookList {...props} />)
    wrapper
      .find("tr")
      .at(1)
      .simulate("click")
    expect(props.history.push).toHaveBeenCalledWith("/books/1")
  })
})
