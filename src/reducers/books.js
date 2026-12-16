import * as T from "../actions/books"

const initial = {
  list: [],
  byId: {},
  loading: false,
  filter: { q: "", genre: "all" },
  sortKey: "title",
  sortDir: "asc",
  page: 0,
  pageSize: null
}

export default function books(state = initial, action) {
  switch (action.type) {
    case T.BOOKS_REQUEST:
      return { ...state, loading: true }
    case T.BOOKS_LOADED: {
      const byId = {}
      action.books.forEach(b => (byId[b.id] = b))
      return {
        ...state,
        list: action.books,
        byId,
        loading: false,
        pageSize: state.pageSize || action.pageSize
      }
    }
    case T.BOOK_LOADED:
      return { ...state, byId: { ...state.byId, [action.book.id]: action.book } }
    case T.BOOK_SAVED: {
      const i = state.list.findIndex(b => b.id === action.book.id)
      if (i > -1) {
        state.list.splice(i, 1, action.book)
        state.byId[action.book.id] = action.book
        return state
      }
      return { ...state, list: state.list.concat(action.book), byId: { ...state.byId, [action.book.id]: action.book } }
    }
    case T.BOOK_DELETED:
      return { ...state, list: state.list.filter(b => b.id !== action.id) }
    case T.SET_FILTER:
      return { ...state, filter: { ...state.filter, ...action.filter } }
    case T.SET_SORT:
      return {
        ...state,
        sortKey: action.key,
        sortDir: state.sortKey === action.key && state.sortDir === "asc" ? "desc" : "asc"
      }
    case T.SET_PAGE:
      return { ...state, page: action.page }
    case T.SET_PAGE_SIZE:
      return { ...state, pageSize: action.size, page: 0 }
    default:
      return state
  }
}
