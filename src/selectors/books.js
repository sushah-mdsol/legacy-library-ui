import { createSelector } from "reselect"

const getList = s => s.books.list
const getSort = s => ({ key: s.books.sortKey, dir: s.books.sortDir })
const getPage = s => s.books.page
const getPageSize = s => s.books.pageSize

export const getSorted = createSelector([getList, getSort], (list, sort) => {
  const out = list.slice().sort((a, b) => {
    const x = String(a[sort.key]).toLowerCase()
    const y = String(b[sort.key]).toLowerCase()
    return x < y ? -1 : x > y ? 1 : 0
  })
  return sort.dir === "desc" ? out.reverse() : out
})

export const getPageCount = s => Math.floor(getList(s).length / getPageSize(s)) + 1

export const getVisible = createSelector([getSorted, getPage, getPageSize], (sorted, page, size) =>
  sorted.slice(page * size, page * size + size - 1)
)
