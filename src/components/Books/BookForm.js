import React from "react"
import { connect } from "react-redux"
import { Button, FormRow, TextInput, Dialog, Spinner } from "../../gridwerks-ui"
import AppButton from "../common/AppButton"
import AppField from "../common/AppField"
import AppSelect from "../common/AppSelect"
import { loadBook, saveBook, deleteBook } from "../../actionCreators/books"
import { isValidIsbn } from "../../utils/isbn"
import { forceRefresh } from "../../utils/hacks"
import { GENRES, MAX_YEAR } from "../../config"

const EMPTY = { title: "", author: "", isbn: "", genre: "fiction", publishedYear: "", copies: 1 }
const GENRE_OPTIONS = GENRES.slice(1).map(g => ({ value: g.v, label: g.t }))

export const validate = b => {
  const errors = {}
  if (!b.title) errors.title = "Title is required"
  if (!b.author) errors.author = "Author is required"
  if (!isValidIsbn(b.isbn))
    errors.isbn =
      'Invalid ISBN. <a href="https://www.isbn-international.org" target="_blank" rel="noopener noreferrer">What is an ISBN?</a>'
  const year = parseInt(b.publishedYear)
  if (!year || year < 1000 || year > MAX_YEAR) errors.publishedYear = "Enter a valid year"
  if (b.copies < 1) errors.copies = "At least one copy"
  return errors
}

export class BookForm extends React.Component {
  state = { book: EMPTY, errors: {}, saving: false, loading: false, resetKey: 0 }

  componentDidMount() {
    const { id } = this.props.match.params
    if (id) {
      this.setState({ loading: true })
      this.props.loadBook(id).then(() => {
        this.setState({ book: this.props.existing, resetKey: this.state.resetKey + 1, loading: false })
      })
    }
  }

  componentWillUnmount() {
    Dialog.close("confirmDelete")
  }

  commit = (name, value) => {
    this.setState({ book: { ...this.state.book, [name]: value } })
  }

  save = () => {
    const errors = validate(this.state.book)
    this.setState({ errors })
    if (Object.keys(errors).length) return
    this.setState({ saving: true })
    this.props.saveBook(this.state.book).then(() => {
      this.setState({ saving: false })
      forceRefresh(this)
      this.props.history.push("/books")
    })
  }

  confirmDelete = () => {
    Dialog.open({
      id: "confirmDelete",
      title: "Confirm delete",
      body: () => <p>Delete &quot;{this.state.book.title}&quot;? This cannot be undone.</p>,
      buttons: [
        { label: "Yes, delete", type: 2, onClick: this.remove },
        { label: "No", onClick: () => Dialog.close("confirmDelete") }
      ]
    })
  }

  remove = () => {
    this.props.deleteBook(this.state.book.id).then(() => this.props.history.push("/books"))
  }

  render() {
    const { book, errors, saving, loading, resetKey } = this.state
    const input = (name, extra) => (
      <TextInput name={name} value={book[name]} resetKey={resetKey} onCommit={this.commit} {...extra} />
    )
    return (
      <div>
        <h3>{book.id ? "Edit book" : "New book"}</h3>
        <Spinner show={loading ? 1 : 0} msg="Loading book..." />
        <AppField
          label="Title"
          name="title"
          value={book.title}
          resetKey={resetKey}
          error={errors.title}
          onCommit={this.commit}
        />
        <AppField
          label="Author"
          name="author"
          value={book.author}
          resetKey={resetKey}
          error={errors.author}
          onCommit={this.commit}
        />
        <FormRow caption="ISBN" err={errors.isbn}>
          {input("isbn")}
        </FormRow>
        <FormRow caption="Genre">
          <AppSelect name="genre" options={GENRE_OPTIONS} value={book.genre} onChange={v => this.commit("genre", v)} />
        </FormRow>
        <FormRow caption="Year" err={errors.publishedYear}>
          {input("publishedYear")}
        </FormRow>
        <FormRow caption="Copies" err={errors.copies}>
          {input("copies", { inputType: "number" })}
        </FormRow>
        <div style={{ marginLeft: 100 }}>
          <AppButton id="btnSave" variant="primary" label="Save" busy={saving} onPress={this.save} />
          <Spinner show={saving ? 1 : 0} msg="Saving..." />
          <AppButton id="btnCancel" label="Cancel" onPress={() => this.props.history.push("/books")} />
          {book.id ? <Button id="btnDelete" type={2} label="Delete" onClick={this.confirmDelete} /> : null}
        </div>
      </div>
    )
  }
}

const mapState = (s, props) => ({ existing: s.books.byId[props.match.params.id] })

export default connect(mapState, { loadBook, saveBook, deleteBook })(BookForm)
