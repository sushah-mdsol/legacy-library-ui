import React from "react"
import { DropDown } from "../../gridwerks-ui"

// options: [{ value, label }]. value-based so callers never deal with indexes
const AppSelect = ({ options, value, onChange, name }) => (
  <DropDown
    name={name}
    items={options.map(o => [o.value, o.label])}
    selectedIndex={options.findIndex(o => o.value == value)}
    onSelect={i => i > -1 && onChange(options[i].value)}
  />
)

export default AppSelect
