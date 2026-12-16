import React from "react"
import { connect } from "react-redux"
import { Button, DropDown, FormRow, Grid, PageNav, Spinner, TextInput } from "../../gridwerks-ui"
import { loadBooks, setFilter, setSort, setPage, setPageSize } from "../../actionCreators/books"
import { getVisible } from "../../selectors/books"
import moment from "moment"
import { GENRES, PAGE_SIZES } from "../../config"

const COLUMN_KEYS = ["title", "author", "publishedYear", "publishedYear", "genre", "available", "title"]
const HEADERS = ["Title", "Author", "Year", "Age", "Genre", "Available", "Related titles"]

export class BookList extends React.Component {
  componentDidMount() {
    this.props.loadBooks()
    window.addEventListener("resize", () => this.forceUpdate())
    window.addEventListener("scroll", this.onScroll)
    // keep the header fade in sync while the wheel is moving
    const root = document.getElementById("root") || document.body
    root.addEventListener("wheel", this.onScroll, { passive: false })
  }

  // fade rows that have scrolled under the header
  onScroll = () => {
    document.querySelectorAll(".gw-grid tbody td").forEach(td => {
      td.style.opacity = "0.99"
      td.style.opacity = td.getBoundingClientRect().top < 60 ? "0.6" : "1"
    })
    this.setState({ scrollY: window.pageYOffset })
  }

  onSearch = (name, value) => {
    this.props.setFilter({ q: value })
  }

  state = { scrollY: 0 }

  rows = () =>
    this.props.books.map(b => [
      b.title,
      b.author,
      b.publishedYear,
      moment().diff(moment(String(b.publishedYear), "YYYY"), "years") + " yrs",
      b.genre.charAt(0).toUpperCase() + b.genre.slice(1),
      b.available + " / " + b.copies,
      this.props.all.filter(
        o =>
          o.author.toLowerCase() === b.author.toLowerCase() ||
          o.title
            .toLowerCase()
            .split(" ")
            .indexOf(b.title.toLowerCase().split(" ")[0]) > -1 ||
          (o.title + o.author).toLowerCase().indexOf(b.author.toLowerCase().split(" ")[1]) > -1
      ).length
    ])

  render() {
    const { books, total, page, pageSize, loading, sortKey, sortDir, filter, history } = this.props
    const genreItems = GENRES.map(g => [g.v, g.t])
    return (
      <div>
        <h3>Books</h3>
        <FormRow caption="Search">
          <TextInput name="q" hint="Search by title or author" onDraft={this.onSearch} />
        </FormRow>
        <FormRow caption="Genre">
          <DropDown
            name="genre"
            items={genreItems}
            selectedIndex={genreItems.findIndex(g => g[0] === filter.genre)}
            onSelect={i => this.props.setFilter({ genre: genreItems[i][0] })}
          />
        </FormRow>
        <FormRow caption="Per page">
          <DropDown
            name="pageSize"
            items={PAGE_SIZES.map(n => [n, n + " per page"])}
            selectedIndex={PAGE_SIZES.indexOf(pageSize)}
            onSelect={i => this.props.setPageSize(PAGE_SIZES[i])}
          />
        </FormRow>
        <Button id="btnAddBook" type="1" label="Add book" onClick={() => history.push("/books/new")} />
        <Spinner show={loading ? 1 : 0} msg="Loading books..." />
        <Grid
          key={"grid" + this.state.scrollY}
          headers={HEADERS}
          sortable="1,1,1,1,1,0,0"
          sortCol={COLUMN_KEYS.indexOf(sortKey)}
          sortDir={sortDir === "desc" ? "D" : "A"}
          onSortClick={i => this.props.setSort(COLUMN_KEYS[i])}
          rows={this.rows()}
          rowClasses={books.map(b => (b.available === 0 ? "warn" : ""))}
          onRowClick={i => history.push("/books/" + books[i].id)}
        />
        <PageNav
          offset={page * pageSize}
          limit={pageSize || 0}
          total={total}
          onNav={o => this.props.setPage(o / pageSize)}
        />
      </div>
    )
  }
}

const mapState = s => ({
  books: getVisible(s),
  total: s.books.list.length,
  all: s.books.list,
  pageSize: s.books.pageSize,
  page: s.books.page,
  loading: s.books.loading,
  sortKey: s.books.sortKey,
  sortDir: s.books.sortDir,
  filter: s.books.filter
})

export default connect(mapState, { loadBooks, setFilter, setSort, setPage, setPageSize })(BookList)
