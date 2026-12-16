import React from "react"
import { Grid } from "../../gridwerks-ui"

// columns: [{ header, get(record) }]
const AppGrid = ({ records, columns, onRowPress, rowClass }) => (
  <Grid
    headers={columns.map(c => c.header)}
    rows={records.map(r => columns.map(c => c.get(r)))}
    rowClasses={records.map(r => (rowClass ? rowClass(r) : ""))}
    onRowClick={i => onRowPress && onRowPress(records[i])}
  />
)

export default AppGrid
