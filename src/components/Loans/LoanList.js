import React from "react"
import { connect } from "react-redux"
import { Button, Spinner } from "../../gridwerks-ui"
import AppButton from "../common/AppButton"
import AppGrid from "../common/AppGrid"
import { loadLoans, checkOut, returnLoan } from "../../actionCreators/loans"
import { loadBooks } from "../../actionCreators/books"
import { formatDate, daysOverdue, fineFor } from "../../utils/dates"
import { findById } from "../../utils/hacks"
import CheckoutModal from "./CheckoutModal"
import LoanFilterBar from "./LoanFilterBar"

export class LoanList extends React.Component {
  state = { showCheckout: false, hideReturned: false, filter: { memberId: 0, text: "" }, selected: {} }

  componentDidMount() {
    this.props.loadLoans()
    // books are not loaded if you land here directly, so load them again after a bit
    setTimeout(() => this.props.loadBooks(), 100)
    // keep the list fresh for the front desk
    setInterval(() => this.props.loadLoans(), 5000)
  }

  title = l => (findById(this.props.books, l.bookId) || {}).title

  toggle = id => this.setState({ selected: { ...this.state.selected, [id]: !this.state.selected[id] } })

  returnSelected = () => {
    Object.keys(this.state.selected)
      .filter(id => this.state.selected[id])
      .forEach(id => this.props.returnLoan(Number(id)))
    this.setState({ selected: {} })
  }

  columns = () => [
    {
      header: "",
      get: l =>
        l.returnedOn ? null : (
          <input
            type="checkbox"
            aria-label={"Select loan " + l.id}
            checked={!!this.state.selected[l.id]}
            onClick={e => e.stopPropagation()}
            onChange={() => this.toggle(l.id)}
          />
        )
    },
    { header: "Book", get: this.title },
    { header: "Member", get: l => (findById(this.props.members, l.memberId) || {}).name },
    { header: "Out", get: l => formatDate(l.checkedOut) },
    { header: "Due", get: l => formatDate(l.dueDate) },
    { header: "Returned", get: l => (l.returnedOn ? formatDate(l.returnedOn) : "-") },
    { header: "Fine", get: l => (daysOverdue(l) ? "$" + fineFor(l) : "") },
    {
      header: "",
      get: l => (l.returnedOn ? null : <Button label="Return" onClick={() => this.props.returnLoan(l.id)} />)
    }
  ]

  visible = () => {
    const { memberId, text } = this.state.filter
    return this.props.loans
      .filter(l => !this.state.hideReturned || !l.returnedOn)
      .filter(l => !memberId || l.memberId == memberId)
      .filter(l => !text || (this.title(l) || "").toLowerCase().indexOf(text.toLowerCase()) > -1)
  }

  render() {
    const { books, members, loading, history } = this.props
    return (
      <div>
        <h3>Loans</h3>
        <AppButton
          id="btnCheckout"
          variant="primary"
          label="Check out book"
          onPress={() => this.setState({ showCheckout: true })}
        />
        <AppButton
          id="btnHideReturned"
          label={this.state.hideReturned ? "Show returned" : "Hide returned"}
          onPress={() => this.setState({ hideReturned: !this.state.hideReturned })}
        />
        <AppButton
          id="btnReturnSelected"
          label={
            "Return selected (" + Object.keys(this.state.selected).filter(id => this.state.selected[id]).length + ")"
          }
          busy={!Object.keys(this.state.selected).some(id => this.state.selected[id])}
          onPress={this.returnSelected}
        />
        <LoanFilterBar
          members={members}
          memberId={this.state.filter.memberId}
          onApply={filter => this.setState({ filter })}
        />
        <Spinner show={loading ? 1 : 0} msg="Loading loans..." />
        <AppGrid
          records={this.visible()}
          columns={this.columns()}
          rowClass={l => (daysOverdue(l) > 0 ? "warn" : "")}
          onRowPress={l => history.push("/books/" + l.bookId)}
        />
        <CheckoutModal
          visible={this.state.showCheckout}
          books={books}
          members={members}
          onCancel={() => this.setState({ showCheckout: false })}
          onConfirm={(bookId, memberId) => {
            this.props.checkOut(bookId, memberId)
            this.setState({ showCheckout: false })
          }}
        />
      </div>
    )
  }
}

const mapState = s => ({ loans: s.loans.list, members: s.loans.members, loading: s.loans.loading, books: s.books.list })

export default connect(mapState, { loadLoans, checkOut, returnLoan, loadBooks })(LoanList)
