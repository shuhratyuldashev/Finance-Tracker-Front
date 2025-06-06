const KEY = "financae-data"

export const saveTransactions = (transactions) => {
    localStorage.setItem(KEY, JSON.stringify(transactions))
}

export function loadTransactions() {
    const transactions = localStorage.getItem(KEY)
    if (transactions) {
        return JSON.parse(transactions)
    }
    return []
}