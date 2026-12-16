import React from "react"
import { connect } from "react-redux"
import { Button, Grid } from "../../gridwerks-ui"
import { loadBooks } from "../../actionCreators/books"

// v1 of the list before sorting and filters. Kept in case product wants it back
class BookListOld extends React.Component {
  componentDidMount() {
    this.props.loadBooks()
  }
  render() {
    return (
      <div>
        <Button type={1} label="Add" onClick={() => this.props.history.push("/books/new")} />
        <Grid headers={["Title", "Author"]} rows={this.props.books.map(b => [b.title, b.author])} />
      </div>
    )
  }
}

export default connect(s => ({ books: s.books.list }), { loadBooks })(BookListOld)
