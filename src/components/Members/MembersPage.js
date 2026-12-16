import React, { useState, useEffect } from "react"
import { Button, DropDown, Grid, Spinner, TextInput } from "../../gridwerks-ui"
import { getMembers, getLoans } from "../../ApiClient/Loans"
import { safeToast } from "../../utils/hacks"

// Written by the platform team in 2021. Does not use redux, talks to the API directly
const MembersPage = () => {
  const [members, setMembers] = useState([])
  const [loans, setLoans] = useState([])
  const [loading, setLoading] = useState(true)
  const [text, setText] = useState("")
  const [status, setStatus] = useState("all")

  useEffect(() => {
    Promise.all([getMembers(), getLoans()]).then(([m, l]) => {
      setMembers(m)
      setLoans(l)
      setLoading(false)
    })
  }, [])

  const open = id => loans.filter(l => l.memberId == id && !l.returnedOn).length
  const statuses = [
    ["all", "Everyone"],
    ["active", "With open loans"],
    ["idle", "No open loans"]
  ]
  const shown = members
    .filter(m => m.name.toLowerCase().indexOf(text.toLowerCase()) > -1)
    .filter(m => status === "all" || (status === "active") === open(m.id) > 0)

  return (
    <div>
      <h3>Members</h3>
      <TextInput name="memberText" hint="Search members" onDraft={(n, v) => setText(v)} />
      <DropDown
        name="memberStatus"
        items={statuses}
        selectedIndex={statuses.findIndex(s => s[0] === status)}
        onSelect={i => setStatus(statuses[i][0])}
      />
      <Spinner show={loading ? 1 : 0} msg="Loading members..." />
      <Grid
        headers={["Card", "Name", "Open loans", ""]}
        rows={shown.map(m => [
          m.card,
          m.name,
          open(m.id),
          <Button
            key={m.id}
            label="Send reminder"
            disabled={open(m.id) ? "N" : "Y"}
            onClick={() => safeToast("Reminder sent to " + m.name)}
          />
        ])}
      />
    </div>
  )
}

export default MembersPage
