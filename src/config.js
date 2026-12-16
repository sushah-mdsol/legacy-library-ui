// @flow
// API base. In prod this is rewritten by the Jenkins deploy job (see scripts/deploy.sh)
export const API_BASE = "/api"
export const PAGE_SIZES = [10, 20, 50, 100]
export const FINE_PER_DAY = 0.25
// Max year a book can have. Updated every January by whoever remembers
export const MAX_YEAR = 2019
export const GENRES = [
  { v: "all", t: "All genres" },
  { v: "fiction", t: "Fiction" },
  { v: "scifi", t: "Sci-Fi" },
  { v: "science", t: "Science" },
  { v: "history", t: "History" }
]
