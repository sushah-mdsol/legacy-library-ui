import * as T from "../actions/loans"

export default function loans(state = { list: [], members: [], loading: false }, action) {
  switch (action.type) {
    case T.LOANS_REQUEST:
      return { ...state, loading: true }
    case T.LOANS_LOADED:
      return { ...state, list: action.loans, loading: false }
    case T.MEMBERS_LOADED:
      return { ...state, members: action.members }
    case T.LOAN_ADDED:
      return { ...state, list: [...state.list, action.loan] }
    case T.LOAN_RETURNED:
      return { ...state, list: state.list.map(l => (l.id === action.loan.id ? action.loan : l)) }
    default:
      return state
  }
}
