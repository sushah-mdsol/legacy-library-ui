import React from "react"
import { DropDown, FormRow, Dialog } from "../../gridwerks-ui"

const ID = "checkout"

// Used by LoanList. Note: books is the *whole* list, filter is done here
export default class CheckoutModal extends React.Component {
  state = { bookIndex: 0, memberIndex: 0 }

  componentDidMount() {
    this.sync()
  }

  componentDidUpdate() {
    this.sync()
  }

  componentWillUnmount() {
    Dialog.close(ID)
  }

  sync() {
    if (this.props.visible && !Dialog.isOpen(ID)) {
      Dialog.open({
        id: ID,
        title: "Check out a book",
        body: this.body,
        buttons: [
          { label: "Check out", type: 1, onClick: this.confirm },
          { label: "Cancel", onClick: this.props.onCancel }
        ]
      })
    } else if (!this.props.visible && Dialog.isOpen(ID)) {
      Dialog.close(ID)
    } else if (this.props.visible) {
      Dialog.refresh()
    }
  }

  confirm = () => {
    const { books, members, onConfirm } = this.props
    onConfirm(books[this.state.bookIndex].id, members[this.state.memberIndex].id)
  }

  body = () => {
    const { books, members } = this.props
    return (
      <div>
        <FormRow caption="Book">
          <DropDown
            items={books.map(b => [b.id, b.title + " (" + b.available + ")"])}
            selectedIndex={this.state.bookIndex}
            onSelect={i => this.setState({ bookIndex: i })}
          />
        </FormRow>
        <FormRow caption="Member">
          <DropDown
            items={members.map(m => [m.id, m.name + " - " + m.card])}
            selectedIndex={this.state.memberIndex}
            onSelect={i => this.setState({ memberIndex: i })}
          />
        </FormRow>
      </div>
    )
  }

  render() {
    return null
  }
}
