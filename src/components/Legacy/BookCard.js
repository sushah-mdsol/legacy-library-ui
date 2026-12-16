import React from "react"
import { Button, Grid } from "../../gridwerks-ui"

// Used by the dashboard widget (removed)
const BookCard = ({ book, onBorrow }) => (
  <div>
    <Grid headers={["Title", "Author"]} rows={[[book.title, book.author]]} />
    <Button type={1} label="Borrow" onClick={() => onBorrow(book.id)} />
  </div>
)

export default BookCard
