// Support bookmarklet helper. Call window.supportDump() from the console and paste the output into the ticket
window.supportDump = function() {
  var state = window.__LIB_STORE__.getState()
  return JSON.stringify({
    version: window.LIB_VERSION,
    books: state.books.list.length,
    loans: state.loans.list.length,
    gridRows: document.querySelectorAll(".gw-grid tbody tr").length,
    tab: (document.querySelector(".gw-tab-on") || {}).textContent
  })
}
