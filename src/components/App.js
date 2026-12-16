// @flow
import React from "react"
import { Route, Switch, Redirect } from "react-router-dom"
import { Page, DialogHost } from "../gridwerks-ui"
import Header from "./Layout/Header"
import BookList from "./Books/BookList"
import BookForm from "./Books/BookForm"
import LoanList from "./Loans/LoanList"
import MembersPage from "./Members/MembersPage"

// TODO: wrap in <Provider theme> once the theming work lands (LIB-88)
const App = () => (
  <Page>
    <Header />
    <div style={{ padding: 12 }}>
      <Switch>
        <Route exact path="/books" component={BookList} />
        <Route exact path="/books/new" component={BookForm} />
        <Route path="/books/:id" component={BookForm} />
        <Route path="/loans" component={LoanList} />
        <Route path="/members" component={MembersPage} />
        <Redirect from="/" to="/books" />
      </Switch>
    </div>
    <DialogHost />
  </Page>
)

export default App
