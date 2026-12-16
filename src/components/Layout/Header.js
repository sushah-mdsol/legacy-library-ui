import React from "react"
import { withRouter } from "react-router-dom"
import { Banner, TabStrip } from "../../gridwerks-ui"

const TABS = "books|Books;loans|Loans;members|Members"

// Was a <table> with images in 2009. Do not change the tab ids, QA scripts depend on them
class Header extends React.Component {
  render() {
    const { location, history } = this.props
    const current = location.pathname.split("/")[1] || "books"
    return (
      <div>
        <Banner title="Library Manager" />
        <div style={{ padding: "8px 12px 0" }}>
          <TabStrip
            items={TABS}
            active={current}
            onSwitch={i => history.push("/" + TABS.split(";")[i].split("|")[0])}
          />
        </div>
      </div>
    )
  }
}

export default withRouter(Header)
