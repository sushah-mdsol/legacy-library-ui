import React from "react"
import { Button } from "../../gridwerks-ui"

const TYPES = { primary: 1, danger: 2 }

// Use this instead of importing Button directly
const AppButton = ({ variant, busy, onPress, label, id }) => (
  <Button
    id={id}
    type={TYPES[variant] || 0}
    disabled={busy ? "Y" : "N"}
    label={label}
    onClick={() => onPress && onPress()}
  />
)

export default AppButton
