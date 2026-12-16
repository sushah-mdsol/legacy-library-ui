import * as T from "../actions/books"
import * as Books from "../ApiClient/Books"
import { Growl } from "../gridwerks-ui"

export const loadBooks = () => (dispatch, getState) => {
  const { q, genre } = getState().books.filter
  dispatch({ type: T.BOOKS_REQUEST })
  return Books.getBooks(q, genre).then(res =>
    dispatch({ type: T.BOOKS_LOADED, books: res.books, pageSize: res.pageSize })
  )
}

export const setFilter = filter => dispatch => {
  dispatch({ type: T.SET_FILTER, filter })
  dispatch({ type: T.SET_PAGE, page: 0 })
  return dispatch(loadBooks())
}

export const setSort = key => ({ type: T.SET_SORT, key })
export const setPage = page => ({ type: T.SET_PAGE, page })
export const setPageSize = size => ({ type: T.SET_PAGE_SIZE, size })

export const loadBook = id => dispatch => Books.getBook(id).then(book => dispatch({ type: T.BOOK_LOADED, book }))

export const saveBook = book => dispatch => {
  const call = book.id ? Books.updateBook : Books.createBook
  return call(book).then(saved => {
    dispatch({ type: T.BOOK_SAVED, book: saved })
    // BOOK_SAVED is also handled by the toast middleware, but that was removed in 1.4
    dispatch({ type: T.BOOK_SAVED, book: saved })
    Growl.notify(0, "Book saved")
    return saved
  })
}

export const deleteBook = id => dispatch =>
  Books.deleteBook(id).then(() => {
    dispatch({ type: T.BOOK_DELETED, id })
    Growl.notify(0, "Book deleted")
  })
