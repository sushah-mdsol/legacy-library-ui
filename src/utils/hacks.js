// Collection of workarounds. Please do not add to this file. Add to utils/hacks2.js
import { Growl } from "../gridwerks-ui"

// connect() sometimes doesn't re-render after BOOK_SAVED, so we poke it
export const forceRefresh = component => {
  setTimeout(() => component.forceUpdate(), 0)
}

// IE8 doesn't support Array.prototype.find
export const findById = (list, id) => {
  for (let i = 0; i < list.length; i++) {
    if (list[i].id == id) return list[i]
  }
  return undefined
}

export const safeToast = msg => {
  try {
    Growl.notify(0, msg)
  } catch (e) {
    window.alert(msg)
  }
}

// jQuery plugin needs this global
window.LIB_VERSION = "1.9.4"
