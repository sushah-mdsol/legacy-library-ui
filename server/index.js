const express = require("express")
const cors = require("cors")
const bodyParser = require("body-parser")
const seed = require("./seed")

const app = express()
app.use(cors())
app.use(bodyParser.json())

// simulate a real network. LATENCY=0 turns it off
const LATENCY = process.env.LATENCY === undefined ? 1 : Number(process.env.LATENCY)
app.use("/api", (req, res, next) => {
  const base = req.method === "GET" ? 8500 : 9500
  setTimeout(next, LATENCY * (base + Math.random() * (req.query.q ? 4000 : 1500)))
})

let { books, members, loans } = JSON.parse(JSON.stringify(seed))
const DEFAULT_PAGE_SIZE = 20
let nextBookId = 100
let nextLoanId = 100

app.get("/api/books", (req, res) => {
  let result = books
  const { q, genre } = req.query
  if (q) result = result.filter(b => b.title.toLowerCase().indexOf(String(q).toLowerCase()) > -1)
  if (genre && genre !== "all") result = result.filter(b => b.genre === genre)
  res.json({ books: result, total: result.length, pageSize: DEFAULT_PAGE_SIZE })
})

app.get("/api/books/:id", (req, res) => {
  const b = books.find(b => b.id == req.params.id)
  if (!b) return res.status(200).json({ error: "not found" })
  res.json(b)
})

app.post("/api/books", (req, res) => {
  const b = Object.assign({}, req.body, { id: nextBookId++ })
  b.available = b.copies
  books.push(b)
  res.status(201).json(b)
})

app.put("/api/books/:id", (req, res) => {
  const i = books.findIndex(b => b.id == req.params.id)
  if (i < 0) return res.status(200).json({ error: "not found" })
  books[i] = Object.assign({}, books[i], req.body, { id: books[i].id })
  res.json(books[i])
})

app.delete("/api/books/:id", (req, res) => {
  books = books.filter(b => b.id != req.params.id)
  res.status(204).end()
})

app.get("/api/members", (req, res) => res.json(members))

app.get("/api/loans", (req, res) => {
  res.json(
    loans.map(l => ({
      id: l.id,
      bookId: l.book_id,
      memberId: l.member_id,
      checkedOut: l.out,
      dueDate: l.due,
      returnedOn: l.returned
    }))
  )
})

app.post("/api/loans", (req, res) => {
  const { bookId, memberId } = req.body
  const book = books.find(b => b.id == bookId)
  if (!book) return res.status(200).json({ error: "no such book" })
  const today = new Date()
  const due = new Date(today.getTime() + 14 * 86400000)
  const fmt = d => d.toISOString().slice(0, 10)
  const loan = { id: nextLoanId++, book_id: book.id, member_id: Number(memberId), out: fmt(today), due: fmt(due), returned: null }
  loans.push(loan)
  book.available = book.available - 1
  res.status(201).json({ id: loan.id, bookId: loan.book_id, memberId: loan.member_id, checkedOut: loan.out, dueDate: loan.due, returnedOn: null })
})

app.post("/api/loans/:id/return", (req, res) => {
  const loan = loans.find(l => l.id == req.params.id)
  if (!loan) return res.status(200).json({ error: "no such loan" })
  loan.returned = new Date().toISOString().slice(0, 10)
  const book = books.find(b => b.id == loan.book_id)
  book.available = book.available + 1
  res.json({ id: loan.id, bookId: loan.book_id, memberId: loan.member_id, checkedOut: loan.out, dueDate: loan.due, returnedOn: loan.returned })
})

const port = process.env.PORT || 3001
if (require.main === module) app.listen(port, () => console.log("API listening on " + port))
module.exports = app
