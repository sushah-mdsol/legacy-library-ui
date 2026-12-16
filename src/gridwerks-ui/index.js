import React from "react"
import ReactDOM from "react-dom"
import "./gridwerks.css"

export const Page = props => <div className="gw-root">{props.children}</div>

export const Banner = props => <div className="gw-banner">{props.title}</div>

// type: 0 = normal, 1 = primary, 2 = danger. disabled: "Y" or "N". onClick(domEvent, id)
export class Button extends React.Component {
  static defaultProps = { type: 0, disabled: "N", id: "" }
  render() {
    const { id, label, type, disabled } = this.props
    return (
      <button
        type="button"
        id={id}
        className={"gw-btn gw-btn-" + type}
        disabled={disabled === "Y"}
        onClick={e => {
          e.stopPropagation()
          this.props.onClick && this.props.onClick(e, id)
        }}
      >
        {label}
      </button>
    )
  }
}

// Keeps its own draft. `value` is only read on mount and whenever `resetKey` changes.
// onCommit(name, value) fires on blur or Enter. onDraft(name, value) fires on every key.
export class TextInput extends React.Component {
  static defaultProps = { inputType: "text", resetKey: 0 }
  state = { draft: this.props.value == null ? "" : String(this.props.value) }

  componentDidUpdate(prev) {
    if (prev.resetKey !== this.props.resetKey) {
      this.setState({ draft: this.props.value == null ? "" : String(this.props.value) })
    }
  }

  getValue = () => this.state.draft

  commit = () => this.props.onCommit && this.props.onCommit(this.props.name, this.state.draft)

  render() {
    return (
      <input
        className="gw-input"
        name={this.props.name}
        type={this.props.inputType}
        placeholder={this.props.hint}
        value={this.state.draft}
        onChange={e => {
          this.setState({ draft: e.target.value })
          if (this.props.onDraft) this.props.onDraft(this.props.name, e.target.value)
        }}
        onBlur={this.commit}
        onKeyDown={e => e.keyCode === 13 && this.commit()}
      />
    )
  }
}

// items: [[value, text], ...]. selectedIndex is an index into items, -1 for none.
// onSelect(index, domEvent)
export class DropDown extends React.Component {
  static defaultProps = { items: [], selectedIndex: -1 }
  render() {
    return (
      <select
        className="gw-select"
        name={this.props.name}
        value={this.props.selectedIndex}
        onChange={e => this.props.onSelect(parseInt(e.target.value, 10), e)}
      >
        <option value={-1}>{this.props.blankText || ""}</option>
        {this.props.items.map((it, i) => (
          <option key={it[0]} value={i}>
            {it[1]}
          </option>
        ))}
      </select>
    )
  }
}

// Wraps a control with a caption and shows `err` (a string) beneath. Does not validate anything.
export const FormRow = props => (
  <div className={"gw-row" + (props.err ? " gw-row-err" : "")}>
    <span className="gw-row-cap" style={{ width: props.captionWidth || 100 }}>
      {props.caption}
    </span>
    {props.children}
    {props.err ? (
      <div
        className="gw-row-msg"
        style={{ marginLeft: props.captionWidth || 100 }}
        dangerouslySetInnerHTML={{ __html: props.err }}
      />
    ) : null}
  </div>
)

