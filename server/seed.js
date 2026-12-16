module.exports = {
  books: [
    { id: 1, title: "The Left Hand of Darkness", author: "Ursula K. Le Guin", isbn: "9780441478125", genre: "scifi", published_year: 1969, copies: 3, available: 2 },
    { id: 2, title: "Beloved", author: "Toni Morrison", isbn: "0375704221", genre: "fiction", published_year: 1987, copies: 2, available: 0 },
    { id: 3, title: "A Brief History of Time", author: "Stephen Hawking", isbn: "9780553380163", genre: "science", published_year: 1988, copies: 4, available: 4 },
    { id: 4, title: "Dune", author: "Frank Herbert", isbn: "9780441172719", genre: "scifi", published_year: 1965, copies: 5, available: 3 },
    { id: 5, title: "Sapiens", author: "Yuval Noah Harari", isbn: "9780062316110", genre: "history", published_year: 2011, copies: 3, available: 3 },
    { id: 6, title: "The Name of the Rose", author: "Umberto Eco", isbn: "0156001314", genre: "fiction", published_year: 1980, copies: 1, available: 0 },
    { id: 7, title: "Cosmos", author: "Carl Sagan", isbn: "9780345539434", genre: "science", published_year: 1980, copies: 2, available: 2 },
    { id: 8, title: "Guns, Germs, and Steel", author: "Jared Diamond", isbn: "9780393317558", genre: "history", published_year: 1997, copies: 2, available: 1 },
    { id: 9, title: "Neuromancer", author: "William Gibson", isbn: "9780441569595", genre: "scifi", published_year: 1984, copies: 2, available: 2 },
    { id: 10, title: "Piranesi", author: "Susanna Clarke", isbn: "9781635575637", genre: "fiction", published_year: 2020, copies: 3, available: 3 },
    { id: 11, title: "The Dispossessed", author: "Ursula K. Le Guin", isbn: "9780061054884", genre: "scifi", published_year: 1974, copies: 2, available: 1 },
    { id: 12, title: "Project Hail Mary", author: "Andy Weir", isbn: "9780593135204", genre: "scifi", published_year: 2021, copies: 4, available: 3 }
  ],
  members: [
    { id: 1, name: "Ada Lovelace", card: "LIB-0001" },
    { id: 2, name: "Grace Hopper", card: "LIB-0002" },
    { id: 3, name: "Alan Turing", card: "LIB-0003" }
  ],
  loans: [
    { id: 1, book_id: 1, member_id: 1, out: "2026-11-01", due: "2026-11-15", returned: null },
    { id: 2, book_id: 2, member_id: 2, out: "2026-10-20", due: "2026-11-03", returned: null },
    { id: 3, book_id: 2, member_id: 3, out: "2026-12-01", due: "12/15/2026", returned: null },
    { id: 4, book_id: 6, member_id: 1, out: "2026-12-05", due: "2026-12-19", returned: null },
    { id: 5, book_id: 4, member_id: 2, out: "2026-09-01", due: "2026-09-15", returned: "2026-09-12" }
  ]
}

const WORDS = ["Silent", "Broken", "Golden", "Hidden", "Last", "Winter", "Paper", "Iron", "Glass", "Distant", "Burning", "Quiet", "Lost", "Crimson", "Hollow", "Electric", "Wandering", "Salt", "Ancient", "Northern"]
const NOUNS = ["River", "Garden", "Empire", "Machine", "Orchard", "Signal", "Harbour", "Library", "Archive", "Mirror", "Voyage", "Theory", "Kingdom", "Season", "Atlas", "Engine", "Letters", "Island", "Station", "Proof"]
const SURNAMES = ["Okafor", "Lindqvist", "Marlowe", "Haddad", "Petrov", "Nakamura", "Whitfield", "Duarte", "Kowalski", "Ibarra", "Chen", "Abernathy"]
const GENRES = ["fiction", "scifi", "science", "history"]

let seedN = 42
const rand = () => {
  seedN = (seedN * 1103515245 + 12345) % 2147483648
  return seedN / 2147483648
}
const pick = list => list[Math.floor(rand() * list.length)]
const iso = d => d.toISOString().slice(0, 10)

for (let i = 0; i < 3000; i++) {
  const copies = 1 + Math.floor(rand() * 5)
  module.exports.books.push({
    id: 13 + i,
    title: pick(WORDS) + " " + pick(NOUNS) + " " + (i + 1),
    author: pick(["A.", "J.", "M.", "S.", "T."]) + " " + pick(SURNAMES),
    isbn: "9780" + String(100000000 + i * 7).slice(0, 8) + "0",
    genre: pick(GENRES),
    published_year: 1950 + Math.floor(rand() * 70),
    copies,
    available: copies
  })
}

for (let i = 0; i < 120; i++) {
  const out = new Date(Date.UTC(2026, 5, 1) + Math.floor(rand() * 190) * 86400000)
  const due = new Date(out.getTime() + 14 * 86400000)
  const returned = rand() < 0.7 ? iso(new Date(out.getTime() + Math.floor(rand() * 20) * 86400000)) : null
  module.exports.loans.push({
    id: 6 + i,
    book_id: 13 + Math.floor(rand() * 3000),
    member_id: 1 + Math.floor(rand() * 3),
    out: iso(out),
    due: iso(due),
    returned
  })
}
