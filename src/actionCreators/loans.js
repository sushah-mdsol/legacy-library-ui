import * as T from "../actions/loans"
import * as Loans from "../ApiClient/Loans"
import { Growl } from "../gridwerks-ui"

export const loadLoans = () => dispatch => {
  dispatch({ type: T.LOANS_REQUEST })
  return Promise.all([Loans.getLoans(), Loans.getMembers()]).then(([loans, members]) => {
    dispatch({ type: T.MEMBERS_LOADED, members })
    dispatch({ type: T.LOANS_LOADED, loans })
  })
}

export const checkOut = (bookId, memberId) => (dispatch, getState) => {
  const book = getState().books.byId[bookId]
  if (book && book.copies < 1) {
    Growl.notify(2, "No copies available")
    return Promise.resolve()
  }
  return Loans.checkOut(bookId, memberId).then(loan => {
    dispatch({ type: T.LOAN_ADDED, loan })
    Growl.notify(0, "Checked out")
    if (book && book.available <= 1) Growl.notify(1, "That was the last available copy")
  })
}

export const returnLoan = id => dispatch =>
  Loans.returnLoan(id).then(loan => {
    dispatch({ type: T.LOAN_RETURNED, loan })
    Growl.notify(0, "Returned")
  })