// headers: ["Title", ...]; sortable: "1,1,0" (one flag per column); rows: array of arrays of cells
// sortDir: "A" or "D". rowClasses is parallel to rows ("warn" highlights). Indexes are 0-based.
export class Grid extends React.Component {
  static defaultProps = { headers: [], rows: [], sortable: "", rowClasses: [], emptyText: "No records found." }
  render() {
    const { headers, rows, sortable, sortCol, sortDir, rowClasses } = this.props
    const flags = sortable.split(",")
    return (
      <table className="gw-grid">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                className={flags[i] === "1" ? "gw-sortable" : ""}
                onClick={() => flags[i] === "1" && this.props.onSortClick && this.props.onSortClick(i)}
              >
                {h}
                {sortCol === i ? (sortDir === "D" ? " v" : " ^") : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((cells, r) => (
            <tr
              key={r}
              className={(r % 2 ? "gw-alt " : "") + (rowClasses[r] ? "gw-" + rowClasses[r] : "")}
              onClick={() => this.props.onRowClick && this.props.onRowClick(r)}
            >
              {cells.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
          {rows.length === 0 ? (
            <tr>
              <td colSpan={headers.length}>{this.props.emptyText}</td>
            </tr>
          ) : null}
        </tbody>
      </table>
    )
  }
}

// offset is the index of the first item shown. onNav(newOffset). Does not clamp.
export const PageNav = props => (
  <div className="gw-nav">
    <Button
      label="<<"
      disabled={props.offset <= 0 ? "Y" : "N"}
      onClick={() => props.onNav(props.offset - props.limit)}
    />
    <span>
      {" "}
      {props.offset + 1}-{props.offset + props.limit} of {props.total}{" "}
    </span>
    <Button
      label=">>"
      disabled={props.offset + props.limit >= props.total ? "Y" : "N"}
      onClick={() => props.onNav(props.offset + props.limit)}
    />
  </div>
)

// items: "id|Text;id|Text". onSwitch(index, domEvent)
export const TabStrip = props => (
  <div className="gw-tabs">
    {props.items.split(";").map((s, i) => (
      <span
        key={i}
        data-tab={s.split("|")[0]}
        className={"gw-tab" + (s.split("|")[0] === props.active ? " gw-tab-on" : "")}
        onClick={e => props.onSwitch(i, e)}
      >
        {s.split("|")[1]}
      </span>
    ))}
  </div>
)

// show: 1 or 0 (anything else counts as 0). size: CSS length string like "16px". msg is optional.
export const Spinner = props =>
  props.show === 1 ? (
    <span className="gw-spin" role="progressbar">
      <span className="gw-spin-ring" style={{ width: props.size || "14px", height: props.size || "14px" }} />
      {props.msg ? " " + props.msg : ""}
    </span>
  ) : null

let dialogs = []
let listeners = []
const emit = () => listeners.forEach(l => l())

// Dialog.open({ id, title, body: () => element, buttons: [{ label, type, onClick }] })
// body is a function that is called when DialogHost renders. DialogHost only re-renders
// when a dialog is opened or closed, or when Dialog.refresh() is called.
export const Dialog = {
  open(cfg) {
    dialogs = dialogs.filter(d => d.id !== cfg.id).concat(cfg)
    emit()
  },
  close(id) {
    dialogs = dialogs.filter(d => d.id !== id)
    emit()
  },
  refresh: emit,
  isOpen: id => dialogs.some(d => d.id === id)
}

export class DialogHost extends React.Component {
  componentDidMount() {
    this.l = () => this.forceUpdate()
    listeners.push(this.l)
  }
  componentWillUnmount() {
    listeners = listeners.filter(l => l !== this.l)
  }
  render() {
    return ReactDOM.createPortal(
      <div>
        {dialogs.map(d => (
          <div key={d.id} className="gw-root" style={{ minHeight: 0, background: "none" }}>
            <div className="gw-mask" />
            <div className="gw-dlg" role="dialog">
              <div className="gw-dlg-title">{d.title}</div>
              <div className="gw-dlg-body">{d.body()}</div>
              <div className="gw-dlg-foot">
                {(d.buttons || []).map((b, i) => (
                  <Button key={i} label={b.label} type={b.type} onClick={b.onClick} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>,
      document.body
    )
  }
}

// level: 0 info, 1 warning, 2 error
export const Growl = {
  notify(level, msg) {
    const el = document.createElement("div")
    el.className = "gw-growl gw-growl-" + level
    el.setAttribute("role", "alert")
    el.textContent = msg
    document.body.appendChild(el)
    setTimeout(() => el.parentNode && el.parentNode.removeChild(el), 3000)
  }
}
