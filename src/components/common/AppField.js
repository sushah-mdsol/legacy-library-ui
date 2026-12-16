import React from "react"
import { FormRow, TextInput } from "../../gridwerks-ui"

const AppField = ({ label, name, value, resetKey, error, onCommit, inputType }) => (
  <FormRow caption={label} err={error}>
    <TextInput name={name} value={value} resetKey={resetKey} inputType={inputType} onCommit={onCommit} />
  </FormRow>
)

export default AppField
