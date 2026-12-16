import React from "react"
import { TabStrip } from "../../gridwerks-ui"

const AppTabs = ({ tabs, active, onChange }) => (
  <TabStrip items={tabs.map(t => t.id + "|" + t.text).join(";")} active={active} onSwitch={i => onChange(tabs[i].id)} />
)

export default AppTabs
