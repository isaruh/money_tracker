export type Transaction = {
    id: number;
    title: string;
    amount: number;
    type: "income" | "expense";
    date: string;
}

export type transactionsState = {
    transactions: Transaction[];
    loading?: boolean;
    error?: string | null;

}