import React from "react"
import { Button, DropDown, TextInput } from "../../gridwerks-ui"

// Filter by member and (uncontrolled) free text. The text is read from the input on Apply
export default class LoanFilterBar extends React.Component {
  input = null

  apply = () => {
    this.props.onApply({ memberId: this.props.memberId, text: this.input.getValue() })
  }

  render() {
    const { members, memberId } = this.props
    const items = [["0", "All members"]].concat(members.map(m => [String(m.id), m.name]))
    const idx = items.findIndex(i => i[0] === String(memberId || 0))
    return (
      <div>
        <DropDown
          name="member"
          items={items}
          selectedIndex={idx}
          onSelect={i => this.props.onApply({ memberId: parseInt(items[i][0], 10), text: this.input.getValue() })}
        />
        <TextInput ref={r => (this.input = r)} name="loanText" hint="Book title contains" />
        <Button label="Apply" onClick={this.apply} />
      </div>
    )
  }
}
