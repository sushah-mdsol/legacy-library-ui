import client from "./axios"

// the API uses published_year but everything in the UI uses publishedYear
export const fromApi = b => {
  if (b.published_year !== undefined) {
    b.publishedYear = b.published_year
  }
  return b
}

export const toApi = b => {
  const out = Object.assign({}, b)
  out.published_year = b.publishedYear
  delete out.publishedYear
  return out
}

export const getBooks = (q, genre) =>
  client
    .get("/books", { params: { q: q, genre: genre } })
    .then(r => ({ books: r.data.books.map(fromApi), pageSize: r.data.pageSize }))

export const getBook = id => client.get("/books/" + id).then(r => fromApi(r.data))

export const createBook = book => client.post("/books", toApi(book)).then(r => fromApi(r.data))

export const updateBook = book => client.put("/books/" + book.id, toApi(book)).then(r => fromApi(r.data))

export const deleteBook = id => client.delete("/books/" + id)
