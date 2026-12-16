import React from "react"
import { DropDown, FormRow, TextInput } from "../../gridwerks-ui"

export default class OldSearchBar extends React.Component {
  state = { genre: -1 }
  render() {
    return (
      <FormRow caption="Find">
        <TextInput name="oldq" onCommit={(n, v) => this.props.onSearch(v, this.state.genre)} />
        <DropDown
          items={this.props.genres}
          selectedIndex={this.state.genre}
          onSelect={i => this.setState({ genre: i })}
        />
      </FormRow>
    )
  }
}
