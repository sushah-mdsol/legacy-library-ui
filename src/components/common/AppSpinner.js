import React from "react"
import { Spinner } from "../../gridwerks-ui"

const AppSpinner = ({ busy, text }) => <Spinner show={busy ? 1 : 0} msg={text} size="16px" />

export default AppSpinner
