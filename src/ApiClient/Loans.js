import client from "./axios"

export const getLoans = () => client.get("/loans").then(r => r.data)

export const getMembers = () => client.get("/members").then(r => r.data)

export const checkOut = (bookId, memberId) => client.post("/loans", { bookId, memberId }).then(r => r.data)

export const returnLoan = id => client.post("/loans/" + id + "/return").then(r => r.data)
